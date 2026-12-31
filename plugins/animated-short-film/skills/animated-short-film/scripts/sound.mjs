#!/usr/bin/env node
// Calculate the whole soundtrack from events.json. No samples, no packages.
//   node sound.mjs <film folder>   -> out/sound.wav (48 kHz stereo)
// In events.json, an event may have "sound": a name below, or several: ["thud", "twinkle"]. "gain" and "pan" (-1 to 1) are optional.
// Background sounds such as "rain" and "wind" run for "length" seconds.
// Your own sounds go in <film folder>/sounds.mjs, so that this file stays as it is:
//   export default ({ put, hiss, glide, bell, hz }) => ({ knock: (t, o) => put(t, .2, a => Math.sin(900 * a) * Math.exp(-a * 40), o) });
// "music": { "bpm": 96, "from": 0, "to": 11, "chords": ["C","Am","F","G"], "level": 1, "rests": [[7.4, 8.0]] }
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const readPlan = f => { try { return JSON.parse(readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { console.error(`events.json could not be read: ${e.message}`); process.exit(1); } };
const dir = path.resolve(process.argv[2] || '.'), plan = readPlan(path.join(dir, 'events.json'));
const SR = 48000, N = Math.round(plan.duration * SR), L = new Float64Array(N), R = new Float64Array(N), WL = new Float64Array(N), WR = new Float64Array(N);
let seed = plan.seed || 7; const rnd = () => ((seed = Math.imul(seed ^ seed >>> 15, seed | 1), seed ^= seed + Math.imul(seed ^ seed >>> 7, seed | 61), (seed ^ seed >>> 14) >>> 0) / 4294967296);
const TAU = Math.PI * 2, sin = Math.sin, exp = Math.exp, hz = m => 440 * 2 ** ((m - 69) / 12);

// Write one sound: f(a) gives the wave a seconds after it starts.
function put(t, len, f, { gain = 1, pan = 0, wet = .25 } = {}) {
  const i0 = Math.round(t * SR), n = Math.round(len * SR), l = Math.cos((pan + 1) * Math.PI / 4) * 1.41, r = Math.sin((pan + 1) * Math.PI / 4) * 1.41;
  for (let i = 0; i < n; i++) { const k = i0 + i; if (k < 0 || k >= N) continue; const a = i / SR, v = f(a) * gain * Math.min(1, a / .002) * Math.min(1, (len - a) / .03); L[k] += v * l; R[k] += v * r; WL[k] += v * l * wet; WR[k] += v * r * wet; }
}
// Noise through a filter whose centre may move: c(a) in Hz.
function hiss(c, q = 1.2) { let lo = 0, band = 0; return a => { const f = 2 * sin(Math.PI * Math.min(11000, c(a)) / SR); const hi = rnd() * 2 - 1 - lo - band / q; band += f * hi; lo += f * band; return band; }; }
const glide = f => { let p = 0; return a => { p += TAU * f(a) / SR; return sin(p); }; };
const bell = (f, d = 2.6) => a => (sin(TAU * f * a) * exp(-a * d) + .4 * sin(TAU * f * 2 * a) * exp(-a * d * 1.6) + .25 * sin(TAU * f * 2.76 * a) * exp(-a * d * 2.4));

const SOUNDS = {
  click: (t, o) => { const h = hiss(() => 3200, 3); put(t, .06, a => h(a) * exp(-a * 120) * .9, o); },
  pop: (t, o) => { const g = glide(a => 320 * (.7 + 1.5 * Math.min(1, a / .05))); put(t, .16, a => g(a) * exp(-a * 24) * .8, o); },
  thud: (t, o) => { const g = glide(a => 62 * (1 + 1.2 * exp(-a * 34))), h = hiss(() => 500); put(t, .7, a => g(a) * exp(-a * 7) * 1.1 + h(a) * exp(-a * 45) * .4, o); },
  whoosh: (t, o) => { const d = o.length || .7, h = hiss(a => 400 + 2600 * sin(Math.PI * Math.min(1, a / d)), 1.6); put(t, d, a => h(a) * sin(Math.PI * a / d) ** 2 * .5, o); },
  zip: (t, o) => { const d = o.length || .6, h = hiss(a => 900 + 3400 * a / d, 4); put(t, d, a => h(a) * (.35 + .65 * (sin(TAU * (18 + 34 * a / d) * a) > 0)) * sin(Math.PI * a / d) * .5, o); },
  bell: (t, o) => put(t, 2.4, a => bell(o.note ? hz(o.note) : 1046.5)(a) * .45, o),
  twinkle: (t, o) => [0, 4, 7, 12, 16].forEach((s, i) => put(t + i * .07, 1.4, a => bell(hz(84 + s), 4)(a) * .2, { ...o, pan: (i - 2) * .3 })),
  rise: (t, o) => { const d = o.length || 1, g = glide(a => 180 * 2 ** (a / d * 1.6)), h = hiss(a => 300 + 4000 * a / d); put(t, d, a => (g(a) * .3 + h(a) * .35) * (a / d) ** 2, o); },
  splash: (t, o) => { const h = hiss(a => 3400 * exp(-a * 3) + 500); put(t, .9, a => h(a) * exp(-a * 6) * .6, o); },
  squeak: (t, o) => { const g = glide(a => 900 + 500 * sin(a * 40)); put(t, .18, a => g(a) * sin(Math.PI * a / .18) * .3, o); },
  rain: (t, o) => { const d = o.length || plan.duration - t, h = hiss(() => 2600, .7), k = hiss(() => 700, .8); put(t, d, a => (h(a) + k(a)) * .1 * Math.min(1, a / .4, (d - a) / .4), { ...o, wet: 0 }); },
  wind: (t, o) => { const d = o.length || plan.duration - t, h = hiss(a => 520 + 260 * sin(a * .9) + 120 * sin(a * 2.3), 2.2); put(t, d, a => h(a) * (.13 + .06 * sin(a * .7)) * Math.min(1, a / .8, (d - a) / .8), { ...o, wet: .1 }); },
  big: (t, o) => { SOUNDS.thud(t, o); [48, 60, 64, 67, 72, 76].forEach((m, i) => put(t, 3.4, a => (sin(TAU * hz(m) * a) + .3 * sin(TAU * hz(m) * 2.003 * a)) * Math.min(1, a / .12) * exp(-a * 1.1) * .16, { ...o, pan: (i - 2.5) * .25, wet: .5 })); SOUNDS.twinkle(t + .1, o); },
};

const own = path.join(dir, 'sounds.mjs'); if (existsSync(own)) Object.assign(SOUNDS, (await import(pathToFileURL(own).href)).default({ put, hiss, glide, bell, hz }));
const seen = t => Math.ceil(t * 12 - 1e-6) / 12; // the picture changes 12 times a second, so a sound waits for its drawing
const missing = new Set();
for (const e of plan.events) for (const s of [].concat(e.sound || [])) SOUNDS[s] ? SOUNDS[s](seen(e.t), { gain: e.gain ?? 1, pan: e.pan ?? 0, note: e.note, length: e.length, wet: .25 }) : missing.add(s);
if (missing.size) console.log(`LOOK  not known: ${[...missing].join(', ')}. Use one of: ${Object.keys(SOUNDS).join(', ')}, or write it in sounds.mjs in the film folder.`);

// A small music box: a chord spread over each bar, a soft bass, and a tune picked from the chord. The seed fixes the tune.
if (plan.music) {
  const M = { bpm: 96, from: 0, to: plan.duration - 1, chords: ['C', 'Am', 'F', 'G'], level: 1, rests: [], ...plan.music }, beat = 60 / M.bpm, base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const quiet = t => t >= M.to || M.rests.some(([a, b]) => t >= a && t < b);
  for (let i = 0, t = M.from; t < M.to; i++, t = M.from + i * beat / 2) {
    if (quiet(t)) continue;
    const c = M.chords[Math.floor(i / 8) % M.chords.length], root = base[c[0]] + (c[1] === '#' ? 1 : c[1] === 'b' ? -1 : 0), three = /m/.test(c) ? [0, 3, 7] : [0, 4, 7], k = i % 8, late = (rnd() - .5) * .012, g = M.level;
    if (k % 4 === 0) put(t, beat * 2.2, a => (sin(TAU * hz(36 + root) * a) + .3 * sin(TAU * hz(48 + root) * a)) * exp(-a * 2.2) * Math.min(1, a / .01), { gain: .34 * g, wet: .1 });
    put(t + late, 1.6, a => bell(hz(60 + root + three[[0, 1, 2, 1, 0, 2, 1, 2][k]]), 3.4)(a), { gain: .13 * g, pan: -.25, wet: .4 });
    if (k === 0 || k === 3 || k === 6 || rnd() < .22) put(t + late, 2.2, a => bell(hz(72 + root + three[Math.floor(rnd() * 3)] % 12 + (k === 6 ? 12 : 0)), 2.8)(a), { gain: .2 * g, pan: .2, wet: .5 });
  }
}
// A small room, then level: about -14 LUFS for most films, never above -1.4 dB.
for (const [w, o] of [[WL, L], [WR, R]]) for (const [d, g] of o === L ? [[.031, .6], [.067, .45], [.113, .34], [.171, .25], [.257, .17], [.383, .1]] : [[.037, .6], [.073, .45], [.127, .34], [.181, .25], [.271, .17], [.401, .1]]) { const k = Math.round(d * SR); for (let i = k; i < N; i++) o[i] += w[i - k] * g; }
let sum = 0; const blocks = []; for (let i = 0; i < N; i++) { sum += L[i] ** 2 + R[i] ** 2; if ((i + 1) % 19200 === 0) { blocks.push(sum / 19200); sum = 0; } }
const top = Math.max(...blocks), loud = blocks.filter(b => b > top / 100), rms = Math.sqrt(loud.reduce((a, b) => a + b, 0) / loud.length || 1), gain = .2 / rms, CEIL = .85, out = Buffer.alloc(44 + N * 4);
const soft = v => { const a = Math.abs(v); return a < .6 ? v : Math.sign(v) * (.6 + (CEIL - .6) * Math.tanh((a - .6) / (CEIL - .6))); };
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { const f = Math.min(1, (N - i) / (SR * .35)); out.writeInt16LE(Math.round(soft(L[i] * gain) * f * 32767), 44 + i * 4); out.writeInt16LE(Math.round(soft(R[i] * gain) * f * 32767), 46 + i * 4); }
mkdirSync(path.join(dir, 'out'), { recursive: true }); const file = path.join(dir, 'out', 'sound.wav'); writeFileSync(file, out); console.log(file);

#!/usr/bin/env node
// Look for the faults that are easy to miss when you only play the film.
//   node check.mjs <film folder> --plan      the timetable only, before you draw anything
//   node check.mjs <film folder> [--draft]   timetable, broken pictures, last second, sound, and a contact sheet
//   node check.mjs <film folder> [--draft] --from 5 --to 8   only a close look: 6 pictures a second -> out/part.jpg
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';

const readPlan = f => { try { return JSON.parse(readFileSync(f, 'utf8').replace(/^\uFEFF/, '')); } catch (e) { console.error(`events.json could not be read: ${e.message}`); process.exit(1); } };
const args = process.argv.slice(2), num = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : Number(args[i + 1]); }, dir = path.resolve(args[0] && !args[0].startsWith('--') ? args[0] : '.');
const plan = readPlan(path.join(dir, 'events.json')), D = plan.duration, s = t => t.toFixed(2) + 's';
let faults = 0; const say = (ok, m) => { if (!ok) faults++; console.log((ok ? 'ok    ' : 'LOOK  ') + m); };

if (args.includes('--from') || args.includes('--to')) closeLook();

// 1. The timetable
const ev = [...plan.events].sort((a, b) => a.t - b.t), body = ev.filter(e => e.t < D - 1);
const gaps = [0, ...body.map(e => e.t), D - 1].map((t, i, a) => [t, a[i + 1] - t]).slice(0, -1).sort((a, b) => b[1] - a[1]);
say(gaps[0][1] <= 3, `longest wait with nothing new: ${gaps[0][1].toFixed(2)}s, from ${s(gaps[0][0])} (3s or less)`);
say(ev.some(e => e.t > 0 && e.t <= 3), 'something happens in the first 3 seconds');
const big = ev.filter(e => e.big); say(big.length === 1, `one big moment (found ${big.length})`);
if (big.length === 1) { const k = big[0].t / D; say(k >= .55 && k <= .82, `the big moment is at ${Math.round(k * 100)}% of the film (60 to 80% works well)`); }
say(!ev.some(e => e.t > D - 1), 'the last second is left alone');
if (args.includes('--plan')) end();

// 2. The pictures
const file = path.join(dir, 'out', args.includes('--draft') ? 'draft.mp4' : 'film.mp4');
if (!existsSync(file)) { console.log(`LOOK  ${file} is not there. Render it first.`); process.exit(1); }
const ff = (a, big) => spawnSync('ffmpeg', ['-nostdin', '-hide_banner', ...a], { encoding: big ? 'buffer' : 'utf8', maxBuffer: 2 ** 30 });
const W = 96, H = 96, S = W * H, F = 12, raw = ff(['-v', 'error', '-i', file, '-vf', `fps=${F},scale=${W}:${H}:flags=area,format=gray`, '-f', 'rawvideo', '-'], true).stdout, n = Math.floor(raw.length / S);
// How much two pictures differ: over the whole picture, and in the 8x8 block that differs most.
const diff = (a, b) => { const c = new Float64Array(64); let sum = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const d = Math.abs(raw[a * S + y * W + x] - raw[b * S + y * W + x]); sum += d; c[(y / 12 | 0) * 8 + (x / 12 | 0)] += d; } return { all: sum / S, c: c.map(v => v / 144) }; };
const d1 = Array.from({ length: n - 1 }, (_, i) => diff(i, i + 1)), odd = [], jump = [];
for (let i = 1; i < n - 1; i++) {
  const two = diff(i - 1, i + 1); let worst = 0; // unlike both neighbours, while the neighbours are alike
  for (let k = 0; k < 64; k++) worst = Math.max(worst, Math.min(d1[i - 1].c[k], d1[i].c[k]) - 1.3 * two.c[k]);
  if (worst > 16) odd.push([i / F, worst]);
}
for (let i = 0; i < n - 1; i++) { const near = d1.slice(Math.max(0, i - 5), i + 6).map(d => d.all).sort((a, b) => a - b), m = near[near.length >> 1]; if (d1[i].all > 14 && d1[i].all > 5 * (m + .8)) jump.push([(i + 1) / F, d1[i].all]); }
const list = a => a.sort((x, y) => y[1] - x[1]).slice(0, 5).map(x => s(x[0])).join(', ');
say(!odd.length, odd.length ? `a single picture that differs from the ones around it: ${list(odd)}. See out/odd.jpg: before, that picture, after. Something fast is fine, a missing limb is not` : 'no single broken pictures found');
rmSync(path.join(dir, 'out', 'odd.jpg'), { force: true });
if (odd.length) { const pick = odd.slice(0, 5).flatMap(o => [-1, 0, 1].map(k => Math.round(o[0] * F) + k)); // one row for each moment
  ff(['-v', 'error', '-y', '-i', file, '-filter_complex', `[0]fps=${F},scale=480:-2,split=${pick.length}${pick.map((_, i) => `[s${i}]`).join('')};` + pick.map((p, i) => `[s${i}]select=eq(n\\,${p}),setpts=0[p${i}]`).join(';') + ';' + pick.map((_, i) => `[p${i}]`).join('') + `xstack=inputs=${pick.length}:layout=${pick.map((_, i) => `${['0', 'w0', 'w0+w0'][i % 3]}_${i < 3 ? 0 : Array(i / 3 | 0).fill('h0').join('+')}`).join('|')}`, '-frames:v', '1', '-q:v', '3', path.join(dir, 'out', 'odd.jpg')]); }
say(!jump.length, jump.length ? `the whole picture changes at once: ${list(jump)}. Right for a cut or a flash, wrong for a camera` : 'no sudden jumps found');
const last = Math.max(...d1.slice(-(F - 1)).map(d => Math.max(...d.c))); say(last < 1.5, `the last second ${last < 1.5 ? 'holds still' : 'is still moving. Fine for rain, fire or water. Wrong for the hero or the camera'}`);

// 3. The sound
const snd = ff(['-i', file, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr;
if (!/Audio:/.test(snd)) say(false, 'there is no sound'); else {
  const tail = snd.slice(snd.lastIndexOf('Summary:')), I = +(/I:\s+(-?[\d.]+)/.exec(tail) || [])[1], P = +(/Peak:\s+(-?[\d.]+)/.exec(tail) || [])[1];
  say(P <= -.5, `loudest point ${P} dB (-0.5 or lower)`); say(I > -20 && I < -11, `average loudness ${I} LUFS (about -14 suits the web)`);
}
// 4. The contact sheet
const sheet = path.join(dir, 'out', 'sheet.jpg'), cols = 6, tall = plan.height > plan.width, step = Math.max(.5, D / 48);
ff(['-v', 'error', '-y', '-i', file, '-vf', `fps=1/${step},scale=${tall ? 200 : 320}:-2,tile=${cols}x${Math.ceil(D / step / cols)}:padding=4:color=white`, '-frames:v', '1', '-q:v', '3', sheet]);
console.log(`\nNow look at ${sheet}\n${cols} across, one picture every ${step.toFixed(2)}s. No script can tell you whether the story is clear.`);
end();
function closeLook() {
  const a = Math.max(0, num('from', 0)), b = Math.min(D, num('to', D)), f = path.join(dir, 'out', args.includes('--draft') ? 'draft.mp4' : 'film.mp4'), o = path.join(dir, 'out', 'part.jpg');
  if (!existsSync(f)) { console.log(`LOOK  ${f} is not there. Render it first.`); process.exit(1); }
  if (!(b > a) || b - a > 12) { console.log('LOOK  Give a start and an end, at most 12 seconds apart: --from 5 --to 8'); process.exit(1); }
  const r = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-ss', String(a), '-t', String(b - a), '-i', f, '-vf', `fps=6,scale=${plan.height > plan.width ? 200 : 320}:-2,tile=6x${Math.ceil(b - a)}:padding=4:color=white`, '-frames:v', '1', '-q:v', '3', o], { encoding: 'utf8' });
  if (r.status) { console.error(r.stderr); process.exit(1); }
  console.log(`${o}\nEach row is one second. The first row starts at ${s(a)}.`); process.exit(0);
}
function end() { console.log(faults ? `\n${faults} to look at.` : '\nNothing to look at.'); process.exit(0); }

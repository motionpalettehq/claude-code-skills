#!/usr/bin/env node
// Draw the film in a real browser and join it with ffmpeg. No npm packages.
//   node render.mjs <film folder> --still 3.2       one picture        -> out/still_3.20.png (several: --still 0.5,3.2,8)
//   node render.mjs <film folder> --play            prints an address where the film plays in your browser, without sound
//   node render.mjs <film folder> --draft           small and quick    -> out/draft.mp4
//   node render.mjs <film folder>                   full quality       -> out/film.mp4
// Needs Node 22+, ffmpeg, and Chrome, Edge or Chromium (set CHROME=/path if it is not found).
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { freemem, tmpdir } from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2), opt = n => { const i = args.indexOf('--' + n); return i < 0 ? null : args[i + 1] ?? ''; };
const dir = path.resolve(args[0] && !args[0].startsWith('--') ? args[0] : '.'), out = path.join(dir, 'out');
const still = opt('still'), draft = args.includes('--draft'), stop = m => { console.error(m); process.exit(1); };
if (!existsSync(path.join(dir, 'index.html'))) stop(`No index.html in ${dir}. Copy the starter folder first.`);
if (typeof WebSocket === 'undefined') stop('This needs Node 22 or newer.');
if (still === null && spawnSync('ffmpeg', ['-version']).error) stop('ffmpeg is not installed, or not on the PATH.');

const chrome = [process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium'].find(p => p && existsSync(p));
if (!chrome) stop('Chrome, Edge or Chromium was not found. Set CHROME to its full path.');

// The page is served to this computer only.
const type = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const f = path.normalize(path.join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)));
  if (!f.startsWith(dir + path.sep) || !existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': type[path.extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f));
});
await new Promise(k => server.listen(0, '127.0.0.1', k));
const base = `http://127.0.0.1:${server.address().port}/index.html?render=1`;

if (args.includes('--play')) { console.log(`${base.replace('?render=1', '')}\nPress Ctrl+C to stop.`); await new Promise(() => {}); }

const home = mkdtempSync(path.join(tmpdir(), 'film-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${home}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
const close = () => { proc.kill(); server.close(); setTimeout(() => { try { rmSync(home, { recursive: true, force: true }); } catch {} process.exit(process.exitCode ?? 0); }, 400); };

for (const k of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(k, close);

async function tab(port) {
  const info = await (await fetch(`http://127.0.0.1:${port}/json/new?${encodeURIComponent(base)}`, { method: 'PUT' })).json();
  const ws = new WebSocket(info.webSocketDebuggerUrl), wait = new Map(); let id = 0;
  await new Promise((k, x) => { ws.onopen = k; ws.onerror = x; });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
  const run = async code => {
    const m = await new Promise((k, x) => { const late = setTimeout(() => x(new Error('No answer from the browser for 3 minutes. Either the computer is short of memory (close other programs), or one picture is too heavy (store the heavy parts with once()).')), 180000); wait.set(++id, v => { clearTimeout(late); k(v); }); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: code, awaitPromise: true, returnByValue: true } })); });
    const bad = m.error || m.result.exceptionDetails;
    if (bad) throw new Error(bad.exception?.description || bad.message || bad.text);
    return m.result.result.value;
  };
  for (let i = 0; !(await run('!!window.filmReady')); i++) { if (i > 100) throw new Error('The film did not load: ' + (await run('window.filmError||"open index.html and read the console"'))); await new Promise(k => setTimeout(k, 100)); }
  await run('window.filmReady');
  return run;
}

try {
  let port; for (let i = 0; i < 100 && !port; i++) { await new Promise(k => setTimeout(k, 100)); try { port = readFileSync(path.join(home, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  if (!port) throw new Error('The browser did not start.');
  mkdirSync(out, { recursive: true });
  const first = await tab(port), film = JSON.parse(await first('JSON.stringify({w:film.width,h:film.height,fps:film.fps,dps:film.drawings,d:film.duration})'));
  const shot = async (run, t, scale = 1) => Buffer.from((await run(`filmShot(${t},${scale})`)).split(',')[1], 'base64');

  if (still !== null) {
    const at = still.split(',').map(Number); if (!still || at.some(t => !(t >= 0 && t < film.d))) throw new Error(`--still needs times from 0 to ${film.d}, such as --still 3.2 or --still 0.5,3.2,8`);
    for (const t of at) { const f = path.join(out, `still_${t.toFixed(2)}.png`); writeFileSync(f, await shot(first, t)); console.log(f); }
  } else {
    const n = Math.round(film.d * film.dps), scale = draft ? 0.5 : 1, frames = path.join(out, draft ? 'draft_frames' : 'frames');
    rmSync(frames, { recursive: true, force: true }); mkdirSync(frames, { recursive: true });
    const name = i => path.join(frames, String(i).padStart(5, '0') + '.png'), start = Date.now(); let next = 0;
    const more = process.platform === 'darwin' || freemem() > 6e9 ? [1, 2] : freemem() > 3e9 ? [1] : []; // fewer pages side by side when memory is short
    const tabs = [first, ...await Promise.all(more.map(() => tab(port)))];
    await Promise.all(tabs.map(async run => { while (next < n) { const i = next++; writeFileSync(name(i), await shot(run, i / film.dps, scale)); if (i && i % (film.dps * 5) === 0) console.log(`${i / film.dps}s drawn`); } }));
    // The same moment must give the same picture, whatever was drawn before it.
    const same = []; for (const k of [.83, .11, .57, .34]) { const i = Math.floor(n * k), old = readFileSync(name(i)).toString('base64'); if (await tabs[i % tabs.length](`filmDiffers(${JSON.stringify(old)},${i / film.dps},${scale})`) > 60) same.push((i / film.dps).toFixed(2) + 's'); }
    console.log(same.length ? `WARNING: drawn twice, came out different at ${same.join(', ')}. Something depends on the frame before it, or on Math.random().` : 'Drawn twice in a different order: same pictures.');
    const wav = path.join(out, 'sound.wav'), sound = existsSync(wav), file = path.join(out, draft ? 'draft.mp4' : 'film.mp4');
    const a = ['-nostdin', '-v', 'error', '-y', '-framerate', String(film.dps), '-i', path.join(frames, '%05d.png'), ...(sound ? ['-i', wav] : []),
      '-r', String(film.fps), '-t', String(film.d), '-c:v', 'libx264', '-crf', draft ? '26' : '15', '-preset', draft ? 'veryfast' : 'slow', '-pix_fmt', 'yuv420p',
      '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      ...(sound ? ['-c:a', 'aac', '-b:a', '256k'] : []), '-movflags', '+faststart', file];
    const r = spawnSync('ffmpeg', a, { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr);
    console.log(`${file}\n${n} drawings, ${film.w * scale}x${film.h * scale}, ${((Date.now() - start) / 1000).toFixed(0)}s to make, ${sound ? 'with sound' : 'NO SOUND yet: run sound.mjs, then render again'}`);
  }
} catch (e) { console.error(String(e.message || e)); process.exitCode = 1; }
close();

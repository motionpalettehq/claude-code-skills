// Finds common cheap-looking motion habits in HTML, CSS and JS.  node scan.mjs <file or folder>
// It only reads files. It changes nothing and sends nothing.
import fs from 'node:fs';
import path from 'node:path';

const target = process.argv[2];
if (!target || !fs.existsSync(target)) { console.error('Use: node scan.mjs <file or folder>'); process.exit(1); }
const EXT = /\.(html?|css|scss|js|mjs|jsx|ts|tsx|vue|svelte|astro)$/i, SKIP = /^(node_modules|dist|build|out|vendor|\..*)$/;
const files = [];
(function walk(p) {
  if (fs.statSync(p).isDirectory()) { for (const n of fs.readdirSync(p)) if (!SKIP.test(n)) walk(path.join(p, n)); }
  else if ((EXT.test(p) || p === target) && !/\.min\./.test(p) && fs.statSync(p).size < 2e6) files.push(p);
})(target);

const found = new Map();
let all = '';
const add = (id, title, f, line, text) => { if (!found.has(id)) found.set(id, { title, hits: [] }); found.get(id).hits.push(`${path.relative(fs.statSync(target).isDirectory() ? target : path.dirname(target), f)}:${line}  ${text.trim().replace(/\s+/g, ' ').slice(0, 90)}`); };

for (const f of files) {
  const raw = fs.readFileSync(f, 'utf8');
  // blank out comments, keep the line numbers
  const src = raw.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ' ')).replace(/(^|[\s;{}])\/\/[^\n]*/g, (m, a) => a + ' '.repeat(m.length - a.length));
  all += src + '\n';
  const lineOf = i => src.slice(0, i).split('\n').length;
  const each = (re, id, title, ok = () => true) => { for (const m of src.matchAll(re)) if (ok(m)) add(id, title, f, lineOf(m.index), m[0]); };

  // keyframes: name -> body
  const frames = {};
  for (const m of src.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}/g)) frames[m[1]] = { body: m[2], at: m.index, end: m.index + m[0].length };
  const inFrames = i => Object.values(frames).some(k => i > k.at && i < k.end);
  for (const [n, k] of Object.entries(frames)) {
    if (/opacity\s*:\s*0/.test(k.body) && /translate(Y|3d)?\([^)]*\d/.test(k.body)) add('fade', 'Fade-and-slide entrance (keep at most one per moment)', f, lineOf(k.at), '@keyframes ' + n);
    if (/(^|[;{\s])(width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\s*:/.test(k.body)) add('layout', 'Animates layout (use transform or clip-path)', f, lineOf(k.at), '@keyframes ' + n);
  }
  // a CSS rule that hides and shifts something, to be shown later
  each(/\{[^{}]*\}/g, 'fade', 'Fade-and-slide entrance (keep at most one per moment)', m => /opacity\s*:\s*0(?![.\d])/.test(m[0]) && /translate(Y|3d)?\(\s*[^)]*[1-9]|translate\s*:[^;}]*[1-9]/.test(m[0]) && !inFrames(m.index));
  // loops that never end
  for (const m of src.matchAll(/animation(?:-name)?\s*:\s*([^;}]*)/g)) {
    if (!/infinite/.test(m[1]) && !/infinite/.test(src.slice(m.index, src.indexOf('}', m.index)))) continue;
    const loops = m[1].split(',').filter(p => /infinite/.test(p)).join(',') || m[1];
    const name = Object.keys(frames).find(n => new RegExp(`(^|[\\s,])${n}([\\s,]|$)`).test(loops));
    const glow = name && /(box-shadow|text-shadow|filter)\s*:/.test(frames[name].body);
    add(glow ? 'glow' : 'loop', glow ? 'Glow that pulses forever' : 'Loop that never ends (keep one only if the page is about it)', f, lineOf(m.index), m[0]);
  }
  each(/(transition|animation)(-timing-function)?\s*:[^;}]*ease-in-out[^;}]*/g, 'ease', 'ease-in-out (things people touch should start at once)', m => !/infinite/.test(m[0]));
  each(/\bease\s*:\s*['"](easeInOut|ease-in-out|power\d\.inOut)['"]/g, 'ease', 'ease-in-out (things people touch should start at once)');
  each(/transition(-property)?\s*:\s*all\b[^;}]*|\btransition-all\b/g, 'all', 'transition: all (name the properties)');
  each(/transition(-property)?\s*:[^;}]*\b(width|height|top|left|right|bottom|margin|padding)\b[^;}]*/g, 'layout', 'Animates layout (use transform or clip-path)');
  each(/\.style\.(width|height|top|left|right|bottom|margin\w*)\s*=[^;\n]*/g, 'layout', 'Animates layout (use transform or clip-path)', () => /requestAnimationFrame|setInterval/.test(src));
  each(/setTimeout\s*\([^\n]*,\s*\w+\s*\*\s*\d+\s*\)/g, 'stagger', 'One-by-one entrance (show them together, or not at all)');
  each(/setInterval\s*\([^\n]*/g, 'timer', 'Timer (if it drives motion, work the picture out from the time instead)');
  // a value nudged by a fixed amount inside a frame callback
  for (const m of src.matchAll(/requestAnimationFrame\(\s*(\w+)\s*\)/g)) {
    const d = src.search(new RegExp(`function\\s+${m[1]}\\s*\\(|\\b${m[1]}\\s*=\\s*(async\\s*)?(\\(|\\w+\\s*=>|function)`));
    if (d < 0) continue;
    const hit = src.slice(d, Math.max(d + 200, m.index)).match(/\b[\w.]+\s*[+-]=\s*\d*\.?\d+\s*[;,)\n]/);
    if (hit) { add('step', 'Adds a fixed bit each frame (work the picture out from the time instead)', f, lineOf(d + hit.index), hit[0]); break; }
  }
  each(/\b(animate-(pulse|bounce|ping))\b/g, 'loop', 'Loop that never ends (keep one only if the page is about it)');
  each(/initial=\{\{[^}]*opacity:\s*0[^}]*\by:\s*-?\d+[^}]*\}\}/g, 'fade', 'Fade-and-slide entrance (keep at most one per moment)');
}

const moves = /@keyframes|transition\s*:|\.animate\(|requestAnimationFrame|setInterval|framer-motion|gsap/.test(all);
const missing = [];
if (moves && !/prefers-reduced-motion|useReducedMotion|motion-reduce:/.test(all)) missing.push('Nothing handles prefers-reduced-motion');
if (/toLocaleString|Intl\.NumberFormat|countUp|count-up/i.test(all) && !/tabular-nums|["']tnum["']/.test(all)) missing.push('Numbers are formatted by script, but tabular-nums is never used');

console.log(`Read ${files.length} file${files.length === 1 ? '' : 's'}.`);
if (!found.size && !missing.length) console.log(moves ? 'Nothing on this list was found. Still look at the page: this script only reads code.' : 'No motion found.');
for (const { title, hits } of found.values()) {
  console.log(`\n${title}  (${hits.length})`);
  for (const h of hits.slice(0, 8)) console.log('  ' + h);
  if (hits.length > 8) console.log(`  … and ${hits.length - 8} more`);
}
if (missing.length) console.log('\nMissing\n' + missing.map(m => '  ' + m).join('\n'));

// Prints a spring as one CSS value: duration and linear() curve.  node spring.mjs <stiffness> <damping>
// Use it as it is:  transition: translate <value>;   or   animation: arrive <value>;
const [k, c] = process.argv.slice(2).map(Number);
if (!(k > 0 && c > 0)) { console.error('Use: node spring.mjs <stiffness> <damping>   e.g. 240 28'); process.exit(1); }
const w = Math.sqrt(k), z = c / (2 * w); // mass is 1
function at(t) {
  if (Math.abs(z - 1) < 1e-4) return 1 - Math.exp(-w * t) * (1 + w * t);
  if (z < 1) { const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + (z * w / d) * Math.sin(d * t)); }
  const s = w * Math.sqrt(z * z - 1), a = -z * w + s, b = -z * w - s;
  return 1 + (b * Math.exp(a * t) - a * Math.exp(b * t)) / (a - b);
}
let end = 0; // the last time it is more than 0.4% away from its mark
for (let t = 0; t < 6; t += 0.005) if (Math.abs(at(t) - 1) > 0.004) end = t;
const n = 28, pts = [];
for (let i = 0; i <= n; i++) pts.push(i === n ? 1 : +at(end * i / n).toFixed(4));
console.log(`${Math.round(end * 1000)}ms linear(${pts.join(', ')})`);
console.log(`/* overshoot: ${((Math.max(...pts) - 1) * 100).toFixed(1)}% */`);

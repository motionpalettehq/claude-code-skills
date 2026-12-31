// Small tools for drawing by time. Everything here gives the same answer for the same input.
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
// How far time t has travelled from a to b, as 0..1.
const span = (t, a, b) => clamp((t - a) / (b - a));
const ease = {
  inOut: k => k * k * (3 - 2 * k),
  out: k => 1 - (1 - k) ** 3,
  in: k => k ** 3,
  back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,          // goes a little past, then settles
};
// A spring from 0 to 1, s seconds after it was let go. Fast start, soft wobble, comes to rest.
const spring = (s, speed = 13, calm = 5) => s <= 0 ? 0 : 1 - Math.exp(-calm * s) * Math.cos(speed * s);
// A bump: 0, up to 1, back to 0. Good for a blink, a jump or a hit.
const bump = (t, at, len) => { const k = (t - at) / len; return k <= 0 || k >= 1 ? 0 : Math.sin(Math.PI * k); };
// Values at times, with easing in between: keys(t, [0, 10], [1.2, 40, ease.back], ...)
const keys = (t, ...ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], (ks[i][2] || ease.inOut)(span(t, ks[i - 1][0], ks[i][0]))); return ks[ks.length - 1][1]; };
// A fixed "random" number for a number: use this and never Math.random().
const rand = (n, salt = 0) => { let x = Math.imul((n | 0) + 1, 374761393) ^ Math.imul((salt | 0) + 1, 668265263); x = Math.imul(x ^ x >>> 13, 1274126177); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
// Hand-drawn shake: changes with every drawing, stays within amount pixels. hold = true stops it.
const shake = (t, id = 0, amount = 1, hold = false) => { const d = hold ? 0 : Math.floor(t * 12 + 1e-6) % 4; return [(rand(d, id) - .5) * 2 * amount, (rand(d, id + 50) - .5) * 2 * amount]; };

// Draw around a point with squash (above 1 is wide and low, below 1 is tall and thin). The volume stays the same.
function at(g, x, y, { turn = 0, scale = 1, squash = 1, flip = false } = {}, draw) { g.save(); g.translate(x, y); g.rotate(turn); g.scale(scale * squash * (flip ? -1 : 1), scale / squash); draw(g); g.restore(); }
// Fill a path, then ink it. d is an SVG path string or a Path2D.
function shape(g, d, fill, ink, width = 3) { const p = typeof d === 'string' ? new Path2D(d) : d; if (fill) { g.fillStyle = fill; g.fill(p); } if (ink) { g.strokeStyle = ink; g.lineWidth = width; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } return p; }
// Paint only inside a path: shadows, stripes, highlights.
function inside(g, d, draw) { g.save(); g.clip(typeof d === 'string' ? new Path2D(d) : d); draw(g); g.restore(); }
// A line through points, smoothed.
function through(pts) { const p = new Path2D(); p.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) p.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); p.lineTo(...pts[pts.length - 1]); return p; }
const fade = (g, x0, y0, x1, y1, ...stops) => { const f = g.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => f.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return f; };
// A four-point sparkle.
function sparkle(g, x, y, r, color) { g.fillStyle = color; g.beginPath(); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 - TAU / 4, b = a + TAU / 8; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(b) * r * .2, y + Math.sin(b) * r * .2); } g.fill(); }
// Draw something heavy once and reuse it: a pattern, a town, a texture.
function once(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); return c; }
// Fine paper grain over the whole picture. Keep the amount low.
const grain = (w, h) => once(w, h, g => { const d = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = rand(i, 9) < .5 ? 0 : 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = rand(i, 10) * 14; } g.putImageData(d, 0, 0); });

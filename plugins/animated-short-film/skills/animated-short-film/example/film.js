// A loose thread. Everything on screen comes from t and from the times in events.json.
const INK = '#2b1b52', LINE = 3.2, WHITE = '#fffaf7', MINT = '#a9e6cf', PINK = '#ff9fbd', LILAC = '#cdb8f5', SUN = '#ffd35c', YARN = '#b7a2ff';
const ROOF = 912, SKY = 830;                       // where the cat stands, where the sky ends
const film = { setup, draw };
const sharp = (w, h, f) => once(w * 1.5, h * 1.5, g => { g.scale(1.5, 1.5); f(g); }); // drawn larger, for the close-up at the start
let E, knit, townDay, townNight, roof, paper, rows, beads;

function setup(events) {
  E = events; paper = grain(1920, 1080); townDay = sharp(1920, 420, g => town(g, false)); townNight = sharp(1920, 420, g => town(g, true)); roof = sharp(1920, 220, drawRoof);
  rows = ['row1', 'row2', 'row3', 'row4', 'row5', 'row6'].map((k, i, a) => ({ from: E[k], to: a[i + 1] ? E[a[i + 1]] : E.sit, right: i % 2 === 1 }));
  knit = sharp(1920, SKY, g => {                    // the night, one V at a time
    g.fillStyle = fade(g, 0, 0, 0, SKY, '#30257a', '#4a3c9e', '#8570d0'); g.fillRect(0, 0, 1920, SKY);
    for (let r = 0; r * 26 < SKY; r++) for (let c = 0; c * 34 < 1920; c++) for (const s of [-1, 1]) at(g, c * 34 + 17 + s * 7.5, r * 26 + 13, { turn: s * -.5 }, g => {
      g.fillStyle = `rgba(255,255,255,${.05 + rand(r * 60 + c, s) * .1})`; g.strokeStyle = 'rgba(32,20,84,.38)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, 7.2, 17, 0, 0, TAU); g.fill(); g.stroke();
    });
    for (let i = 0; i < 260; i++) sparkle(g, rand(i, 1) * 1920, rand(i, 2) * SKY, 2 + rand(i, 3) * 5, i % 3 ? 'rgba(255,255,255,.75)' : 'rgba(255,214,240,.85)');
  });
  beads = Array.from({ length: 44 }, (_, i) => { const b = { x: 60 + ((i * 397) % 1800), y: 40 + rand(i, 5) * 690, r: 11 + rand(i, 6) * 15, front: i % 7 === 0 }; for (b.off = E.row1; b.off < E.sit && edge(b.x, b.off) > b.y; b.off += 1 / 24); return b; });
}

// ---- the night coming undone
const undoing = r => t => lerp(-260, 2180, r.right ? 1 - ease.inOut(span(t, r.from, r.to)) : ease.inOut(span(t, r.from, r.to)));
function edge(x, t) { let up = 0; for (const r of rows) up += 146 * ease.inOut(clamp((undoing(r)(t) - x) / 300 * (r.right ? -1 : 1) + .5)); return SKY - up; }
function tip(t) { const r = rows.find(r => t < r.to) || rows[5], x = clamp(undoing(r)(t), 30, 1890); return [x, Math.max(-20, edge(x, t))]; }
const wool = (g, p, w = 11) => { shape(g, p, null, INK, w + 5); shape(g, p, null, YARN, w); g.setLineDash([3, 9]); shape(g, p, null, 'rgba(255,255,255,.35)', 2.5); g.setLineDash([]); };

function night(g, t) {
  if (t >= E.sit) return;
  const p = new Path2D(); p.moveTo(-60, -5); p.lineTo(1980, -5);
  for (let x = 1980; x >= -40; x -= 34) { const y = edge(x - 17, t); p.quadraticCurveTo(x, y + (t > E.row1 ? 16 : 0), x - 17, y); p.lineTo(x - 34, edge(x - 34, t)); }
  p.closePath(); g.save(); g.clip(p); g.drawImage(knit, 0, 0, 1920, SKY); g.restore();
  if (t > E.row1) { g.save(); g.beginPath(); g.rect(-10, 0, 1940, SKY - 2); g.clip(); shape(g, p, null, INK, LINE); g.restore(); }
}
function star(g, x, y, r, turn, light) { at(g, x, y, { turn }, g => { const p = new Path2D(); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 - TAU / 4, q = i % 2 ? r * .55 : r; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } p.closePath(); g.shadowColor = '#ffe9a0'; g.shadowBlur = light * 18; shape(g, p, '#ffe07a', INK, 5); g.shadowBlur = 0; shape(g, p, '#ffe07a', null); g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(-r * .2, -r * .2, r * .22, 0, TAU); g.fill(); }); }
function bead(g, b, i, t, front) {
  const s = t - b.off; if (b.front !== front && s > 0) return; if (front && s <= 0) return;
  if (s <= 0) { const [a, c] = shake(t, i, .8); return star(g, b.x + a, b.y + c, b.r * (1 + .12 * Math.sin(t * 5 + i)), rand(i, 8) - .5, 1); }
  let y = b.y + 1500 * s * s, turn = s * (3 + rand(i, 4) * 5); const x = b.x + (rand(i, 7) - .5) * 160 * Math.min(s, 1), land = ROOF - 6 - b.r * .7;
  if (front) { const fall = Math.sqrt(Math.max(0, land - b.y) / 1500); if (s > fall) { const k = s - fall, hop = .42; y = land - (k < hop ? 120 * Math.sin(Math.PI * k / hop) : k < hop * 1.6 ? 32 * Math.sin(Math.PI * (k - hop) / (hop * .6)) : 0); turn = fall * 6 + Math.min(k, .67) * 4; } const j = t - E.rise; y -= 46 * bump(j, .05, .4); }
  if (y < 1100) star(g, x, y, b.r, turn, 0);
}

// ---- the morning and the sun
function cloud(g, x, y, s) { at(g, x, y, { scale: s }, g => shape(g, 'M-150 40C-190 40-190-14-146-16C-150-66-84-84-58-52C-34-104 52-100 62-44C104-70 156-34 134 2C172 6 168 40 138 40Z', 'rgba(255,255,255,.94)', INK, LINE / s)); }
function morning(g, t) {
  g.fillStyle = fade(g, 0, 0, 0, SKY, '#7cc4f2', '#c5dcfa', '#ffcbe0', '#ffe3ad'); g.fillRect(0, 0, 1920, 1080);
  const up = spring(t - E.rise, 9, 5); g.save(); g.globalAlpha = .3 + .25 * clamp(up); g.fillStyle = '#fff3c4';
  for (let i = 0; i < 14; i++) at(g, 800, lerp(1000, 640, up), { turn: i * TAU / 14 + Math.min(t, 11) * .06 }, g => { g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -1700); g.lineTo(90, -1700); g.fill(); }); g.restore();
  const drift = Math.min(t, 11) * 9, blow = 260 * ease.inOut(span(t, E.yawn + .2, E.yawn + 1.3));
  cloud(g, 250 + drift - blow * .4, 190, 1); cloud(g, 1500 + drift + blow, 170, 1.25); cloud(g, 1720 + drift + blow, 480, .8); cloud(g, 90 + drift - blow * .3, 520, .72);
}
function sun(g, t) {
  const up = spring(t - E.rise, 9, 5), rest = ease.inOut(span(t, E.paws - .1, E.sleep + .3)), breath = t < 11 ? Math.sin(t * 2.2) * 5 : Math.sin(24.2) * 5;
  const yawn = ease.inOut(span(t, E.yawn, E.yawn + .3)) * (1 - ease.inOut(span(t, E.yawn + .72, E.yawn + 1))), y = lerp(1046, 585, up) - yawn * 62 + rest * 14 + breath;
  const open = clamp(span(t, E.rise + .1, E.rise + .28)) * (1 - ease.inOut(span(t, E.sleep, E.sleep + .3))) * (1 - bump(t, E.rise + .5, .17)) * (1 - yawn), [a, b] = shake(t, 3, 1.2, t > 11);
  at(g, 800 + a, y + b, { squash: 1 + .05 * bump(t, E.rise + .25, .35) - .035 * yawn }, g => {
    for (const s of [-1, 1]) { const pop = spring(t - (s < 0 ? E.ear1 : E.ear2), 16, 7); if (pop > 0) at(g, s * 318, -270, { flip: s > 0, scale: Math.max(.01, pop), turn: s * .1 * bump(t, E.yawn, 1) }, g => { shape(g, 'M-112 60C-120-60-96-196-62-214C-30-216 74-130 120-54Z', '#ffbd52', INK, 5); shape(g, 'M-72 20C-76-60-66-130-50-144C-24-140 30-90 58-50Z', PINK, null); }); }
    const head = new Path2D('M-505 90C-520-150-400-330-200-386C-80-414 80-414 200-386C400-330 520-150 505 90C490 330 280 440 0 440C-280 440-490 330-505 90Z');
    shape(g, head, fade(g, 0, -400, 0, 400, '#ffdf6e', '#ffc255', '#ff9a72'), null);
    inside(g, head, g => {
      for (const [d] of [['M-40-430C-52-330-34-262-20-236C2-262 2-350 4-430Z'], ['M-170-430C-160-330-128-286-104-268C-96-300-104-360-108-430Z'], ['M110-430C104-360 98-300 108-268C132-286 164-330 176-430Z'], ['M-560-40C-460-46-410-26-388-4C-420 12-480 14-560 16Z'], ['M-560 80C-470 74-414 88-392 108C-424 124-480 130-560 132Z'], ['M560-40C460-46 410-26 388-4C420 12 480 14 560 16Z'], ['M560 80C470 74 414 88 392 108C424 124 480 130 560 132Z']]) shape(g, d, '#ff9c4d', null);
      g.fillStyle = 'rgba(255,250,235,.92)'; g.beginPath(); g.ellipse(0, 150, 215, 150, 0, 0, TAU); g.fill();
      for (let i = 0; i < 70; i++) { const q = i * 2.4, r = 250 + rand(i, 12) * 240, w = Math.sin(t * 6 + i * 1.7); if (w > 0 && t < 11 || rand(i, 13) > .6) sparkle(g, Math.cos(q) * r, Math.sin(q) * r * .84 - 20, 6 + rand(i, 14) * 13, 'rgba(255,255,255,.85)'); }
    });
    shape(g, head, null, INK, 5.5);
    g.fillStyle = 'rgba(255,120,150,.5)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 296, 74, 62, 36, 0, 0, TAU); g.fill(); }
    const lookX = 13 * ease.out(span(t, E.rise + .35, E.rise + .55)), wide = 1 + .14 * bump(t, E.rise + .12, .5);
    for (const s of [-1, 1]) {
      if (open > .12) { g.save(); g.translate(s * 186 + lookX * 1.1, -28 + lookX * .5); g.scale(wide, wide * open); g.fillStyle = INK; g.beginPath(); g.ellipse(0, 0, 44, 56, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-10 + lookX * 1.6, -18, 14, 17, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(12 + lookX, 20, 6, 0, TAU); g.fill(); g.restore(); }
      else shape(g, yawn > .3 ? `M${s * 186 - 50}-6Q${s * 186}-54 ${s * 186 + 50}-6` : `M${s * 186 - 52}-34Q${s * 186} 14 ${s * 186 + 52}-34`, null, INK, 11);
      for (const k of [0, 1, 2]) shape(g, `M${s * 214} ${96 + k * 30}Q${s * 340} ${80 + k * 34} ${s * 440} ${74 + k * 46}`, null, INK, 4);
    }
    if (yawn > .08) { const h = 128 * yawn, m = new Path2D(`M${-92 * yawn - 16} 108C-60 88 60 88 ${92 * yawn + 16} 108C${108 * yawn} ${120 + h} 60 ${130 + h * 1.2} 0 ${130 + h * 1.2}C-60 ${130 + h * 1.2} ${-108 * yawn} ${120 + h} ${-92 * yawn - 16} 108Z`); shape(g, m, '#8e2f63', null); inside(g, m, g => { g.fillStyle = '#ff8fab'; g.beginPath(); g.ellipse(0, 150 + h, 74, 52 * yawn + 8, 0, 0, TAU); g.fill(); for (const s of [-1, 1]) shape(g, `M${s * 62} 90L${s * 50} ${96 + 34 * yawn}L${s * 34} 88Z`, '#fff', INK, 3); }); shape(g, m, null, INK, 5.5); }
    else shape(g, 'M-58 104Q-30 142 0 106Q30 142 58 104', null, INK, 6.5);
    shape(g, 'M-30 62C-34 46 34 46 30 62C24 82 8 92 0 98C-8 92-24 82-30 62Z', '#ff7f9f', INK, 4.5);
  });
}
function paws(g, t) {
  const k = spring(t - E.paws, 15, 7); if (k <= 0) return;
  for (const s of [-1, 1]) at(g, 800 + s * 300, lerp(1090, 838, k), { squash: 1 + .1 * bump(t, E.paws + .1, .22) }, g => { shape(g, 'M-128 170C-140 40-132-62 0-64C132-62 140 40 128 170Z', '#ffcf62', INK, 5.5); shape(g, 'M-44-20L-42-54M44-20L42-54', null, INK, 5.5); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(-62, -22, 22, 11, -.5, 0, TAU); g.fill(); });
}

// ---- the town and the roof
function town(g, dark) {
  const walls = dark ? ['#6f5fb4', '#7d69bf', '#5f56a6', '#8a70bd'] : ['#ffe3ee', '#d9ecff', '#fff3d3', '#d6f3e6'], tops = dark ? ['#4a3b91', '#55439c', '#3f3587'] : ['#ff9fb8', '#8fc7ee', '#b79ff0'];
  for (const [back, y0] of [[1, 120], [0, 200]]) for (let i = 0, x = -40 - back * 60; x < 1940; i++) {
    const n = i + back * 40, w = 104 + rand(n, 1) * 84, h = 90 + rand(n, 2) * 90 + (back ? 40 : 0), y = y0 + 110 - h * .55, c = tops[Math.floor(rand(n, 3) * 3)], r = 44 + rand(n, 4) * 34;
    shape(g, `M${x} 430V${y}H${x + w}V430Z`, walls[(n * 3 + (rand(n, 5) * 4 | 0)) % 4], INK, LINE);
    if (rand(n, 6) > .55) shape(g, `M${x + w * .68} ${y}V${y - r - 14}H${x + w * .84}V${y}Z`, walls[(n + 1) % 4], INK, LINE);
    shape(g, rand(n, 7) > .72 ? `M${x - 10} ${y}C${x} ${y - r * 1.5} ${x + w} ${y - r * 1.5} ${x + w + 10} ${y}Z` : `M${x - 12} ${y}L${x + w / 2} ${y - r}L${x + w + 12} ${y}Z`, c, INK, LINE);
    for (let k = 0; k < 2; k++) for (let m = 0; m < 2; m++) { const lit = dark && rand(n * 9 + k + m * 3, 8) > .5, wx = x + w * (.2 + k * .38), wy = y + 24 + m * 54; shape(g, `M${wx} ${wy}h${w * .22}v30h${-w * .22}Z`, dark ? (lit ? '#ffdf7e' : '#3a3080') : '#ffffff', INK, 2.4); }
    x += w + 8 + rand(n, 9) * 14;
  }
}
function drawRoof(g) {
  g.fillStyle = fade(g, 0, 0, 0, 220, '#ff8fb0', '#e56a9b'); g.fillRect(0, 22, 1920, 220);
  for (let r = 4; r >= 0; r--) for (let i = -1; i < 24; i++) { const x = i * 84 + (r % 2) * 42, y = 12 + r * 44; shape(g, `M${x} ${y}V${y + 34}C${x} ${y + 72} ${x + 84} ${y + 72} ${x + 84} ${y + 34}V${y}Z`, ['#ffa6c0', '#ff93b3', '#ffb6c6'][(i * 5 + r * 7 + 30) % 3], INK, LINE); shape(g, `M${x + 16} ${y + 22}V${y + 36}`, null, 'rgba(255,255,255,.6)', 4); }
  shape(g, 'M-10 0H1930V24H-10Z', '#ffd2df', INK, LINE);
}

// ---- the ball of night
function wound(t) { let k = 0; rows.forEach(r => k += span(t, r.from, r.to)); return k / 6; }
function ball(g, t) {
  const k = wound(t); if (k <= 0) return null; const r = 34 + 122 * Math.sqrt(k), x = 1600, sit = bump(t, E.hop + .42, .3), y = ROOF - r * (1 - .1 * sit);
  g.fillStyle = 'rgba(43,27,82,.22)'; g.beginPath(); g.ellipse(x, ROOF + 6, r * .9, 12, 0, 0, TAU); g.fill();
  at(g, x, y, { turn: k * 14, squash: 1 }, g => { const c = new Path2D(); c.arc(0, 0, r, 0, TAU); shape(g, c, fade(g, -r, -r, r, r, '#8d78dc', '#5b49b0', '#43358f'), null);
    inside(g, c, g => { for (let j = 0; j < 4; j++) { g.save(); g.rotate(j * 1.15 + .3); for (let i = -3; i <= 3; i++) shape(g, `M${-r * 1.1} ${i * r * .25 + r * .1}Q0 ${i * r * .25 - r * .42} ${r * 1.1} ${i * r * .25 + r * .1}`, null, j % 2 ? 'rgba(43,27,82,.5)' : 'rgba(200,185,255,.42)', 2.6); g.restore(); } for (let i = 0; i < 9; i++) sparkle(g, Math.cos(i * 2.4) * r * (.25 + .07 * i), Math.sin(i * 2.4) * r * (.25 + .07 * i), 8, '#ffe79a'); }); shape(g, c, null, INK, LINE + .6); });
  return [x, y, r];
}

// ---- the small cat. The origin is where it stands.
const limb = (g, p, w = 27, c = WHITE) => { shape(g, p, null, INK, w + LINE * 2); shape(g, p, null, c, w); };
function catHead(g, x, y, { turn = 0, eyes = 'dot', look = [0, 0], ears = 0, puff = 0 }) {
  at(g, x, y, { turn, scale: 1 + puff * .06 }, g => {
    const p = shape(g, `M-72 6C-80-26-72-46-64-58C-70-${84 + ears * 10}-62-${108 + ears * 14}-52-${108 + ears * 14}C-40-106-26-88-16-80C-4-83 8-83 20-80C30-90 46-108 57-106C68-102 68-80 64-58C76-42 82-14 74 10C62 44-58 46-72 6Z`, WHITE, null);
    inside(g, p, g => { shape(g, 'M22-120C24-60 40-30 90-34L96-130Z', LILAC, null); shape(g, 'M-58-66L-52-98L-34-78Z', PINK, null); shape(g, 'M40-80L56-96L58-66Z', '#a58ee0', null); });
    shape(g, p, null, INK, LINE + .5); g.fillStyle = 'rgba(255,130,165,.55)'; for (const s of [-48, 36]) { g.beginPath(); g.ellipse(s, 12, 12, 7.5, 0, 0, TAU); g.fill(); }
    for (const s of [-36, 20]) { if (eyes === 'shut') shape(g, `M${s - 10}-8Q${s} 4 ${s + 10}-8`, null, INK, 4); else if (eyes === 'try') shape(g, s < 0 ? `M${s - 9}-16L${s + 8}-7L${s - 9} 1` : `M${s + 9}-16L${s - 8}-7L${s + 9} 1`, null, INK, 4); else { const r = eyes === 'wow' ? 11.5 : 7.5; g.fillStyle = INK; g.beginPath(); g.ellipse(s + look[0] * 3, -8 + look[1] * 3, r, r * 1.15, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(s + look[0] * 4 - 2, -11 + look[1] * 4, r * .32, 0, TAU); g.fill(); } }
    shape(g, 'M-14 3L-2 3L-8 9Z', '#ff7f9f', INK, 2); if (eyes === 'wow') { g.fillStyle = '#8e2f63'; g.beginPath(); g.ellipse(-8, 21, 7, 9, 0, 0, TAU); g.fill(); } else shape(g, 'M-18 12Q-13 18-8 12Q-3 18 2 12', null, INK, 2.8);
    for (const k of [0, 1]) { shape(g, `M-62 ${6 + k * 10}L-92 ${2 + k * 14}`, null, INK, 2.2); shape(g, `M54 ${6 + k * 10}L86 ${2 + k * 14}`, null, INK, 2.2); }
  });
}
function smallCat(g, t, B) {
  const [sx, sy] = shake(t, 9, .9, t > 11);
  if (t > E.hop + .9 && B) return at(g, B[0] + sx, B[1] - B[2] + 14 + sy, { squash: 1 + .07 * bump(t, E.hop + .9, .25) + (t < 11 ? .015 * Math.sin(t * 3) : 0) }, g => { // asleep on the ball
    limb(g, through([[84, -18], [104, 26], [40, 34], [-30, 22]]), 24, LILAC); shape(g, 'M-96 6C-104-60-40-92 22-86C84-80 112-36 98 4C70 26-74 28-96 6Z', WHITE, INK, LINE + .5); shape(g, 'M20-85C44-60 72-52 96-46C88-68 60-84 20-85Z', LILAC, null);
    limb(g, through([[92, -6], [70, 28], [10, 26], [-34, 14]]), 22, LILAC); shape(g, 'M-84-14C-60 12-20 14 12 2L16-16C-20-4-52-8-78-30Z', MINT, INK, LINE); catHead(g, -56, -34, { turn: -.16, eyes: 'shut' }); });
  const jump = E.rise + .08, hop = span(t, E.hop, E.hop + .45), lean = keys(t, [E.grab, 0], [E.lean + .2, .3, ease.out], [E.row1 - .02, .38], [E.row1 + .15, .2], [E.row6, .3], [E.sit, .5], [E.sit + .22, 0, ease.back]);
  const pull = t > E.row1 && t < E.sit, tug = pull ? Math.sin((t - E.row1) * (7 + 5 * wound(t))) : 0, air = 96 * bump(t, jump, .42), fright = bump(t, jump - .04, 1), press = -.13 * bump(t, jump, .3) + .2 * bump(t, jump + .42, .24) + .24 * bump(t, E.sit, .3) + .14 * bump(t, E.hop - .16, .18) - .1 * bump(t, E.hop, .4);
  let x = 1300 + (t > E.lean ? 22 * span(t, E.lean, E.row1) : 0), y = ROOF - air; if (hop > 0 && B) { x = lerp(x, B[0], ease.inOut(hop)); y = lerp(ROOF, B[1] - B[2] + 12, ease.inOut(hop)) - 150 * Math.sin(Math.PI * hop); }
  g.fillStyle = 'rgba(43,27,82,.2)'; if (!hop) { g.beginPath(); g.ellipse(x + 6, ROOF + 5, 92 - air * .3, 10, 0, 0, TAU); g.fill(); }
  const far = [threadEnd(t)[0] - x, threadEnd(t)[1] - y];
  at(g, x + sx, y + sy, { squash: 1 + press, turn: hop && hop < 1 ? -.12 : 0 }, g => {
    const sway = Math.sin(t * 3.4) * 20, up = fright * 60; limb(g, through([[52, -26], [112, -10 - up * .2], [142 + sway * .4, -60 - up], [128 + sway, -118 - up]]), 23 + fright * 16, LILAC);
    g.save(); g.beginPath(); g.rect(-300, -600, 600, 602); g.clip(); g.rotate(lean + tug * .05); // the roof hides anything below the feet
    const body = shape(g, 'M-58-4C-76-58-54-122-22-150L34-150C68-116 92-46 78-4C50 6-34 6-58-4Z', WHITE, null); inside(g, body, g => shape(g, 'M40-160C20-110 40-60 100-50L110-170Z', LILAC, null)); shape(g, body, null, INK, LINE + .5);
    g.restore();
    for (const s of [-34, 30]) shape(g, `M${s - 30} 0C${s - 34}-26 ${s + 26}-28 ${s + 26} 0Z`, WHITE, INK, LINE);
    const c = Math.cos(lean + tug * .05), n = Math.sin(lean + tug * .05), P = (a, b) => [a * c - b * n, a * n + b * c], sh = P(-20, -112), sh2 = P(16, -110);
    const hold = t >= E.grab && t < E.sit; let h1, h2;
    if (hold) { const w = pull ? (t - E.row1) * (2.2 + 1.8 * wound(t)) : 0, reach = k => { const q = k % 1, f = q < .7 ? 1 - ease.inOut(q / .7) : ease.inOut((q - .7) / .3); return [lerp(-34, -122, f), lerp(-92, -142, f) - (q > .7 ? 18 * Math.sin(Math.PI * (q - .7) / .3) : 0)]; }; const q = held(t); h1 = pull ? P(...reach(w)) : [q[0] - x, q[1] - y]; h2 = pull ? P(...reach(w + .5)) : [h1[0] - 8, h1[1] - 40]; }
    else if (t < E.grab) { const k = bump(t, E.tap - .12, .3) + ease.out(span(t, E.grab - .14, E.grab)); h1 = [lerp(-44, far[0], clamp(k)), lerp(-26, far[1], clamp(k))]; h2 = [-6, -24]; }
    else { const f = clamp(fright * 1.3); h1 = [lerp(-46, -112, f), lerp(-24, -170, f)]; h2 = [lerp(2, 96, f), lerp(-22, -168, f)]; }
    const a2 = through([sh2, [(sh2[0] + h2[0]) / 2 + 8, (sh2[1] + h2[1]) / 2 + 14], h2]), a1 = through([sh, [(sh[0] + h1[0]) / 2 - 4, (sh[1] + h1[1]) / 2 + 16], h1]); limb(g, a2);
    const nk = P(4, -150); g.save(); g.translate(...nk); g.rotate(lean); const wind = Math.max(fright, bump(t, E.yawn + .1, 1)); shape(g, `M30 4C60 ${10 - wind * 12} ${76 + wind * 26} ${40 - wind * 50} ${64 + wind * 48} ${66 - wind * 72}L${40 + wind * 50} ${62 - wind * 50}C${52 + wind * 10} 40 40 24 20 14Z`, '#7fd6b8', INK, LINE); shape(g, 'M-48-12C-30 6 30 6 52-10L50 12C28 28-30 28-46 10Z', MINT, INK, LINE); g.restore();
    const eyes = t > jump && t < E.yawn + .1 || t > E.row1 && t < E.row1 + .3 ? 'wow' : t > E.lean && t < E.row1 ? 'try' : bump(t, 1.05, .16) > .2 || bump(t, 9.3, .16) > .2 ? 'shut' : 'dot', H = P(-6, -186);
    catHead(g, H[0], H[1], { turn: lean * .5 + tug * .04 - (t < E.grab ? .1 : 0) - (t > E.sit && t < E.hop ? .14 : 0), eyes, puff: fright, ears: fright, look: t < E.lean ? [-1, -1.2] : [-1.2, -1] });
    limb(g, a1);
  });
}
// The end of the thread before the cat has it, and the line from the sky to the ball afterwards.
function threadEnd(t) { const drop = spring(t - E.drop, 11, 4), k = t - E.tap, swing = Math.sin(t * 2.6) * 16 + (k > 0 ? -90 * Math.exp(-k * 3.4) * Math.sin(k * 11) : 0) * (1 - span(t, E.grab - .2, E.grab)); return [1184 + swing, lerp(560, 768, drop)]; }
const taut = t => ease.out(span(t, E.lean, E.lean + .3)), held = t => lerp2(threadEnd(t), [1222, 772], taut(t)); // where the paws hold it
function threads(g, t, B) {
  if (t < E.row1) { if (t < E.drop) return; const pull = taut(t), q = ease.out(span(t, E.drop, E.drop + .15)); if (q <= 0) return; shape(g, 'M1098 430C1100 412 1142 412 1144 430C1140 446 1102 446 1098 430Z', '#241a63', INK, 3); wool(g, through([[1120, Math.max(0, SKY - 400)], lerp2([1136, 600], [1168, 600], pull), held(t)])); return; }
  if (t < E.sit) { const [x, y] = tip(t), w = Math.sin(t * 17) * 12, hand = [1206, 768]; wool(g, through([[x, y], [lerp(x, hand[0], .45), lerp(y, hand[1], .55) + 60 + w], hand, [1300, 806]])); } // it runs on under the paws
  if (B && t < E.sit + .25) { const s = span(t, E.sit, E.sit + .25); wool(g, through([[lerp(1300, 1500, s), 800 + 40 * s], [1400 + 60 * s, 880 + Math.sin(t * 20) * 6], [B[0] - B[2] * .7, B[1] - B[2] * .6]])); }
}
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

function draw(g, t) {
  const dark = 1 - ease.inOut(wound(t)), hit = t - E.rise, push = 1 + .045 * ease.inOut(span(t, E.row1, E.sit)) * (1 - ease.out(span(t, E.rise, E.rise + .5)));
  const near = 1 + .42 * (1 - ease.inOut(span(t, E.row1 - .1, E.row1 + 1))); // close to the cat first, then the whole sky
  g.translate(1235, 800); g.scale(near, near); g.translate(-1235, -800); g.translate(1100, 760); g.scale(push, push); g.translate(-1100, -760 + (hit > 0 ? 16 * Math.exp(-hit * 5) * Math.sin(hit * 38) : 0));
  morning(g, t); sun(g, t); night(g, t); beads.forEach((b, i) => bead(g, b, i, t, false));
  const jolt = hit > 0 ? -34 * Math.exp(-hit * 5) * Math.abs(Math.sin(hit * 10)) : 0; if (dark > 0) { g.globalAlpha = dark; g.fillStyle = '#54469f'; g.fillRect(-60, SKY - 34, 2040, 160); g.globalAlpha = 1; } g.drawImage(townDay, 0, 670 + jolt, 1920, 420); if (dark > 0) { g.globalAlpha = dark; g.drawImage(townNight, 0, 670 + jolt, 1920, 420); g.globalAlpha = 1; }
  paws(g, t); g.drawImage(roof, 0, ROOF, 1920, 220); if (dark > 0) { g.fillStyle = `rgba(62,44,140,${.46 * dark})`; g.fillRect(0, ROOF - 1, 1920, 220); }
  const B = ball(g, t); threads(g, t, B); smallCat(g, t, B); beads.forEach((b, i) => bead(g, b, i, t, true));
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(paper, 0, 0);
}
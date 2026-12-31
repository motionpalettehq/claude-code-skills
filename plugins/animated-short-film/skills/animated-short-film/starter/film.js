// Everything on screen comes from t (seconds) and E (the times in events.json, by id).
// Never use Math.random(), Date, or a value kept from the drawing before.
const INK = '#2b1b52', LINE = 3.2;                  // one place for the colours and the line
const film = { setup, draw };
let paper;

function setup(E, plan) { paper = grain(plan.width, plan.height); }   // heavy things are drawn once, here

function hero(g, t, E) {                            // one function for one character, origin at its feet
  const fall = ease.in(span(t, E.enter, E.land)), land = bump(t, E.land, .3), [x, y] = shake(t, 1, .9, t > film.duration - 1);
  if (t < E.enter) return;
  at(g, 960 + x, lerp(-80, 860, fall) + y, { squash: 1 + .35 * land - .15 * bump(t, E.enter + .2, .3) }, g => {
    shape(g, 'M-90 0C-130-60-80-170 0-170C80-170 130-60 90 0Z', '#ff8fb0', INK, LINE);
    for (const s of [-30, 30]) { g.fillStyle = INK; g.beginPath(); g.ellipse(s, -90, 8, 10, 0, 0, TAU); g.fill(); }
  });
}

function draw(g, t, E) {
  g.fillStyle = fade(g, 0, 0, 0, 1080, '#7cc4f2', '#ffcbe0'); g.fillRect(0, 0, 1920, 1080);   // far
  shape(g, 'M-10 860H1930V1090H-10Z', '#a9e6cf', INK, LINE);                                    // middle
  hero(g, t, E);                                                                                // near
  g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(paper, 0, 0);
}
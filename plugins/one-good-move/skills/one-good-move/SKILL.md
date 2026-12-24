---
name: one-good-move
description: Find and fix the motion habits that make an AI-built page look cheap - everything fading up, glowing pulses, numbers that wobble, text that snaps. Use when the user says the animation looks AI-made, cheap, busy, stiff or janky, asks to polish or tone down motion on a web page, or right after you build an animated page yourself.
---

# One Good Move

A page looks cheap when everything on it moves. This skill picks the one thing that should move, gives
it weight, and makes the rest hold still.

Keep the words, colours, layout and features of the page. You are fixing motion, not redesigning. The small
shape fixes in section 3 are the only exception, and you tell the user about them.

## 1. Look before you edit

Run the scanner on the page or its folder:

```
node scripts/scan.mjs <file or folder>
```

It needs Node 18 or newer and nothing else. The script is in this skill's own folder, so use its full path.
It lists fades, glows, loops, easing, timers and animated layout with line numbers, and it counts rules, not
elements. It cannot see text that snaps, corners that don't match, or a hover that grows too much: look for
those yourself. Open every line it reports and decide.

If you can take screenshots, take them at 0, 0.3 and 0.6 s after opening, and at 0.1 and 0.5 s after each press.
The one at 0.1 s shows what a finished screenshot hides.

## 2. Name the one move

For each moment (the page opens, a button is pressed, a section arrives) write one line:

> When **[this happens]**, the visitor should notice **[one thing]**.

That thing gets the motion. Everything else in that moment is still, or follows quietly. If you can't
name the thing, the moment needs no animation: remove it. A page that opens with no entrance at all is a good answer.

## 3. Fix the shape first

Motion makes a small layout mistake easy to see. Before touching any timing:

- **Corners.** A rounded box inside a rounded box: inner radius = outer radius − the gap between them.
  Keep the outer one and change the inner one. Leave separate controls such as buttons alone unless they clash.
- **Numbers that change.** `font-variant-numeric: tabular-nums`, and enough width for the longest value.
- **Things that swap.** Reserve the space of the larger one, so nothing below jumps.

## 4. Replace the habits

| Habit | Do this |
|---|---|
| Every block fades up 20px | Show the page finished. If one thing arrives, move it and leave its opacity at 1: `scale: .96` to `1` |
| Neon glow that pulses forever | Remove it. Use a still shadow, or light that answers the pointer |
| Background shapes that drift forever | Hold them still. Keep one loop only if the page is about it, such as a clock or a live signal |
| `ease-in-out` on things people touch | A spring (section 5). Start at once, settle softly |
| Text replaced in one frame | Cross-fade the whole line (section 5) |
| Counting up from 0 for show | Show the number. Count only when every value on the way is true, such as a running total. Between two separate options, such as two prices, cross-fade |
| A wide button that grows on hover | Change its colour or shadow, or grow it 1–2% |
| `transition: all` | Name the properties |
| Animating width, height, top, left or margin | `transform` and `opacity`. For a real size change, `clip-path` or a grid row |
| Everything bounces | One bounce per moment, on the thing you named |

## 5. Weight

A spring has stiffness (how hard it pulls) and damping (how fast it calms down). CSS can play one through
`linear()`. Print a curve with:

```
node scripts/spring.mjs <stiffness> <damping>
```

| Use | Stiffness, damping |
|---|---|
| Buttons, switches, tabs | 420, 38 (no bounce) |
| Panels, cards, menus | 240, 28 (soft, no visible bounce) |
| The one thing you named, if it is a shape or a picture | 180, 16 (one visible overshoot) |
| The one thing you named, if it is or holds text | 240, 28 |

- It prints one value, duration and curve together. Use it in `transition` or `animation`: `transition: translate 295ms linear(…)`.
- Things leave in about 60% of the time they took to arrive, with plain `ease-out`. In CSS, put the leaving
  transition on the hidden state and the arriving one on the shown state.
- Never put a bounce on `opacity`.
- A browser without `linear()` skips the whole declaration, so the change is instant. That is fine: nothing breaks.

**Cross-fading text.** Both versions share one grid cell, so the longer one reserves the space:

```css
.swap { display: grid }
.swap > * { grid-area: 1 / 1; opacity: 0; visibility: hidden;
  transition: opacity .12s ease-out, visibility 0s .12s }            /* leaving */
.swap > .on { opacity: 1; visibility: visible;
  transition: opacity .2s ease-out .07s, visibility 0s }             /* arriving, a moment later */
```

Without the .07s wait, both texts are readable on top of each other. If several words change, swap the
whole line ("$48 a month" to "$480 a year"). If only a number goes up by one, change it at once with no fade, or a
line that hardly changed will blink. `visibility` keeps the hidden text away from screen readers.

## 6. Same moment, same picture

If motion runs on JavaScript, work out the picture from the time, not from the frame before it:

```js
function draw(t) { /* everything on screen comes from t */ }
```

Check it: draw 3.2 s, then 0.4 s, then 3.2 s again. The two 3.2 s pictures must match. Motion built on
`setInterval` or on "add a bit each frame" fails this. It also runs at different speeds on different screens.

If the user can press again while something is still moving, start from where it is now, not from the beginning.

## 7. Before you hand over

- With `prefers-reduced-motion: reduce`, the page works and nothing slides, spins or bounces. Short fades are fine.
  Turn the setting on and look: an override in a media query often loses to a more specific rule.
- With JavaScript off, the content is visible. Never hide content in CSS and wait for a script to show it.
- Keyboard focus is visible, and states are announced where they were before (`aria-pressed` and so on).
- Press every button three times quickly. Nothing should jump or get stuck.
- Run the scanner again. Explain anything you chose to leave. An empty list doesn't prove the page is right.

Then tell the user, briefly: the one move you kept for each moment, what you removed, any shape you changed, and
anything you could not check. Don't claim you looked at the page if you couldn't.

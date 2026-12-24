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

Search the page's own HTML, CSS and scripts for each line below, skipping built and downloaded folders. Note the file
and line of every hit. Code can be written with or without the spaces (`opacity: 0` or `opacity:0`), so search for both.

| Search for | It may be |
|---|---|
| `opacity: 0` together with a `translate`, in one rule, in one set of keyframes, or split between the two; `initial=` with `opacity: 0` and `y:` | A fade-and-slide entrance |
| `infinite`, `animate-pulse`, `animate-bounce`, `animate-ping` | A loop that never ends. If its keyframes change `box-shadow`, `text-shadow` or `filter`, a pulsing glow |
| `ease-in-out`, `easeInOut`, `power2.inOut` | A slow start on something people touch |
| `transition: all`, `transition-all` | Properties nobody chose. Look at what the hover, active and state rules change: it may be animated layout too |
| `width`, `height`, `top`, `left` or `margin` inside `transition`, `@keyframes` or a frame loop | Animated layout |
| `animation-delay` or `transition-delay` that grows from item to item, `setTimeout` with a delay multiplied by an index | A one-by-one entrance |
| `setInterval`, or a value that grows by a fixed amount inside `requestAnimationFrame` | Motion that runs at a different speed on every screen |
| `prefers-reduced-motion`, `useReducedMotion`, `motion-reduce:` | If the page moves and none of these is there, that is missing |
| `toLocaleString`, `Intl.NumberFormat`, count-up code | If `tabular-nums` is nowhere, the numbers will wobble |

A search only reads code. It cannot see text that snaps, corners that don't match, or a hover that grows too much: look
for those yourself. Open every line you found and decide.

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
`linear()`. These three are worked out for you. Each value is a duration and a curve together. Copy the one you need
exactly as it is, into `transition` or `animation`: `transition: translate <value>`.

**Buttons, switches, tabs** (stiffness 420, damping 38, no bounce)

```css
295ms linear(0, 0.0204, 0.0716, 0.1414, 0.221, 0.3042, 0.3866, 0.4652, 0.5384, 0.6051, 0.6649, 0.7178, 0.7641, 0.8041, 0.8384, 0.8676, 0.8922, 0.9128, 0.93, 0.9441, 0.9558, 0.9653, 0.973, 0.9791, 0.9841, 0.988, 0.9911, 0.9935, 1)
```

**Panels, cards, menus, and the one thing you named if it is or holds text** (240, 28, soft, no visible bounce)

```css
360ms linear(0, 0.0176, 0.0625, 0.125, 0.1976, 0.2749, 0.3529, 0.4289, 0.5008, 0.5676, 0.6285, 0.6834, 0.7321, 0.7751, 0.8125, 0.8448, 0.8725, 0.8961, 0.916, 0.9327, 0.9465, 0.958, 0.9674, 0.975, 0.9811, 0.9861, 0.99, 0.993, 1)
```

**The one thing you named, if it is a shape or a picture** (180, 16, one visible overshoot)

```css
695ms linear(0, 0.0483, 0.1671, 0.3225, 0.4884, 0.6463, 0.7846, 0.897, 0.982, 1.0407, 1.0765, 1.0936, 1.0966, 1.0899, 1.0772, 1.0617, 1.0457, 1.0307, 1.0179, 1.0077, 1.0001, 0.995, 0.992, 0.9907, 0.9907, 0.9915, 0.9929, 0.9944, 1)
```

- Things leave in about 60% of the time they took to arrive, with plain `ease-out`. In CSS, put the leaving
  transition on the hidden state and the arriving one on the shown state.
- Never put a bounce on `opacity`.
- A browser without `linear()` skips the whole declaration, so the change is instant. That is fine: nothing breaks.

**Cross-fading text.** Text that is replaced by other text uses this, not a spring. Both versions share one grid cell, so the longer one reserves the space:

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
- Do the search in section 1 again. Explain anything you chose to leave. An empty list doesn't prove the page is right.

Then tell the user, briefly: the one move you kept for each moment, what you removed, any shape you changed, and
anything you could not check. Don't claim you looked at the page if you couldn't.

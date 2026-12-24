# A slope down to the sea

Scene page: https://motionsites.tech/samples/seaside-slope-inn/?utm_source=claude-skill&utm_medium=skill&utm_campaign=living-scenes

A pencil sketch of a small harbour town is painted in from the left while a clock runs towards sunrise. Then the visitor
drags a small sun, and the same town is painted over again: morning, dusk, night.

It plays by itself, then waits for the visitor. Check it with `--times 0.9,2.6,9`, once with `--reduced`, and test the dial as described under
"Checks for this scene".

## The pictures in `img/`

All finished. The four versions of each size line up exactly, so never crop or move one of them on its own.

| Files | What they are |
|---|---|
| `town_line`, `town_morning`, `town_dusk`, `town_night` | the same view four times, landscape |
| `town_line_tall`, `town_morning_tall`, `town_dusk_tall`, `town_night_tall` | the same four for phones |

## What to change for the user

- The name, the small line under it, the three sayings, the links, the alt text and the page title. Keep "drag the sun", in the page's language.
- It suits inns, guest houses, seaside cafés, restaurants, travel and towns. The town is fixed: old wooden Japanese houses on
  stone steps, with signs that read inn 宿, tea 茶, bath 湯, tide 潮 and slope 坂. The big red curtain at the right reads "inn" (in the phone pictures the inn sign is at the left). Say so when the user runs
  something else, and never claim that the picture shows their real place.
- The main action is the pill at the top right, with a label that fits its link ("Book a room"). There is no button on the picture.
- The sayings may stay as they are for a place to stay. For anything else, write three new ones.
- Every link needs somewhere to go. Leave out the ones the user can't fill, and say so. The main action stays: if it has no link yet, use a plain placeholder
  and tell the user first thing that it doesn't work until they send you the address.
- The clock times are decoration. Don't write opening hours from them.

**The big name.** It was sized for 8 letters. After the font loads, measure it in script.js and scale the font size down until it is at most 78% of the
screen width on a desktop and 86% on a phone. One line only. It lies over roofs at both sides, so check that it can be read in all three times of day.
The small line under it falls on the dark sea at dusk on a desktop: give it a soft text-shadow glow in paper white, or in indigo once the text is paper white.

**Sayings.** Two short lines each, at most 14 letters a line in Latin script or 8 in Japanese. On a phone the dial sits beside them.

**Fonts.** Instrument Serif has Latin letters only. For Japanese use Shippori Mincho 500 and no italics, the big name at 70% of the size and the sayings at 75%.

## Blueprint

Build one index.html, style.css and script.js for one screen. Nothing continues below it, so the page doesn't scroll. No libraries, no WebGL. Animate only
transform, opacity and clip-path. The words in [ ] are the sample's.

■ Overall
- Instrument Serif from Google Fonts (roman and italic, weight 400, display=swap). Fallback Georgia, serif.
- Colours: paper white #FFF1E0 / indigo #141A4A (text) / coral #FF8A6B. pad = clamp(18px, 3.2vw, 44px).
- Phone layout: width 760px or less. The _tall pictures are switched with <picture> and media="(max-aspect-ratio: 4/5)".
- Order from back to front: sketch (z 0) → underpainting → morning (1) → dusk (2) → night (3) → shades (5) → name and sayings (7) → top bar (8) → clock and dial (9).

■ How the "brush stroke" works (every appearing motion on this page uses it)
Each frame, JavaScript builds a clip-path polygon and sets it on the element. ease(x) = 1 − (1 − x)³.
- Paint (brush(p), p from 0 to 1): split the element top to bottom into 6 bands of equal height. The progress of band i (0–5) is k = ease(clamp(p × 1.9 − i × 0.18, 0, 1)). The right edge of each band is a line leaning right: x + 9% on its top edge and x% on its bottom edge (x = k × 118 − 9). Start the points at "0% 0%", add "(x+9)% band-top%" and "x% band-bottom%" for each band, and close with "0% 100%". The bands are painted left to right from the top band down, each a little later than the one above.
- stroke(k): if k ≤ 0.001, show nothing with polygon(0 0,0 0,0 0); if k ≥ 0.999, set clip-path to none; otherwise brush(k).
- Text stroke (wipe(k)): with x = k × 120 − 10, polygon(-10% -10%, (x+10)% -10%, x% 110%, -10% 110%). It appears from the left with a slanted edge.
- Wiping away (wipeOut(k)): polygon((x+10)% -10%, 110% -10%, 110% 110%, x% 110%). It disappears as if wiped from the left.

■ The picture and the text (#hero)
- Height 100vh (100svh where supported), overflow hidden, paper-white background.
- Picture box (.scene): placed 3% beyond each edge, with four layers stacked inside (each full-size, object-fit: cover). From the bottom: sketch (town_line) → morning (town_morning) → dusk (town_dusk) → night (town_night). Morning's alt is ["A stone slope lined with old wooden houses, running down to a morning sea and a small lighthouse"]; the others have no alt and are hidden from screen readers. The dusk and night layers start fully hidden with clip-path.
- Over the sketch layer, add one "morning colour underpainting": linear-gradient(180deg, #FF9FB8 0%, #FFC9A8 22%, #6FD6E0 40%, #B7A3E0 62%, #FF9FB8 100%), opacity 0.6, mix-blend-mode: multiply. Hidden at first (clip-path).
- Two shades that keep the text readable (not clickable):
  - Light shade: linear-gradient(180deg, rgba(255,241,224,.55) 0%, rgba(255,241,224,0) 34%) layered with linear-gradient(20deg, rgba(255,241,224,.6) 0%, rgba(255,241,224,0) 38%).
  - Dark shade (opacity 0 at first): linear-gradient(180deg, rgba(20,26,74,.55) 0%, rgba(20,26,74,0) 36%) with linear-gradient(20deg, rgba(20,26,74,.7) 0%, rgba(20,26,74,0) 42%).
- Top bar (over the picture, split left and right, padding 22px pad, 19px): on the left an italic ["Shiozaka"] (22px); on the right ["The inn", "Getting here"] (19px, gap 28px, opacity 0.86, 1 on hover), then the main action ["Stay a night"] as a pill (19px, padding 9px 20px, background indigo, paper-white text; at night the two colours swap). On phones keep only the pill, 17px.
- Title (centred, top clamp(64px,10vh,110px), not clickable): ["SHIOZAKA"], size clamp(64px,15.5vw,250px), line-height 0.86, letter-spacing −0.025em. 6px below it, italic clamp(17px,1.5vw,22px): ["a small inn on a slope to the sea"]. On phones, top 84px.
- Bottom-left line (left pad, bottom clamp(26px,6vh,64px), width min(520px,62vw)): size clamp(34px,4.2vw,64px), line-height 0.98. Three lines stacked in the same place, swapped by the time of day: ["Wake up / to the sea.", "Walk down / with the sun.", "Sleep under / the lanterns."] (second line italic). On phones 31px, width 56vw, bottom 34px.
- Text colour: changes from indigo to paper white with the time of day (see "The time dial").

■ The time dial (bottom right)
- Box: right pad, bottom clamp(20px,5vh,54px). Padding 18px 22px 12px, radius 28px, 10px frosted glass (backdrop-filter: blur(10px)); background rgba(255,241,224,.5) for morning and dusk, rgba(20,26,74,.42) for night (switches over 0.8s). Text not selectable.
- Dial (176x150, touch-action: none so it can be dragged by finger):
  - SVG arc: centre (88, 88), radius 68, a 240° arc from lower-left (−120°) over the top to lower-right (+120°) (M 29.5 121.8 A 68 68 0 1 1 146.5 121.8). A thin line (1px, opacity 0.55) with a thick line on top (2.2px, round caps) showing progress (stroke-dasharray at t ÷ 2 × 100). Dots of radius 3 at the left end, the top and the right end of the arc.
  - Sun: a 42px circle. radial-gradient(circle at 38% 36%, #FFE3A8 0 30%, #FFB35C 62%, #FF8A6B 100%), with a 6px ring of rgba(255,179,92,.28) and a 26px glow of rgba(255,138,107,.75). Build an arm so the sun's centre sits on the arc (68px from the centre) and rotate it by a = −120 + t × 120 degrees. Counter-rotate the sun itself so it always stays upright.
  - At night a moon fades in over the sun: radial-gradient(circle at 62% 40%, transparent 0 44%, #FFF1E0 45%) (a crescent shape), glow 22px rgba(255,241,224,.55). Its opacity is clamp(t − 1.2, 0, 0.8) ÷ 0.8.
  - Three text buttons, placed beside the role="slider" element and not inside it, or screen readers miss them (16px, opacity 0.75; the current time is italic at opacity 1), each centred on a point measured from the dial's top left corner (the dial is 150px high, so two of them lie just below it): ["Morning"] at x 16, y 158; ["Dusk"] inside the arc at x 88, y 64; ["Night"] at x 160, y 158. The sun never covers them there. Give each an invisible tap area at least 40px high. On phones the same points × 0.78, with Morning and Night 6px further in. Clicking one goes to that time.
  - 26px below the dial, italic 16px: ["drag the sun"]. It fades out over 0.6s after the first touch.
  - On phones: dial 136x118 (scale the whole SVG evenly; the arc centre is 68px from the left and 69px from the top), arm 54px, sun 34px, text 14px; box at right 10px, bottom 18px, padding 12px 12px 8px, radius 22px.
- Time t (0 = morning, 1 = dusk, 2 = night): while the dial is pressed and dragged, take the finger's angle (straight up = 0°), clamp it to −120…120°, and t = (angle + 120) ÷ 120. A press on the dial jumps to that time. The angle is measured around the arc centre on the screen (take it from the dial's getBoundingClientRect). Straight down, the angle jumps from 180 to −180, so during a drag ignore a move that changes t by more than 1: dragging through the gap at the bottom stops there, as intended. On release it snaps to the nearest of 0, 1, 2. The arrow keys also move it one step. For screen readers: role="slider", name ["Time of day"], value text Morning / Dusk / Night.
- The displayed t eases toward its target every frame (35% of the gap while dragging, 9% otherwise).
- Every frame, from t:
  - Dusk layer: clip-path = stroke(clamp(t, 0, 1)). Night layer: stroke(clamp(t − 1, 0, 1)). As you turn the dial, the new time is painted over from the left in brush bands (turning back un-paints it).
  - dark = clamp((t − 1.1) ÷ 0.8, 0, 1). Light shade opacity 1 − dark, dark shade dark. Text colour mixes indigo (20,26,74) toward paper white (255,241,224) by dark.
  - The three bottom-left lines: weight of line i is w = clamp(1 − |t − i| × 2, 0, 1); clip-path = wipe(w) (hidden when w is 0).
- Mouse depth: move the picture box by −18px horizontally and −12px vertically times the mouse position (centre of the screen = 0, edges ±0.5), chasing it by 6% per frame, at scale 1.02.

■ Opening
- At the bottom centre of the screen (bottom clamp(30px,8vh,80px), width min(300px,70vw), indigo text, not clickable), show a small clock:
  - A large time clamp(46px,4.6vw,68px) (tabular-nums) with a small italic "am" beside it (0.38×).
  - Below it a 1px line (track rgba(20,26,74,.2)); an indigo line inside grows from the left (scaleX).
  - Under the line, italic 17px text at left and right: left ["before sunrise"], right ["painting the slope"].
- While the pictures load (until the morning and sketch pictures finish decode): for elapsed milliseconds e, k = 1 − e^(−e ÷ 1800). The time runs 04:30 → 04:52 by k, the line 0 → 0.25 by k, and the morning underpainting is stroke(k × 0.3).
- Once loaded, start (e = ms since start, HOLD = 900, D = 2600):
  - Morning underpainting: stroke(from its current value → 1, by e ÷ (HOLD + 700)). Pale brush bands paint the sketch first.
  - Morning picture: p = clamp((e − HOLD) ÷ D, 0, 1), clip-path = brush(p) (after the underpainting, the full-colour bands follow from the left). At p = 1, set none.
  - Clock: the time runs from its current value → 05:48, and the line from its current length → 1, by e ÷ (HOLD + D). At the end, change the right-hand text to ["good morning"]. Then wipeOut it by (e − HOLD − D − 150) ÷ 450.
  - Title: wipe(ease((e − HOLD − 1500) ÷ 1100)).
  - The line under the title: wipe(ease((e − HOLD − D − 650) ÷ 800)).
  - The bottom-left lines: wipe(ease((e − HOLD − D − 750) ÷ 800)).
  - The time-dial box: wipe(ease((e − HOLD − D − 850) ÷ 800)).
  - When e passes HOLD + D + 1700, remove the sketch and the clock and clear the clip-paths. 0.6s later, if nobody has touched the dial yet, move t to 0.35 and back to 0 after 0.9s (to show that it turns).
- The clock is gone before the bottom-left lines and the dial appear (by the timings above), so they never overlap.

■ The loop
- One requestAnimationFrame loop moves the time towards its target, repaints the dusk and night layers, and follows the mouse.

■ Reduced motion
- No clock and no sketch. The morning picture, the name, the saying and the dial are there from the start. The dial still works.

## Checks for this scene

- At .9s the sketch, the pale underpainting and the clock show. At 2.6s the colour is arriving from the left. At 9s everything is there and the clock is gone.
- Press the "Night" button in a test, wait 2s and take a screenshot: the night picture, paper-white text, the moon on the dial, the third saying. Do the same for
  "Dusk". `shots.py` can't press buttons, so write a few lines of Playwright for this.
- Drag the sun with the mouse from morning to the top: the picture follows the hand and stops at dusk.
- The three sayings never show on top of each other.
- On the phone the saying and the dial don't touch. The straight line between sky and sea is the horizon in the picture.
- The sun and the moon never cover the words on the dial.

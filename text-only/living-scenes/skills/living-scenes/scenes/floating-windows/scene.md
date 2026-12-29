# Floating windows

Scene page: https://motionsites.tech/samples/floating-windows/?utm_source=claude-skill&utm_medium=skill&utm_campaign=living-scenes

Square picture windows float and turn in a navy space. As the visitor scrolls, they slow down, face
forward and gather into one panel.

It moves with the scroll. Take a screenshot at 4 seconds, then at the top, the middle and the end of the scroll, and once with reduced motion.

## The pictures to make

The pictures don't come with the skill. Get them in one of the three ways in `SKILL.md`, and save them in `img/` with these
names (`.svg`, `.webp` or `.png`).

Square pictures in one style, 640x640, `tile_01` to `tile_28` or more. Each shows one thing the user offers, or something that
belongs to it. **The user's own photos are the best choice here.** Ask once whether they have some. Crop them square.

### Drawing them in code

- Draw at least 14 different pictures: first the things the user offers, then the tools, places and results that belong to them.
  The list of scenes in `art.md` can give you ideas. Then save each one again with another colour scheme and one object changed or
  moved, until you have 28. Don't mirror them, because the light must stay on one side.
- The rules here win over `drawing.md`: flat fills and one shadow tone, and no need for five layers.
- **A thing, not a person.** Each picture is a small still life or a small place seen from diagonally above: a pot on a wheel with
  tools around it, a pan on a stove, a jar of brushes by a half-finished painting, a boat at a jetty.
- One large object fills about 60% of the square, two or three smaller ones stand around it, and one is cut off by the edge. Every
  object stands on a surface with its own pattern: floorboards, tiles, a cloth, grass, water.
- Outlines of even weight in navy #1F2440, about 5px, with flat fills inside and one flat shadow tone. No gradients.
- Only these colours: red #E2584B, orange #F08A4B, yellow #F6C84C, green #3BA57F, pale green #8FD1B0, blue #3E6CC4, light blue
  #8FB6E8, cream #F7E8CC, pale peach #F2B8A8, navy #1F2440. Three to five per picture, with a different main colour from its
  neighbours.
- Lay all of them side by side on one sheet and look at it. Redraw the ones you can't name at a glance, and any two that look
  alike.
- No words, numbers or logos.

## What to change for the user

- The name, the two menu words, the headline, the closing line, the buttons and where they link.
  Keep each headline line within 30% of the screen width on a desktop, about 18 Latin or 10 Japanese letters. Measure it.
  Longer lines run under the nearest window.
- **Which pictures come first.** The first 12 in the list (9 on a phone) are on the windows when the
  page opens, and the same ones fill the finished panel. Start with the things
  the user actually offers, then fill up with the closest ones.
- **How many pictures.** 24 windows' faces are in use at once on a desktop (18 on a phone). With fewer, let pictures repeat,
  but not on two windows facing the visitor.
- The user's own photos work well here. Crop them square, 640px or larger.
- For a page without Japanese, use Noto Serif instead of Noto Serif JP. It is a much smaller download.
- For a page in Japanese, keep phrases whole: wrap each phrase in an inline-block span, so a word never breaks in
  the middle on a phone. Imbue has Latin letters only. Give a Japanese name Noto Serif JP, 22px.

## Blueprint

The first view of a site, one screen that stays put while you scroll through 3.2 screens (the page is 420vh tall: 320vh of scroll
and the screen itself). HTML, CSS and
JavaScript only. Animate only transform and opacity. Phone layout: narrower than 760px.

**Space (behind everything, 6% larger than the screen on every side)**
- `radial-gradient(60% 55% at 55% 45%, #23367A 0%, #16224F 38%, #0B1230 70%, #060917 100%)`.
- Three round glows, each a `radial-gradient(closest-side, colour, transparent)`, drifting between
  translate(-3%,-2%) scale(1) and translate(4%,3%) scale(1.12), ease-in-out, alternate, forever:
  rgba(86,150,255,.32) 48vmax at left 8% top 6%, 26s; rgba(126,108,255,.26) 56vmax at right 2% bottom 0, 32s;
  rgba(120,220,255,.16) 34vmax at left 40% top 30%, 22s.
- Stars: two 1px elements whose box-shadows are the stars. Far: 180 (phone 90), radius up to 0.6px, up to 55%
  white. Near: 60 (phone 30), radius up to 1.1px, up to 90% white, twinkling between opacity 1 and .45 over 5s.

**The windows**
- A 3D area over the whole screen: `perspective: 1400px; perspective-origin: 50% 45%`. Inside it one
  `preserve-3d` point at the centre of the screen holds all the windows.
- Window size T: desktop min(34% of the screen height, 24% of the width); phone 42% of the width.
- Each window has a front and a back face (`backface-visibility: hidden`, the back turned 180 degrees): frame
  #0B1130, corner radius T x .06, padding T x .022, shadow `0 0 0 1px rgba(190,215,255,.55), 0 (T x .1) (T x .3)
  rgba(2,4,16,.55)`. The picture inside has corner radius T x .045.
- Positions from the centre: x in % of the screen width, y in % of the screen height, z in px, spin in degrees
  per second. Use these. They keep the bottom left free for the headline, and the near windows give the depth.

  Desktop, 12 windows (x, y, z, spin):
  (-34,-22,-100,8) (-12,-30,-600,-11) (10,-24,-250,7) (32,-28,-700,12) (42,2,-50,-9) (26,24,-350,10)
  (6,28,-650,-13) (-4,-2,150,6) (18,4,-800,-10) (-26,0,-400,9) (44,30,-150,-8) (-42,-12,-900,11)

  Phone, 9 windows:
  (-28,-27,-120,9) (24,-31,-420,-12) (30,-6,-60,7) (-30,2,-380,-10) (0,-14,140,6) (24,15,-260,11)
  (-18,-42,-700,-8) (6,-42,-560,13) (-8,12,-620,-9)

- Each window starts at a random spin between -60 and 60 degrees, with a fixed random tilt: rotateX -22 to 22,
  rotateZ -14 to 14. The spin is rotateY. Order: translate3d, rotateX, rotateY, rotateZ, scale.
- It bobs: 10px x sin(time x .6 + its own offset).
- Farther windows are fainter: opacity 1 + (current z) / 1800, between .5 and 1, so they are solid in the panel. Set this on the two **faces**. Opacity on
  the window itself flattens its 3D and the back never shows. If other windows show through, put the opacity on the picture
  inside the face and leave the navy frame solid: the picture then darkens with distance.
- When a side turns away (the angle passes 90 or 270), give that hidden side the next picture from
  the list that is on no window at that moment. At the start, window i has picture i in front and picture 12 + i
  (phone 9 + i) on its back.

**Opening.** When the first pictures are decoded (wait 2.5s at most), window i comes closer from 1600px farther
away and fades in: smootherstep((seconds - .2 - i x .09) / 1.6).

**Scroll.** p goes from 0 (top) to 1 (end). For window i, u = smootherstep((p - i x .035) / .62); on phones use
.045 instead of .035.
- Position, tilt and bob go from their floating values to the panel by u. The spin speed is multiplied by (1 - u).
- When u first rises above 0, choose the target angle: the next multiple of 180, in the direction it spins, that
  brings the side now **hidden** to the front. At that moment put picture i on that hidden side. This is how the
  user's own subjects end up in the panel. Then the angle is spin + (target - spin) x u. While a target is set, stop
  changing pictures on hidden sides. If u returns to 0, forget
  the target.
- The panel: 4 columns by 3 rows (phone 3 by 3), windows at scale .64 (phone .66), spacing = window size x scale
  x 1.07, centred on the screen and moved up by 6% of the screen height (phone 4%). If the finished panel looks
  blurred, leave a tiny turn of 0.01 degrees on each window.
- The first headline fades and rises 30px: 1 - smootherstep(p / .3). The closing line fades in from 20px below:
  smootherstep((p - .78) / .15). Switch off clicks on whichever is hidden.
- Halfway through, some windows are in the panel and others still float. That is intended.

**Mouse (desktop only).** Follow the pointer softly (5% of the distance each frame), from -.5 to .5. The whole
group turns rotateX(-y x 8) and rotateY(x x 12) degrees, less and less as the panel forms. The far stars move 10px
and the near ones 24px the other way; with the scroll they move up 40px and 110px.

**Words**
- Top bar, fixed, padding 18px and clamp(20px,4vw,56px): the name (Imbue 30px, phone 24px) on the left; two
  links (Noto Serif, 14px) and a round white-outlined button (13px) on the right. Phones show the name and the button only.
- Bottom left, at left clamp(20px,5vw,80px) and bottom clamp(36px,9vh,100px) (phone 20px and 64px): a two-line
  headline (Noto Serif, 500, clamp(26px,2.8vw,40px), phone 23px, line height 1.55, white) and two pill buttons,
  12px apart: one filled with linear-gradient(135deg,#FFFFFF,#BCD7FF) and #0D1533 text, one white-outlined.
  The lines appear at 1.5s and 1.75s, the buttons at 2.1s, each rising about 20px over 1.2s.
- Bottom centre, at bottom clamp(28px,6vh,64px): the closing line (clamp(20px,2vw,28px)) and the same two buttons.
- A small "Scroll" with a thin line growing downward, bottom centre, 11px. Desktop only.

**Reduced motion.** One screen tall. The windows stay still in their floating places, the headline and buttons show
from the start, and the closing line stays hidden.

## Checks for this scene

- Top of the page: one window is clearly the nearest and largest, others are far and faint. None covers the headline.
- End of the scroll: a straight panel, every window flat, no picture twice, the first 12 pictures of the list (9 on a phone), and clear space between the
  top bar, the panel and the closing line.
- The pictures the user's business is about are among the first 12.
- On a phone the buttons are fully on the screen.

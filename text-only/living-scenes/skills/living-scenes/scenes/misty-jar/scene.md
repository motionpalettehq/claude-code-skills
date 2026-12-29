# A jar in the mist

Scene page: https://motionsites.tech/samples/misty-tea/?utm_source=claude-skill&utm_medium=skill&utm_campaign=living-scenes

A large celadon jar stands in front of a huge name, with misty tea hills behind it. Branches with white flowers sway and
leaves drift down.

It plays by itself. Take screenshots at 0.6, 4 and 9 seconds, and once with reduced motion.

## The pictures to make

The pictures don't come with the skill. Get them in one of the three ways in `SKILL.md`, and save them in `img/` with these
names (`.svg`, `.webp` or `.png`).

| Files | What they are |
|---|---|
| `hero_bg` | misty hills under a pale sky, 1800x1200, the left half calm |
| `statue` | the jar, about 1180x1500, transparent, trimmed to its edges (the file is called `statue` in every scene of this kind) |
| `flowers_left`, `flowers_right` | branches for the two bottom corners, 1000x1000, transparent |
| `front` | phone layout only: a low bank of dark leaves, 1200x500, transparent above |
| `petal_1` to `petal_6` | three leaves and three petals, 160px, transparent |

### Drawing them in code

- **Background.** Six or more ridges, one behind another. The farthest is almost the colour of the sky (#D9D4E3), the nearest is
  #6F9080. Between them, bands of mist: long flat shapes in the sky colour, not blur. On the near hills, curved rows of bushes or
  the plants the user works with. The name and the top bar are white, so the upper sky must be a middle
  tone: from #9A93BE to a dusty pink #C9A0AE at the top right. The light comes from there.
- **Jar.** Draw one side of the outline as a smooth curve and mirror it: lid, short neck, wide shoulder at a third of the height,
  narrower foot. Inside that outline: a shaded band down the left side, a lit band down the right, one sharp highlight on the
  right shoulder, a bounce of the ground colour near the foot, and fine crackle lines. A paper cover over the lid, tied with a cord
  that has two loose ends. Celadon #A9C6BE, shade #5F8580, light #E3EEE6. Change the vessel to suit the user: a honey jar, a
  candle, a bottle, a teapot. It carries no label and no lugs or handles: two of them look like eyes.
- **Corners** (`flowers_left`, `flowers_right`, 1000x1000, transparent). They grow from the bottom corner and lean towards the middle.
  Two or three long curved stems in front, others behind in a darker tone. The bottom and the outer side must be full, with no gap,
  because they stand at the screen edge. On the inner side every leaf must end inside the picture, not at a straight cut. Make the right one different from the left, not a mirror of it. Leaves in pairs with
  a middle vein and two tones, white flowers with a yellow centre seen from different sides, some buds.
- **Front bank** (`front`). A low, dark row of the same leaves that covers the foot of the jar and the lower edges of the corners.
- The headline stands on the left corner picture, from its middle down. Keep that part dark and calm, with no light flowers or foam in
  it. On a phone it also crosses the main picture, so raise the shade there until every word can be read.
- **Leaves and petals.** Slightly curled, two tones each.

## What to change for the user

- The name (large, and small at the top left), the headline, the links, the buttons, the alt text and the page title.
- It suits tea, honey, jam, pickles, ceramics, candles, herbal products, spas and quiet restaurants. The jar has no label, so it can hold whatever the user sells. Draw the plants and the hills to suit their product.
- The headline is two short lines, each at most 24 letters in Latin script or 10 in Japanese. No paragraph under it.
- Every link and button needs somewhere to go. Leave out the ones the user can't fill, and say so. The main button stays: if it has
  no link yet, use a plain placeholder such as `#book` and tell the user first thing that it doesn't work until they send you the address.
- The labels in [ ] are the sample's. Write labels for where the user's links go. With only one link, keep the light button and the pill, and leave the rest out.
- The user's main action is the light button, and the outline button at the top right repeats it.

**The big name.** It was sized for 7 letters. After the fonts load, measure it in script.js and scale the font size down
until it is at most 86% of the screen width. A name of 5 letters or fewer may grow until it fills about 60%, as long as the main picture still covers only its lower part. Keep the name on one line. The
jar covers some letters on purpose, because the full name is also at the top left.

The lid must touch the name, or the two look unrelated. The lid is at 37% of the screen height on a desktop. When the name ends up less tall than
the sample's (a long name, or Japanese), keep its size and lower it: set its top so that the bottom of the letters is at 39% of the screen height. To find that
line, put an empty inline-block of zero height in the name for a moment and read its `getBoundingClientRect().bottom`. On a phone,
a band of mist between the name and the lid is part of the picture; put a name like that at top 19svh.

**Fonts.** Imbue has Latin letters only. For a Japanese name use Noto Serif JP 400 at 60% of the size below. For Japanese
text use Noto Serif JP 500 everywhere instead of Cormorant, the small name 24px (phone 20px), headline size clamp(26px,3vw,42px) (phone 25px), line-height 1.5.

## Blueprint

The numbers below are for a 7-letter Latin name. Where the notes above say something else for a long or a Japanese name, the notes win.

Build index.html, style.css and script.js for one screen. HTML, CSS and JavaScript only. Animate only transform and opacity.
The words in [ ] are the sample's.

■ Overall
- Google Fonts, display=swap: Imbue (300, 400) for the name, Cormorant Garamond (500, 600) for the rest.
- Colours: deep ink green #1F2E2C, cream #F4F1EA, celadon #A9C6BE. No gold, no black. White text on the picture.
- The page is exactly one screen tall (100svh, minimum 620px), overflow hidden. Phone layout: width 760px or less, or any screen taller than it is wide (`max-aspect-ratio: 1/1`).

■ Layers, back to front
background → glow → big name → jar → petals (z 3) → flowers left and right (z 3, after the petals) → shade (z 4) → text (z 5) → top bar (z 50)

Each moving layer has two elements: an outer box that follows the mouse, and the picture inside it that does its own
motion. Otherwise one transform overwrites the other. Place the jar box with the separate CSS property `translate`.

■ Top bar (fixed, white, padding 18px clamp(20px,4vw,56px))
- Left: the name, Imbue 400, 30px (phone 24px). Right: two links ["Teas", "How to brew"], 16px, weight 600, letter-spacing .12em, 28px apart; then an
  outline pill ["Order a sampler"], 13px, letter-spacing .1em, 1px white border at .7, padding 10px 20px. Its background is a dark tint, rgba(31,46,44,.28), so that the white
  text can be read on the bright clouds.
- Phone: no links. The pill stays at the right, 12px, padding 9px 14px.

■ Placement
- Background: a box 4% bigger than the screen on every side, hero_bg with object-fit cover. Behind it, for slow connections, a gradient #C9C3D6 → #D9D4E3 (55%) → #B9CBB9.
- Glow: radial-gradient(60% 50% at 70% 25%, rgba(255,228,226,.5), transparent 70%) over the whole screen.
- Big name: top 9vh, centred, Imbue 300, clamp(110px,21vw,360px), line-height .9, letter-spacing -.01em, white at .88. Phone: top 13svh, 27vw.
- Jar: height 68vh, bottom -5vh, left 50%, translate -32% 0, width auto and max-width none (a max-width squashes it). Its lid just touches the lower part of the name. Phone: height 44svh, bottom 12svh, translate -50% 0.
- Flowers: width min(42vw,620px), bottom -3vh, left one at left -4vw, right one at right -4vw. Phone: width 62vw, bottom 10svh, and 14vw past each side, with `front` over their lower edges: full width, bottom 0, about 24svh high, z 3.
- Shade, only so that the text can be read: radial-gradient(55% 55% at 12% 88%, rgba(31,46,44,.6), transparent 70%). Phone: instead, a vertical gradient over the
  bottom 42%, transparent → rgba(31,46,44,.75).
- Text: left clamp(20px,6vw,96px), bottom clamp(40px,10vh,110px), max-width 560px. Phone: 20px at both sides, bottom 44px.
  Headline ["A misty morning," / "in a single sip."]: weight 500, clamp(30px,3.4vw,48px) (phone 28px), line-height 1.3, letter-spacing .02em, shadow 0 2px 24px rgba(31,46,44,.45).
  26px below, two pills, 12px apart, wrapping when they don't fit: the light one ["Order a sampler"] with linear-gradient(135deg,#F4F1EA,#D7E4DC) and dark text #1F2E2C;
  the outline one ["See our three teas"], 1px white border at .75, white at .06. Both weight 600, 15px, letter-spacing .1em, padding 15px 30px (phone 14px, 13px 22px),
  2px up on hover.

■ Opening (once). ease-out is cubic-bezier(.2,.7,.1,1)
1. Big name: letter by letter, from 40% lower and transparent, 1.4s, first letter at .15s, each next one .08s later.
2. Jar: from .3s, from 6% lower and 1.02x, over 2.2s.
3. Flowers: fade in from .9s over 1.6s.
4. Shade: from 1s over 1.5s. Headline lines: at 1.2s and 1.45s, from 24px lower, 1.2s. Buttons: at 1.8s, from 16px lower, 1.2s.
Everything also fades in from transparent. Petals are already falling at the start. Start when the background, the main picture and the flowers have loaded, and 2.5s after opening at the latest. Draw the starting state first, wait two frames, then start.
For screen readers, give the big name one aria-label and hide its letters.

■ Quiet motion (never stops). "A cycle" is the whole way there and back
- Background: 36s each way, from scale 1.04 and 1% left to scale 1.10, 1.5% right and 1% up.
- Glow: opacity .45 ↔ .85, 9s a cycle. Jar: from 2.6s, .6% up and 1.008x and back, 10s a cycle, origin at the bottom centre.
- Flowers: sway from their own bottom corner, the left one 1.6 degrees (7s a cycle), the right one -1.4 degrees (8s a cycle).
- Petals: 16 on a desktop, 9 on a phone, the six kinds in turn, each 18–44px wide, starting at top -8% and a random left 0–100%. Each falls 118vh in 11–21s
  at a steady speed, drifting 10–32vw left. Give each a random negative delay of 0–20s, so that the air is already full at the start. Opacity 0 →
  .95 in the first 10%, → 0 in the last 15%. The picture inside turns between -30 degrees at scaleX 1 and 60 degrees at scaleX .55, 2.5–5.5s each way.

■ Mouse (only with a real pointer)
- Depth: background .15, big name .3, jar .5, flowers .9. Mouse position is -.5 to .5 from the screen centre. Move each outer box the other way by position ×
  depth × 30px across and 18px down. Each frame, close 6% of the remaining distance.

■ Reduced motion
- Everything is in place from the start, nothing moves, and there are no petals.

## Checks for this scene

- At .6s the name is arriving. At 4s everything is there.
- The jar is round, not squashed, above all on the phone.
- No straight cut edge shows where a flower picture ends, above all on the phone.
- The headline, the buttons and the pill can be read. If a light flower sits behind the headline, raise the shade by .15.
- With reduced motion, the picture is complete, without petals.

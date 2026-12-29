# A statue among flowers

Scene page: https://motionsites.tech/samples/statue-perfume/?utm_source=claude-skill&utm_medium=skill&utm_campaign=living-scenes

A marble statue stands in front of a huge name at dawn. The flowers at both sides sway and petals drift past. Nothing
shouts: it is a painting that breathes.

It plays by itself. Take screenshots at 0.6, 4 and 9 seconds, and once with reduced motion.

## The pictures to make

The pictures don't come with the skill. Get them in one of the three ways in `SKILL.md`, and save them in `img/` with these
names (`.svg`, `.webp` or `.png`).

| Files | What they are |
|---|---|
| `hero_bg` | dawn sky with clouds, cypress trees, part of a stone arch at the right, 1800x1200, the left half calm |
| `statue` | the main subject, portrait, about 1000x1500, transparent, trimmed to its edges |
| `flowers_left`, `flowers_right` | flowers and branches for the two bottom corners, 1000x1000, transparent |
| `petal_1` to `petal_6` | falling petals, 160px, transparent |

### Drawing them in code

- **White text.** The name and the top bar are white, so the upper sky must be a middle tone. Pale skies hide them.
- **Light.** It comes from the right in every picture of this scene.
- The headline stands on the left corner picture, from its middle down. Keep that part dark and calm, with no light flowers or foam in
  it. On a phone it also crosses the main picture, so raise the shade there until every word can be read.

**Don't draw the statue in code.** A figure drawn that way looks wrong. Make the subject a tall marble urn overflowing with
flowers, and say so in your message. Where the blueprint says "statue" or "head", read "urn" and "the top of the bouquet".

- **Background.** Sky in soft bands from #9FB8D0 to dusty rose, clouds as long flat shapes with a lit upper edge, a row of narrow
  cypress trees in two tones on a low hill, and at the right edge part of a stone arch with visible blocks.
- **Urn.** Draw one side of the outline as a smooth curve and mirror it: a wide lip, a narrow neck, a full body, a stem and a square
  foot, two handles. It stands on a low stone ledge that runs off the bottom of the picture, because the blueprint cuts off the foot. White marble with a cool shaded side, a warm lit side and a few thin broken veins. The urn takes the lower half,
  the bouquet the upper half.
- **Bouquet.** 12 to 18 flowers of three kinds. A rose is 14 to 20 overlapping petals turning around an off-centre heart, darker
  towards the middle. Turn some to the side, tuck some behind leaves, and let two stems break out of the outline. No two large roses alike.
  Make the top of the bouquet narrow, one or two flowers wide, so that it covers one or two letters of the name and not a whole word.
- **Corners** (`flowers_left`, `flowers_right`, 1000x1000, transparent). They grow from the bottom corner and lean towards the middle.
  Two or three long curved stems in front, others behind in a darker tone. The bottom and the outer side must be full, with no gap,
  because they stand at the screen edge. On the inner side every leaf must end inside the picture, not at a straight cut. Make the right one different from the left, not a mirror of it. Same
  flowers as in the bouquet, larger.
- **Petals.** Cupped, two tones each.

## What to change for the user

- The name (large, and small at the top left), the headline, the links, the buttons, the alt text and the page title.
- It suits fragrance, skincare, beauty, florists, wedding and massage studios. Choose flowers that suit the user.
- The headline is two short lines, each at most 24 letters in Latin script or 10 in Japanese. No paragraph under it.
- Every link and button needs somewhere to go. Leave out the ones the user can't fill, and say so. The main button stays: if it has
  no link yet, use a plain placeholder such as `#book` and tell the user first thing that it doesn't work until they send you the address.
- The labels in [ ] are the sample's. Write labels for where the user's links go. With only one link, keep the light button and the pill, and leave the rest out.
- The user's main action is the light button, and the outline button at the top right repeats it.

**The big name.** It was sized for 7 letters. After the fonts load, measure it in script.js and scale the font size down
until it is at most 86% of the screen width. A name of 5 letters or fewer may grow until it fills about 60%, as long as the main picture still covers only its lower part. Keep the name on one line. The
statue covers some letters on purpose, because the full name is also at the top left. It should cover part of a word, never a whole short word or a sign such as "&". If it
does on the desktop, move the statue box from left 50% to the right, up to 66%, until the head covers letters of a longer word. Never let it hide
the first letter of a word: "Rose" must not read as "ose". Move the statue a little further, or make the name smaller, until every word can still be read.

**Fonts.** Imbue has Latin letters only. For a Japanese name use Noto Serif JP 400 at 60% of the size below. For Japanese
text use Noto Serif JP 500 everywhere instead of Cormorant, the small name 24px (phone 20px), headline size clamp(26px,3vw,42px) (phone 25px), line-height 1.5.

## Blueprint

The numbers below are for a 7-letter Latin name. Where the notes above say something else for a long or a Japanese name, the notes win.

Build index.html, style.css and script.js for one screen. HTML, CSS and JavaScript only. Animate only transform and opacity.
The words in [ ] are the sample's.

■ Overall
- Google Fonts, display=swap: Imbue (300, 400) for the name, Cormorant Garamond (500, 600) for the rest.
- Colours: plum #2E1F36, cream #F6EFE9, rose #D49A9A. No gold, no black. White text on the picture.
- The page is exactly one screen tall (100svh, minimum 620px), overflow hidden. Phone layout: width 760px or less, or any screen taller than it is wide (`max-aspect-ratio: 1/1`).

■ Layers, back to front
background → glow → big name → statue → petals (z 3) → flowers left and right (z 3, after the petals) → shade (z 4) → text (z 5) → top bar (z 50)

Each moving layer has two elements: an outer box that follows the mouse, and the picture inside it that does its own
motion. Otherwise one transform overwrites the other. Place the statue box with the separate CSS property `translate`.

■ Top bar (fixed, white, padding 18px clamp(20px,4vw,56px))
- Left: the name, Imbue 400, 30px (phone 24px). Right: two links ["Scents", "How it works"], 16px, weight 600, letter-spacing .12em, 28px apart; then an
  outline pill ["Request a sample"], 13px, letter-spacing .1em, 1px white border at .7, padding 10px 20px. Its background is a dark tint, rgba(46,31,54,.28), so that the white
  text can be read on the bright clouds.
- Phone: no links. The pill stays at the right, 12px, padding 9px 14px.

■ Placement
- Background: a box 4% bigger than the screen on every side, hero_bg with object-fit cover. Behind it, for slow connections, a gradient #8FA9C4 → #C8B6C2 (60%) → #E7CFC6.
- Glow: radial-gradient(60% 50% at 70% 25%, rgba(255,236,220,.55), transparent 70%) over the whole screen.
- Big name: top 9vh, centred, Imbue 300, clamp(110px,21vw,360px), line-height .9, letter-spacing -.01em, white at .88. Phone: top 13svh, 27vw.
- Statue: height 92vh, bottom -2vh, left 50%, translate -38% 0, width auto and max-width none (a max-width squashes it). Its head covers the middle letters of the name. Phone: height 80svh, bottom -4svh, translate -50% 0. A long name is small on a phone: set its top so that the bouquet just touches the letters.
- Flowers: width min(42vw,620px), bottom -3vh, left one at left -4vw, right one at right -4vw. Phone: width 62vw, bottom -2svh, and 14vw past each side.
- Shade, only so that the text can be read: radial-gradient(55% 55% at 12% 88%, rgba(46,31,54,.55), transparent 70%). Phone: instead, a vertical gradient over the
  bottom 42%, transparent → rgba(46,31,54,.72).
- Text: left clamp(20px,6vw,96px), bottom clamp(40px,10vh,110px), max-width 560px. Phone: 20px at both sides, bottom 44px.
  Headline ["A garden at dawn," / "in a single spray."]: weight 500, clamp(30px,3.4vw,48px) (phone 28px), line-height 1.3, letter-spacing .02em, shadow 0 2px 24px rgba(60,40,70,.35).
  26px below, two pills, 12px apart, wrapping when they don't fit: the light one ["Request a sample"] with linear-gradient(135deg,#F6EFE9,#ECD9D3) and dark text #2E1F36;
  the outline one ["See the three scents"], 1px white border at .75, white at .06. Both weight 600, 15px, letter-spacing .1em, padding 15px 30px (phone 14px, 13px 22px),
  2px up on hover.

■ Opening (once). ease-out is cubic-bezier(.2,.7,.1,1)
1. Big name: letter by letter, from 40% lower and transparent, 1.4s, first letter at .15s, each next one .08s later.
2. Statue: from .3s, from 6% lower and 1.02x, over 2.2s.
3. Flowers: fade in from .9s over 1.6s.
4. Shade: from 1s over 1.5s. Headline lines: at 1.2s and 1.45s, from 24px lower, 1.2s. Buttons: at 1.8s, from 16px lower, 1.2s.
Everything also fades in from transparent. Petals are already falling at the start. Start when the background, the main picture and the flowers have loaded, and 2.5s after opening at the latest. Draw the starting state first, wait two frames, then start.
For screen readers, give the big name one aria-label and hide its letters.

■ Quiet motion (never stops). "A cycle" is the whole way there and back
- Background: 36s each way, from scale 1.04 and 1% left to scale 1.10, 1.5% right and 1% up.
- Glow: opacity .45 ↔ .85, 9s a cycle. Statue: from 2.6s, .6% up and 1.008x and back, 10s a cycle, origin at the bottom centre.
- Flowers: sway from their own bottom corner, the left one 1.6 degrees (7s a cycle), the right one -1.4 degrees (8s a cycle).
- Petals: 16 on a desktop, 9 on a phone, the six kinds in turn, each 18–44px wide, starting at top -8% and a random left 0–100%. Each falls 118vh in 11–21s
  at a steady speed, drifting 10–32vw left. Give each a random negative delay of 0–20s, so that the air is already full at the start. Opacity 0 →
  .95 in the first 10%, → 0 in the last 15%. The picture inside turns between -30 degrees at scaleX 1 and 60 degrees at scaleX .55, 2.5–5.5s each way.

■ Mouse (only with a real pointer)
- Depth: background .15, big name .3, statue .5, flowers .9. Mouse position is -.5 to .5 from the screen centre. Move each outer box the other way by position ×
  depth × 30px across and 18px down. Each frame, close 6% of the remaining distance.

■ Reduced motion
- Everything is in place from the start, nothing moves, and there are no petals.

## Checks for this scene

- At .6s the name is arriving. At 4s everything is there.
- Read the big name as a stranger would. Every word can still be read, and no first letter is hidden.
- The statue keeps its shape, and its face is clear of petals, text and the top bar.
- No straight cut edge shows where a flower picture ends, above all on the phone.
- The headline, the buttons and the pill can be read. If a light flower sits behind the headline, raise the shade by .15.
- With reduced motion, the picture is complete, without petals.

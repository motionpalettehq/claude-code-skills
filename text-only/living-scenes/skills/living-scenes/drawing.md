# Drawing the pictures in code

Use this when there is no image generator and the user has no photos. You draw the scene yourself, as SVG or on a canvas.
Drawn well, it looks like a screen print or a cut-paper picture book. Don't imitate an oil painting or a photo.

## The order of work

1. **One still first.** Draw the main picture at full size with nothing moving. Take a screenshot and look at it.
2. **Fix the drawing at least twice.** Compare it with "What goes wrong" below. Most of the quality comes from this step.
3. **Then the other pieces,** in the same style and with the same light.
4. **Then the motion,** from the scene's blueprint.

If you can't take screenshots, say so when you hand over, because nobody has looked at the drawing yet.

## How to make it look good

- **Colour.** Use the scene's palette, 5 to 7 colours, each in three tones: lit, middle, shaded. Shade towards a neighbouring
  colour (green towards blue), never towards grey or black.
- **Light.** One direction for the whole picture. Every solid thing gets a lit side, a shaded side and a shadow where it stands.
- **Depth.** At least five layers. Far ones are pale and low in contrast, near ones are dark and strong. Let them overlap.
- **Silhouettes.** A thing must be recognisable as a flat black shape. Get the outline right before adding anything inside it.
- **Three sizes of detail.** A few big shapes, some middle ones, many small ones. Put the small ones near the main subject and
  leave the place for the text calm.
- **Nothing twice.** Use a seeded random number for size, angle, colour and spacing, so that no two houses, leaves or waves
  are the same and the picture is the same on every load.
- **Hand-made edges.** Let long straight lines waver by 1 to 3px. Leave machine-made things straighter than plants.
- **Texture.** A fine, still grain over the drawing at 6 to 12% opacity. No blur, glow or soft halo around the shapes.

## How to build it

- Write one function that draws each kind of thing (a house, a branch, a wave) and takes its place, size, palette and random
  number. Call it many times. That gives you detail without hundreds of hand-written shapes.
- Keep each moving layer in its own transparent file or canvas, named as in the scene's table. SVG files in `img/` are fine.
- Draw once and then only move the result. Never redraw a picture on every frame.
- Turbulence filters are slow on phones. Put the grain on one still layer, or save the finished pieces as bitmap pictures if
  you have a tool for it.
- To turn a canvas or an SVG into a picture file, open it in the browser you use for the screenshots, at the size in the table, and
  save it from there: `canvas.toDataURL()`, or a screenshot with a transparent background. With no such tool, keep the drawing as
  an SVG file, or let the page draw it once into a canvas when it loads.
- Things that grow from a corner or an edge must run off the screen. Draw 15% more than is visible.

## What goes wrong

- Soft blobs with gradients instead of objects. Give them edges, a shaded side and a shadow.
- Round lollipop trees and flowers made of five equal circles. Vary the petals, turn some flowers away, add buds and leaves.
- One small object alone in an empty screen. Make the subject larger and let something pass in front of it.
- Everything equally bright. Squint at the screenshot: you should see three clear groups, dark, middle and light.
- Things that float. Check every foot, base and wheel.
- Faces and hands. Leave people out, or draw them small, from behind, with long limbs and no features.

## When you hand over

Say that the pictures were drawn in code, and that any of them can be replaced later by a file with the same name, the same
proportions and the same transparent areas.

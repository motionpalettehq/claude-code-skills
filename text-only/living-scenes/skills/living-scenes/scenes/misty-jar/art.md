# A jar in the mist: making the pictures with an image generator

For an image generator, if you or the user has one. Change what is in [ ] to suit the user. Without a generator, use the
user's photos or draw the pictures as described in `scene.md`.

Step 1  Artwork (made as separate pieces so they can be layered and animated)
Use the image generation feature to make the artwork and save it as PNG files in a folder named "art" inside this folder. Do not draw shapes with code.

This is the artwork for the first screen of the site of [a fictional Japanese tea shop "Asagiri"]. A tea jar and tea branches are layered over a background; only the branches sway, and tea leaves and petals drift down, so each part is a separate picture.

Style
- A moist, calm touch like modern Japanese nihonga painting (layers of mineral pigment on silk). Faint bleeding mist and a fine silk-weave texture. The quality of a museum folding screen or hanging scroll.
- Use only these colors: [young bamboo green #8FAE8B, celadon blue-green #A9C6BE, pale wisteria mist #D9D4E3, ink blue-gray #5E6B70, persimmon #D08A5C (only a little)]. No gold, gold leaf, black or primary colors. Do not use a plain ivory ground.
- No text, logos, numbers, signatures or seal stamps. No people.

Pictures to make
1. hero_bg.png (landscape 1536x1024) … a tea plantation in a misty mountain valley at dawn. Rounded rows of tea bushes wind from the foreground into the distance; the far mountains melt into the mist. The sky at the top right brightens into pale wisteria and pink. Keep the left half quiet, only mist and distant mountains. Do not draw the jar or the branches.
2. statue.png (portrait 1024x1536, transparent background) … [a large celadon tea jar (with a lid, round body, four small lugs on the shoulder, and a washi-paper cover tied with cord)]. Fine crackle glaze and a soft sheen. The whole jar fits in the picture. No stand, no shadow.
3. flowers_left.png / flowers_right.png (1024x1024, transparent background) … [tea-plant branches (white tea flowers and buds); the right one also has a few autumn-colored persimmon leaves] growing up from the bottom-left and bottom-right corners of the screen. They may be cut off along the two edges of the corner.
4. petals.png (1024x1024, transparent background) … [three young tea leaves and three white tea-flower petals], spaced well apart from each other.
If you cannot make a transparent background, fill the background with flat magenta #FF00FF instead (do not use a green ground, so the green leaves are not removed).

Step 2  Then: make the artwork lighter
Save the PNG files in the "art" folder as webp files in the "img" folder.
- hero_bg: webp, 1800px wide.
- The others: trim the transparent margins and save as webp with transparency, with the long side at statue 1500px and flowers 1000px. If magenta #FF00FF remains in the background, make the magenta transparent first (always check, because magenta can remain even in pictures that already have transparency).
- Cut petals.png into one piece per file: petal_1.webp to petal_6.webp (long side 160px).

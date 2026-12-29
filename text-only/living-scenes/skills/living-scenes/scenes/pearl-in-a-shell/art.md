# A pearl in a shell: making the pictures with an image generator

For an image generator, if you or the user has one. Change what is in [ ] to suit the user. Without a generator, use the
user's photos or draw the pictures as described in `scene.md`.

Step 1  Artwork (made as separate pieces so they can be layered and animated)
Use the image generation feature to make the artwork and save it as PNG files in a folder named "art" inside this folder. Do not draw shapes with code.

This is the artwork for the first screen of the site of [a fictional pearl jewellery brand "Selune"]. A shell with a pearl and waves in the foreground are layered over a background; only the waves sway, and small pearls and bubbles float up from below, so each part is a separate picture.

Style
- A soft, clear touch like an Italian Renaissance oil painting. Fine, careful, museum-quality painting. Do not copy any famous painting.
- Use only these colors: [calm-sea blue-green #7FB3B5, coral pink #E39B85, pearl white #F3EEE8, sand #D9BFA0, deep indigo #23384A (shadows only)]. No gold, black or primary colors.
- No text, logos, numbers or signatures. No people.

Pictures to make
1. hero_bg.png (landscape 1536x1024) … a calm sea at dawn. The horizon is one third up from the bottom, with a hazy headland at the right edge. The sky is blue-green at the top and coral and pearl near the horizon. Keep the left half quiet, only sky and sea. Do not draw the shell or the waves.
2. statue.png (portrait 1024x1536, transparent background) … [a wide-open scallop-like shell (pearly inside with coral and blue-green light) holding one large pearl]. An upright shape: clearly taller than it is wide (about 2:3), filling the height of the picture. No stand, no shadow.
3. flowers_left.png / flowers_right.png (1024x1024, transparent background) … [breaking wave foam and branching coral; the right one also has a small spiral shell and seaweed] rising from the bottom-left and bottom-right corners of the screen. They may be cut off along the two edges of the corner.
4. petals.png (1024x1024, transparent background) … [three small pearls and three clear bubbles], spaced well apart from each other.
If you cannot make a transparent background, fill the background with flat green #00FF00 instead.

Step 2  Then: make the artwork lighter
Save the PNG files in the "art" folder as webp files in the "img" folder.
- hero_bg: webp, 1800px wide.
- The others: trim the transparent margins and save as webp with transparency, with the long side at statue 1500px and flowers 1000px. For any picture with a green #00FF00 background, make the green transparent first.
- Cut petals.png into one piece per file: petal_1.webp to petal_6.webp (long side 160px).

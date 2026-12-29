# A statue among flowers: making the pictures with an image generator

For an image generator, if you or the user has one. Change what is in [ ] to suit the user. Without a generator, use the
user's photos or draw the pictures as described in `scene.md`.

Step 1  Artwork (made as separate pieces so they can be layered and animated)
Use the image generation feature to make the artwork and save it as PNG files in a folder named "art" inside this folder. Do not draw shapes with code.

This is the artwork for the first screen of the site of [a fictional perfume brand "Aurevia"]. A statue and flowers are layered over a background; only the flowers sway and petals drift down, so each part is a separate picture.

Style
- Soft oil-painting touch, like an old Italian ceiling fresco. Fine, careful, museum-quality painting.
- Use only these colors: [dawn-sky blue #9FB8D0, dusty rose #D49A9A, sage green #A8B89A, terracotta #C97B5A, white marble]. No gold, black or primary colors.
- No text, logos or numbers.
- The only figure is the statue: a profile view, an adult with a small head and slender build. Not cute, not anime style.

Pictures to make
1. hero_bg.png (landscape 1536x1024) … a dawn sky with drifting clouds, a row of cypress trees in the distance, and a little of a stone arch column at the right edge. Keep the left half quiet, sky only. Do not draw the statue or the flowers.
2. statue.png (portrait 1024x1536, transparent background) … a white marble goddess statue, from the waist to the knees. Profile facing right, a small crown of flowers, a flowering branch at the chest, cloth flowing from the shoulder. No pedestal, no shadow.
3. flowers_left.png / flowers_right.png (1024x1024, transparent background) … clusters of flowers growing up from the bottom-left and bottom-right corners of the screen. They may be cut off along the two edges of the corner.
4. petals.png (1024x1024, transparent background) … six fallen rose petals, spaced well apart from each other.
If you cannot make a transparent background, fill the background with flat green #00FF00 instead.

Step 2  Then: make the artwork lighter
Save the PNG files in the "art" folder as webp files in the "img" folder.
- hero_bg: webp, 1800px wide.
- The others: trim the transparent margins and save as webp with transparency, with the long side at statue 1500px and flowers 1000px. For any picture with a green #00FF00 background, make the green transparent first.
- Cut petals.png into one petal per file: petal_1.webp to petal_6.webp (long side 160px).

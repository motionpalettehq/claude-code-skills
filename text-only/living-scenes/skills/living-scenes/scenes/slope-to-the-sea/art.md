# A slope down to the sea: making the pictures with an image generator

For an image generator, if you or the user has one. Change what is in [ ] to suit the user. Without a generator, use the
user's photos or draw the pictures as described in `scene.md`.
Step 1  Pictures (the slope town at morning, dusk, night and as a sketch)

Use image generation to make the pictures, and save them as PNG in the small folders named for each set (a, b) inside this folder's "art" folder. (You may also save them straight into "art" without a, b — just keep the file names exactly as given.) Don't draw shapes with code. When they are saved, give a short report of the file names and sizes.

These are pictures for the website of [a fictional small inn called "SHIOZAKA", in a town on a stone stairway that runs straight down to the sea]. The site shows "one day" in the slope town. On the first screen, the same view of the slope town is used in four versions — morning, dusk, night, and an unpainted pencil sketch — each as a landscape picture for PC and a portrait one for phones.

How to paint (the same for every picture — this matters most)
- A style halfway between paint and pixels: build every surface from small square blocks of colour, like mosaic-like brush dabs. Shapes are crisp. Almost no outlines. No smooth gradients, no photographic texture.
- Bright, saturated colour. Base palette: [pink (#FF6FA5), coral (#FF8A6B), orange lamplight, teal (#39D0C8), violet (#5B2A86), night-sky indigo (#141A4A)].
- On wet stone steps and on water, lamps and the setting sun are reflected as tall, smeared vertical blocks of colour.
- Signboards carry only one common kanji each, such as [宿 (inn), 坂 (slope), 潮 (tide), 茶 (tea), 湯 (bath)], as decoration. No real shop names, logos or brands, no English letters, no numbers, no signatures, no watermarks.
- No people, cars or bicycles. No torii gates.
- The buildings and streets are original. Do not make them look like real buildings or a real town.

Pictures A (save to "art\a"; all landscape 1536x1024; the same composition four times, at different times)
1. town_morning.png … [A one-point perspective looking down from the top of a stone stairway that runs straight down to the sea. Both sides of the slope are packed with old two- and three-storey wooden houses and small shops (noren curtains, plant pots, vertical signboards, paper lanterns, tiled roofs). At the bottom, far away, a shining blue sea, a small harbour lighthouse and a distant island. In the right foreground, the inn's entrance (a lattice door and a noren reading 宿). An old utility pole and wires partway down the slope.] The sky is the top quarter of the picture. The stone steps are wet and shine in places.
   Time: morning. The sky goes from pale pink to light blue, the sea sparkles, the lanterns are off. Soft morning light.
2. town_dusk.png … Edit picture 1 and keep exactly the same composition, buildings, slope, sea and lighthouse position; change only the time to sunset. The sky is coral, orange and pink, the sun is sinking into the sea, long orange light runs down the steps. The lanterns are starting to glow.
3. town_night.png … Edit picture 1, keeping exactly the same composition, and make it night. The sky is deep indigo (#141A4A) to violet, with stars and a thin moon. Windows, lanterns and signboards glow pink, orange and teal, reflected as tall streaks on the wet steps. The lighthouse beam, and a strip of moonlight on the sea.
4. town_line.png … Edit picture 1, keeping exactly the same composition, and turn it into the "sketch" before painting: on off-white paper (#FFF1E0), only thin indigo lines outlining the buildings, slope, sea and lighthouse. No fill, no shading. A few light-blue guide lines.

Pictures B (save to "art\b"; all portrait 1024x1536; the same composition four times, at different times)
5. town_morning_tall.png … 5–8 are the same slope town as A, as portrait pictures for phones. [A one-point perspective looking down a narrow stone stairway that runs straight down to the sea. Old wooden houses and small shops on both sides. At the bottom, far away, a shining blue sea and a small harbour lighthouse. An old utility pole and wires partway down.] The top third is sky and sea, kept quiet so text can sit there. Time: morning (same colours as 1).
6. town_dusk_tall.png … Edit picture 5, keeping exactly the same composition, and make it sunset (same colours as 2).
7. town_night_tall.png … Edit picture 5, keeping exactly the same composition, and make it night (same colours as 3).
8. town_line_tall.png … Edit picture 5, keeping exactly the same composition, and make it a pencil sketch (drawn like 4).

Step 2  Then: make the pictures lighter
Take the PNGs in the "art" folder (they may be split into a, b or sit directly in "art" — find them by file name) and save every one into the "img" folder as webp, with the same name and the same size (you may use Python's Pillow). Convert to RGB and use the maximum compression effort (method 6). Quality 84.
- Resulting webp files: town_morning, town_dusk, town_night and town_line, each in landscape and as _tall portrait: 8 in all.

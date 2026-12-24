# Frame: the 3D table (2026-12-24)

Status: **approved 2026-12-24, steps 1 and 3 built**: the playtest page has the 3D board for all six armies, with a
switch to the flat one. The author: "Yes, put the 3D board in with Rome and Carthage. It looks great!" The look
sample (`node art3d/build.mjs` into `dist/art3d/`) draws with the same `art3d/table.js`.

The author: "frame out the concept and design for the a great upgrade to art. I want it to be 3D, with a detailed
board with a stylized 3d token for terrain, troops, and obstacles."

## The idea
A commander's map table. The board is a walnut frame with brass lines and corners, and the ground inside it is
carved and painted. Every troop is one painted figure on a round enamel base. The enamel is the badge from the 2D
art, so the two versions are the same game.

## What each part looks like

| Part | Design | In the sample |
|---|---|---|
| Board | One carved surface, light and dark squares with a shallow groove between them; files and ranks in brass | Yes |
| Troops | One large figure to a token, wide shoulders, oversized shield or weapon, about 0.8 of a square tall | All six armies, 31 figures |
| Base | Enamel in the army's colour with a gold rim, the unit's badge on top. A red rim means wounded | Yes |
| Woods | Four or five trees at the corners of the square, so a figure can stand among them | Yes |
| Marsh | Sunk, dark water, reeds and lily pads | Yes |
| Hill | Stands a third of a square above the ground, flat on top; hill squares join into one hill | Yes |
| River, ford | Cut into the land; a ford is raised gravel and stones | Yes |
| Ditch | Cut deep, stakes leaning toward the enemy | Yes |
| Pit (England) | A round hole with stakes | Yes |
| Wall (samurai) | Dry-laid stone, coping on top, as high as a man's chest | Yes |

## Rules the art follows
1. **Shape before detail.** A unit is known by its outline from above and behind: tall shield, long spear, horse,
   elephant, machine. Fine work never carries information.
2. **Colour is the side.** Enamel and cloth: Rome purple and red, Carthage teal and ivory.
3. **Your own men stand three-quarters on.** Square to the enemy, their shields can't be seen from your seat.
4. **Height means something.** Only a hill lifts a figure. Trees and walls block shots, so they are the only tall things.
5. **There is always a flat view.** "Plan" looks straight down and takes the figures off, leaving the badges. It is
   the answer to one figure hiding another, and to small phones.
6. **Sculpted in code, no downloaded models.** Everything is built from simple shapes in `troops.js` and `ground.js`,
   so it stays in the repository, has no licences to track and is changed by editing a number.

7. **No bead eyes and no moulded chests.** Eyes are narrow and lie in the shadow of the brow. The author on the first
   figures: "the eyes look silly, the breastplate on the Roman commander looks like boobs".
8. **Clothes are made, not coloured on.** A tunic has folds and a border, a boot has laces, armour has its hoops, rings
   or straps. Joints share one round end, so an elbow or knee is a bend and not two parts touching.

## Known risks
- **Hidden pieces.** At a low angle the front rank covers the second. The default angle and the plan view answer it;
  a game played only at the low angle would be hard to read.
- **Phones.** The board draws in about 60 calls and 580,000 triangles, shadows included (230,000 before the figures
  were refined). A recent phone should manage it, but it has only been run on this machine's software renderer, never on a real phone.
- **Size.** The 3D library adds about 700 KB to the page (161 KB), loaded only when the 3D board is used.
- The figures are from memory of the period, not checked against sources, like the 2D badges.

## Building it, if the look is approved
1. **Built.** The 3D board in the playtest page, as a choice beside the flat one: same rules, same taps, same saves.
   A browser that can't start 3D gets the flat board and is told so.
2. **Moves you can see** (a piece slides and a shot flies already). Still to do: a figure walks, a shot flies, a taken piece falls, an elephant runs.
3. **Built.** The other four armies: 20 more figures in `troops2.js`. The man, the horse and the armour they share are
   in `parts.js`.
4. The 3D board becomes the default once a full game has been played on it without switching back.

5. **A second style** to choose from, once this one is finished: carved wood or marble with light, faded paint on the
   accents (the author, 2026-12-24). Every shape is already coloured by name, so this is a second set of colours and
   surfaces on the same figures, with the grain or veining drawn in code.
   **Its own sculpts** (2026-12-24). A finish on the assembled figures, then those figures fused into blocks, both failed: the
   painted men have limbs held out and too much detail, so in wood they came out ragged and mottled. `art3d/carved.js` is a
   second, simpler set made as solid forms: arms on the body, legs closed, weapons against the shoulder, a plain turned base,
   and one even wash of the army's colour on a shield, crest or cloth. `art3d/block.mjs` carves them at build time into
   `dist/art3d/blocks/<ARMY>.js` (0.7 to 0.9 MB, fetched only for a carved style). In plan view the badges show instead. If a
   file will not load, the painted figures are drawn in the finish below. The first version was:
   **Built** (`art3d/carve.js`), on the look page and as a choice on the playtest page: from each shape's paint colour it works out how much paint
   survives, so skin, iron and leather are bare and cloth and shields keep a worn coat. Drawn by software, marble
   takes about a third longer a frame than the painted style; not yet timed on a phone.

## Decided by the look being approved
Painted figures with large heads and shields, one to a token, Rome and Carthage first. The questions were:
1. Is the look right: painted wooden figures, large heads and shields? Or closer to real proportions?
2. One figure to a token (recommended: it reads at phone size), or a small group of three?
3. Step 1 first with only Rome and Carthage (recommended), or all six armies before it goes in the game?

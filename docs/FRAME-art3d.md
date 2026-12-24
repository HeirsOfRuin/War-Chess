# Frame: the 3D table (2026-12-24)

Status: **proposed**, with a working sample of Rome and Carthage (`art3d/`, built by `node art3d/build.mjs` into
`dist/art3d/`). Nothing here is in the playtest page yet.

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
| Troops | One large figure to a token, wide shoulders, oversized shield or weapon, about 0.8 of a square tall | Rome (5), Carthage (6) |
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

## Known risks
- **Hidden pieces.** At a low angle the front rank covers the second. The default angle and the plan view answer it;
  a game played only at the low angle would be hard to read.
- **Phones.** The sample draws in about 60 calls and 230,000 triangles, shadows included. That should suit a recent
  phone, but it has only been run on this machine's software renderer, never on a real phone.
- **Size.** The 3D library adds about 700 KB to the page (now 154 KB).
- The figures are from memory of the period, not checked against sources, like the 2D badges.

## Building it, if the look is approved
1. **The 3D board in the playtest page**, as a choice beside the flat one: same rules, same taps, same saves.
2. **Moves you can see:** a figure walks, a shot flies, a taken piece falls, an elephant runs.
3. **The other four armies:** 20 more figures (England, the Mongols, the samurai, the Vikings). Each reuses the man, the
   horse and the shield already built.
4. The 3D board becomes the default once a full game has been played on it without switching back.

## For the author to decide
1. Is the look right: painted wooden figures, large heads and shields? Or closer to real proportions?
2. One figure to a token (recommended: it reads at phone size), or a small group of three?
3. Step 1 first with only Rome and Carthage (recommended), or all six armies before it goes in the game?

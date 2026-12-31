# Art review (2026-12-31)

The author: "Go over art to see what can be improved even more? I want it highly polished and detailed". Looked at on a phone-sized screen, from the player's usual view and close in, on four boards: Rome, England, the Vikings and Assyria, each with its opponent.

## What held it back
The shapes were good and the surfaces were not: every one was a smooth single colour. Mail, cloth, wood and skin had one finish, nothing was darker in a corner than on an edge, and every man in a line was the same man.

## Done
| What | How |
|---|---|
| Mail has rings, wood and leather grain, cloth a weave, plate scratches and a stronger shine | `art3d/paint.js`. Computed as it is drawn: no pictures fetched, no faces added |
| Dark in the folds, under helmets and behind shields; light on what faces up; dust at the feet | Each figure is shaded once when built, about 4 ms each |
| No two men alike: a slightly different shade, height and stance, which stay with the man | `know` and `own` in `art3d/table.js` |
| A soft shadow where a base meets the ground, and finer grass close in | `art3d/table.js`, `art3d/scene.js` |
| Hands: the sleeve poked through the fist. Mended | `art3d/parts.js` |
| The ground: earth worn bare in patches and round houses and the gate, small stones, clumps of curved grass, flowers by water and on the open field, short dry grass on the hill; a duller bed at the ford | `meadow` and `worn` in `art3d/ground.js`, `landMaterial` in `art3d/scene.js`. Everything keeps to the corners and edges of a square, clear of a base, because none of it is a rule. The maple and marble boards have none of it |

Cost, on this machine's software renderer: 272 ms a picture for 270 before at the usual distance, 235 for 226 close in. A phone's own chip is not measured. If it can't keep up the board draws less sharply, as before.

The ground adds about 7% at the usual distance (262 ms for 245) and 4% close in (203 for 196), two runs each, and one more thing to draw.

## Next, in the order recommended
1. **Faces and heads.** Three or four beards, faces and helmet trims among each army's foot, so a line is a crowd.
2. **Shields.** Painted devices with worn edges and planks, checked against the period first.
3. **Woods, water, walls and houses** in the same finish as the men.
4. **Blows.** Dust from hooves and falls, a flash on steel, a flag that moves.
5. **The menu.** The lower third of the front page is empty, and the thin icons are plainer than the board above them: carved brass ones, and a scene for each campaign.

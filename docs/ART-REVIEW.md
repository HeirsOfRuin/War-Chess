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
| Faces and heads: four men of every foot kind and two of every rider. Each has his own face, skin, hair, beard and helmet or cap. Commanders, elephants, engines and wagons stay one of a kind | `art3d/looks.js`. A look follows its man, and never touches the weapon, the colour of the coat or the colours of the shield, which say what he is. Off the carved boards |
| Shields: a painted face for each, with boards, brush marks, chips and a worn rim. The Gauls and the bondi have four designs in the same two colours; every other kind has one | `art3d/shields.js`, one picture drawn in code when first needed. What each rests on: `docs/HISTORY-shields.md` |
| Woods, water, walls and houses: pines in ragged tiers, oaks and birches with leaves and bark; chiselled stone with moss and lichen; planks and beams whose grain runs the long way; cracked daub. The river is one sheet that knows how deep it is: clear at the bank, dark in the middle, foam where it meets land or a stone. The ford is now wet, with stones standing out of it | `groundStuff` in `art3d/paint.js`, `leaves` in `art3d/kit.js`, `tree` and `sheetOf` in `art3d/ground.js`, `waterMaterial` in `art3d/scene.js`. The maple and marble boards keep plain carved trees and walls |
| Blows: dust from feet, hooves and falls in the colour of the ground, spray at the ford, a flash and sparks where a blow lands, smoke from the war wagon's guns, chips where a shot strikes. The banners of six Commanders and the pennons over a gate bend and fly | `art3d/blows.js`, one more thing to draw while a move is in the air and nothing after. Flags move only while the board is being drawn anyway, and hang in a fold when it is still: flags that never stopped would keep a phone drawing all battle. None on the maple and marble boards, or with movement turned off. It shows what has happened, never what a move is worth |
| The menu: brass coins for icons, a picture for each campaign, the board filling the front page, army names no longer cut short in the battle bar | `play/page.html`, `play/scenes.mjs`; `docs/STYLE.md`, "The menu". The eight pictures add about 0.4 MB to the page |
| The hill and the siege: three lines of small print under "Your move" are now a row of marks (value held, turns left, the double move, reinforcements), always one line high on a phone held upright. A tap says them in words | `clock` and `marksHtml` in `play/page.html` |
| Eyes hidden by helmets: Rome's general, legionaries and horse, the samurai, the king of England | `bowl` in `art3d/parts.js` is open below the rim; use it, never a whole ball, for a helmet. Look at every new face from in front, close to |
| Men were left-handed | Troops are written weapon at +x and built through a mirror (`buildTroop` in `art3d/troops.js`, `carve` in `art3d/block.mjs`); a Commander is written the right way round. Anything that must read one way, as a coat of arms or a coat's lapel, turns itself back when `m.flip` is set |
| A flail that pushed | The head is a joint of its own (`fl` in `art3d/rig.js`), hung from the staff. Look at a new weapon's blow from the side, a frame at a time: a shaft that lies across the body hardly moves when the shoulders turn |
| A bill used as a spear | Both hands on the shaft: `rig.js` gives a weapon held in two hands the blow over the shoulder, and a long one held in one hand the thrust. He is a spearman since 2027-01-01, with a two-handed thrust of his own (`BM: 'thrust'`) |
| One blow for everything | `blow` in `art3d/table.js` bent every piece forward like a man on foot, so wagons tipped and horses dived. It now has a way of moving for men, riders, elephants and wheels. A new kind of troop has to be given one of the four |

Cost, on this machine's software renderer: 272 ms a picture for 270 before at the usual distance, 235 for 226 close in. A phone's own chip is not measured. If it can't keep up the board draws less sharply, as before.

The ground adds about 7% at the usual distance (262 ms for 245) and 4% close in (203 for 196), two runs each, and one more thing to draw.

The faces add about 2% (267 ms for 260 at the usual distance, 206 for 204 close in, two runs each, one after the other). There are 80 things to draw for 52, so a phone with a slow processor is the one to watch. The extra men are built one a picture after the board opens, so that it opens no later.

The helmets, caps and beards are from memory of each period. They wait for the dress check.

The painted shields cost nothing that could be measured (262 ms for 266 at the usual distance, 205 for 209 close in, two runs each), and have fewer faces than the raised bars they replace.

The scenery was timed on one board crammed with every kind of ground at once: 291 ms for 256 with the whole board in view, 308 for 269 at the usual distance, 242 for 213 close in (11 to 16% more; one run against the average of two). It takes about 0.44 s to build for 0.22, once a battle. Water lies still between moves, because the board is only drawn when something on it changes, which is what keeps a phone cool.

## Next, in the order recommended
Nothing is waiting on this list. What comes next is decided from how it plays on a phone.

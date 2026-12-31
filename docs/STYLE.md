# Style: draft standard (2026-12-26)

Status: **walnut and brass chosen by the author on 2026-12-26; the battle, setup and victory screens are built.** The page is `style/index.html`, its pictures rendered from the
real board. The author: "a style design review and write up a couple examples of what style this whole game should have as it's format and
standard... Something that builds off of the painted 3d map and tokens."

**Recommended: walnut and brass.** The screen is the commander's map table. Bars are rails of the board's own walnut frame with one brass line; the one
thing to press is a brass plate; the rest is cut into the wood. Tabletop #24150c, walnut #432710, rail #5a3820, brass #dba93c, polished brass #f0d68e,
ivory #f4e9d0.
**The other: the campaign map.** The board lies on a painted linen map and the screens are its margins: ink borders, engraved lettering, wax red for the
one thing to press. Linen #eee4c6, map ground #d3c69b, ink line #57462b, ink #2d2417, river #56808c, wax red #a8321f.

## What the review found
Keep the board, the figures and the badges. Fix: cream web panels round a carved frame; a first screen with 13 army boxes and no soldier; blue and red
rings that fight the army colours; seven buttons of equal weight; a victory screen that is a notes form.

## The standard, whichever is chosen
- **Materials.** Painted figures, enamel badges, walnut, brass, ivory. No glass, neon, plastic or plain web panels. Light from the upper left.
- **Colour.** An army's colour marks that army and nothing else. Brass: you can act on it. Red: danger (a shot, a capture, a threatened Commander).
- **Lettering.** Cinzel for the name, screen titles and whose turn it is. Alegreya for all reading, never under 15px in the game.
- **Figures.** Known by outline first. One to a base, three-quarters to the player. Gear checked against its period before the art is final.
- **Ground.** Carved and painted into the board. Only rocks, walls, woods and hills stand tall. A hill is ochre where the field is green, with a stony lip: its edge is a rule, and from above the slope can't be seen. A mark on the ground always means a rule.
- **Words and motion.** Say what happened, plainly. Pieces slide, strike and stop. The screen moves for one thing only: when the
  player is zoomed in, the camera slides just far enough to show the next move, before it is played. It can be switched off (View).

## Order, if walnut and brass
Battle screen; rings (brass and black tested against blue and red on the samurai and Hussites, who wear black and gold); title and setup; victory;
rules and records on ivory cards.

## Built (2026-12-26)
- **Battle screen.** Walnut rails with a brass line, army badges in the top bar, one brass button, ivory drawers, a walnut tabletop. The status is one
  line at every width: a second line made the bar grow and the board jump, and it only showed with the real lettering loaded.
- **Rings.** Replaced on 2026-12-27, below. Blue and red, and brass and black, stay under View.
- **Moves.** A painted man rocks as he walks, a horse canters, the striker leans in, the loser topples; a wound shows when the arrow lands. Maple and marble
  pieces are lifted and set down whole, as a hand would. About 0.7 s for a step, 1.3 to 2 s for a capture. The enemy waits until it is over, and so does the
  result. Taking a move back plays nothing. With the phone's "reduce motion" on, pieces don't animate. The figures are single models: arms and legs don't
  move on their own.
- **Setup.** The two armies picked stand on the real board, on the battlefield picked, above the choices on a phone and beside them on a wide screen. Quick battle
  is the brass button and stays in reach; the rules are an ivory card. The light theme is gone: one look, day and night.
- **Victory.** The winner's badge, one line on how it ended, then the next battle. Playtest notes fold away under it.

## The setting (2026-12-27)
The author: "Anything else we can do to improve the art and polish of the design?" then "Yes, start on the ground, lighting, ring colours and phone camera".
All of it is `art3d/scene.js`; its pictures are drawn by the machine from fixed numbers, nothing is downloaded.
- **Ground.** Blades of grass, combed two ways on neighbouring squares, worn earth and grit, softer grooves, ripples on water. `soil` on each point of the land says
  grass or earth.
- **Table.** Long-grained planks and a campaign map under the board, no real place and no names, kept dark so the board stays the brightest thing. Lamplight falls away to the corners.
- **Light.** One for each battlefield (`LIGHT`): midday on the open field, late sun and long shadows on the hill, a cool morning at the ford, haze and thin smoke in the village.
- **Rings.** Each army's own colour (`LIVERY`); an ivory edge is yours, a black edge is theirs. A wounded man's ring is red dashes on ivory for every army: a plain red one
  could not be seen on England's red base.
- **Phone.** The width runs out before the height, so the picture is drawn 1.25 times as tall (`k` in the camera): ranks stand about 25% further apart and men are taller; a square is no wider.
- **Cost.** Drawing one frame takes 16 to 24% longer on a machine with no graphics card. Not measured on a phone. The board is only redrawn when something moves.

## Sound and big moments (2026-12-27)
The author: "While that runs, add the sounds and big moments".
- **Sound** is `play/sound.js`: every sound is made by the browser from numbers, no recordings. Feet, hooves, wheels, bowstrings, iron, wood, horns and drums; nobody cries out.
  Each army has its own call on the sort of horn it had (the tunes are invented). Sounds are timed from the 3D board's own clock, so a blow is heard when it is seen.
- **On by default, one button** in the board's corner turns it off, and the choice is kept. No browser lets a page make a sound before it is touched.
- **No sound ever warns** of a move to come: the author's rule on warnings holds for the ears too.
- **Moments.** A ribbon and a horn call for reinforcements, a Commander's fall and a rout. The ribbon lies at the far end of the board from what it tells of.
- **The end.** The last blow is played at two thirds speed with the camera closer; the beaten army runs for its own edge, the winners raise their weapons, and the result
  names who each side lost. On carved boards the beaten pieces tip over, as a chess king does. Men who have run stay off the board; Undo brings them back.

## The beads (2026-12-29)
The author: "Let's make the beads an animated visual on the page". Each army's ten beads are on a brass rod in the top bar and on another along its edge of the 3D board, and the two move together.
- **One bead, one slide.** It leaves as the string is let go, swells a little so the eye finds it, knocks against the spent ones and comes to rest. A pilum's two go one after the other.
  The number falls as each one lands, with a small wooden click. At a supply cart they slide back when the man gets there.
- **Taking a move back, or loading a battle, shows the beads where they are.** So does a browser set to less motion.
- `slideBeads` in `play/page.html`, `beads` and `slide` in `art3d/table.js`; both use 520 ms a bead, 230 apart. On a phone the rod runs under the badge, so a bead has further to go.

## The menu (2026-12-29)
The author: "reestablish the menu to be a polished and professional style that can be used for the next dozen builds or more. I don't like having to change it every time we add a campaign or battle."
- **Five doors:** Campaigns, Scenarios, Battles, Rules, Settings. Each opens a page of smaller buttons, and a page never does more than one job. A campaign under way has a brass button above the five.
- **One part for everything: the plate.** An icon or a badge, a name, one line under it, and an arrow (it opens something) or a gold edge (it is chosen). Brass all over is kept for the one thing to press next.
- **The menu writes itself.** A page is a path (`scenarios/zizka/brod`) and one line in `PAGES` in `play/page.html`; its lists are read from the game's tables. To add:
  | What | Where | Menu work |
  |---|---|---|
  | A campaign or a battle in one | `src/campaign.js`, `src/story.js` | none; for its picture run `node play/scenes.mjs <id>` once, or it shows its badge |
  | An army | `ARMIES`, its badge, `RULE_ARMIES` | none |
  | A field or a map in testing | `MAPS` in `src/setup.js` (`trial: true` gives it the tag) | an icon in `ICON`, or it gets the open field's |
  | A set piece like the hill or the siege | `MAPS`, and its key in `SCENES` with a line in `SAY` | those two |
  | A rule topic | a `<details class="topic">` in `#rulesText` | an icon, or it gets the book |
  | A new kind of page | | one line in `PAGES` |
- **Back** goes to the page you came from, as does Escape. After a battle you are on the page you chose it from.
- The rules are one text, shown a topic at a time in the menu and folded in the drawer during a battle.
- Walked by machine at 390, 360 and 1280 wide: no page scrolls sideways and no button is under 44 pixels.
- **2026-12-31, polish.** Icons are struck brass coins the size of the armies' badges (`COIN` in `play/page.html`: give it the same line drawing as before). Each campaign's plate is a picture of its leader and his men, taken from the game's own figures and ground by `play/scenes.mjs`; `MOOD` there sets its sky, hills and who stands by him. On a phone the front page's board takes whatever height the buttons leave. The weather and the hills are for mood, not history.

# Campus Martius: spec

Status: **draft v0.1** (2026-12-22). Stage 1 of the game-building workflow
(`Game-Workshop/skills/game-building/SKILL.md`). Kill gate: **in progress**, round 1
(`docs/KILLGATE.md`).

## The premise

Chess as the base for a strategy game in which each side is a historical army. Same
board for everyone, chess's win condition, but armies that play differently: chess
mixed with a war game. First matchup: 14th-century England against the 13th-century
Mongols. Digital, played against an engine.

## Decisions

| Date | Decision | The author's words |
|---|---|---|
| 2026-12-24 | The Hussites get badges and painted 3D figures and go on the playtest page. No carved blocks yet: in maple and marble the painted figures stand in | "Yes, make the badges and figures and add the Hussites" |
| 2026-12-24 | The Hussite rules and roster built and measured (round 38). Changed on the numbers, the author's to overrule: wagons proof against arrows, crossbows 4, two crossbowmen into a shield wall, wagon value 3, 5 crossbowmen and 9 flailmen | "then start building the Hussites" |
| 2026-12-24 | Standard, together: the volley (two longbowmen shoot into a shield wall) and Viking bowmen at range 3 (round 37). The page marks the Vikings' men that two longbowmen have covered. Battles in progress keep their old rules | "Yes, make both standard, then start building the Hussites" |
| 2026-12-24 | The wood and marble pieces are their own sculpts (`art3d/carved.js`), simpler than the painted figures: arms on the body, tunics and cloaks closing the legs, weapons against the shoulder, plain bases, one even colour an army on a shield or crest | "Remember to make the wooden and marble pieces as a different model to the other pieces. The limbs should be close to their bodies, and everything should be more simple. Make sure they aren't so mottled that they look ugly." |
| 2026-12-24 | The round 34 fixes are standard: Carthage with 3 slingers, 3 Africans and 5 Gauls, slings 4, elephants charge 4; the samurai's mounted bow shoots 2 (`V04`). Battles in progress keep their old rules | "Yes to all" |
| 2026-12-24 | The Hussite war wagon shoots 2; the first Hussite test leaves out the field guns for two more crossbowmen; the Vikings are strengthened before the Hussites are built | "Yes to all" |
| 2026-12-24 | The carved styles redone: each piece is one block, figure, mount and domed base together, like a chess piece, with dark stain in the cuts and only a trace of paint | "I do want to retry the wood and marble. They were meant to be a carved one piece token, like chess pieces are" |
| 2026-12-24 | The Hussites framed as the seventh army (`docs/FRAME-hussites.md`). A proposal; nothing built | "While that runs, start framing the Hussites as the next army." |
| 2026-12-24 | The playtest page's defaults: quivers of 3 for every archer, refilled beside the Commander, and scorpions with 3 bolts and no refill, always as a pair (round 33: limiting only the scorpions leaves Rome 8% ±7 v England). A battle in progress keeps the rules it began with | "Yes to all" |
| 2026-12-24 | *(Replaced by reinforcements, 2026-12-27.)* The Mongols attack the hill with 55% more troops; everyone else keeps 40% (round 29) | "Yes to all" |
| 2026-12-24 | Maple and marble on the playtest page, beside the painted style | "Yes to all, and add both maple and marble" |
| 2026-12-24 | Scorpions with 3 bolts and no refill (`scRefill: false`), a choice on the playtest page; measured in round 33. Archers still refill beside the Commander | "Yes, build and test the no-refill scorpion rule" |
| 2026-12-24 | The carved styles, as a sample on the look page: maple and marble, a pale block for one side and a dark one for the other, faded paint on cloth, shields and bases | "Also begin working on the example marble and maple wood carved tokens" |
| 2026-12-24 | The figures for England, the Mongols, the samurai and the Vikings, so every battle can be played in 3D; the elephant's and horses' eyes set in under a lid | "While that runs, start the figures for the other four armies / The elephant still has funny eyes" |
| 2026-12-24 | The second style: carved figurines, in wood or in marble, with light, slightly faded paint for accents. Not built yet; the same figures in other colours and surfaces, so it needs no second set of sculpts | "The other [style] I am thinking a choice between wooden or marble carved figurines, with some lightly (slightly faded) painted colors to add some accent and life" |
| 2026-12-24 | The figures refined: narrow eyes in the shadow of the brow instead of beads; Rome's general in a plain cuirass with a sash, no moulded chest; tunics with folds and borders, laced boots, strap skirts, hooped and mail armour, draped cloaks. These hold for the four armies still to come | "the eyes look silly, the breastplate on the Roman commander looks like boobs, and I'd like armor or clothes to be a bit more refined" |
| 2026-12-24 | The 3D look is approved and goes into the playtest page for Rome against Carthage, beside the flat board. Joints smoothed and the sling redrawn | "Yes, put the 3D board in with Rome and Carthage. It looks great! Though some slight polishing on the joints would likely be good. And the slingers sling looks ridiculous." |
| 2026-12-24 | A second art style, so players can choose. Later: after this one is finished | "Once this one is done and figured out, I'd like to look at an alternative style, so players could choose which they preferred." |
| 2026-12-24 | Test the balance of Carthage (round 30), and quivers of 3 for scorpions as well as archers (round 31). A switch (`quiverFor: 'all'`); no default changes until it is measured | "Begin testing balance of the new armies and the 3 quiver for the Scorpions as well" |
| 2026-12-24 | *(Replaced by reinforcements, 2026-12-27.)* The hill attacker has 40% more troops by default on the playtest page; equal armies stay a choice. After round 27 (holder's wins 50 to 67% with it and double turns) | "Yes, put +40% on the page and run both tests" |
| 2026-12-24 | Carthage, Hannibal's army, as the sixth: the only army on the author's first list not yet built. Roster, envelopment, elephants that panic, and the art are taken on recommendation and the author's to change | "Also begin working on the next army" |
| 2026-12-24 | The art goes to 3D: a detailed board, and stylized 3D tokens for troops, terrain and obstacles. Framed in `FRAME-art3d.md` with a sample to judge; not in the game until the look is approved | "frame out the concept and design for the a great upgrade to art. I want it to be 3D, with a detailed board with a stylized 3d token for terrain, troops, and obstacles" |
| 2026-12-23 | Hold the hill: on every third of its own turns the attacker moves twice (`rules.hillTempo` 3). The details are taken on recommendation: two different pieces, each may take or shoot, the second may be skipped, and the Mongols can't call Tumen on that turn. Being measured (round 27) | "give the hill attacker two moves every third turn" |
| 2026-12-23 | Scorpion bolts wound a man in a shield wall (`rules.boltsPierce`); only the Vikings' shield wall ever stopped a shot, so "formed footmen" is read as that. Bows and pila are still stopped | "I don't think the scorpion should be stopped by formed footmen." |
| 2026-12-23 | Heavy lancers weakened. The form is taken on recommendation and the author's to change: no knight's move; ride up to 2 in a straight line to empty squares, take only by a charge of 2 or 3 (`rules.lancer` 'ride', `lancerCharge` 3). Being measured (round 26) | "The lancer is too strong, it moves way to far." |
| 2026-12-22 | The premise: chess as the base, historical armies as the pieces | "Could we use chess as a basis to design our own strategy game? Using a variety of ancient civilizations as thenes for Gabe pieces? 14th century England, 2nd century Rome, Hannibal and his army, 12/13th century Mongolians, Japanese Samurai, 10th century Vikings, etc." |
| 2026-12-22 | A chess-like goal, with more options; chess mixed with a war game | "The idea is an end have similar to cues, bit with more possibilities. Like chess mixed with a war game." |
| 2026-12-22 | Digital; Kamakura-era samurai; England against the Mongols first | "Digital, Kamakura samurai, start with England vs Mongols." |
| 2026-12-22 | One player against the engine for now; may grow later | "It's for me, but it could lead to more later. For now I am it" |
| 2026-12-22 | Fixed armies; points-based army building later | "Fixed army to start, we will look at point buying in the future" |
| 2026-12-22 | This repository | "I added a reop cashed war chest" |
| 2026-12-22 | Taken on recommendation, the author's to change: the chess-war hybrid (direction B): a 10×10 board, terrain and hidden setup first, command limits only if they earn a place; no dice | (recommended; no answer yet) |
| 2026-12-22 | Shoot-then-step stays; the kill gate decides | "keep shoot then step, let the numbers decide." |
| 2026-12-22 | Push to `ccr-f40d1648-y3j59x`; build quivers for horse archers (kill gate rounds 2-3: Mongols won 93-100% because they choose when to engage) | "Push it to ccr-f40d1648-y3j59x, then build quivers" |
| 2026-12-22 | Build and test set bills: Mongol cavalry that takes a piece and ends beside an English billman (variants: also men-at-arms; any move, not only a capture) is struck down | "Build the billmen counter-charge rule and test it" |
| 2026-12-22 | Test billmen that move 1 square along a row or column; men-at-arms stay slow | "I think billmen should be more maneuverable, where as the men at arms are slower, so that is good" |
| 2026-12-22 | Playtest page: warn when a Commander can be taken; shade an archer's field of fire | "Didn't show when in check. archer range was confusing and odd." |
| 2026-12-22 | Test the shooting fixes with set bills on: shooting over friends plus range 4; a volley (a longbowman with another beside it on a row or column shoots 1 further); a horse bow of range 1 | "Run the shooting tests with set bills on" |
| 2026-12-22 | Each side also places 2 terrain tiles in its own half, after the middle ones, taking turns; marsh not in its own three deployment rows (assumed, so it can't trap its own cavalry); measured as a rule | "I think a pair landscape tiles on your side of the board as well would be handy" |
| 2026-12-23 | Build and measure two rules. Quivers of 3 for every archer (longbowmen, bowmen, foot archers, mounted warriors, horse archers), refilled by ending a move beside the Commander; scorpions and pila exempt. The hill goes to whoever has more army value on it when time runs out, level to the holder. Quivers are a choice on the page, off until measured; the hill rule is on | "Thiughts on making the quiver the default for all ranged units?"; "Yes" (to building and measuring both) |
| 2026-12-23 | Lines of 3 are the default under v0.3 (round 22: the Viking draws gone, 30% to 0% against England and Rome) | "make lines of 3 the default" |
| 2026-12-23 | The computer attacking the hill commits: each turn it shoots, takes or closes, and does not step back or sideways short of the hill's edge (unless every such move loses at once) | "While that runs, make the hill attacker commit" |
| 2026-12-23 | Four mounted warriors are the standard samurai army (was five): 5 retainers, 2 foot archers, 7 followers, value 41.5; both formations redrawn. After round 20 | "Yes, make four mounted warriors the standard samurai army" |
| 2026-12-23 | Advance the line, as a switch, off by default (`rules.advance`, 3): as one move, 2 or 3 foot side by side on a row each step one square forward, every square ahead being empty and passable. No captures; not the Commander, cavalry or scorpions. Under test (round 22) | "A switch and test it, but keep it to a max amount of troops. An entire line of 6+ would be too much. Maybe 3?" |
| 2026-12-23 | Hill: the ditch narrowed to the hill's files (c-h) and re-measured with the attacker +40%; the samurai tested with four mounted warriors instead of five (one becomes a retainer, one follower added) | "Yes" (to both proposals after rounds 17 and 18) |
| 2026-12-23 | After playtest 6: the hill adds no range to scorpions (5 anywhere), and the computer attacking the hill is pulled toward it, harder as the clock runs, with the holder's losses counted double | "Teach the hill attacker to actually attack. I like both your ideas." |
| 2026-12-23 | Formed Commander dropped, after round 12 (it did not stop the Vikings' Commander being taken by samurai, 5% ±6, and it took the Mongols to 10% against the Vikings) | "Drop it then" |
| 2026-12-23 | Rome as the fifth army: legionaries who throw one pilum each, and two scorpions to set it apart from the Vikings; roster, line relief and art taken on recommendation and the author's to change. Two new battlefields: a river with fords across the middle, and Hold the hill, a scenario with a ditch. Viking bowmen at range 3 added to the next round | "Yes, add bowmen range 3 to the next round. Then begin look at rome. They would need a couple scorpions or something to make them different than the Vikings, and legions who can throw pilum is nice. Also, let's make 2 other maps, 1 with a river in the middle, and 1 with a ditch and hill for one team who has to hold the hill (this one is more a scenario)" |
| 2026-12-23 | Formed Commander (a Commander with its own foot beside it on its row can't be taken by cavalry) on the playtest page, on by default under v0.3, with a switch; measured in round 12 | "Yes, run round 12", then "While that runs, add the formed Commander to the playtest page" |
| 2026-12-23 | v0.3, "hand to hand decides": a shot wounds and a second shot or any capture removes; the Commander can't be shot; foot beside foot on its row can't be taken by cavalry (replacing set bills and the spear wall). Built as switches beside v0.2 and measured | "This game isn't working. The immediate capture from an attack kills the point of various pieces. Cavalry and archers are far too overpowered." Then: "Yes, build v0.3 and measure it" |
| 2026-12-22 | The Vikings as the fourth army: roster, the shield-wall doctrine and art after the picture stones, taken on recommendation and the author's to change; the playtest page chooses your army and the enemy's from all four | "While the tests run, add the Vikings as the fourth army" |
| 2026-12-22 | v0.2: set bills, longbow range 4 and shooting over own troops become the rules and the playtest defaults; the volley is removed; next round tests the mounted warrior at range 4 and the samurai with no walls | "1. Yes 2. Yes 3. Yes", to: make those the playtest defaults, remove the volley, run mounted warriors at range 4 and the wall ablation |
| 2026-12-22 | The samurai as the third army: roster, the stone-wall doctrine and art after the Mongol Invasion Scrolls, taken on recommendation and the author's to change; any army may take either side; matchups England–Mongols, samurai–Mongols, England–samurai | "While the tests run, add the samurai as the third army" |
| 2026-12-22 | Art: intricate and detailed. Each army drawn in its own period's art (England: Gothic manuscript and heraldry; Mongols: Ilkhanid Persian painting; samurai: the Mongol Invasion Scrolls), pieces as enamelled badges | "Also begin making it how you want the at to look. I think rather intricate and detailed should be fun" |
| 2026-12-25 | No warning before a losing move | "No, warnings make the game less about skill. Chess doesn't." The marks already on the board stay. |
| 2026-12-25 | The bot stops walking men to and fro | "But do fix the computer. That is getting annoying". KILLGATE round 39. |
| 2026-12-25 | 3D board: drag moves it, blue and red rings say whose man, and men in reach carry a badge | "the 3D map is hard to see on. I can't always tell who I'm attacking or grabbing... it needs to be able to pan, not just rotate" |
| 2026-12-26 | Billmen move 1 square along a row or column, forward, back or sideways, as the standard (`bmMove: 'line'` in V04). England 44% to 56% over six foes, KILLGATE round 40. Battles in progress keep the old move. Range 3 for the horse bow is dropped; the Mongols stay as they are until the bot's play with them has been checked at depth 3 | "Go ahead" |
| 2026-12-26 | Setup is one short page: armies, enemy commander, battlefield. Every other setting sits under More options with its standard named, and Quick battle lays the ground and forms up for you | "Make the playtest page easier to read when building the battle. There are a large amount of decisions that I generally don't change." |
| 2026-12-26 | The battle is one screen that never scrolls: army bars and whose move above, the board, then the picked-up man and the actions below. Armies, Moves, View and Menu open one at a time over the board | "make the match screen easier to read, it is too much scrolling to see important info. Maybe the board is the full screen and I could hit toggles or open windows to see other options" |
| 2026-12-26 | On an upright phone the 3D figures stand about half as large again as on a desktop (foot 1.55, riders 1.42, elephants and wagons 1.1, carved pieces 1.18), seen from further off so the far ranks shrink less | "make the 3D figures bigger on phones" |
| 2026-12-26 | Four kinds of ground to build and measure, off until they pass: rocks (no one enters, no shot passes), mud (cavalry stop; a man in it neither has nor gives a formation, shield wall or testudo), a village (foot only, not the Commander; stops shots; a man inside is shot only by a scorpion) and supply carts (any archer of either side refills beside one). Rocks and mud are tiles to place; the village and two carts are a battlefield of their own | "I also want to add more terrain types or obstacles"; "Go ahead, I like it" |
| 2026-12-26 | A Roman testudo to measure: four legionaries in a square can't be shot, except by a scorpion, but cavalry can take them and they can't throw pila | "don't the Romans get a shield wall? Or what about a testudo?" |
| 2026-12-26 | **Later, framed in `docs/FRAME-siege.md`, waiting on the author's word:** a siege, with rams, ladders and siege towers. The hill scenario's clock, larger attacker and double moves are the start of it | "Eventually, I also think a siege would be fun, with adding things like rams, ladders, and siege towers, etc." |
| 2026-12-26 | The testudo is standard for Rome (round 41), marked in blue on the board; battles in progress keep their rules | "Yes, make the testudo standard for Rome" |
| 2026-12-26 | The river's fords are widened, and there are two rivers to choose from: two fords 2 squares wide, or one in the centre 3 wide on each bank. The first river (two fords 1 wide) leaves the page. Both are being measured (round 43); if one is plainly better the other goes | "turning the river into 2 Ford's 2 tiles wide or 1 center one that is 3 tiles wide is more useful as a map. It encourages more melee troops getting involved rather than acting as shields for the ranged units" |
| 2026-12-26 | One river: the wide ford in the centre. The two-ford one leaves the page (round 43: 29% ±6 draws against 2% ±2, 200 games each) | "Yes, keep only the wide ford" |
| 2026-12-26 | The game is called Campus Martius, Rome's Field of Mars, where the army mustered (from memory, unchecked). The repository, file names and saved games keep the old name so nothing breaks | "Yes, put Campus Martius on the page" |
| 2026-12-26 | Rocks and mud passed (round 42) and can be placed; the computer uses them for a third of its second tiles each. The village and carts stay off: they swing three pairings in five | "Go ahead, I like it" (to adding only the kinds that pass) |
| 2026-12-26 | Cavalry in straight lines: only household knights and Rome's cavalry still move as a chess knight. Ride 2 or 3 in any direction was too strong (round 45); **standard: up to 2 along rows and columns, no diagonals** (round 46: England 52%, Rome 52%) | "I think all cavalry should move in straight lines honestly"; on the recommendation, "Go ahead" |
| 2026-12-26 | The village's houses move to the flanks and its carts to the centre; being re-measured, still off | "move the village houses off the centre" |
| 2026-12-26 | A house style, in draft with two examples (`docs/STYLE.md`); waits on the author's choice | "Something that builds off of the painted 3d map and tokens" |
| 2026-12-26 | Walnut and brass is the house style, starting with the battle screen | "Yes, start building walnut and brass with the battle screen." |
| 2026-12-26 | A layout of the player's own beside the two formations: tap a piece, then a square in the three ranks, to move or trade places. Kept for each army; the record writes it out | "a custom army layout choice would be nice, instead of just the 2 options" |
| 2026-12-26 | Changes to the Mongol army being tested (round 47); the standard army changes only on his word | "Go ahead, start testing the Mongol army changes." |
| 2026-12-26 | The board on the setup screen can be turned, zoomed and moved, stays in sight on a phone, and goes to look at whatever was just chosen (your army, the enemy, the ground). The rings of the last battle no longer stay behind on it | "what's with all of the random circles?" "having the board up on top of the menu screen be interactive would be cool... tapping different armies changes out the board view" |
| 2026-12-26 | Siege step 1 begun: wall, gate, ram, ladders and stones in the rules, off the page (`map: 'siege'`, checked by `sim/check-siege.js`); the attacker wins by having more men inside when relief comes, as the frame recommends | "While that runs, start on the siege walls and gate" |
| 2026-12-26 | Moves are played out: men walk, strike and fall, and a zoomed-in camera goes to the action first | "Is there anyway to add animations when the tokens walk or strike? ... slowing down the movement or attack to allow the camera to pan slightly to see it better" |
| 2026-12-26 | The siege works are drawn in 3D and flat (`art3d/works.js`). Off the page until the siege numbers pass | "start drawing the siege wall and gate" |
| 2026-12-26 | The Mongols' standard army: two Keshig that ride 3, four horse archers, two lancers, five levy, 42 points (`ksRide: 3` in V04). Mean 52% over six foes against 35% before, 200 games a cell, ±7 (round 47). Older saved battles keep the old ride and army | "Yes, make the Mongols standard" |
| 2026-12-26 | The village is drawn, in 3D and flat, and can be played, marked "in testing": its numbers have not passed (round 42, and the re-measure after its houses moved) | "draw the village" |
| 2026-12-27 | The hill's extra troops are set for each pairing, not one figure for all (`HILL_EXTRA` in `src/setup.js`, round 59; at most 80% of an army, and a few holders get the men instead); the siege tower is tested as Rome's alone | "Yes, set the hill by matchup and test the Rome-only tower" |
| 2026-12-27 | The tactics plan is approved as written and being built (`docs/FRAME-tactics.md`) | "Yes, build the tactics plan as laid out" |
| 2026-12-27 | Captain and Marshal attack by turn 80 whatever the score, with every army, though it costs them a few points of strength (round 69) | "Attack sooner. I don't like a bot that never attacks." |
| 2026-12-27 | The Assyrian figures are approved. The army is built off the page and changed from the frame's first guess, which won 4%: shield-bearers step any way, archers shoot 4, chariots drive 4 and may break formed foot, and a shielded archer shoots on with an enemy beside him (round 71). On the playtest page since the same day; the author has not yet played it | "Looks good! Keep going" |
| 2026-12-27 | The Assyrian figures are drawn ahead of the rules (`docs/FRAME-assyria.md`); not in the game | "While that runs, start drawing the Assyrian figures" |
| 2026-12-27 | Assyria is the next army, begun when the tactics are done (`docs/FRAME-assyria.md`) | "Yes", to "Do you want Assyria as the next army, starting once the tactics are done?" |
| 2026-12-27 | The three settings now differ in what they know: ground, formation and plans are on the page for every map but the hill (rounds 66 to 68) | Built on "Yes, build the tactics plan as laid out" |
| 2026-12-27 | The next army is framed: Assyria, with Egypt after it (`docs/FRAME-assyria.md`). Proposed, waiting for the author | "Begin looking at the next historical army, like Egyptians or Assyrians or something else new" |
| 2026-12-27 | Sounds made by the browser, one button to turn them off; ribbons and horn calls for reinforcements, a Commander's fall and a rout; the beaten army runs (`docs/STYLE.md`) | "While that runs, add the sounds and big moments" |
| 2026-12-27 | The computer is to learn how each army fought, where terrain helps it, and what to expect of each enemy; the three difficulty settings are to differ in how they use it (`docs/FRAME-tactics.md`) | "How it uses that information should be where the 3 difficulty settings should differentiate." |
| 2026-12-27 | Grass, table, a light for each battlefield, rings in each army's own colour and a taller picture on phones (`docs/STYLE.md`). On the page | "Yes, put the new look on the playtest page" |
| 2026-12-27 | A hill battle with the Hussites in it, holding or attacking, lasts 70 turns each instead of 60. All twelve pairings: holder wins 49% against 64%, 480 games, ±4.5 (round 62) | "Yes, make the Hussite hill battles 70 turns each" |
| 2026-12-27 | Reinforcements instead of a larger army at the start, on the hill and in the siege: everyone brings the standard army; 10 points down, a side is made up to it again from its men still to come, at its own edge, at the start of its turn, until they are spent (`rules.reserves`, `waveAt`). Who comes is fixed and shown, no luck. 10 points, and waves rather than one arrival, are taken on recommendation. A town short of foot still gets townsmen for its wall | "both the hill and siege battles should get reinforcements rather than more troops to start, so as to now crowd the board and to allow the same troop allotment to work for all battles. Once a certain score a troops are gone, the attackers get reinforcements up to a specified value" |
| 2026-12-27 | Two siege tools for the Hussites, built to be tested: the great gun (`siegeGun`, passed in round 61, theirs when the siege goes on the page) and pavises, removed after round 60: they changed nothing | "look at the Hussites' siege tools" |
| 2026-12-27 | Rules, documents and the playtest page are kept in step: each change is pushed with the documents it makes out of date | "make sure updates are pushed to keep consistent and accurate" |
| 2026-12-27 | The three weak armies strengthened, standard (rounds 74 and 75): Mongol lancers may take a man right beside them; Hussite flailmen and Carthage's Gauls step 1 along a row or column; Numidians ride 4; a wounded elephant runs 1 square, not 3. New hill figures for the three. Battles in progress keep their old rules (`dv` 12) | "Go ahead with your recommendations", then "Go ahead" on the measured fixes |
| 2026-12-26 | The siege tower is in the rules and drawn, off until measured: two men push it, it lets a bridge down at the wall, foot come out unwounded on any of three squares (`docs/FRAME-siege.md`) | "start on the siege tower" |
| 2026-12-26 | Painted figures move their own limbs (`art3d/rig.js`): men walk, horses gallop, elephants step, wheels turn, spears thrust, swords and axes swing, slings whirl. A Commander strikes with his left hand and keeps his standard up. Walking takes 330 ms a square, riding 230. Marble and maple stay solid pieces, since those are meant to be one carved token | "I was more thinking of having the actual tokens move like walking and swinging their weapons, not just a single token moving like a solid piece" |
| 2026-12-26 | **Docket, after the base game:** a campaign of 4 or 5 historical battles with one army, following a famous general or ruler, against the enemies they really fought; the army may be upgraded on the way | "A campaign mode where you fight through a story of 4 or 5 battles thought history with your chosen army... Add that to the docket once we get the base game down." |
| 2026-12-26 | **Docket:** buying an army by piece value, for single battles and as the campaign's upgrades. One system for both | "I have been waiting to look at adding a setting to purchase your army based on vakue" |
| 2026-12-27 | **The siege is on the playtest page, marked "in testing"**, with a button for each of its own turns, the great gun drawn, and reinforcements for each pairing (round 77) | "as long as all new aspects of the game are in the playtest, like village, tactics, Assyria, siege" |
| 2026-12-27 | The campaign mode and buying an army by value are planned in `docs/FRAME-campaign.md`, waiting on four answers. Hannibal first is the recommendation. Egypt is on hold | "we have begun planning out the campaign mode, though hold off on Egypt" |
| 2026-12-27 | The computer's Commander no longer walks back and forth when there is nothing to win: going back costs him what it costs any man (playtest 25) | "But do fix the computer. That is getting annoying" |
| 2026-12-28 | **The Mongols' heavy lancers may take a wounded man though he stands in formation** (`rideWounded: 'HL'`, rule set 13; round 76: 38% to 48%) | "Yes make the changes as you suggest" |
| 2026-12-28 | **The campaign's enemies are mixes of men already in the game, repainted** (`src/mixes.js`); no new army is drawn for it. Hannibal first; a lost battle is fought again or marched on from | "The campaign I think we just use a mix of troops we have already made elsewhere, but repaint them as needed" |
| 2026-12-28 | Hannibal's five battles on the setup screen, in testing, one at a time (`src/campaign.js`). The lake and the ambush at Trasimene are not built | same |
| 2026-12-28 | **A campaign for each of the eight armies**, five battles each: Hannibal, Žižka, Edward III, Yoshitsune, Subutai, Sennacherib, Trajan, Harald Hardrada (`docs/FRAME-campaign.md`). The leaders are recommendations and the author's to change; Hannibal is finished whole first | "I think a campaign for each army would be marvelous, each following a famous general or ruler" |
| 2026-12-28 | **The one-point foot take an enemy on any of the three squares in front of them**, not only the two diagonals (`levyFront`, rule set 14): levied infantry, billmen, followers, bondi, auxilia, Gauls, flailmen, the Assyrian levy. They still only step onto an empty square. Round 81: no army moved by more than the error, and draws fell from 6% to 3% | "levy troops (also like gauld and auxiliary) need to be able to attack all 3 tiles in front of them, not just the diagonal attacks. Not having the front to attack is painful and silly on a realistic stand point" |
| 2026-12-28 | The lake map and hidden men, for Trasimene: four of Hannibal's men start in the woods, and one whole turn brings them all out. Rome's computer isn't told they are there (`docs/FRAME-campaign.md`) | "I think a campaign for each army would be marvelous" |
| 2026-12-28 | A road map of everything left (`docs/ROADMAP.md`): land what is half built, make the computer worth beating, finish Hannibal, and only then the other seven campaigns | "Review everything we have left to do (items left half finished our unstarted), then write a road map to complete it" |
| 2026-12-28 | The siege keeps its clock of 80 turns each, though a besieger can lose on it with twice the army left; Yoshitsune and Harald Hardrada are the samurai and Viking leaders | "Nah it was fine"; "Yup" |
| 2026-12-28 | Carthage's standard army has a fourth slinger in place of its third African (43% to 52% over three maps, 504 games each, ±4.4; KILLGATE rounds 88 and 90). Rome at the Trebia is to be made stronger to answer it. Battles in progress keep the old army; a saved Carthage layout has one African turned into the slinger | "Go ahead with your recommendations" |
| 2026-12-28 | The game is to become a board game: a first box of four armies as wooden coins, then boxes of two armies with a battlefield and tiles, later painted figures on a 3D board. No more figures fitted to each pair of armies (`docs/FRAME-boardgame.md`) | "I don't want too many expections and special set ups for each army. I want this to eventually be a boardgame, and players don't want to have to remember a thousand different set ups for different armies" |
| 2026-12-28 | The armies keep their own pieces and rules. What goes is whatever changes an army from one battlefield to another: an army is learnt once, and a battlefield's card never names an army. The proposal to cut the armies down to shared pieces and one rule each is withdrawn | "Slow down, I like the uniqueness of each army. I just want then to be consistent between scenarios" |
| 2026-12-28 | Ammunition is one stock for the whole army, shown as beads sliding on a rail at the edge of the board, in place of a quiver for each man. Every shot, bolt and thrown pilum takes a bead. How many beads is being measured | "I want you to change ammo to a central armor stock, that the board would have a sliding tally of beads to help an army keep track" |
| 2026-12-28 | The road map is reordered for the board game: hill and siege the same for every army, the armoury, shorter battles, then the computer, then Hannibal. No printed test: the author plays it on the page | "Sure. But I wont be able to print it and test it" |
| 2026-12-28 | Rule set 17: every siege has the same tools, a ram and a tower, 80 turns each, and one more of each kind of man for the besieger. The Hussites' great gun leaves the page. The campaign's Saguntum stays as it was until it has been measured with a tower | "I like your plan for 1 tower and 1 ram each" |
| 2026-12-28 | The computer keeps its sorties. In playtest 29 the one it made cost the author's assault its pace: 1 shot in 19 moves, against 7 in the 33 before | "A sortie is always bad, it interrupted the momentum of my assault" (read as: bad for the besieger) |
| 2026-12-28 | Rule set 18, ammunition: 10 beads for every army, one for every shot, bolt or pilum; no refill but 3 at a supply cart. The recommendation had been 18, 12 or 8 by the army; the author chose one number for all | "All the beads are at 10" |
| 2026-12-28 | Rule set 18, the hill, the same for every army: both sides have one more of each kind of man to come, the attacker moves twice every other turn, 60 turns each. Marked in testing, since the Vikings do far better on it than England | "The hill improvements as you suggest" |
| 2026-12-29 | Rule set 19: a thrown pilum takes 2 beads, every other shot 1. In Hannibal's campaign Rome is smaller at the Trebia (2 legionaries and 3 allies fewer) and at Zama (1 legionary fewer). Cannae keeps its whole Roman army, against the recommendation to cut it, and is meant to be the hardest of the five | "I agree with all except Cannae, keep that tough" |
| 2026-12-29 | The beads slide one at a time as each shot is loosed, in the top bar and on the 3D board together, with a click as they land (`docs/STYLE.md`, "The beads") | "Let's make the beads an animated visual on the page" |
| 2026-12-29 | The enemy in a campaign battle has standing orders taken from what that army did on the day (`src/orders.js`), at every setting of the computer. They lean on its choice and never stop it taking a man or saving its Commander | "Cannae did not play historically. Each campaign battle should be played historically by the bots" |
| 2026-12-29 | Rule set 20: on the hill, for every army, one supply cart a side (b4, i7) and a ditch of two squares (e4, f4) in place of six; and Rome has its legionary back at Zama | "1 yes and 2 yes" |
| 2026-12-29 | The computer throws pila it has kept past turn 30, and its plan no longer marks a throw down. A bonus for every throw was measured and made Rome worse (round 120) | "teach the computer to throw its pila" |
| 2026-12-29 | Rule set 21: Rome has a ninth legionary at Trasimene | "make Trasimene harder for Carthage" |
| 2026-12-29 | In ordinary battles in the open the computer's foot keep marching, but England stands (round 122) | "Yes, put the marching computer on the page" |
| 2026-12-29 | The computer's siege defence taught what measured no worse: nobody walks out past the wall, no idle changing places; the besieger's horse ride for an open gate late on (round 123). Hannibal's campaign joined into one road with story, pay, the fallen and saving (round 124) | "I like both 2 and 3" |
| 2026-12-29 | Veterans: one mark for everybody, a gold ring that takes the first hit, one man in the army, chosen after each battle from the second (round 125). It takes the place of a different mark for each kind, three to an army | "Go ahead and start building the veterans, great idea!" The one rule is from his "players don't want to have to remember a thousand different set ups"; one ring and not three is by measurement, and his to change |
| 2026-12-29 | Žižka's campaign is the second, as the accepted order has it, and is on the page: five battles, five repainted enemies, one saved road for each campaign (round 126) | "While I play the campaign, start on the next one", "put Žižka's campaign on the page" |
| 2026-12-29 | The menu rebuilt as pages of buttons that write themselves from the game's tables (docs/STYLE.md, "The menu") | "reestablish the menu to be a polished and professional style that can be used for the next dozen builds or more. I don't like having to change it every time we add a campaign or battle. So having a menu with a scenario, campaign, battles, settings, and rules buttons that take you to smaller buttons" |
| 2026-12-29 | Edward III's campaign is the third: Halidon Hill, Caen, Blanchetaque, Crécy, Calais (round 128). The last battle is the night of 1 January 1350 at Calais and not the siege of 1346 to 1347: the French relief army looked at the lines and went home without fighting. The change is his to undo | "While that runs, start on Edward III's campaign" |
| 2027-01-02 | The computer guards its Commander on a hill and in the open, and takes a won game at once instead of dawdling (KILLGATE round 141). How it plays only | "Yes, guard the Commander, then the Hussites and Rome. Rome should be utilizing it's testudo, and I feel like the wagons are too weak to arrows if they just take 2 shots to kill" |
| 2027-01-02 | No change to the wagon: arrows, stones and pila already can't hurt it, only a scorpion's bolt. Its card now says so | the same |
| 2027-01-02 | No change to how Rome or the Hussites climb: seven ways tried, a marching testudo among them, and none won more. Rome storming a hill (36% ±6) stays open | the same |
| 2027-01-01 | The Hussites and the Assyrians have carved wood and marble pieces, eleven in all, so every army has. The chalice is left as bare wood on a stained shield: cut into the stain it couldn't be read across a board. How it looks only | "2 and 3 then" |
| 2027-01-01 | England storming the hill needed no mending: the 12% put to the author was round 118's, from before round 135 mended it. Carthage keeps its four slingers and no heavy horse | "2 and 3 then" |
| 2027-01-01 | **England's billmen become Welsh spearmen.** Name, figure, carved piece and badge; move, attack and value are as they were, so nothing needed measuring. He holds a long spear in both hands, levels it and drives it in. The same figure serves as the foot in Edward's and Žižka's enemy armies | "Yes, make the spearmen" (`HISTORY-rosters.md`) |
| 2027-01-01 | Heavy horse for Carthage is measured (KILLGATE round 139), with four slingers kept or one given up at most. No army changed by it | "test the heavy horse, but didn't get rid of slingers. Or at least only 1" |
| 2027-01-01 | Bowmen fight hand to hand with a sidearm, not the bow: a sword for the English and the Assyrians, an axe for the Vikings and the Mongols, a long curved sword for the samurai rider and a shorter one on foot. It hangs at the left side until it is needed; the bow goes down in the left hand. Painted figures only. How it looks only: no rule changed | "Sure" (to "Want me to give the bowmen sidearms, then start the line-up check?") |
| 2027-01-01 | Every kind of troop's blow and shot looked at from the side, and seven faults mended. Wagon, scorpion and chariot no longer tip off the ground; horses rear and come down instead of pitching nose first through the board; Roman and Numidian horsemen stab with the spear; the man-at-arms cuts with his sword; a pilum is thrown over the shoulder and leaves the hand; the generals of Rome and Carthage draw the sword instead of swinging the scabbard; Commanders strike at the chest, not the ground. How it looks only: no rule changed | "Yes, check the rest of the attacks while I test" |
| 2027-01-01 | The English billman holds his bill in both hands and chops with it. He had held it in one hand and pushed it like a spear, with the other hand empty. Painted and carved alike. How it looks only: no rule changed | "Yes" (to "Want me to redo the billman that way?") |
| 2027-01-01 | The flail swings. Its head had been fixed to the staff, which lay across the man's body, so a blow looked like a push. He now holds the staff upright in both hands with the head hanging from its chain; in a blow the head trails behind, goes over the top and comes down in front. It sways as he walks. How it looks only: no rule changed | "the flailmen just pushed with the staff of their weapon rather than swung the flail bit" |
| 2026-12-31 | The dress check's five faults are mended (`docs/HISTORY-dress.md`). Every man under a Commander now has his weapon in his right hand and his shield or bow on the left; the Commanders already did. Mongols have plaits and a tuft at the brow. The Balearic slinger carries two spare slings and a goatskin on his arm. The Gaul's sword has a blunt end. The Numidian has braids, a beard, broad borders and a hide shield. The painted men, the carved set and the campaign pictures all changed; no rule or number did | "Yes, turn them all right-handed and fix the other four" |
| 2026-12-31 | Eyes under the helmets. Rome's horseman wore a standing man's helmet set too low; Rome's and the samurai's bowls, and the king of England's helmet and mail, came down over the eyes. All now stop at the rim. A visor that is down still hides the face | "The cav helmet looks wrong. Look at their eyes loo" (the message ends there) |
| 2026-12-31 | Tapping a piece says what it is worth beside its name, and an enemy piece can be tapped too: his name, his worth, how he moves and strikes. The commander is "worth the battle" | "I'd like the value of each piece listed when you tap it, so you don't have to go digging into the rules window" |
| 2026-12-31 | The clock of the hill and the siege shown as marks, with the words a tap away. The same facts as before, for both sides; it says nothing about any move | "Sure", to: turn the status lines into small marks readable at a glance |
| 2026-12-31 | The menu polished: brass coins for icons, a picture of each campaign's leader and men, the board filling the front page. No page or button moved | "Yes, start on the menu while I test" |
| 2026-12-31 | Dust, spray, a flash on steel, gun smoke and flying flags, only while a move is played (`art3d/blows.js`). No rule changed, and nothing in it hints at what a move is worth | "Yes go ahead. Then the fighting effects" |
| 2026-12-31 | Woods, water, walls and houses in the same finish as the men. The ford is drawn as shallow water with stones in it; no rule and no square changed | "Yes go ahead. Then the fighting effects" |
| 2026-12-31 | Painted shields, each design set against its source first (`docs/HISTORY-shields.md`). Gauls and bondi carry four designs in the same two colours; no other kind varies | "Yes, start on the painted shields while I test" |
| 2026-12-31 | Four looks for every foot kind and two for riders: face, hair, beard, helmet. Never the shield, weapon or coat, which say what a piece is; not on the carved boards (`art3d/looks.js`) | "Yes, start on the faces and helmets while I test" |
| 2026-12-31 | **Rule set 23 is standard**, on the page and in the app: every levy steps 1 along a row or column, the Vikings have 3 hirdmen and 11 bondi, and Babylon's wall has 9 townsmen for 13 (50% ±9, 120 set-ups; KILLGATE round 138) | "Yes, make them standard, make it lighter, then start on the ground" |
| 2026-12-31 | The ground: trodden earth, small stones, grass and flowers, in the corners of squares and never a rule (`docs/ART-REVIEW.md`) | the same |
| 2026-12-31 | The painted figures get real surfaces, shading in the folds, and small differences between men (`docs/ART-REVIEW.md`); on the page ahead of rule set 23 | "Go over art to see what can be improved even more? I want it highly polished and detailed" |
| 2026-12-31 | **Every levy moves alike**: 1 square along a row or column, and strikes as before; the Vikings have 3 hirdmen and 11 bondi. Rule set 23, KILLGATE round 138. On the page once hills, sieges and campaigns are measured; a battle begun before keeps its rules and army | "Yes, but maybe all levy types move the same way" |
| 2026-12-31 | Seven story wordings corrected from the originals (`docs/HISTORY-CHECK.md`); three ways for the Vikings to pay for a bondi that steps sideways are measured before anything is made standard | "Yes to both" |
| 2026-12-31 | Four levies step only forward where four like them step any way along a row or column. Measured (KILLGATE round 137), not changed. Bondi and Assyrian levy stepping sideways is even again if one hirdman becomes a bondi: waits for the author | "I noticed both Assyrian and vikinking bondi/levy can only move forward" |
| 2026-12-31 | The menu ends above the phone's own buttons, and the front page fits a phone whole; the campaign stories checked again, against the originals where they can be read, with changes of wording to be shown to the author first | "Yes, start the history check while I test the update"; "Since layout issues with the android buttons" |
| 2026-12-31 | v0.2, unlimited arrows (with the scorpion's bolts and the set bills that went with them) and the lancers' leap can't be chosen any more. A battle begun under them is played out by them | "Yes, remove the three old choices while I test saves" |
| 2026-12-30 | The game as an Android app to install by hand, the offline game wrapped (`docs/ANDROID.md`, step 4). Its signing key stays out of git, since the repository is public | "While I test, start wrapping it as an Android app" |
| 2026-12-30 | A lighter 3D board, a quarter of the drawing when the camera moves; and the offline game's saves moved to a store that doesn't lose them (`docs/ANDROID.md`) | "Yes, make the 3D board lighter while I test" |
| 2026-12-30 | Phone manners: Back climbs one screen and never throws a battle away, sound stops when the phone is put away, an icon and an opening picture (`docs/ANDROID.md`, step 3) | "Yes", to starting on the phone manners |
| 2026-12-30 | Rome's legions lead the column at Cannae, its horse at the Trebia keep their place, and it storms a hill with its allies in front, scorpions standing off and the testudo together (round 136). No rule or army changed | "Yes, fix Rome's orders, then Rome storming hills" |
| 2026-12-30 | The computer's bowmen stop at bowshot when it storms a hill (round 135): it was storming, not holding, that England did badly. The game is also made as one file that plays with no network, and saves can be carried from one copy to another (`docs/ANDROID.md`, step 2) | "fix England holding the hill, then work on the offline play" |
| 2026-12-30 | All eight campaigns are built. Sennacherib: Kish, Lachish, the Diyala, Halule, Babylon (round 133). Harald: Stiklestad, Sicily, Bulgaria, Fulford, Stamford Bridge (round 134). Halule and Stamford Bridge are left hard, about 40% | "Finish the campaigns." |
| 2026-12-30 | Harald Hardrada leads the Vikings, for good. Trajan's campaign is the sixth: Tapae, Adamclisi, Sarmizegetusa, the Tigris, Hatra (round 132). An Android app begins by timing the page on the author's phone, then wrapping it (`docs/ANDROID.md`, a recommendation) | "Yes, lock in Harald, and start on Trajan's campaign. What begin with on the android app" |
| 2026-12-30 | Subutai's campaign is the fifth: Kalka, Sanfeng, Vladimir, Kiev, Mohi (round 131). Harald or Ragnar for the Vikings: Harald recommended, the author's to decide (`docs/FRAME-campaign.md`) | "While I play a campaign, start on Subutai's. For the Vikings, determine if Harald Hadrada is better or Ragnarr Lothbrok" |
| 2026-12-29 | Sudoměř gets two more knights on foot and a steadier attack; Vítkov and Malešov stay as they are. Yoshitsune's campaign is the fourth: Uji, Awazu, Ichi-no-Tani, Yashima, Koromogawa (round 130) | "Yes and go ahead" |
| 2026-12-29 | Open: a hill that acts like one. Settled the same day: the slope, and no ditch, is standard since rule set 22 (rounds 127, 129) | "What's the point of a hill with only 2 ditches??", then "Yes, make the slope rule standard and re-measure the hills". That it holds on every hill, the open field's tiles too, is by recommendation and his to change |

## Rules v0.3 (2026-12-23, under measurement)

The author's playtest 2 (`PLAYTESTS.md`): a Viking army lost 13 of 16 points to longbow
shots and the game to a shot at its Commander from four squares, having taken one piece. In
chess every capture puts the taker where it can be taken back; a shot, and a horse archer's
shoot-and-step, take with no such risk. v0.3 puts the risk back. It is v0.2 with:
- **Wounds.** A shot wounds the target (a red mark that moves with the piece). A wounded piece
  shot again, or taken in any capture, is removed. A wounded piece moves and fights as before.
- **The Commander can't be shot.** It is taken only hand to hand.
- **Advance the line.** As one move, 2 or 3 foot side by side on a row each step one square
  forward, if every square ahead is empty and passable. No captures. Not the Commander, cavalry
  or scorpions.
- **Formed foot.** A foot piece (not cavalry, not the Commander) with a foot piece of its own
  side beside it on its row can't be taken by cavalry. (A formed Commander was tried in
  round 12 and dropped.) This replaces set bills and the spear
  wall. The Vikings' shield wall still keeps their formed men from being shot at all.

England keeps its pits, the Mongols Tumen, the samurai the wall. The rule switches are
`wounds`, `shootCommander` and `formedFoot` (`V03` in `src/war.js`).

## Rules v0.2 (2026-12-22)

v0.1 below, with three changes, all measured in rounds 5 and 6 of `KILLGATE.md`:
- **Set bills** (billmen, on capture) are always on.
- **Longbow range 4** (was 3).
- **Archers shoot over their own troops.** A friendly piece no longer blocks a shot; an
  enemy piece, woods or a wall still does.

The volley (round 6: 8% ±7, near inert) was removed. The playtest page offers the v0.1
choices beside each of these for comparison. The engine's built-in defaults stay v0.1, so
the ten recorded v0.1 games still replay byte for byte; the sims pass v0.2 explicitly.

## Rules v0.1

### The battlefield
- A 10×10 board. Each side sets up in its own back three rows; the middle four rows start empty.
- **Terrain.** Before setup, each side places 2 tiles in the middle rows, taking turns.
  - Woods: blocks lines of fire (a target in woods can't be shot). Cavalry stop when they enter.
  - Marsh: cavalry can't enter.
  - Hill: an archer standing on it shoots 1 square further.
- **Hidden setup.** Both sides arrange their armies at the same time, unseen; both are revealed together.

### Winning
- Capture the enemy Commander. Being shot counts as being captured.
  - v0.1 plays capture-the-Commander: moving into danger is legal and simply loses. The
    screen will warn of check. Chess's checkmate rule is a later choice.
- **Rout:** an army that has lost 60% of its starting value breaks and loses.
- **Draw:** no capture for 100 plies, or 300 plies in all (the test bots' limit), or no legal move.

### Shooting (all archers)
Capture an enemy within range along a straight, clear line (row, column or diagonal),
without moving. It is the whole turn. An archer with an enemy on any of the 8 squares
around it can't shoot.

### England, about 1346 (army value 42)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Longbowmen | 6 | 1 square along a row or column, to an empty square | Shoot up to 3 | 3 |
| Dismounted men-at-arms | 4 | 1 square any direction | Same | 3 |
| Household knights (cavalry) | 2 | Up to 2 along a row or column (until 2026-12-26: a knight's move) | Same | 3 |
| Welsh spearmen (billmen until 2027-01-01) | 6 | 1 along a row or column | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |

**Doctrine: Prepared ground.** Twice per game, as a whole turn, dig a pit on an empty
square next to a longbowman. Cavalry can't enter or cross a pit.

**Volley** (`volley`, since round 37). A longbowman may shoot a man in a shield wall if a second longbowman could shoot
the same man: in line, in range, an arrow left, no enemy beside him. England's only answer to the Vikings, who have no cavalry.

History note: the stakes in front of English archers are Agincourt (1415), so 14th-century
England gets pits instead. Pits at Crécy: Geoffrey le Baker, a chronicler of the time, by way of modern accounts (checked 2026-12-31).

### Mongols, 13th century (army value 42)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Keshig (cavalry) | 2 | Up to 3 in a straight line (4 until round 47, when there was one) | Same | 7 |
| Horse archers (cavalry) | 4 | Up to 3 in a straight line, to empty squares | Shoot up to 2, then may step 1 square | 3.5 |
| Heavy lancers (cavalry) | 2 | Up to 2 in a straight line, to empty squares | **Charge** only: up to 3 in a straight line through empty squares, capturing at the end. It may take a **wounded** man in formation (since round 76). (Until round 74: never a piece right beside it.) (Until playtest 9: a knight's move, or a charge of up to 4) | 4.5 |
| Levied infantry | 5 | 1 square along a row or column (1 forward before set 23) | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |

**Quivers of 3 for every archer (under test, round 24).** Longbowmen, Viking bowmen, foot archers,
mounted warriors and horse archers each carry 3 shots. An archer refills to 3 by ending a move
(alone or in a line advance, not a step after a shot) beside its own Commander, and nowhere else.
Empty, it moves but can't shoot. Scorpions had no quiver in round 24; `quiverFor: 'all'` gives them one too, `'SC'`
gives one to them alone (under test, round 31). A legionary still has its one pilum.

**Quivers for horse archers only (round 4, superseded by the above).** Each horse archer carries a set number of shots
(2 or 3 being measured). A shot spends one. It refills to full by ending a plain move in
its own back two rows or beside its own Commander. Empty, it still moves but can't shoot.
History note: Mongol armies resupplied arrows from the baggage and remount herds; from
memory, to be checked.

**Set bills (under test, round 5).** Mongol cavalry that takes a piece and ends its move
beside an English billman is struck down; the capture stands. Variants measured: men-at-arms
count too; any cavalry move (and a horse archer's step) triggers it, not only a capture.
**Billmen movement (standard since 2026-12-26, round 40):** 1 square along a row or column instead of 1 forward.

**Own-half tiles (under test, round 6).** After the middle tiles, each side places 2 more in
its own half, taking turns, England first. Marsh can't go in a side's own three deployment rows.

**Doctrine: Tumen.** Once every 4 Mongol turns, after a cavalry move, move a second,
different cavalry piece.

History note: England's longbow outranging the Mongol bow (3 against 2) is a game choice,
not a claim. Both bows had long reach.

### The samurai, Kamakura Japan, 1274–1281 (army value 41.5; four riders since round 20, five before)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Mounted warriors (cavalry) | 4 | Up to 2 in a straight line | Same, or shoot up to 2, no step (3 before round 34) | 4 |
| Retainers (naginata) | 5 | 1 square any direction | Same | 2.5 |
| Foot archers | 2 | 1 square along a row or column, to an empty square | Shoot up to 2 | 3 |
| Followers | 7 | 1 square along a row or column (1 forward before set 23) | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |

**Doctrine: Stone wall.** Twice per game, as a whole turn, build a wall on an empty square
in the samurai's own half next to one of their foot (retainer, foot archer or follower).
No piece enters a wall; it blocks shots like woods.

History notes, all from memory and unchecked: the invasions were 1274 and 1281; samurai of
the period fought chiefly as mounted archers with a long, asymmetric bow, and closed to hand
fighting; a stone wall was built along Hakata Bay after 1274; the illustrated scrolls of the
invasions were made for Takezaki Suenaga around 1293. A mounted warrior that both shoots 3
and fights is a game choice. Eight quick games at depth 1 suggest the samurai may be strong
(4 of 4 against the Mongols, 3 of 4 against England); the kill gate will say.

### The Vikings, 10th century (army value 42)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Hirdmen (the jarl's household) | 3 (4 before set 23) | 1 square any direction | Same | 3 |
| Champions | 2 | Up to 2 in a straight line, on foot | Same | 4 |
| Bowmen | 4 | 1 square along a row or column, to an empty square | Shoot up to 3 (2 before round 37) | 3 |
| Bondi (free farmers, spear and shield) | 11 (10 before set 23) | 1 square along a row or column (1 forward before set 23) | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |

The only army without cavalry, and the largest (21 pieces).

**Doctrine: Shield wall.** Always on: a hirdman or bondi with another hirdman or bondi beside
it on its row, left or right, can't be shot. Archers must find the end of the line, the
bowmen and champions behind it, or a gap. Rule switch `shieldWall` (1 neighbour; 2 would
need both; 0 turns it off for the ablation).

Known before measuring: England's pits and set bills only act on cavalry, so both English
doctrines do nothing against the Vikings. Under the project's rule that an inert part is
redesigned, that needs an answer if the gate shows England v Vikings matters.

History notes, all from memory and unchecked: the shield wall (skjaldborg) as the Viking
battle line; the hird and the bondi; a raven banner carried by Viking armies (the
Anglo-Saxon Chronicle, 878); no Viking-age helmet with horns (the Gjermundbu helmet, 10th
century). The broad "Dane axe" on the hirdmen's badge is more 11th century than 10th.

### Rome, 2nd century (army value 42)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Legionaries | 8 | 1 square any direction | Same, or throw a pilum up to 2, for 2 beads (once a game before set 18) | 2.5 |
| Auxilia | 6 | 1 square along a row or column, to an empty square | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |
| Cavalry | 2 | Up to 2 along a row or column (until 2026-12-26: a knight's move) | Same | 3 |
| Scorpions | 2 | 1 square along a row or column, to an empty square | Shoot up to 5; a hill adds nothing; a shield wall doesn't stop it | 5 |

The pilum may be thrown with an enemy beside the legionary (it was thrown just before contact),
unlike a bow. A gold mark on the badge shows a legionary who can throw: since set 19 that takes 2 of the army's 10 beads, so 5 throws
a battle unless a supply cart is near.

**Doctrine: Line relief.** As its move, a legionary may change places with a legionary or
auxiliary beside it on a row or column. Under v0.3 a fresh man steps into a wounded man's place.

How it differs from the Vikings: both are foot armies, but Rome has the longest shot in the game
(the scorpion's 5), a one-off volley of pila, two horse, and a line that rotates rather than locks.

History notes, from memory and unchecked: the pilum thrown before contact; the scorpio as a
legion's bolt-shooter; Trajan's Column (AD 113) showing legionaries with curved shields and
auxiliaries with flat oval ones; the relief of a tired front line by the men behind it is a
long-standing idea about Roman fighting, argued over by historians. Scorpion value 5 is a guess.

### Carthage, Hannibal's army, 218-201 BC (army value 42; draft, being measured)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| Elephants | 2 | 1 or 2 along a row or column | Up to 4 to take (2 before round 34); formed foot doesn't stop it | 5 |
| Numidians (cavalry) | 3 | Up to 4 (3 before round 74) in a straight line, to empty squares | 1 square any direction | 3 |
| African spearmen | 2 (3 before set 16) | 1 square any direction | Same | 3 |
| Slingers (Balearic) | 4 (3 before set 16, 2 before round 34) | 1 square along a row or column, to an empty square | Shoot up to 4 (3 before) | 3 |
| Gauls | 5 (8 before round 34) | 1 along a row or column (1 forward before round 74) | 1 forward, straight or diagonally (diagonally only before set 14) | 1 |

**Doctrine: Envelopment** (`envelop`). An enemy between two Carthaginian pieces on opposite sides of it (row,
column or diagonal) has no formation and no shield wall. The attacker counts as one of the two. So the Gauls
hold a line in front and a Numidian ridden round behind can take from it, which no other cavalry can.

**Elephants.** Not cavalry: they break a formed line. Enemy cavalry can't take one (`elephantFear`). They can't
enter marsh, pits or the ditch, and stop in woods. A shot that wounds one panics it (`elephantPanic`, 1; 3 until round 74): it runs
1 square straight back toward its own edge, removing anyone there, friend or enemy, but not
a Commander, another elephant or ground it can't enter. Where it is deployed, and what stands behind it, matter.

How it differs: the only army that can take from a formed line with horse, and the only one whose best piece can
do it harm. History notes, from memory and unchecked: Cannae (216 BC), Gauls and Iberians in a forward bow, Africans
on the wings, horse closing the rear; horses shying from elephants; panicked elephants running through their own
side; Numidians riding without bridles; Balearic slingers. Few elephants were left to Hannibal after the first
winter in Italy, so elephants beside the Cannae line is a game choice.

## Battlefields (2026-12-23)

- **Open field** (as before): each side places 2 tiles in the middle, then own-half tiles if chosen.
- **River.** A river bends across the middle (row 5, files a-f; row 6, files e-j), the same from
  either side, with fords at b5-c5 and h6-i6, or (the second river, from 2026-12-26) one at d5-f5 and e6-g6. (Until then the fords were b5 and i6 alone.) No piece enters the river except at a ford; shots cross
  it. The bend is drawn so no square on one bank touches the other, even corner to corner (a
  diagonal step across the bend was the leak). Knights (and lancers, before playtest 9) may still leap it, as a chess
  knight jumps. Then each side places its tiles as usual.
- **Hold the hill (a scenario).** The bottom army holds a hill (rows 2-3, files c-h), with a
  supply cart at b4 and at i7. Whoever goes up onto a hill from lower ground ends his move there, so a man on it is taken from below only from the next square
  (`hillStop`, since rule set 22, on every hill on every battlefield; before it there was a ditch in front, e4 and f4 in sets 20 and 21, files c-h earlier). The battle
  ends after 120 plies (60 turns each; 140, 70 each, with the Hussites in it, `hillClock`), or if 100 plies pass without a capture or wound: whoever has
  more army value standing on the hill then wins, level or empty going to the holder (the Commander
  counts for nothing). Either side can still win sooner by rout or by taking the Commander. No tiles are placed.
  Both sides start with the standard army; one of them usually has reinforcements, set for the pairing, that come when it is 10
  points down. On the playtest page you choose to hold or to attack.

## Open questions
All open work, and what waits on the author, is in `docs/ROADMAP.md`.
- Is 60% the right rout line? (Road map, stage B.)
- Checkmate, or taking the Commander, if the game is ever released?

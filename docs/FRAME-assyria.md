# The next army: Assyria (frame, 2026-12-27)

The author: "Begin looking at the next historical army, like Egyptians or Assyrians or something else new". Approved 2026-12-27 ("Yes"), to be begun when the tactics are done. **Built, and on the playtest page since 2026-12-27** (`sim/check-assyria.js`).

## The recommendation: Assyria, about 700 to 650 BC
| Candidate | What it would bring that no army here has | Against it |
|---|---|---|
| **Assyria** (Sennacherib to Ashurbanipal) | A shield-bearer and an archer who fight as one; heavy chariots; the besiegers of the ancient world, for the siege map | Little is known of its tactics; most comes from palace carvings |
| **Egypt** (Ramesses II, 1274 BC) | Light chariots that shoot and wheel away; the best-recorded early battle, Kadesh | On a board its chariot is close to the Mongol horse archer |
| Macedon (Alexander) | The long pike, a hedge two ranks deep | Best kept for the campaign: he is the famous general of the list |
| The Aztecs | An army that takes captives instead of killing | Every other army here has iron or horses: hard to balance |

**Assyria first, Egypt after it.** They fought each other (Assyria took Memphis in 671 BC, from memory), so the second makes a battle for the first.

## The question they ask
Every bow here can be shot back at, except behind a Viking wall. Assyria's can't, while its shield stands. **Do you go for the shield, get round it, or wait for the
chariots to spoil the pair themselves?**

## The army (value 42, as measured in KILLGATE round 71)
| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander, under a parasol | 1 | 1 square any direction | Same | n/a |
| Shield-bearers | 5 | 1 square any direction | Same | 2 |
| Archers | 4 | 1 along a row or column | Shoot up to 4 | 3 |
| Heavy chariots | 2 | Up to 4 in a straight row or column, open ground only | The same, and they ride on (below) | 5 |
| Horse | 2 | Up to 2 in a straight row or column | Same | 3 |
| Levy | 4 | 1 square along a row or column (1 forward before set 23) | 1 forward, straight or diagonally (rule set 14) | 1 |

18 pieces. The first guess had shield-bearers who stepped only along rows and columns, archers who shot 3 and chariots that drove 3, and won 4%.

## Two rules of their own
1. **The pair.** An archer with a shield-bearer on the next square, in front or beside him, can't be shot, **and goes on shooting with an enemy right beside him**, which silences every other
   bow. Two longbowmen or a scorpion still can shoot him, as with a shield wall; mud parts the two. Take or shoot the shield-bearer and the archer stands bare.
2. **The chariot rides on.** A chariot that takes a man may go one square further in the same line, if it is empty. It may take a man in formation, which no other horse can, but he stops it
   dead. It can't enter woods, marsh, rocks, mud, a ditch, a pit or a house, so ground beats it.

On the siege map they are the ones who should storm: two rams in place of one, and archers in pairs under the wall.

## What the sources say
Checked by search on 2026-12-27, not yet read in full:
- Archers and shield-bearers fighting side by side as couples: [a study of the army's units](https://ddd.uab.cat/pub/historiae/historiae_a2014n11/historiae_a2014n11p19.pdf).
- The spearman with a large shield as the core of the native army, and archers with a spearman covering them, in the carvings: [Military history of the Neo-Assyrian Empire](https://www.wikipedia.org/wiki/Assyrian_army).
- Chariots grew to four horses and four men, late; by the seventh century horsemen had largely taken over their work: [Assyrian military history](https://www.ebsco.com/research-starters/military-history-and-science/assyrian-military-history).
  So two chariots, not four.
- No source gives the make-up of an army or its battle plans. The counts above are a guess for play, and the game should say so.

## What could kill it, and what the tests said (round 71)
- **The pair is the Viking wall again.** It was: stopping arrows alone won nothing (47% with, 47% without). Shooting on with an enemy beside him makes it worth 9 points, so it stays.
- **Chariots that never charge:** 2.2 charges a game against the 2 asked for. Passed, narrowly.
- **Win rates against all seven, 60 games each:** 57% (±4.6) over all, from 44% (Mongols) to 62% (England). Measured again with all eight armies as the page plays them: 54% (±6) in the open field, 50% (±5) on the river, 60% (±5) in the village (round 72). Not trimmed. The computer's own ground, formation and plan for Assyria are still a guess. Its reinforcements on the hill are measured (round 73): 47% attacking, 41% holding.

## Order of work
1. The tactics plan first (`docs/FRAME-tactics.md`): an army added now would be measured with a mind about to change.
2. Rules as switches, one roster, two formations, the tests above. Stop if the first fails. **Done 2026-12-27.**
3. Badges, figures (the chariot is the big one), horn, colours, the rules text, the page. **On the page 2026-12-27.** Left: carved pieces.

## The figures (2026-12-27)
The author: "While that runs, start drawing the Assyrian figures". All six are drawn in `art3d/troops3.js`; `art3d/sheet.html` shows them. They walk, strike and ride: the
chariot's wheels turn, its team gallops, and it goes straight over the man it takes. **No carved wood or marble pieces yet** (nor have the Hussites): on those boards they show as painted.
- **Known by outline:** the general's parasol and tall hat; the reed shield as high as the bearer's chin; the pointed helmet and squared beard; four horses abreast; the levy's curled crest.
- **Dress is from memory of the palace carvings** and is checked before it is final. The real shield stood taller than the man; this one is cut down so his face shows.
- **The chariot carries three men, not four:** a driver, an archer, and one who guards the open back. A fourth can't be told apart at this size.
- **Colours:** burnt orange, blue-green and cream, on a pale sandstone base. A red base was too near England's. The badges are the only pale ones, in a band of rosettes.
- **Weight:** 14,000 to 22,000 triangles a man or rider (the other armies: 9,000 to 26,000); the chariot 56,000. Not tried on a phone.

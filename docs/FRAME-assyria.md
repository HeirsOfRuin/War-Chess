# The next army: Assyria (frame, 2026-12-27)

The author: "Begin looking at the next historical army, like Egyptians or Assyrians or something else new". Approved 2026-12-27 ("Yes"), to be begun when the tactics are done. **The rules are built and being measured; not on the page** (`sim/check-assyria.js`).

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

## The army (value 42, a first guess)
| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander, under a parasol | 1 | 1 square any direction | Same | n/a |
| Shield-bearers | 5 | 1 along a row or column | Same | 2 |
| Archers | 4 | 1 along a row or column | Shoot up to 3 | 3 |
| Heavy chariots | 2 | Up to 3 in a straight row or column, open ground only | The same, and they ride on (below) | 5 |
| Horse | 2 | Up to 2 in a straight row or column | Same | 3.5 |
| Auxiliaries | 3 | 1 forward | 1 diagonally forward | 1 |

17 pieces, the fewest but the Mongols' 14.

## Two rules of their own
1. **The pair.** An archer with a shield-bearer on the next square, in front or beside him, can't be shot, and shoots over him. Two longbowmen or a scorpion still can, as with a shield
   wall. Take or shoot the shield-bearer and the archer stands bare.
2. **The chariot rides on.** A chariot that takes a man who isn't formed may go one square further in the same line, if it is empty. Formed foot stop it dead. It can't enter
   woods, marsh, rocks, mud, a ditch, a pit or a house, so ground beats it.

On the siege map they are the ones who should storm: two rams in place of one, and archers in pairs under the wall.

**Two things this frame left open, settled when it was built (2026-12-27):** the chariot counts as cavalry, so it can't take formed foot at all, like every other horse; and mud
parts a pair, as it breaks the Viking wall.

**The first guess is far too weak:** 4% (±2.8) of 140 games against all seven at depth 2, both sides fighting to a plan. The horse is Rome's cavalry priced half a point dearer, the
shield-bearers step four ways where other heavy foot step eight, and a 5-point chariot takes 1.2 men a game. Four repairs, each worth 42, are being tried.

## What the sources say
Checked by search on 2026-12-27, not yet read in full:
- Archers and shield-bearers fighting side by side as couples: [a study of the army's units](https://ddd.uab.cat/pub/historiae/historiae_a2014n11/historiae_a2014n11p19.pdf).
- The spearman with a large shield as the core of the native army, and archers with a spearman covering them, in the carvings: [Military history of the Neo-Assyrian Empire](https://www.wikipedia.org/wiki/Assyrian_army).
- Chariots grew to four horses and four men, late; by the seventh century horsemen had largely taken over their work: [Assyrian military history](https://www.ebsco.com/research-starters/military-history-and-science/assyrian-military-history).
  So two chariots, not four.
- No source gives the make-up of an army or its battle plans. The counts above are a guess for play, and the game should say so.

## What could kill it
- **The pair is the Viking wall again.** If games play the same against both, drop the pair and rethink.
- **Chariots that never charge**, because one piece of rough ground stops them: under 2 charges a game, the rule is dead.
- Then the win rates against all seven, 60 games a row.

## Order of work
1. The tactics plan first (`docs/FRAME-tactics.md`): an army added now would be measured with a mind about to change.
2. Rules as switches, one roster, two formations, the tests above. Stop if the first fails.
3. Badges, figures (the chariot is the big one), horn, colours, the rules text, the page.

## The figures (2026-12-27)
The author: "While that runs, start drawing the Assyrian figures". All six are drawn in `art3d/troops3.js`; `art3d/sheet.html` shows them. **They are not on the page**: no badges,
horn, carved boards or walking yet.
- **Known by outline:** the general's parasol and tall hat; the reed shield as high as the bearer's chin; the pointed helmet and squared beard; four horses abreast; the levy's curled crest.
- **Dress is from memory of the palace carvings** and is checked before it is final. The real shield stood taller than the man; this one is cut down so his face shows.
- **The chariot carries three men, not four:** a driver, an archer, and one who guards the open back. A fourth can't be told apart at this size.
- **Colours:** burnt orange, blue-green and cream, on a pale sandstone base. A red base was too near England's.
- **Weight:** 14,000 to 22,000 triangles a man or rider (the other armies: 9,000 to 26,000); the chariot 56,000. Not tried on a phone.

# Frame: the Hussites, about 1420-1434

Status: **rules built and measured 2026-12-24 (KILLGATE round 38); badges and painted figures made, on the playtest page. Carved pieces made 2027-01-01.** The seventh army.

**What the numbers changed** (this wins over the text below): only a scorpion's bolt hurts a wagon; crossbowmen shoot 4; two crossbowmen
who could both shoot a man in a shield wall may do so; the wagon is worth 3; the army is a Commander, 4 wagons, 9 flailmen, 5 crossbowmen
and 2 horse (12 + 9 + 15 + 6 = 42). No field guns in the open field; a great gun for storming a town
passed (round 61) and comes with the siege; pavises were tested and changed nothing (`docs/FRAME-siege.md`, KILLGATE round 60).
 The author: "While that runs, start framing the Hussites
as the next army." Everything below is the proposal as first written.

## Why them
Six armies fight by closing, by shooting, or by riding. None builds a place and makes the enemy come to it. The
Hussites do: farmers and townsmen under Jan Žižka who beat mounted knights by chaining wagons into a fort, shooting
from it, and coming out only when the charge had broken. The board question they ask is new: **do you attack the
fort, go round it, or make it move?**

## The idea in one line
A wall that shoots, moves slowly, and is only as strong as its joins.

## Roster (army value 42, a first guess)

| Unit | Count | Move | Attack | Value |
|---|---|---|---|---|
| Commander | 1 | 1 square any direction | Same | — |
| War wagon | 4 | 1 along a row or column, to an empty square; never woods, marsh, hill, pit or ditch | Shoot up to 2. Never takes by moving | 4 |
| Flailmen | 8 | 1 along a row or column (1 forward before round 74) | 1 forward, straight or diagonally (diagonally only before set 14), and the strike (below) | 1 |
| Crossbowmen with pavises | 2 | 1 along a row or column, to an empty square | Shoot up to 3 | 3 |
| Houfnice (field gun) | 2 | 1 along a row or column, or shoot | Shoot 2 to 4, over anyone; one shot, then a turn to load | 3 |
| Horse | 2 | Up to 3 in a straight line, to empty squares | 1 square any direction | 3 |

19 pieces. Shots follow the standing rule: 3 each, refilled beside the Commander.

## Three rules of their own
1. **Chained wagons.** Two wagons side by side on a row or column are chained. Cavalry can't take a chained wagon. Foot
   and elephants can. A wagon alone has no such protection. (Works like formed foot, so there is one idea to learn.)
2. **The strike from the wagons.** A flailman beside a wagon may take an enemy next to him, in any direction, *without
   leaving his square*. Away from the wagons he is an ordinary farmer. This is what makes the fort bite.
3. **The fort rolls.** Two or three wagons side by side on a row may roll forward together as one move: the line
   advance every army has, given to the wagons. Without it they can only sit.

## How to beat them (every other army needs an answer)
- **Break a join.** Foot take one wagon and the ones beside it may stand alone, open to horse.
- **Go round.** Four wagons cover four files of ten. The flanks are farmers and two horse.
- **Outrange the wagons.** They shoot 2. Longbows shoot 4, scorpions 5, and scorpions' bolts go through men.
- **Refuse the fight.** Wagons can't enter rough ground, so terrain tiles matter more against them than anyone.
- **Tempt them out.** This is how they lost at Lipany.

## The risk that could kill it
**Both sides sit still.** An army that is best at waiting can make a game of nothing. So the first test is not who wins:
- more than 1 game in 5 ending quiet or at the move limit: the design has failed; change it before tuning any value
- the wagons never roll (less than 2 wagon moves a game): rule 3 is dead
- fewer than 1 strike a game: rule 2 is dead
- then the win rates, against all six, 60 games a row

## Order of work
1. The rules as switches, a roster and two formations ("The fort": wagons across the centre; "The road": wagons in a
   column on one side, horse on the other).
2. The bot has to value chained wagons and flailmen beside them, or it will scatter the fort and the test means nothing.
3. The tests above. Stop there if the first fails.
4. Badges, 3D figures and carved blocks. The wagon is the piece to get right: high board sides with slits, big wheels, a
   chain at each end, two men showing over the top.

## What the history says, and how sure it is
| Claim | How sure | Use |
|---|---|---|
| Wagons chained into a fort, shooting from behind boards, first in battle at Sudoměř, March 1420 | Agreed by several secondary sources (they differ on the day) | The premise |
| Crews of crossbowmen, handgunners, flailmen, halberdiers, pavise bearers and drivers | Agreed; the number is not (10, 16 or 20 to a wagon) | Wagon shoots and shelters flailmen |
| Guns stood between the wagons or on mounds inside, shooting over them | Sources differ on which was usual | Houfnice shoots over anyone |
| Horse waited on the flanks or came out once the charge had stopped | Agreed | Two horse, not more |
| Kutná Hora, 1421: surrounded, they drove the wagons through the king's line | Agreed in outline | The fort rolls |
| Lipany, 1434: drawn out of the fort by a feigned retreat and destroyed | Agreed | Their weakness |
| A fort could be hit while it was forming, and by artillery | One source | Lone wagons are weak; scorpions hurt them |

All from secondary and popular sources found by search on 2026-12-24, not from a specialist book. Stephen Turnbull's *The
Hussite Wars 1419-36* (Osprey) is the obvious check before any note in the game states these as fact.

Sources: [Medievalists.net, war wagons](https://www.medievalists.net/2019/01/wagenberg-war-wagons/) ·
[Warfare History Network, Žižka's soldiers](https://warfarehistorynetwork.com/article/soldiers-hussite-jan-zizka/) ·
[Warfare East, tactics and organisation](https://www.warfareeast.co.uk/main/Hussite_Tactics_and_Organisation.htm) ·
[HistoryNet, Hussite Wars](https://historynet.com/hussite-wars/) ·
[Wikipedia, Battle of Kutná Hora](https://en.wikipedia.org/wiki/Battle_of_Kutn%C3%A1_Hora)

## Decided (2026-12-24, "Yes to all")
1. The wagon shoots 2.
2. The first test leaves out the houfnice: 4 crossbowmen, no field guns. One new idea at a time.
3. The Vikings are strengthened first.

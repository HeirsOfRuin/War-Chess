# Teaching the computer how the armies fought (frame, 2026-12-27)

The author: "I also think we need to teach the compute better tactics anyway. So it actually understands how each army actually fought, how placing terrain tiles can best help it
depending who it's fighting, and what to expect when fight each army. How it uses that information should be where the 3 difficulty settings should differentiate."

Approved 2026-12-27 ("Yes, build the tactics plan as laid out"); being built. **Built so far (KILLGATE rounds 66 to 68):** ground, formation and plans, on every map but
the hill, where none of them helped. Changing the plan for each enemy was tried and dropped: it won no more. So the Marshal differs from the Captain by looking a move further and
by weighing all of the enemy's army when it lays tiles and forms up; the table below says more than was built. The draws were halved (round 69) and the hill was tried again on its own and has nothing to learn from this (round 70). The balance is measured again on all four maps, and the older armies had drifted apart (round 72). Three were strengthened and the spread halved (rounds 74 and 75); the Mongols and Carthage are still the weakest. The history below is from memory and is checked before the campaign leans on it.

## What it does today
- **One mind for seven armies.** Every army is judged by nearly the same sums. The search looks ahead 1, 2 or 3 moves (Sergeant, Captain, Marshal); that is the only difference
  between the settings.
- **Terrain without looking at the enemy.** `terrainPick` sorts the armies into two sorts (wants room, wants a flank) and never asks who it is fighting.
- **Its formation is a coin toss** between its two.
- **It feeds itself in piecemeal.** Playtest 22: 2 or 3 men near the enemy at a time, two elephants one after the other.

A search this short can't find a plan. It finds blows. The plan has to be given to it as knowledge, and that is what this adds.

## The three parts

### 1. How my army fights (a plan with stages)
Each plan is a few stages, and what ends each one. In a stage, the plan pays small sums for what suits it (men in line, archers in range, horse wide), and the search still decides
the move. A plan never forbids a good capture.

| Army | How it fought | In the game | The blow |
|---|---|---|---|
| England | Stood on chosen ground behind stakes, let the enemy come through arrows, dismounted knights held | Bows up, spearmen a square ahead, pits on the cavalry's road; make them come | When they are 8 points down, or their horse is gone: knights and men-at-arms go in |
| The Mongols | Shot and drew off, feigned flight, then heavy horse at a broken line | Horse archers stay at their range and never stand next to foot; lancers behind | Lancers and Keshig together, on wounded or lone men, with the tumen |
| The samurai | Mounted archers opened; foot held behind walls against the Mongols | Shoot from walls; warriors hunt single men on the flanks | Spearmen and warriors together once a flank is open |
| The Vikings | Shield wall, closed as one, champions broke the join | The wall walks forward unbroken; no bondi leaves it alone | Champions at the end of the enemy's line, two at once |
| Rome | Lines that relieved each other; pilum, then sword; engines on high ground | Three ranks, wounded men changed for fresh, scorpions with a clear file | Pila, then legionaries the same turn or the next |
| Carthage | Centre gave ground, Africans and horse closed the sides | Gauls in the middle hold, Numidians wide, elephants kept back together | Elephants side by side, then men on both sides of the same enemy |
| The Hussites | Wagon fort, shot from it, came out when the charge broke | Wagons chained on good ground; flailmen beside them | Out of the fort when the enemy is 8 points down |

### 2. What to expect of them (one answer per enemy)
| Against | Do | Don't |
|---|---|---|
| England | Come on together, over woods and rocks; ride round the bows | Stand in bowshot waiting |
| The Mongols | Keep men in pairs, archers behind foot, a flank on rough ground | Chase horse archers |
| The samurai | Reach their bows quickly; go round the walls | Trade shots with them |
| The Vikings | Shoot the end of the line, ride at men cut off from it | Shoot into the wall |
| Rome | Stay out of the scorpions' files; hit the flank | Stand in a column in front of one |
| Carthage | Shoot the elephants first, from in front, when their own men are behind them | Let one man stand between two of theirs |
| The Hussites | Foot at a wagon on the end, terrain where the fort wants to stand | Charge the wagons with horse |

### 3. Where ground helps (scored, not drawn from a hat)
For every square a tile may go on: what does it do for my plan, and what does it do to theirs? Marsh and rocks where their horse would ride. Woods where their bows would shoot
through. A hill for my engines. Mud in front of the line that has to come to me. Rough ground on the squares wagons need. The formation is picked the same way, against this enemy.

## How the three settings differ
All three play by the same rules, with the same men, and nobody sees the player's hidden formation.

| | Sergeant | Captain | Marshal |
|---|---|---|---|
| Knows its own army | Yes: every setting fights like the army it is | Yes | Yes |
| Knows the enemy's army | No | The chief danger only | All of it, and changes plan as the battle turns |
| Ground | Suits itself | Suits itself, spoils the enemy's best square | Best of both, for this pairing |
| Formation | Its usual one | The better one for this enemy | The better one, with the strong side facing the weak |
| Timing of the blow | Early: goes in as soon as it can | When its plan says | When the plan says, or sooner if you leave a gap |
| Looks ahead | 1 move | 2 | 3 |

So a Sergeant is an honest soldier who knows his own trade and not yours, and a Marshal has studied you. **It never blunders on purpose.** A setting that throws games away teaches
the player nothing.

## The risks
- **Balance was measured with the old mind.** Every table in KILLGATE is the old computer against itself. If plans change who wins, rosters may need another look. That is not a fault:
  the new figures will be nearer to a person's game. But it is the main cost of this.
- **History that plays badly.** A plan goes in only if it beats the plain computer. Where the true tactic loses, the rule for that army is probably wrong, and that is worth knowing.
- **Slower thinking.** The sums run many thousand times a move. Marshal may take no more than a quarter longer than now.

## Order of work, and what each step must show
1. **Coming on together** (the hill attacker, in test now). Must beat the old attacker.
2. **Ground and formation by enemy.** Cheapest, and it plays no part in the search. New chooser against old, all 42 pairings: at least 4 points better.
3. **Plans, an army at a time**, Carthage and the Mongols first (the worst played). Each against the plain computer with the same army: at least 5 points better, or it stays out.
4. **Answers to the enemy**, tested the same way.
5. **The settings.** Captain should beat Sergeant, and Marshal beat Captain, 65 to 80% of games with the same armies. Then the author plays all three.
6. **Measure the balance again**, all maps.

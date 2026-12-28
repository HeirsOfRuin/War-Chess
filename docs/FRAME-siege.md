# Frame: the siege (2026-12-26)

Status (2026-12-27): **on the playtest page, marked "in testing"** (`setup.siegeRules`, `siegeClock`, `siegeExtra`; KILLGATE round 77). 80 turns each, 95 when the Hussites storm, 110 when they hold. What has changed since the frame was accepted, and wins over the text below:
- **Reinforcements, not a larger army** (the author, 2026-12-27; SPEC). Both sides start with the standard army. The attacker, 10 points down, is made up to it again from
  his men still to come. The hill's amounts are set (round 59); the siege's are set pairing by pairing (round 77). The "40% more army" below is gone.
- **Ladders are held:** one can't be pushed off while a man of the attacker's stands at its foot (KILLGATE round 55, passed).
- **The siege tower** did not pass as everyone's engine (round 55). It is Rome's alone (round 64).
- **The Hussites' own tool:** a great gun that brings down a length of wall in 3 shots from up to 4 squares, with another move between shots and powder for 6.
  It passed: 14 points, ±7.6, on new games (round 61). Pavises for the crossbowmen changed nothing and are removed. Karlštejn, 1422, was bombarded with cannon and throwing engines, not stormed
  (Lützow, *The Hussite Wars*; the counts of guns differ from source to source).

As first built: Differences from the text below, as built: no tiles yet; the
Commander keeps off the wall; a man climbs with his own ordinary move, straight or slanting, from the three squares at a ladder's foot; an
attacker may take a man standing in the gateway, and so gets in; an attacker who reaches the gate from inside opens it; the ram leaves the board when the gate falls,
so it doesn't block the way; stones can't be dropped from the gateway.
The works are drawn, in 3D and flat (`art3d/works.js`, `art/direction.html`): wall, towers, gate whole, struck once, struck twice and broken, ladder, and one ram for every
army under its own pennon; the Hussites' great gun; a gap where the gun has brought the wall down.
The siege tower, as built (`rules.siegeTower`, off until measured): it starts at g7, two files from the ram, and goes 1 forward with two of its own foot beside it. At the
wall its turn is to let the bridge down, and it stays there for good. Foot climb into it from outside, one at a time, and step out unwounded onto any of the three
squares of wall before it. A man in it stands level with the wall: men on the wall can take him, archers can shoot him as anyone in the open, stones can't reach him.
The town stops it by taking it, by three stones or bolts, or by shooting the men who push. Every number below is a first guess to be measured.

The author: "Eventually, I also think a siege would be fun, with adding things like rams, ladders, and siege towers, etc."

## The idea
One side holds a walled town, the other must get in before relief comes. A wall can't be walked round, so the attacker
picks a way through it, and the defender has too few men to be strong everywhere.

| Way in | Speed | What it costs | How it is stopped |
|---|---|---|---|
| **Ladders** | Fast | The man who takes a place on the wall arrives wounded | Push the ladder off, or have a second man ready to take him |
| **Ram** | Medium | Must stand under the gate for three turns | Kill its crew, drop stones on it, or ride out and take it |
| **Siege tower** | Slow | Ties up two men to push it | Kill the pushers; mass men where it will land |

The attacker's real choice is to threaten two at once. The defender's is where to stand, and when to come out.

## The ground

```
     a b c d e f g h i j
 10  A A A A A A A A A A    attacker forms up, rows 8-10
  9  A A A A A A A A A A
  8  A A A A A A A A A A
  7  . . . . . . . . . .    open field, three rows. Tiles go here
  6  . . . . . . . . . .
  5  . . . . . . . . . .    the foot of the wall
  4  # # T # G # # T # #    # wall   T wall tower   G gate
  3  D D D D D D D D D D    defender forms up, rows 1-3
  2  D D D D D D D D D D
  1  D D D D D D D D D D
```

- The wall runs the full width. There is no flank to ride round.
- Each side places 2 tiles in rows 6 and 7 only, so nobody blocks the foot of the wall.
- No ditch at first. The hill's ditch was one reason attackers stood off (KILLGATE rounds 17 to 19).

## The rules

### The wall
1. The defender's foot step up from row 3 and stand on it. Horses, elephants, wagons and scorpions can't.
2. A man on the wall shoots 1 further, as from a hill. On a wall tower, scorpions can stand too.
3. He is behind battlements: arrows hit him only if two archers can both shoot him. This is the rule longbowmen already
   use on a shield wall, with the same mark on the board, so there is nothing new to learn.
4. The wall parts the men. Nobody on the ground outside can take a man on it, or be taken by him, and an enemy at its
   foot doesn't stop him shooting.
5. **Drop stones.** As his whole turn, a man on the wall wounds whatever stands directly below him.

### The gate
Shut to the attacker. The defender's men pass through it freely, horse included, so he can ride out. Three blows from the
ram break it, and then it is open ground for everyone.

### The attacker's engines
**One crew rule for both engines: a machine moves or strikes only with your own foot beside it.** Shooting the crew is how
you stop it, and there is no separate crew piece.

| | Count | Moves | Does | Taken by |
|---|---|---|---|---|
| **Ram** | 1 | 1 forward or sideways, with 1 man beside it | At the gate, its turn is a blow. Three blows open it | Hand to hand, or 3 wounds from stones or bolts |
| **Ladders** | 4, carried, not pieces | - | A man at the foot of the wall raises one as his whole turn. From then on foot can climb there | A defender on that square pushes it off as his whole turn |
| **Siege tower** | 1 | 1 forward, with 2 men beside it | Touching the wall, it lets foot pass through onto the wall unwounded | Hand to hand, or 3 wounds from stones or bolts |

Arrows can't hurt an engine, as they can't hurt a war wagon.

The race at the gate is meant to be close: three blows for the ram, three stones for the man above it. Whoever starts first
wins it, unless the attacker's archers clear the wall or the defender rides out.

### Winning
- **Attacker:** take the Commander, break the army, or have more army value inside (wall and rows 1-3) when time runs out.
- **Defender:** still stand, with more inside, when relief comes. Clock: 160 plies, 80 turns each.
- *(Replaced by reinforcements, see the top.)* The attacker has 40% more army and moves twice every third turn, as on the hill. Both numbers came from measurement there,
  and both will have to be found again here.

## The armies
Any army can attack or defend. What changes is the look of the works and who is awkward:
- **Mongols and Carthage defending** have horse and elephants that can't man a wall. They must ride out. That is their game.
- **Rome** has scorpions that suit the wall towers, and a testudo, if it passes, for walking up to the wall.
- **The Hussites' wagons** give a defender a second wall behind the gate.

History to check before any of it shapes a number or a drawing. All from memory:
- Rome: roofed rams, towers, and the testudo at a wall.
- Vikings: the siege of Paris, 885-886, with rams and engines.
- Carthage: Hannibal at Saguntum, 219 BC, with rams and a tower.
- Samurai: Akasaka and Chihaya in the 1330s, stones and logs dropped on climbers. Later than our samurai by 50 years.
- Mongols: engineers from China and Persia did their siege work.
- Hussites: Vítkov hill and Tábor held, 1420; Karlštejn besieged, 1422.
- England: more famous for sitting and starving a town (Calais, 1346-47) than for storming one.

## What could go wrong
1. **The computer won't know how to storm a wall.** This is the biggest risk. It looks two moves ahead; a ram needs about
   eight. On the hill the attacker stood off and shot until it was taught a plan (rounds 17 to 27). Expect the bot to be
   about half the work.
2. **One way in is always best.** Then the other two are decoration. Measured below.
3. **The defender sits still.** If never opening the gate is always right, half his choices are gone.
4. **Too many rules at once.** Six new things. So they come in two steps, and the wall reuses rules already known.

## Build order and gates

| Step | What | It passes when |
|---|---|---|
| 1 | Wall, gate, ram, ladders and stones, numbers only. Teach the bot to storm | Over seven pairings the defender wins 40-60% on average and none is past 70%. Under 10% of battles end with nobody having entered |
| 2 | The siege tower | Taking away any one engine moves the result by more than the error. No way in makes more than 60% of the entries |
| 3 | Flat and 3D art; on the page as a battlefield | Every action is one button that says what is left: "Raise a ladder (3)", "Strike the gate (2 to go)" |
| 4 | The author plays both sides | His word |

Steps 1 and 2 are run at 80 to 120 games a row. If step 1 fails twice for the same reason, the design changes, not the tuning.

## Left out for now
Catapults and trebuchets, mining, fire, a ditch to fill, breaching the wall itself, starving a town out. Catapults are the
best of these and would come next: they are the only one that gives the attacker something to do from far off.

## For the author to decide
1. **Is the attacker's goal right?** Being inside in strength when time runs out, not only killing. *Recommended: yes.*
2. **One wall for everyone, or each army's own?** *Recommended: one stone wall first, then each army's own once it plays well.*
3. **When?** *Recommended: after the village is measured. It is the first test of whether a strongpoint is fought over or
   sat in, and the siege leans on the answer.*

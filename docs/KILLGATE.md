# Campus Martius: kill gate

Stage 2. Bot against bot on the same seeds, numbers only. Bot: fixed-depth negamax
with capture search, small random noise, deployment from two templates per army,
terrain placed by a fixed policy. Who moves first alternates by seed.

## Round 1 (2026-12-22): void

160 games, every one a draw. Cause: a bot fault, not the rules. A move that ended the
game did not pass the turn, so the search scored every win as a loss and both bots
avoided winning. Fixed; three set positions (a horse-archer shot, a longbow shot, a
lancer charge) now take the win.

What survives from round 1: the longbow fired about 2 times a game in every variant.

## Round 2 (2026-12-22): depth 2, 60 games per row

| Variant | England | Mongols | Draw | Ends (rout / Commander) | Plies | Value left E / M | Shots E / M | HA steps |
|---|---|---|---|---|---|---|---|---|
| v0.1 | 0% ±0 | 100% ±0 | 0% | 32 / 28 | 65.6 | 20.3/42 · 33.4/41 | 0.7 / 4.0 | 3.2 |
| No shoot-then-step | 0% ±0 | 100% ±0 | 0% | 35 / 25 | 84.6 | 19.3/42 · 30.9/41 | 0.9 / 3.9 | 0 |
| Fire over friends | 5% ±6 | 95% ±6 | 0% | 45 / 15 | 77.1 | 18.1/42 · 30.0/41 | 1.3 / 6.3 | 4.5 |

First-mover wins about 50% ±13 in every row: going first does not decide the game.

Who kills (24 games of v0.1, per game): horse-archer shots 5.3, heavy lancers 3.6,
Keshig 2.2, longbow shots 1.3, everything English else under 1. England loses billmen
4.4, longbowmen 2.9, men-at-arms 2.7.

### Findings
1. **The Mongols win every game.** Not close: they keep 33 of 41 points of army value.
2. **Shoot-then-step is not the cause.** Without it the Mongols still win 60 of 60. It is
   used about 3 times a game and shortens games by about 19 plies. It stays (the author's
   decision); it is live, not inert.
3. **The longbow is close to inert:** about 1 capture a game. England's signature unit
   does not do its job. To be redesigned or tuned, not excused.
4. **Open:** whether a depth-2 bot favours the mobile army. A depth-3 check is running.

## Round 3 (2026-12-22): England's first fix, and a deeper bot

| Variant | Games | England | Mongols | Ends (rout / Commander) | Value left E / M | Shots E / M |
|---|---|---|---|---|---|---|
| Longbow range 4 (depth 2) | 60 | 7% ±6 | 93% ±6 | 43 / 17 | 18.5/42 · 27.9/41 | 1.9 / 4.7 |
| v0.1 at depth 3 | 20 | 0% ±0 | 100% ±0 | 15 / 5 | 19.0/42 · 29.8/41 | 1.4 / 6.2 |

### Findings
1. **The deeper bot agrees:** at depth 3 the Mongols still win 20 of 20. The imbalance is
   in the rules, not the bot's horizon.
2. **Range alone does not fix the longbow.** At range 4 it fires about 2 times a game
   (from about 1) and England wins 7% ±6. The longbow's problem is having nothing to shoot
   at, not reach: the Mongols choose when to engage.
3. Next: quivers for horse archers (forces them to close or pull back), measured alone
   and with range 4.

## Round 4 (2026-12-22): quivers, first half

| Variant | Games | England | Mongols | Ends (rout / Commander) | Value left E / M | Shots E / M |
|---|---|---|---|---|---|---|
| Quiver 3 | 60 | 0% ±0 | 100% ±0 | 36 / 24 | 19.0/42 · 31.9/41 | 0.9 / 4.7 |
| Quiver 2 | 60 | 0% ±0 | 100% ±0 | 33 / 27 | 19.4/42 · 31.1/41 | 0.9 / 4.3 |

### Findings
1. **Quivers change nothing, and the reason is in the shot count.** Six horse archers fire
   about 4 to 5 shots a game between them; a quiver of 2 or 3 almost never runs dry. The
   diagnosis behind quivers was wrong.
2. **What wins for the Mongols is shock cavalry, not arrows.** Per game in v0.1 (24 games):
   heavy lancers 3.6 captures and the Keshig 2.2, against horse-archer shots 5.3. The
   lancer charge (up to 4 squares, any straight line) and the Keshig (a queen of reach 4)
   meet no answer: England has no piece that punishes a cavalry charge.
3. The two rows with longbow range 4 were not finished: the run hit its 30-minute limit
   while the playtest page was being tested on the same machine. They are not re-run.
   Quivers never run dry, so adding range 4 to them measures range 4 again (7% ±6,
   round 3). Quivers stay in the code as a playtest switch until a cavalry fix is
   measured; if they still change nothing then, they are removed.

## Round 5 (2026-12-22): set bills and billmen movement, depth 2, 60 games per row

| Variant | England | Mongols | Ends (rout / Commander) | Value left E / M | Shots E / M |
|---|---|---|---|---|---|
| v0.1 (round 2, for comparison) | 0% ±0 | 100% ±0 | 32 / 28 | 20.3/42 · 33.4/41 | 0.7 / 4.0 |
| Set bills: billmen, on capture | 0% ±0 | 100% ±0 | 42 / 18 | 17.6/42 · 27.7/41 | 1.3 / 6.7 |
| Set bills: billmen and men-at-arms, on capture | 5% ±6 | 95% ±6 | 48 / 12 | 17.6/42 · 25.7/41 | 1.4 / 6.9 |
| Set bills: billmen, any move | 0% ±0 | 100% ±0 | 43 / 17 | 17.6/42 · 27.3/41 | 1.4 / 6.6 |
| Billmen move along a row or column | 0% ±0 | 100% ±0 | 38 / 22 | 18.9/42 · 31.3/41 | 0.7 / 4.8 |
| Set bills (billmen, on capture) + line move | 7% ±6 | 93% ±6 | 43 / 17 | 18.4/42 · 26.1/41 | 1.6 / 5.9 |
| Set bills (both, any move) + line move | 12% ±8 | 88% ±8 | 45 / 15 | 18.0/42 · 22.9/41 | 2.2 / 6.5 |

Who kills, per game (24 games each, seeds 5000-5023):

| Rules | Riders struck down | Lancer captures | Keshig captures | Horse-archer shots that kill | Longbow shots that kill | Billmen lost |
|---|---|---|---|---|---|---|
| v0.1 | 0 | 3.6 | 2.2 | 5.3 | 1.3 | 4.4 |
| Set bills (billmen, on capture) | 0.04 | 2.3 | 2.0 | 6.5 | 1.5 | 4.8 |
| Strongest combination | 0.46 | 2.7 | 2.1 | 6.5 | 2.0 | 5.3 |

### Findings
1. **Set bills works as a threat, not as a weapon.** It strikes a rider down 0.04 times a
   game: the Mongol bot simply stops charging next to bills. Lancer captures fall from 3.6
   to 2.3 a game and the Mongols end 4 to 8 points weaker. The rule changes play; it is
   not inert.
2. **The Mongols replace the charge with the bow.** Horse-archer kills rise from 5.3 to 6.5
   a game; billmen are still the first to die (4.8 a game), shot from 2 squares away.
3. **The real fault is the exchange of shots: about 6.5 Mongol kills to 1.5 English.** The
   longbow outranges the horse bow on paper (3 against 2), but longbowmen stand behind their
   own front, and horse archers shoot that front from outside the longbow's reach. Fixing the
   charge exposed it.
4. Billmen movement alone changes little (0% ±0); it helps a little with set bills (7% ±6).
   The strongest combination reaches 12% ±8: better, nowhere near even.

## Round 6 (2026-12-22): the shooting tests, all with set bills (billmen, on capture), depth 2, 60 games per row

| Variant | England | Mongols | Ends (rout / Commander) | Value left E / M | Shots E / M | HA steps |
|---|---|---|---|---|---|---|
| Set bills alone (round 5, for comparison) | 0% ±0 | 100% ±0 | 42 / 18 | 17.6/42 · 27.7/41 | 1.3 / 6.7 | 5.2 |
| + shooting over friends + longbow range 4 | **35% ±12** | 65% ±12 | 53 / 7 | 20.1/42 · 19.6/41 | **5.1 / 5.8** | 4.4 |
| + volley | 8% ±7 | 92% ±7 | 43 / 17 | 17.9/42 · 26.6/41 | 1.7 / 6.7 | 5.6 |
| + volley + shooting over friends | 5% ±6 | 95% ±6 | 42 / 18 | 17.8/42 · 26.1/41 | 2.6 / 6.7 | 5.3 |
| + horse bow range 1 | 37% ±12 | 63% ±12 | 42 / 18 | 23.2/42 · 20.0/41 | 2.4 / **0.2** | 0.2 |
| + own-half tiles | 0% ±0 | 100% ±0 | 42 / 18 | 17.1/42 · 27.6/41 | 1.2 / 7.0 | 5.4 |
| + over friends + range 4 + own-half tiles | 23% ±11 | 77% ±11 | 51 / 9 | 18.9/42 · 22.6/41 | 4.0 / 6.2 | 4.5 |

### Findings
1. **Shooting over friends with range 4 is the first fix that works:** England 35% ±12,
   and the exchange of shots is nearly even (5.1 English to 5.8 Mongol kills a game, from
   1.3 to 6.7). Each half alone did little (5% and 7%, rounds 2 and 3); together, with set
   bills stopping the charge, the longbow finally covers its own front. Candidate for v0.2.
2. **Horse bow range 1 reaches the same win rate by deleting the horse archer as an archer:**
   0.2 shots a game. That makes the Mongols' defining unit inert. Rejected.
3. **The volley does almost nothing** (8% ±7; 5% ±6 with shooting over friends). Pairs of
   longbowmen rarely stand side by side with a target 4 away. Remove it unless the author
   wants it for feel.
4. **Own-half tiles do not help England under the bot's placement policy** (0% ±0 alone;
   23% ±11 with the v0.2 candidate against 35% ±12 without: a difference of 12 ±16, within
   the noise). The Mongols place hills too. They stay a playtest option, not a balance tool;
   a person may place them better than the policy does.
5. 35% ±12 is at the bottom edge of an even game. The next round is the samurai (unmeasured)
   on the v0.2 candidate rules.

## Round 7 (2026-12-22): the samurai, depth 2, 60 games per row

v0.2 candidate = set bills (billmen, on capture) + shooting over friends + longbow range 4.
The samurai are side 0 against the Mongols and side 1 against England.

| Matchup | Rules | Result | Kills a game | Value left |
|---|---|---|---|---|
| Samurai v Mongols | v0.1 | Samurai 33% ±12 | 1.4 / 4.7 | 20.7/42 · 22.4/41 |
| Samurai v Mongols | v0.2 | Samurai 42% ±12 | 2.5 / 5.4 | 20.0/42 · 20.6/41 |
| England v samurai | v0.1 | England 0% ±0, samurai 97% ±5, 2 draws | 3.2 / 8.1 | 16.6/42 · 29.3/42 |
| England v samurai | v0.2 | England 70% ±12 | 8.9 / 6.0 | 24.1/42 · 17.7/42 |

### Findings
1. **The samurai are not too strong.** Eight games at depth 1 had them winning 7 of 8; at depth
   2 they lose to the Mongols under both rule sets (33% and 42%, the second within the noise of
   even). Small samples against the weakest bot mislead; the earlier warning is withdrawn.
2. **The v0.2 longbow swings England against the samurai from 0% to 70%.** A 4-square longbow
   outranges the mounted warrior's 3, and shooting over friends lets six longbows fire through
   the bills. Against the Mongols the same change only brings England to 35%. The longbow is
   now the strongest single lever in the game; any further change to it moves two matchups.
3. **At v0.2 the triangle runs one way:** Mongols beat England (65%), England beats the samurai
   (70%), the Mongols edge the samurai (58%, not significant). The Mongols are the strongest
   army in both their matchups.
4. The samurai built about 1.6 walls a game of their 2 (the "digs" counter counts both
   doctrines). The wall is used, so it is not inert; whether it changes results is not yet
   measured (an ablation with walls set to 0 is the next check).

Fix in this round: `sim/run.js` now names the armies in its summary line; it printed side 0
as "England" and side 1 as "Mongols" whatever the armies were. The raw lines above were read
by side.

## Round 8 (2026-12-22): mounted warriors at range 4, and the wall ablation

v0.2 (set bills, longbow range 4, shooting over own troops) with the mounted warrior's bow
at range 4 (was 3). Depth 2, 60 games per row.

| Matchup | Range 3 (round 7) | Range 4 | Range 4, no walls |
|---|---|---|---|
| Samurai v Mongols | Samurai 42% ±12 | **Samurai 68% ±12** | Samurai 65% ±12 |
| England v samurai | England 70% ±12 | **England 5% ±6** (samurai 90% ±8) | England 5% ±6 (samurai 93% ±6) |

Kills a game at range 4: samurai 4.2 to the Mongols' 4.2; samurai 9.8 to England's 4.4.

### Findings
1. **Range 4 overshoots.** One square of range moves England v samurai from 70% to 5%:
   the riders now match the longbow's reach, ride, and take. Rejected; the rider stays at 3.
   The fix for England v samurai at v0.2 has to be smaller than a whole square.
2. **The wall changes nothing measured.** Removing it moved the results by 3 points (within
   ±12) in both matchups, while the bot built about 1.5 walls a game. Under the project's
   rule, an inert part is redesigned or removed. Before deciding: this was measured where
   the samurai already dominate; round 9 repeats the ablation at range 3, and the bot's
   wall placement (anywhere next to its foot in its own half) may be the cause rather than
   the rule.

## Round 9 (2026-12-23): the wall at range 3, and the Vikings' first measurement

v0.2, depth 2, 60 games per row.

| Row | Result | Kills a game | Note |
|---|---|---|---|
| Samurai v Mongols, no walls | Samurai 22% ±10 | 1.7 / 5.7 | with walls (round 7): 42% ±12 |
| England v samurai, no walls | England 77% ±11 | 9.5 / 5.5 | with walls (round 7): 70% ±12 |
| Vikings v Mongols | Vikings 0% ±0 | 0.3 / 4.9 | 28 of 60 lost the Commander |
| England v Vikings | England 100% ±0 | 10.2 / 1.0 | |
| Vikings v samurai | Vikings 0% ±0 | 0.6 / 8.2 | |
| Vikings v Mongols, no shield wall | Vikings 0% ±0 | 0.3 / 6.6 | |
| England v Vikings, no shield wall | England 98% ±3 | 11.7 / 0.5 | |

### Findings
1. **The samurai wall is not inert.** Against the Mongols it is worth 20 points (42% with,
   22% without; difference 20 ±16). Against England it changes nothing measurable (70% v
   77%). It counts against cavalry, which is what it is for. It stays. Round 8's null result
   came from a matchup the samurai already won 90% of the time.
2. **The Vikings lose every matchup.** Who kills whom, 24 games v the Mongols: horse
   archers 4.5 kills a game, heavy lancers 3.5; Viking bowmen 0.1 shots a game (range 2 from
   the rear rows reaches almost nothing). The shield wall takes about 1.5 enemy shots a game
   away but no wins.
3. **Check the bot first.** The bot did not value the shield wall: its pawn-advance and
   commander-pressure terms march the bondi out of line. A term was added (`sim/bot.js`:
   +0.4 a point for each man the wall protects; it is zero in games without Vikings, and the
   ten recorded v0.1 games replay byte for byte). Re-measured in round 9b.

### Round 9b: the bot holds the shield wall (+0.4 a point per protected man)

| Row | Before the bot change | After |
|---|---|---|
| Vikings v Mongols | 0% ±0; Mongol shots 4.9 a game | Vikings 5% ±6; Mongol shots **2.0**; 45 of 60 end with the Commander taken |
| England v Vikings | England 100% ±0; English shots 10.2 | England 97% ±5; English shots **6.2** |

The bot fault was real and is fixed: with the wall held, enemy shooting halves. The results
barely move, so the fault is now in the design. Against the Mongols the Vikings no longer die
to arrows; they lose their Commander to cavalry riding round or over the wall (45 of 60).
Against England they are outshot 6.2 to 1.7: bowmen at range 2 from the rear rows reach
almost nothing. Two candidate fixes, for the author: the bowmen's range, and a spear wall
that answers cavalry as set bills do for England.

## Round 10 (2026-12-23): fixing the Vikings

v0.2, bot holding the shield wall, depth 2, 60 games per row. Baseline is round 9b.

| Variant | Vikings v Mongols | England v Vikings (E / V / draw) |
|---|---|---|
| Baseline (9b) | Vikings 5% ±6 | 97% / 0% / 3% |
| Bowmen range 3 | Vikings 10% ±8 | 53% ±13 / 12% ±8 / 35% ±12 |
| Spear wall | Vikings 25% ±11 | 92% ±7 / 3% ±5 / 5% ±6 |
| **Both** | **Vikings 57% ±13** (Mongols 37% ±12, draws 7%) | **50% ±13 / 20% ±10 / 30% ±12** |

### Findings
1. **The two fixes need each other.** Alone, each moves the Mongol matchup little (10%,
   25%); together the Vikings win 57%. The spear wall stops the cavalry riding into the
   line (Commander taken in 18 games of 60, from 45); range 3 lets the bowmen answer the
   horse archers from behind it (Viking shots 2.2 a game, from 0.2).
2. **England v Vikings now draws too often:** 30% ±12, 15 of them at the 300-ply cap. Two
   lines that can't shoot each other's front sit and wait. Of decisive games England wins
   71% (30 of 42). England's pits and set bills still do nothing in this matchup (no cavalry).
3. Candidate for the Vikings: both. Open: the draws against England.

## Round 11 (2026-12-23): v0.3, hand to hand decides

v0.3 = v0.2 shooting (longbow 4, over own troops) with wounds, no shots at the Commander, and
formed foot instead of set bills. Depth 2, 60 games per row; bot holding the shield wall and
counting a wounded piece at 60%. v0.2 from rounds 6, 7, 9b and this round.

| Matchup (side 0 named) | v0.2 | v0.3 | Draws v0.3 |
|---|---|---|---|
| England v Mongols | England 35% ±12 | England 40% ±12 | 0% |
| England v samurai | England 70% ±12 | England 37% ±12 | 0% |
| Samurai v Mongols | Samurai 42% ±12 | Samurai 40% ±12 | 0% |
| Vikings v Mongols | Vikings 5% ±6 | **Vikings 57% ±13** | 2% |
| England v Vikings | England 97% ±5, Vikings 0% | England 47% ±13, Vikings 23% ±11 | **30% ±12** |
| Vikings v samurai | Vikings 0% ±0 (this round) | **Vikings 3% ±5** | 5% |

### Findings
1. **Four of six matchups sit between 37% and 63%** on v0.3, against two of six on v0.2. The
   Vikings v Mongols swing (5% to 57%) is formed foot: cavalry can no longer ride into the line.
2. **The draws did not rise except where they already were:** England v Vikings, 30% (18 of
   60, 10 at the 300-ply cap), the same as round 10. Two lines neither side can break.
3. **Vikings v samurai is still broken (3%).** 21 of 60 end with the Viking Commander taken:
   mounted warriors ride 2 and take it, since the Commander is not foot and so never formed.
   The same hole showed against the Mongols in round 9b.
4. Shots rose (England v samurai: 17.0 English, 13.2 samurai a game) because one kill now
   takes two. Who-kills-whom under v0.3 is not yet measured; that is the check that hand to
   hand now decides.
5. A bot-only measurement. The author's playtest on v0.3 is the gate that matters.

## Round 12 (2026-12-23): the formed Commander

v0.3 plus `cmdFormed`: a Commander with its own foot beside it on its row can't be taken by
cavalry. Built to close the hole in round 11, finding 3. Depth 2, 60 games per row.

| Matchup (side 0 named) | v0.3 (round 11) | + formed Commander | Ended by taking the Commander |
|---|---|---|---|
| England v Mongols | England 40% ±12 | England 40% ±12 | 6 of 60 |
| England v samurai | England 37% ±12 | England 40% ±12 | 3 |
| Samurai v Mongols | Samurai 40% ±12 | Samurai 52% ±13 | 9 |
| Vikings v Mongols | Vikings 57% ±13 | **Vikings 90% ±8** | 2 |
| England v Vikings | 47 / 23 / 30 draws | 40 / 30 / 30 draws | 7 |
| Vikings v samurai | Vikings 3% ±5 | **Vikings 5% ±6** | 11 |

Who takes whom, 24 games each (captures per game by the capturing unit; shots marked):

- England v Mongols: horse archers (shot) 4.2, longbowmen (shot) 4.1, heavy lancers 3.8, keshig
  1.8, men-at-arms 1.1. Losses: billmen 4.6, horse archers 3.2, men-at-arms 2.3.
- Vikings v samurai: mounted warriors riding 4.8 and shooting 3.4, bondi 2.8, hirdmen 2.5.
  Losses: bondi 5.8, followers 4.8, mounted warriors 2.6. Samurai won 23, drew 1.
- Vikings v Mongols: champions 2.8, heavy lancers 2.2, hirdmen 1.9, bondi 1.7, keshig 1.7,
  horse archers (shot) 1.5. Losses: **horse archers 4.4 of 6**, bondi 2.3. Vikings won 20 of 24.

### Findings
1. **The formed Commander failed at its job.** Vikings v samurai moved 3% to 5%, inside the
   error, and 11 of 60 still end with the Commander taken: it is formed only with foot beside it
   on its row, and the bot does not keep it there.
2. **It broke Vikings v Mongols, 57% to 90%.** In round 11 the Mongols' way to win this matchup
   was the Commander; with that shut they have none. Their horse archers can't shoot the shield
   wall, their cavalry can't ride into formed foot, and the horse archers die (4.4 of 6 a game,
   mostly to champions) closing to range 2 for the few men they can shoot.
3. The other four rows did not move outside the error.
4. Recommendation: drop the formed Commander (a part that does not do its job is removed), and
   give the Mongols a tool against a formed line. Round 15 measures two.

## Round 13 (2026-12-23): Viking bowmen at range 3

v0.3 with the formed Commander (queued before it was dropped) and `vaRange: 3`. Depth 2, 60
games per row. Compared with round 12, which had the formed Commander and bowmen at 2.

| Matchup | Bowmen 2 (round 12) | Bowmen 3 | Draws at 3 |
|---|---|---|---|
| Vikings v Mongols | Vikings 90% ±8 | Vikings 87% ±9 | 3% |
| England v Vikings | England 40%, Vikings 30% | **England 13% ±9, Vikings 35% ±12** | **52% ±13** |
| Vikings v samurai | Vikings 5% ±6 | **Vikings 25% ±11**, samurai 47% | 28% ±11 |

### Findings
1. **Range 3 helps against the samurai (5% to 25%) but mostly by turning losses into draws**
   (28%, 14 of them at the 300-ply cap).
2. **Against England it doubles the draws, 30% to 52%,** 26 of 60 at the cap. With bowmen able
   to answer the longbows, neither side has a reason to close.
3. Not adopted. The Vikings' trouble is that a shield wall which can't be shot and doesn't
   advance stalls the game; a longer bow adds to that. The next fix should give the wall a
   reason to move, or the other side a way to make it.

## Round 14 (2026-12-23): Rome, first measurement

v0.3 (no formed Commander), open field, depth 2, 60 games per row. Rome is side 0 in every row.
The first three rows ran with the scorpion still taking the hill's +1; the fourth without.

| Matchup | Rome | Enemy | Draws | Ends |
|---|---|---|---|---|
| Rome v England | 55% ±13 | 45% | 0% | all rout |
| Rome v Mongols | 47% ±13 | 53% | 0% | 12 of 60 by the Commander |
| Rome v samurai | **13% ±9** | **87%** | 0% | |
| Rome v Vikings | 58% ±12 | 12% | **30% ±12** | 16 at the cap, 15 by the Commander |

### Why the samurai crush Rome (24 and 12 games)

Who takes whom, 24 games: mounted warriors take 11.1 a game (6.3 by shooting, 4.8 riding) of
Rome's 13; scorpions 3.4, legionaries 2.3. Rome's losses: auxilia 5.0, legionaries 4.8.

What the mounted warriors do, counted on real moves only (12 games against each army):

| Against | Shots a game | From range 3 | Shooter could be shot back next turn | Rides a game |
|---|---|---|---|---|
| Rome | 16.4 | 67% | **9%** | 4.4 (43% on a wounded man) |
| England | 10.3 | 77% | 8% | 4.0 |
| Vikings | 6.6 | 58% | 5% | 4.7 |

1. **Rome has almost nothing that reaches 3.** Two scorpions (5, but slow and silenced when an
   enemy is beside them) and a pilum at 2, once. The mounted warriors stand at 3 and shoot
   16 times a game; 91% of the time nothing can shoot back. England has six longbows at 4 and
   is shot at less (10.3); the Mongols' horse archers shoot only 2, and Rome is even with them.
2. **Then they ride down the wounded:** 43% of their rides against Rome end on a man already
   wounded, mostly legionaries and auxilia.
3. The same cause sits under Vikings v samurai (5%): range 2 bowmen against range 3 riders.
4. Round 18 tests the samurai side of it, mounted warriors at range 2, against all four other
   armies. A Rome-side fix (a third scorpion, or a longer pilum) comes after, if needed.

## Round 18 (2026-12-23): mounted warriors at range 2

v0.3, `jmRange: 2`, depth 2, 60 games per row. Against v0.3 at range 3 (rounds 11, 14).

| Matchup | Range 3 | Range 2 |
|---|---|---|
| Rome v samurai | Rome 13% ±9 | **Rome 80% ±10** |
| Vikings v samurai | Vikings 3% ±5 | Vikings 22% ±10, samurai 67%, 12% draws (25 of 60 by the Commander) |
| England v samurai | England 37% ±12 | **England 87% ±9** |
| Samurai v Mongols | Samurai 40% ±12 | Samurai 35% ±12 |

### Findings
1. **Range is the cause:** one square swings Rome 13% to 80% and England 37% to 87%.
2. **Range 2 overcorrects.** The samurai go from the strongest army against foot to the weakest.
   Not adopted. The answer sits between: fewer shots at 3, not none.
3. Against the Vikings range 2 helps less (22%): 25 of 60 still end with the Viking Commander
   taken by riders, the hole from round 11 that no rule has yet closed.

## Round 15, first rows (2026-12-23): Mongol options against the Vikings

| Vikings v Mongols | Vikings | Mongols |
|---|---|---|
| v0.3 (round 11) | 57% ±13 | 42% |
| + broken ranks | 55% ±13 | 43% |
| + broken ranks + arrow storm | **7% ±6** | **92% ±7** |

Without the formed Commander the matchup is already even; broken ranks changes nothing in it,
and the arrow storm breaks it the other way. Arrow storm not adopted. Broken ranks waits on its
rows against England and the samurai.

## Round 15, the rest (2026-12-23): broken ranks against England and the samurai

| Matchup | v0.3 (round 11) | + broken ranks |
|---|---|---|
| England v Mongols | England 40% ±12 | **England 23% ±11** |
| Samurai v Mongols | Samurai 40% ±12 | Samurai 45% ±13 |
| Vikings v Mongols | Vikings 57% ±13 | Vikings 55% ±13 |

(Arrow storm only touches shield walls; its England v Mongols row matched broken ranks game for
game, as it should. Its samurai row was not run.)

Broken ranks does nothing against the Vikings or the samurai and costs England 17 points: the
horse archers wound a billman, and the lancers ride him down. Both options removed from the
rules. **The Mongols need no change:** without the formed Commander they sit at 42% to 60%
against every army measured (rounds 11 and 14).

## Round 17, first rows (2026-12-23): Hold the hill with a stronger attacker

The equal-armies run (round 16) was stopped by the time limit before it started; the spot
checks (20 of 20 to the holder) stand in for it. Depth 2, 60 games per row, the computer's new
attack term on.

| Holder v attacker | +40% | +60% |
|---|---|---|
| Rome v samurai | Rome 100% (all held to the clock) | Rome 98% ±3 (59 held) |
| England v Mongols | England 92% ±7 (54 by routing the attack) | England 85% ±9 (54 by rout) |
| Vikings v Mongols | Vikings 80% ±10 (19 held, 35 by rout) | Vikings 68% ±12 (17 held, 38 by rout) |

Against Rome the samurai attacker kept 42.5 of its 66 points at +60% and still never won: it
does not close. Mounted warriors can't enter the ditch, and the pull toward the hill is not
enough to send them round its open ends.

Round 17 findings: 60% more army moves the holder from 100% to between 68% and 98%, no row near
even. Two different failures: the samurai do not attack at all (held to the clock); the Mongols
attack and are routed, shot by longbows that reach 5 from the hill. Proposed next: narrow the
ditch to the hill's own files (c-h) so the ends are wider, and re-measure at +40%.

## Round 19 (2026-12-23): the ditch narrowed to the hill's own files

Hold the hill, ditch on files c-h (was b-i), attacker +40%, depth 2, 60 games per row.

| Holder v attacker | Ditch b-i (round 17) | Ditch c-h |
|---|---|---|
| Rome v samurai | Rome 100% (60 held) | Rome 100% (60 held) |
| England v Mongols | England 92% ±7 | **England 62% ±12** (48 by rout, 10 by the Commander) |
| Vikings v Mongols | Vikings 80% ±10 | Vikings 77% ±11 |

Spot check, 12 games: England holding against the samurai, England 12 of 12 (7 held to the
clock, 5 by rout).

### Findings
1. **The wider ends worked for the Mongols against England** (92% to 62%): their cavalry now
   get round, and 10 of 60 end with the English Commander taken.
2. **The samurai still do not attack**, against Rome or England: most games run to the clock.
   That is the computer, not the map. Their foot (followers, retainers) is what must climb the
   hill, and the attack term pulls every piece by the same amount; the riders stand off and shoot.

## After round 19 (2026-12-23): why the samurai can't take the hill. Correction to round 19, finding 2

Round 19 blamed the computer's attack term. Tested and wrong. Rome holding against the samurai,
attacker +40%, depth 2, same seeds, small samples:

| Setting | Games | Holder won |
|---|---|---|
| As it was | 8 | 8 |
| Foot pulled 3 times as hard as riders | 8 | 8 |
| Attacker's own losses count less as the clock runs | 8 | 8 |
| Both | 8 | 8 |
| Foot pulled 8 times, losses cheaper | 4 | 4 |
| Both, and 100 turns each instead of 60 | 4 | 4 |

The pull does move the foot (retainers and followers step toward the hill 6.6 times a game as it
was, 20.3 with the 3x pull, 23.8 with 8x), but fewer survive (12.0, 9.8 and 9.3 of 17) and those
left stand on row 7 or 8 on average. More turns did not help either.

Likely cause, from the rules and not separately measured: one piece moves a turn, and two shots
kill. A foot soldier needs 4 or 5 steps to reach the hill, so while one man crosses, the holder
has time for 4 or 5 shots, enough for about two kills. Foot cannot cross shot-over ground one
man at a time. Riders cross in 2 or 3 moves, which is why the Mongols can attack. The scoring
changes were not kept.

## Round 20, three of four rows (2026-12-23): four mounted warriors instead of five

v0.3, open field, samurai with 4 riders, 5 retainers, 2 archers, 7 followers (value 41.5). Depth
2, 60 games per row. The samurai v Mongols row was lost when the machine restarted and is
being run again.

| Matchup | 5 riders (rounds 11, 14) | 4 riders |
|---|---|---|
| Rome v samurai | Rome 13% ±9 | Rome 25% ±11, samurai 72% |
| England v samurai | England 37% ±12 | **England 53% ±13**, samurai 45% |
| Vikings v samurai | Vikings 3% ±5 | Vikings 7% ±6, samurai 87% (29 of 60 by the Commander) |

Every row moves toward the foot army, but no single row is clear of the error on a difference
(England +16 against about ±18, Rome +12 against ±14, Vikings +4 against ±8). England now reads
about even; Rome and the Vikings are not fixed.

### Round 20, the last row

Samurai v Mongols with 4 riders: samurai 48% ±13, Mongols 52% (60 games; 40% ±12 with 5 riders).
Losing a rider for two foot does not hurt the samurai here. Recommendation: adopt four riders.

## The hill attacker commits (2026-12-23)

A fault in the bot's hill scoring: the pull toward the hill was scored on the piece, so a man near
the hill was worth up to 270 more than his own value and dearer to lose the closer he came. The
attack hung back, as the author said after playtest 7. Now the gain is scored on the move, and the
attacker may only shoot, take or close. Depth 2, attacker +40%, 8 games per row, same seeds:

| Holder v attacker | Attacker | Lines of 3 | Holder won by | Foot onto the hill's rows, a game | Captures by hand, attacker / holder |
|---|---|---|---|---|---|
| England v Rome | old | off | 7 held, 1 rout | 0.3 | 1.3 / 1.1 |
| England v Rome | commits | off | 3 held, 5 rout | 0.1 | 1.3 / 1.5 |
| England v Rome | old | on | 6 held, 2 rout | 0.4 | 2.0 / 2.0 |
| England v Rome | commits | on | 1 held, 7 rout | **2.3** | **3.4 / 4.9** |
| Rome v samurai | old | off | 8 held | 0.0 | 2.5 / 2.1 |
| Rome v samurai | commits | off | 6 held, 2 rout | 0.6 | 4.3 / 4.3 |
| Rome v samurai | old | on | 7 held, 1 rout | 0.0 | 3.4 / 3.3 |
| Rome v samurai | commits | on | 4 held, 4 rout | **1.9** | **5.3 / 6.3** |

The attack arrives only with both: committing gets the men moving, lines get them there. The holder
still won all 64. What is left is force, not will. Rounds 17 and 19 were measured with the old
attacker and understate the attack.

## Round 22, open field (2026-12-23): lines of 3

v0.3, depth 2, 60 games per row, against v0.3 without lines.

| Matchup | Without | Lines of 3 |
|---|---|---|
| England v Vikings | 47 / 23 / 30 draws | England 32% ±12, Vikings 68%, **0 draws** |
| Rome v Vikings | 58 / 12 / 30 draws | Rome 65% ±12, Vikings 35%, **0 draws** |
| Vikings v Mongols | Vikings 57% ±13 | Vikings 58% ±12, 2% draws |
| Vikings v samurai | Vikings 7% ±6 (4 riders) | Vikings 12% ±8, samurai 88% (4 riders) |

The stalemates are gone. Adopted as the default. Matchups without the Vikings are not yet measured
with lines.

## Shots per man (2026-12-23), v0.3 with lines, no quivers, 8 games each

| Shooter | Shots a man, a game | Men who shoot more than 3 | Shots past a man's 3rd | Most by one man |
|---|---|---|---|---|
| Longbowmen v samurai | 3.1 | 29% | 42% | 20 |
| Longbowmen v Rome | 2.2 | 25% | 30% | 11 |
| Mounted warriors v England | 2.8 | 34% | 30% | 9 |
| Scorpions v England | 6.1 | 75% | 53% | 14 |
| Viking bowmen v Rome | 0.5 | 0% | 0% | 3 |

## The committed attacker with more troops (2026-12-23), 8 games per row, depth 2, lines of 3

| Holder v attacker | Extra | Result | Value left, holder / attacker | Foot onto the hill's rows, a game |
|---|---|---|---|---|
| ENG v ROM | +70% | holder rout:5,holder held:3 | 32.1 / 27.4 | 2.3 |
| ROM v JPN | +70% | holder held:3,holder rout:5 | 30.7 / 28.1 | 1.3 |
| ENG v ROM | +100% | holder rout:3,holder held:5 | 30.6 / 34.1 | 2.3 |
| ROM v JPN | +100% | holder held:8 | 29.1 / 36.7 | 1.6 |

## Round 22, the hill (2026-12-23), first rows: committed attacker, lines of 3, +40%

Depth 2, 60 games per row, samurai with 4 riders.

| Holder v attacker | Holder | Ends |
|---|---|---|
| Rome v samurai | Rome 100% | 48 by rout, 12 held |
| England v samurai | England 100% | 50 by rout, 10 held |
| England v Mongols | England 93% ±6 | rout:56,commander:4 |
| Vikings v Mongols | Vikings 97% ±5 | rout:59,commander:1 |

The samurai now attack (11 to 13 line advances a game) and are routed in 98 of 120.

## Round 21, the river, old rules (2026-12-23), stopped after two rows

Without lines of 3, depth 2, 60 games per row: England v Mongols, England 78% ±10 (40% on the open
field), 5% draws; England v samurai (5 riders), England 62% ±12, samurai 18%, 20% draws (37% to
England on the open field). Stopped when lines of 3 became the default; the river is being run
again under the current rules.

## Round 22, open field without the Vikings (2026-12-23): lines of 3, four of six rows

v0.3, depth 2, 60 games per row, samurai with 4 riders.

| Matchup | Without lines | Lines of 3 |
|---|---|---|
| England v Mongols | England 40% ±12 | **England 22% ±10** |
| England v samurai | England 53% ±13 | England 42% ±12 |
| Samurai v Mongols | Samurai 48% ±13 | Samurai 33% ±12 |
| Rome v England | Rome 55% ±13 | Rome 65% ±12 |

(Rome v England without lines had the scorpion's old hill bonus; samurai rows without lines used the
round 20 layouts.)

### Findings
1. **Lines end the stalemates and cost England.** With the Viking row (47% to 32%), England is lower
   in all four of its matchups. The two foot armies that meet the Mongols here both lose ground.
2. Not yet explained. England advances a line 7 times a game. The first suspect is the bot: it
   scores each step forward by a billman, so three billmen stepping together score three times, and
   it may be walking its line off good ground. Check that before touching the rule.
3. Hill, England holding against the Mongols, +40%, lines of 3, same 24 starts: the old
   attacker won 6 of 24 (73 plies on average), the committed one 1 of 24 (45 plies); with riders free
   and foot committed, 4 of 24.

## Riders freed on the hill, and why England fell (2026-12-23)

Depth 2, v0.3, lines of 3.

- **Riders freed.** Only foot must shoot, take or close; riders move as they like (20 a square
  toward the hill). Mongols attacking England: 4 of 24, against 1 of 24 when all commit. Samurai
  attacking Rome still go up: 1.7 foot onto the hill's rows a game (8 games), 1.9 before (another
  8). The holder won all 8. Now the default. `hillCav: null` is the old way, for comparison.
- **England, never using lines** (the Mongols still may): 35% ±12 over 60 games against the
  Mongols, on the starts where it won 22% ±10 with them. Part of England's fall looks like the bot
  using lines badly, though the two are within the error of each other. The bot scores each step
  forward by each billman, so a line of 3 is paid three times. Taking 7 points
  off for each man past the first gave England 32% ±12 (60 games, same starts): inside
  the error of 22%, so undecided. The larger
  test below settled it.

Round 22, the last open-field rows (60 games each):

| Matchup | Without lines | Lines of 3 |
|---|---|---|
| Rome v Mongols | Rome 47% ±13 | Rome 43% ±13 |
| Rome v samurai | Rome 25% ±11 (4 riders) | Rome 18% ±10, 3% draws |

## Round 23, the river with lines of 3 (2026-12-23), all ten rows

v0.3, depth 2, 60 games per row, samurai with 4 riders.

| Matchup | Open field, lines of 3 | River, lines of 3 |
|---|---|---|
| England v Mongols | England 22% ±10 | England 75% ±11, 2% draws |
| England v samurai | England 42% ±12 | England 58% ±12, samurai 23%, 18% draws |
| Samurai v Mongols | Samurai 33% ±12 | Samurai 72% ±11, 2% draws |
| Rome v England | Rome 65% ±12 | Rome 55% ±13, England 37%, 8% draws |
| Rome v Mongols | Rome 43% ±13 | Rome 63% ±12, Mongols 30%, 7% draws |
| Rome v samurai | Rome 18% ±10 | Rome 40% ±12, samurai 13%, 47% draws |
| Vikings v Mongols | Vikings 58% ±12 | **100% draws** (56 of 60 by 100 quiet plies) |
| Vikings v samurai | Vikings 12% ±8 | **100% draws** (56 of 60 quiet) |
| England v Vikings | England 32% ±12 | England 5% ±6, **95% draws** (49 of 60 quiet) |
| Rome v Vikings | Rome 65% ±12 | Rome 3% ±5, Vikings 0%, 97% draws (quiet:43,cap:15,rout:2) |

### Findings
1. **The river is the Mongols' worst ground:** they lose all three matchups that finish, 23% to 30%,
   having won all three in the open.
2. **The Vikings do not play on it.** Neither side crosses. The likely
   reason (not tested): the shield wall can't be shot, and nothing makes either side cross.
3. The river needs an objective before its balance means anything.

## The bot overused line advances (2026-12-23): settled and fixed

England v Mongols, open field, v0.3, lines of 3, depth 2, 120 fresh starts, the same for both:

| Bot | England wins | England's Commander taken |
|---|---|---|
| As in round 22 | 25 of 120: 21% ±7 | 40 |
| 7 points off a line advance for each man past the first | **45 of 120: 38% ±9** | 31 |

A gap of 17 points, about 2.9 standard errors. Without lines at all England won 40% ±12. So most of
England's fall in this matchup was the bot, not the rule. Now the default. **Rounds 22 and 23 were
played with the old bot** and overstate what lines cost an army; the open field is being run again.

## Round 24, first rows (2026-12-23): open field, lines of 3, the fixed bot, no quivers

60 games a row, depth 2. These replace round 22's rows for the same matchups.

| Matchup | Round 22 (old bot) | Fixed bot |
|---|---|---|
| England v Mongols | England 22% ±10 | England 32% ±12 |
| England v samurai | England 42% ±12 | England 57% ±13 |
| England v Vikings | England 32% ±12 | England 42% ±12, Vikings 53% ±13, 5% draws |
| Rome v England | Rome 65% ±12 | Rome 58% ±12, England 38% ±12, 3% draws |

England is up in all four, each inside its error alone. The with-quivers rows were skipped by a fault in the
queue script (it looked for "quivers: X" and found it inside "no quivers: X"); they are running now.

## Round 25 (2026-12-23): the hill decided by army value on it, 60 games a row, depth 2

| Holder v attacker | Holder wins, attacker +40% | Holder wins, attacker +70% |
|---|---|---|
| England v Rome | 82% ±10 | 83% ±9 |
| Rome v samurai | 97% ±5 | 97% ±5 |
| England v Mongols | 82% ±10 | 73% ±11 |
| Vikings v Mongols | 62% ±12 | 40% ±12 |

"Taken" (more value on the hill when time ran out) decided at most one game in any row. The attacker's other
wins came by rout or by taking the Commander.

### Findings
1. **More troops help the Mongols, not Rome or the samurai.** From +40% to +70% the Mongols went from 38% to
   60% against the Vikings and 18% to 27% against England (the second inside the error); Rome and the samurai
   did not move. A likely reason, not tested: a side moves one unit a turn whatever its size, and only fast
   troops can bring the extra men up in time. (These Mongols had the old lancer.)
2. **The value rule alone does not balance the hill.** In three traced Rome v samurai games at +70% the
   samurai had more army left than Rome at the end and nothing on the hill; they stood 2 to 7 squares away.
3. **It is not only timidity.** A bot that closes harder as time runs out, riders too, was tried on 8 Rome v
   samurai games at +70%: 0 wins, 5 by rout and 3 on time. On England v Mongols at +40% it won 2 of 6, too
   few to read. Removed.

## Round 24, quivers of 3 for every archer (2026-12-23): England's four matchups

Open field, lines of 3, fixed bot, 60 games a row, depth 2, the same starts. Scorpions and pila exempt.

| Matchup | No quivers | Quivers of 3 |
|---|---|---|
| England v Mongols | England 32% ±12 | England 27% ±11 |
| England v samurai | England 57% ±13 | England 33% ±12 |
| England v Vikings | England 42% ±12 | England 30% ±12, 10% draws |
| Rome v England | England 38% ±12 | **England 5% ±6**, Rome 92% ±7 |

**Quivers hurt England everywhere, and break Rome v England.** Rome's scorpions keep shooting after
England's bows are empty. Quivers stay off by default. The samurai v Mongols row without quivers: samurai
35% ±12. The other rows were stopped: they used the old lancer (playtest 9).

## Round 26 (2026-12-23): a shorter lancer, and bolts that pierce the shield wall

Open field, v0.3, lines of 3, no quivers, 60 games a row, depth 2, the same starts. "Ride" is up to 2 squares
straight to an empty square, no leaping, and it takes only by a charge.

| Mongols win against | Old lancer (knight's move, charge 2 to 4) | Ride, charge 2 or 3 | Ride, charge 2 only |
|---|---|---|---|
| Vikings | 40% ±12 | 27% ±11 | 17% ±9 |
| England | 68% ±12 | 62% ±12 | 45% ±13 |
| Samurai | 63% ±12 | 45% ±13 | 32% ±12 |
| Rome | 48% ±13 | 40% ±12 | 30% ±12 |
| Mean of the four | 55% | 43% | 31% |

The old-lancer rows against England and the samurai are round 24's.

| Rome v Vikings | Rome | Vikings | Draw | Scorpion shots and pila a game |
|---|---|---|---|---|
| Shield wall stops bolts | 70% ±12 | 17% ±9 | 13% ±9 | 8.4 |
| Bolts pierce it | 90% ±8 | 7% ±6 | 3% ±5 | 14.5 |

### Findings
1. **Charge 2 or 3 stays.** The Mongols fell in all four matchups. No single row's fall is clear of its error
   by much, but all four point the same way. Charge 2 alone leaves them losing to three of the four armies.
2. **Piercing bolts break Rome v Vikings, which was already lopsided.** The rule stays, at the author's word;
   the matchup needs an answer elsewhere. Not tested yet: scorpion range 4 instead of 5 (`scRange`). A reload
   turn for each scorpion would do little, since Rome has two and moves one unit a turn: they would alternate.
3. Rome lost 78% to the samurai in round 22, so a cut to the scorpion has to be measured there too.

## Round 27 (2026-12-24): the hill, the attacker moving twice every third turn

Hill decided by army value on it, lancer charge 2 or 3, piercing bolts, 60 games a row, depth 2.
Holder's wins:

| Holder v attacker | Equal, one move | Equal, double turns | +40%, double turns | +40%, one move (round 25) |
|---|---|---|---|---|
| England v Rome | 93% ±6 | 80% ±10 | **50% ±13** | 82% ±10 |
| Rome v samurai | 100% | 87% ±9 | **57% ±13** | 97% ±5 |
| England v Mongols | 92% ±7 | 85% ±9 | **67% ±12** | 82% ±10 (old lancer) |
| Vikings v Mongols | 100% | 100% | **67% ±12** | 62% ±12 (old lancer) |

### Findings
1. **Double turns and +40% together bring the hill near even** (holder's mean 60%); neither does it alone.
   Against foot attackers the double turn is what made the extra troops count: at +40% England v Rome went
   82% to 50% and Rome v samurai 97% to 57%, clear of the error both times.
2. **The Mongols are still behind as attackers**, 33% in both rows. Their round 25 rows had the old lancer,
   so they do not show what the double turn did for them.
3. **The hill is fought over now.** With one move a turn Rome held the samurai to time in 32 of 60 games;
   with double turns 3, and at +40% 4.

## Rounds 28 to 33 (2026-12-24): scorpions and Carthage, depth 2, 60 games per row

All on the open field with the v0.3 rules. The bot was made 5 to 6 times faster between rounds 30 and 31; it picks the
same moves, so the rows compare.

### Round 28: scorpions at range 4
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| bolts 4: ROM v VIK | Rome 85% ±9 | Vikings 12% ±8 | 3% ±5 | 11.9 / 2.4 |
| bolts 4: ROM v JPN | Rome 10% ±8 | Samurai 90% ±8 | 0% ±0 | 10.5 / 16.7 |
| bolts 4: ROM v ENG | Rome 22% ±10 | England 77% ±11 | 2% ±3 | 11.1 / 22.2 |
| bolts 5: ROM v JPN | Rome 25% ±11 | Samurai 72% ±11 | 3% ±5 | 13.9 / 14.3 |

Dropped: Rome was already losing to the samurai and England, and range 4 costs it more there. Range 5 stays.

### Round 29: the hill with the attacker 55% stronger, Mongols attacking
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| hill +0.55: ENG holds v MON | England 57% ±13 | Mongols 43% ±13 | 0% ±0 | 15.9 / 7.9 |
| hill +0.55: VIK holds v MON | Vikings 50% ±13 | Mongols 50% ±13 | 0% ±0 | 4.9 / 5.5 |

The Mongols won 33% at +40%. At +55% both hills are even, within the error. The other armies were not re-run at +55%.

### Round 30: Carthage, first measurement
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| CAR v ROM | Carthage 2% ±3 | Rome 98% ±3 | 0% ±0 | 4.5 / 15.6 |
| CAR v ENG | Carthage 2% ±3 | England 98% ±3 | 0% ±0 | 4.2 / 23.4 |
| CAR v MON | Carthage 28% ±11 | Mongols 72% ±11 | 0% ±0 | 1.5 / 10.9 |
| CAR v JPN | Carthage 0% ±0 | Samurai 100% ±0 | 0% ±0 | 4.0 / 16.7 |
| CAR v VIK | Carthage 30% ±12 | Vikings 65% ±12 | 5% ±6 | 2.9 / 3.7 |
| no envelopment: CAR v ROM | Carthage 2% ±3 | Rome 98% ±3 | 0% ±0 | 4.5 / 15.7 |
| no panic: CAR v ROM | Carthage 2% ±3 | Rome 97% ±5 | 2% ±3 | 4.0 / 15.7 |
| no fear: CAR v MON | Carthage 7% ±6 | Mongols 93% ±6 | 0% ±0 | 1.6 / 9.3 |

Carthage is far too weak. Envelopment and panic change nothing that can be measured against Rome. Fear does: without it
the Mongols win more. Over 12 games against each of four foes, the two elephants together took about one piece a game and about 7 of the
8 Gauls died.

### Round 31: quivers of 3, scorpions included, refilled beside the Commander
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| all quivers: ROM v ENG | Rome 73% ±11 | England 25% ±11 | 2% ±3 | 13.6 / 15.6 |
| all quivers: ROM v VIK | Rome 90% ±8 | Vikings 8% ±7 | 2% ±3 | 10.8 / 2.9 |
| all quivers: ROM v JPN | Rome 30% ±12 | Samurai 68% ±12 | 2% ±3 | 13.3 / 12.0 |
| all quivers: ROM v MON | Rome 55% ±13 | Mongols 45% ±13 | 0% ±0 | 7.5 / 7.8 |
| all quivers: ROM v CAR | Rome 97% ±5 | Carthage 2% ±3 | 2% ±3 | 11.9 / 3.6 |
| scorpion quivers only: ROM v VIK | Rome 82% ±10 | Vikings 12% ±8 | 7% ±6 | 10.4 / 2.6 |
| scorpion quivers only: ROM v ENG | Rome 37% ±12 | England 63% ±12 | 0% ±0 | 12.5 / 20.9 |
| scorpion quivers only: ROM v JPN | Rome 12% ±8 | Samurai 85% ±9 | 3% ±5 | 10.1 / 16.1 |
| scorpion quivers only: ROM v MON | Rome 60% ±12 | Mongols 38% ±12 | 2% ±3 | 7.2 / 10.4 |
| scorpion quivers only: ROM v CAR | Rome 100% ±0 | Carthage 0% ±0 | 0% ±0 | 11.7 / 3.8 |

### Round 33: scorpions with 3 bolts and no refill
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| all quivers, no refill: ROM v ENG | Rome 48% ±13 | England 50% ±13 | 2% ±3 | 10.2 / 15.5 |
| all quivers, no refill: ROM v VIK | Rome 75% ±11 | Vikings 20% ±10 | 5% ±6 | 7.2 / 2.7 |
| all quivers, no refill: ROM v JPN | Rome 8% ±7 | Samurai 90% ±8 | 2% ±3 | 9.4 / 12.2 |
| all quivers, no refill: ROM v MON | Rome 52% ±13 | Mongols 48% ±13 | 0% ±0 | 6.4 / 8.3 |
| all quivers, no refill: ROM v CAR | Rome 88% ±8 | Carthage 8% ±7 | 3% ±5 | 9.0 / 3.6 |
| scorpions only, no refill: ROM v ENG | Rome 8% ±7 | England 92% ±7 | 0% ±0 | 8.9 / 22.8 |
| scorpions only, no refill: ROM v VIK | Rome 78% ±10 | Vikings 18% ±10 | 3% ±5 | 7.0 / 2.6 |
| scorpions only, no refill: ROM v JPN | Rome 5% ±6 | Samurai 95% ±6 | 0% ±0 | 8.2 / 15.7 |
| scorpions only, no refill: ROM v MON | Rome 50% ±13 | Mongols 50% ±13 | 0% ±0 | 6.7 / 10.1 |
| scorpions only, no refill: ROM v CAR | Rome 87% ±9 | Carthage 8% ±7 | 5% ±6 | 9.1 / 4.7 |

With quivers for everyone, taking the refill away moves Rome from 73% to 48% v England, 90% to 75% v the Vikings, 30% to
8% v the samurai, 55% to 52% v the Mongols and 97% to 88% v Carthage. It makes Rome v England even. It leaves Rome
nothing against the samurai, whose archers do refill.

### Round 32: Carthage with elephants that charge up to 4 squares to take, slings at range 4, and both
| Battle | First side wins | Second side wins | Draw | Shots |
|---|---|---|---|---|
| charge 4: CAR v ROM | Carthage 7% ±6 | Rome 93% ±6 | 0% ±0 | 4.8 / 16.5 |
| slings 4: CAR v ROM | Carthage 3% ±5 | Rome 95% ±6 | 2% ±3 | 7.6 / 17.4 |
| charge 4, slings 4: CAR v ROM | Carthage 13% ±9 | Rome 87% ±9 | 0% ±0 | 8.9 / 17.1 |
| charge 4: CAR v ENG | Carthage 7% ±6 | England 92% ±7 | 2% ±3 | 3.8 / 22.1 |
| slings 4: CAR v ENG | Carthage 8% ±7 | England 92% ±7 | 0% ±0 | 8.6 / 23.3 |
| charge 4, slings 4: CAR v ENG | Carthage 15% ±9 | England 85% ±9 | 0% ±0 | 8.0 / 22.4 |
| charge 4: CAR v JPN | Carthage 2% ±3 | Samurai 98% ±3 | 0% ±0 | 4.0 / 17.2 |
| slings 4: CAR v JPN | Carthage 2% ±3 | Samurai 98% ±3 | 0% ±0 | 7.2 / 17.4 |
| charge 4, slings 4: CAR v JPN | Carthage 10% ±8 | Samurai 90% ±8 | 0% ±0 | 7.4 / 16.8 |

Both together help against all three and are still nowhere near enough: 10 to 15%. Neither switch is on by default.

### Round 34: three rosters for Carthage, two for the samurai (the new defaults: quivers of 3 for all, no refill for scorpions)
Carthage has charge 4 and slings 4 in every row. The third roster is 3 slingers, 3 Africans and 5 Gauls. "Shorter bow" is `jmRange: 2`.

| Battle | First side wins | Second side wins | Draw |
|---|---|---|---|
| 4 Africans, 5 Gauls: CAR v ROM | Carthage 35% ±12 | Rome 63% ±12 | 2% ±3 |
| 5 Africans, 2 Gauls: CAR v ROM | Carthage 30% ±12 | Rome 70% ±12 | 0% ±0 |
| 3 slingers, 5 Gauls: CAR v ROM | Carthage 43% ±13 | Rome 57% ±13 | 0% ±0 |
| 4 Africans, 5 Gauls: CAR v ENG | Carthage 40% ±12 | England 57% ±13 | 3% ±5 |
| 5 Africans, 2 Gauls: CAR v ENG | Carthage 47% ±13 | England 53% ±13 | 0% ±0 |
| 3 slingers, 5 Gauls: CAR v ENG | Carthage 43% ±13 | England 57% ±13 | 0% ±0 |
| 4 riders: JPN v ENG | Samurai 62% ±12 | England 35% ±12 | 3% ±5 |
| 4 riders: JPN v VIK | Samurai 78% ±10 | Vikings 18% ±10 | 3% ±5 |
| 4 riders: JPN v MON | Samurai 65% ±12 | Mongols 35% ±12 | 0% ±0 |
| 3 riders: JPN v ROM | Samurai 78% ±10 | Rome 17% ±9 | 5% ±6 |
| 4 riders, shorter bow: JPN v ROM | Samurai 48% ±13 | Rome 48% ±13 | 3% ±5 |
| 3 riders: JPN v ENG | Samurai 45% ±13 | England 48% ±13 | 7% ±6 |
| 4 riders, shorter bow: JPN v ENG | Samurai 37% ±12 | England 62% ±12 | 2% ±3 |
| 3 riders: JPN v VIK | Samurai 72% ±11 | Vikings 25% ±11 | 3% ±5 |
| 4 riders, shorter bow: JPN v VIK | Samurai 72% ±11 | Vikings 23% ±11 | 5% ±6 |

Carthage goes from 10-15% (round 32, old roster) to 43% v Rome and v England with the third roster. The three rosters are within
each other's error, so the choice between them is a lean, not a proof. For the samurai the shorter bow evens Rome (48%), which a
fourth rider removed did not (78%); against England it goes past even (37%), and the Vikings still lose to both (72%).
Adopted 2026-12-24: the third Carthage roster with charge 4 and slings 4, and the shorter mounted bow (`V04`).

### Round 35: the two proposed fixes against the rest
Same rules as round 34. Carthage with 3 slingers, 3 Africans, 5 Gauls, charge 4, slings 4; the samurai with four riders and `jmRange: 2`.

| Battle | First side wins | Second side wins | Draw |
|---|---|---|---|
| CAR (3 slingers) v JPN (shorter bow) | Carthage 63% ±12 | Samurai 33% ±12 | 3% ±5 |
| JPN (shorter bow) v MON | Samurai 48% ±13 | Mongols 52% ±13 | 0% ±0 |
| CAR (3 slingers) v VIK | Carthage 63% ±12 | Vikings 37% ±12 | 0% ±0 |
| CAR (3 slingers) v MON | Carthage 68% ±12 | Mongols 32% ±12 | 0% ±0 |

### Round 36: a stronger Viking army (the new standard, V04)
"Bows 3" is `vaRange: 3`. "6 hirdmen" is 6 hirdmen, 2 champions, 4 bowmen and 4 bondi (value 42) in place of 4, 2, 4 and 10.

| Battle | First side wins | Second side wins | Draw |
|---|---|---|---|
| bows 3: VIK v ROM | Vikings 40% ±12 | Rome 47% ±13 | 13% ±9 |
| 6 hirdmen: VIK v ROM | Vikings 30% ±12 | Rome 67% ±12 | 3% ±5 |
| 6 hirdmen, bows 3: VIK v ROM | Vikings 47% ±13 | Rome 37% ±12 | 17% ±9 |
| bows 3: VIK v JPN | Vikings 33% ±12 | Samurai 57% ±13 | 10% ±8 |
| 6 hirdmen: VIK v JPN | Vikings 28% ±11 | Samurai 72% ±11 | 0% ±0 |
| 6 hirdmen, bows 3: VIK v JPN | Vikings 53% ±13 | Samurai 43% ±13 | 3% ±5 |
| as they are: VIK v ENG | Vikings 68% ±12 | England 30% ±12 | 2% ±3 |
| as they are: VIK v MON | Vikings 58% ±12 | Mongols 40% ±12 | 2% ±3 |
| 6 hirdmen, bows 3: VIK v ENG | Vikings 83% ±9 | England 17% ±9 | 0% ±0 |
| 6 hirdmen, bows 3: VIK v MON | Vikings 65% ±12 | Mongols 30% ±12 | 5% ±6 |
| 6 hirdmen, bows 3: VIK v CAR | Vikings 75% ±11 | Carthage 22% ±10 | 3% ±5 |
| only bows 3: VIK v ENG | Vikings 82% ±10 | England 13% ±9 | 5% ±6 |
| only bows 3: VIK v MON | Vikings 63% ±12 | Mongols 37% ±12 | 0% ±0 |
| only bows 3: VIK v CAR | Vikings 62% ±12 | Carthage 33% ±12 | 5% ±6 |

The Vikings are not weak across the board, which is what the author was told after round 35: as they are they beat England 68% and
lean ahead of the Mongols (58%); they lose badly to Rome (20%, round 33) and the samurai (23%, round 34). Every fix that helps
there also widens England's loss (82-83%). The likely cause is the one the SPEC recorded before measuring: England's pits and
formed foot act on cavalry, and the Vikings have none. So the fault is half England's. Nothing from this round is adopted.

### Round 37: the two-archer rule (120 games a row, depth 2, V04)
`volley: true`: a longbowman may shoot a man in a shield wall if a second longbowman could shoot the same man (in line and range,
an arrow left, no enemy beside him). It acts only in England v the Vikings.

| Battle | Vikings win | England wins | Draw | Shots into the wall a game |
|---|---|---|---|---|
| no rule, bows 2 (round 36, 60 games) | 68% ±12 | 30% ±12 | 2% ±3 | - |
| no rule, bows 3 (round 36, 60 games) | 82% ±10 | 13% ±9 | 5% ±6 | - |
| two archers, bows 2 | 38% ±9 | 57% ±9 | 4% ±4 | 2.7 |
| two archers, bows 3 | 55% ±9 | 38% ±9 | 8% ±5 | 3.1 |

About 3 shots a game are enough to move the battle 27 to 30 points. With both changes no Viking matchup is worse than 33% (the samurai)
or better than 63% (the Mongols). Both adopted 2026-12-24 (`V04`).

### Round 38: the Hussites (60 games a row, depth 2, V04)
The army of `FRAME-hussites.md`, its rules as switches. Failure lines set beforehand: more than 20% of games undecided, fewer than 2
wagon moves a game, fewer than 1 strike a game. "First" is the frame as agreed (crossbows 3, wagon value 4, 4 crossbowmen, 8 flailmen).
"Boards": only a scorpion's bolt hurts a wagon. "Shelter": nor a man beside one. "Guns": wagons shoot into a shield wall. "Volley":
two crossbowmen shoot into one. Every row from "no chain" to "no boards" has boards and crossbows at 4.

| Version | Against | Hussites win | They lose | Undecided | Wagon moves | Strikes |
|---|---|---|---|---|---|---|
| first | ENG | 7% ±6 | 93% ±6 | 0% ±0 | 13.6 | 0.8 |
| first | MON | 13% ±9 | 83% ±9 | 3% ±5 | 7.8 | 0.5 |
| boards | ENG | 13% ±9 | 85% ±9 | 2% ±3 | 11.1 | 1.4 |
| boards | MON | 22% ±10 | 73% ±11 | 5% ±6 | 6.3 | 0.6 |
| boards | ROM | 13% ±9 | 82% ±10 | 5% ±6 | 13.0 | 1.7 |
| boards, shelter | ENG | 22% ±10 | 47% ±13 | 32% ±12 | 12.2 | 1.8 |
| boards, shelter | MON | 28% ±11 | 67% ±12 | 5% ±6 | 4.8 | 0.5 |
| boards, shelter | ROM | 13% ±9 | 75% ±11 | 12% ±8 | 14.5 | 1.9 |
| boards, crossbows 4 | ENG | 47% ±13 | 38% ±12 | 15% ±9 | 9.9 | 1.2 |
| boards, crossbows 4 | ROM | 45% ±13 | 48% ±13 | 7% ±6 | 12.1 | 1.6 |
| boards, crossbows 4 | MON | 45% ±13 | 52% ±13 | 3% ±5 | 5.8 | 0.4 |
| boards, crossbows 4 | VIK | 13% ±9 | 83% ±9 | 3% ±5 | 6.5 | 1.6 |
| boards, crossbows 4 | CAR | 23% ±11 | 77% ±11 | 0% ±0 | 5.7 | 1.4 |
| boards, crossbows 4 | JPN | 38% ±12 | 53% ±13 | 8% ±7 | 6.3 | 1.6 |
| no chain | ENG | 50% ±13 | 47% ±13 | 3% ±5 | 22.1 | 1.5 |
| no chain | MON | 35% ±12 | 60% ±12 | 5% ±6 | 12.0 | 1.0 |
| no strike | ENG | 43% ±13 | 53% ±13 | 3% ±5 | 9.8 | 0.0 |
| no strike | MON | 20% ±10 | 78% ±10 | 2% ±3 | 5.2 | 0.0 |
| no roll | ENG | 53% ±13 | 27% ±11 | 20% ±10 | 8.3 | 1.0 |
| no roll | MON | 53% ±13 | 43% ±13 | 3% ±5 | 4.2 | 0.4 |
| no boards | ENG | 27% ±11 | 70% ±12 | 3% ±5 | 11.4 | 0.6 |
| no boards | MON | 27% ±11 | 73% ±11 | 0% ±0 | 6.9 | 0.6 |
| guns | VIK | 8% ±7 | 80% ±10 | 12% ±8 | 8.5 | 1.9 |
| guns, wagon 3, 5 crossbows, 9 flails | VIK | 23% ±11 | 70% ±12 | 7% ±6 | 6.5 | 1.8 |
| guns, wagon 3, 5 crossbows, 9 flails | CAR | 42% ±12 | 48% ±13 | 10% ±8 | 7.1 | 1.3 |
| guns, wagon 3, 5 crossbows, 9 flails | JPN | 73% ±11 | 22% ±10 | 5% ±6 | 7.1 | 1.8 |
| guns, wagon 3, 5 crossbows, 9 flails | ENG | 57% ±13 | 33% ±12 | 10% ±8 | 8.5 | 0.8 |
| guns, wagon 3, 5 crossbows, 9 flails | ROM | 62% ±12 | 30% ±12 | 8% ±7 | 10.7 | 1.4 |
| guns, wagon 3, 5 crossbows, 9 flails | MON | 58% ±12 | 42% ±12 | 0% ±0 | 3.6 | 0.6 |
| volley, 5 crossbows, 9 flails | VIK | 45% ±13 | 45% ±13 | 10% ±8 | 6.3 | 1.5 |
| volley, 4 crossbows, 12 flails | VIK | 20% ±10 | 62% ±12 | 18% ±10 | 6.2 | 1.9 |
| volley, 4 crossbows, 12 flails | JPN | 48% ±13 | 42% ±12 | 10% ±8 | 7.0 | 1.4 |
| volley, 4 crossbows, 12 flails | CAR | 20% ±10 | 73% ±11 | 7% ±6 | 7.8 | 1.5 |
| volley, 4 crossbows, 12 flails | ROM | 45% ±13 | 48% ±13 | 7% ±6 | 10.5 | 1.4 |
| volley, 4 crossbows, 12 flails | ENG | 58% ±12 | 33% ±12 | 8% ±7 | 8.9 | 1.2 |
| volley, 4 crossbows, 12 flails | MON | 45% ±13 | 52% ±13 | 3% ±5 | 5.0 | 0.6 |

- **The frame as agreed failed, but not by stalling.** The wagons were shot apart from beyond their own reach: about half were gone by ply 40-80.
- **Boards and crossbows at 4** brought England, Rome and the Mongols level. Shelter was dropped: 32% of games v England undecided.
- **Guns** did nothing alone (8% v 13%) and were deleted with shelter.
- **Kept: boards, crossbows 4, volley, wagon value 3, 5 crossbowmen, 9 flailmen.** Win rates 42-62%, except the samurai at 73%. Only the
  Viking row was run with the volley and without the guns; the other five come from the "guns" rows, where neither rule can act (only the
  Vikings have a shield wall).
- Boards and the strike earn their place (without the strike, 20% v the Mongols against 45%). The chain is unproven: 50% v England and 35% v
  the Mongols without it, both inside the error. The roll shows no gain (53% and 53% without it).
- The strike is under the 1-a-game line v the Mongols (0.6) and England (0.8), yet removing it cost 25 points v the Mongols: the line was a poor test.

**Open:** Hussites 73% ±11 v the samurai. With 4 crossbowmen and 12 flailmen that is 48%, but Carthage (20%) and the Vikings (20%) go wrong.

### The river with the Hussites (24 games a row, depth 2, V04, 2026-12-25)
| Battle | First wins | Second wins | Undecided |
|---|---|---|---|
| Hussites v samurai | 13% ±13 | 0% | 88% ±13 |
| Hussites v England | 21% ±16 | 4% ±8 | 75% ±17 |
| Hussites v Mongols | 38% ±19 | 4% ±8 | 58% ±20 |
| Rome v samurai | 4% ±8 | 0% | 96% ±8 |
| England v samurai | 54% ±20 | 0% | 46% ±20 |
| England v Mongols | 54% ±20 | 33% ±19 | 13% ±13 |

The river stalls for most armies, not only the Hussites. Round 23 said it already: it needs an objective before its balance means anything.

### Playtest 12 (2026-12-24): the author's samurai attack the Mongols' hill (depth 2), lost
Replayed on the engine, 69 of 69 moves. The Commander was taken after 54 plies by the Keshig, four squares down the diagonal from i6 to
e10. The first half of turn 54 (foot archers f9 to f8) opened that line; a second move was in hand and went elsewhere (retainers h9 to h8).
The page had marked the danger in between. The author was ahead in value, 47.5 of 59.5 to 29 of 41, but had no man on the hill at any
count from turn 10 on, against 11.5 for the Mongols.

### Playtest 13 (2026-12-24): the author's Carthage v the Vikings (depth 2, open field), lost by rout
Replayed on the engine, 134 of 134 moves. Level at 26 v 26 after ply 91; ended 16 v 22 (Carthage breaks at 16.8). At 19 left, ply 133
sent a Numidian to take the bowmen at d8 beside a hirdman; he was taken and the army broke. Six points went in the last four plies
(131-134), for four. Both elephants were traded for 7 points (10 lost). The depth 2 bot marked ply 133 as losing at once.
Two losses in a row (12 and 13) ended on the reply to one move the page let through without asking.
**The bot dithers:** 31 of the Vikings' 67 moves were bowmen walking, many of them to and fro (c9, d9, c9). It neither attacked nor formed up.

### Round 39: the bot stops dithering (2026-12-25)
**Cause:** the bot added a random number of up to 15 either way to every move, and a good quiet step is worth 4 to 12. When nothing could be
won, chance chose. **Fix:** the random number is now up to 4 either way, and a man walking back to a square he stood on in his side's last 10
moves costs 50 (an empty archer going for arrows and the Commander are let off).
New bot against the old, depth 2, open field, four pairings with each army both ways, 192 games a row. "Back" is the share of moves that walk back.

| Version | New bot wins | Back, new | Back, old |
|---|---|---|---|
| push up to 30, random 15 | 42% ±7 | 1-3% | 6-13% |
| no push, random 15 | 46% ±7 | 2.1% | 8.7% |
| push up to 10 after 6 quiet moves, random 15 | 44% ±7 | 2.1% | 7.8% |
| push up to 5, back 25, random 15 | 40% ±7 | 2.6% | 8.2% |
| **no push, random 4 (kept)** | **48% ±7** | **2.3%** | **8.6%** |
| push up to 8 after 4, random 4 | 45% ±7 | 2.5% | 7.9% |
| push up to 15 after 10, random 4 | 45% ±7 | 2.0% | 7.8% |

"Push" paid the bot for each step nearer an enemy. All five tries scored below half, two of them (42%, 40%) beyond the error, so it was deleted.
The bot is no stronger, only less aimless. From the 67 Viking positions of playtest 13 the old bot walks back 15 times and the new one 3.
Win rates between armies measured before this round used the old bot; the table below replaces them. **Round 40 re-measured the England and
Mongol rows at 120 games: read those instead.** England v Carthage in particular was a low draw here (30%); it is 44% ±9.

**The whole table with the new bot** (60 games a cell, depth 2, V04, open field; the row army's wins; undecided at most 3%):

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | All six |
|---|---|---|---|---|---|---|---|---|
| ENG | - | 42% ±12 | 43% ±13 | 32% ±12 | 47% ±13 | 30% ±12 | 42% ±12 | 39% ±5 |
| MON | 57% ±13 | - | 48% ±13 | 32% ±12 | 47% ±13 | 37% ±12 | 27% ±11 | 41% ±5 |
| JPN | 57% ±13 | 50% ±13 | - | 52% ±13 | 58% ±12 | 43% ±13 | 37% ±12 | 50% ±5 |
| VIK | 65% ±12 | 65% ±12 | 47% ±13 | - | 45% ±13 | 65% ±12 | 57% ±13 | 57% ±5 |
| ROM | 53% ±13 | 52% ±13 | 38% ±12 | 52% ±13 | - | 60% ±12 | 35% ±12 | 48% ±5 |
| CAR | 70% ±12 | 63% ±12 | 53% ±13 | 35% ±12 | 38% ±12 | - | 50% ±13 | 52% ±5 |
| HUS | 57% ±13 | 70% ±12 | 62% ±12 | 42% ±12 | 63% ±12 | 50% ±13 | - | 57% ±5 |

No battle is worse than 70-27. England (39%) and the Mongols (41%) are the weak armies, the Vikings and the Hussites (57% each) the strong ones.
Against the old bot's rows: samurai v Hussites closed (Hussites 73% to 62%), Mongols v Hussites opened (58% to 70%), England v Carthage
turned over (Carthage 43% in round 34, 70% now; not separated from the rule changes made in between).
(Corrected in round 40: at 120 games Carthage beats England 56%, not 70%, so most of that turn was chance.)

### Round 40: strengthening England and the Mongols (2026-12-25)
Asked for by the author ("Go ahead"). Depth 2, V04, open field, new bot. The army's wins; draws at most 6%. `line` billmen became the standard on 2026-12-26; nothing else here did.

**Screening** (40 games a cell, about ±15; average of three hard foes): billmen moving any way in line 58%, longbow quiver 4 52%, seven longbows 67%,
five men-at-arms 53% (England v Vikings, Carthage, samurai); Tumen every 3rd turn 33%, horse bow 3 squares 52%, seven horse archers at value 3 37%
(Mongols v Vikings, Carthage, Hussites).

**The two best, 120 games a cell, ±7 to 9:**

| | VIK | CAR | JPN | ROM | HUS | MON / ENG | All six |
|---|---|---|---|---|---|---|---|
| ENG, unchanged | 36% | 44% | 48% | 48% | 38% | 49% | 44% ±4 |
| **ENG, billmen `line`** | 48% | 60% | 61% | 57% | 53% | 55% | **56% ±4** |
| MON, unchanged | 30% | 38% | 50% | 43% | 29% | 49% | 40% ±4 |
| MON, horse bow 3 | 43% | 59% | 81% | 81% | 56% | 79% (v `line` billmen) | 67% ±4 |

`line` billmen (`bmMove: 'line'`) lift England by 12 points and no pairing passes 61%. The horse bow at 3 squares was picked on the Mongols' three
worst foes, where it looked right (53%); against the other three it wins about 80%. Judge a change on all six foes, not on the hard ones.

**Smaller versions of the 3-square bow** (80 games a cell, ±9 to 11, against `line` billmen):

| Version | v VIK | v JPN | v ENG |
|---|---|---|---|
| no step after a shot of 3 squares | 40% | 78% | 79% |
| quiver of 2 | 41% | 73% | 69% |
| 5 horse archers, 7 levies | 44% | 75% | 76% |

None works: each still wins 69 to 79% against the samurai and England, while the Vikings, among the Mongols' worst foes, still beat them. Dropped.

**Mongol changes that keep the 2-square bow** (80 games a cell, ±10 to 11, against the standard armies; unchanged row at 120 games):

| Version | v VIK | v HUS | v JPN |
|---|---|---|---|
| unchanged | 30% | 29% | 50% |
| a fifth levy (41 points to 42, like everyone else) | 43% | 41% | 51% |
| horse archers' quiver 4 | 33% | 35% | 45% |
| ride up to 2 after a shot | 26% | 38% | 50% |

More arrows and a longer ride away change nothing the error can see. The fifth levy is the best of three and so probably flattered; it goes to a
120-game run against all six foes on fresh seeds before it is believed.

**The fifth levy at full size** (120 games a cell on fresh seeds, ±8 to 9, against `line` billmen):

| | VIK | CAR | HUS | JPN | ROM | ENG | All six |
|---|---|---|---|---|---|---|---|
| unchanged (ENG with old billmen) | 30% | 38% | 29% | 50% | 43% | 49% | 40% ±4 |
| fifth levy | 29% | 26% | 48% | 53% | 48% | 55% | 43% ±4 |

The gain against the Vikings (43% at 80 games) was luck: 29% here. Over all six the difference is 3 points, inside the error. It evens the points
and does not cure the army. **Open:** the Mongols lose to the Vikings and Carthage. Against the Vikings they loose 3.4 arrows a battle out of
18 carried (6 to 9 against the others). Check whether the bot can use them (depth 3) before touching the army again.

### Playtest 14 (2026-12-25): the author's Hussites v England (depth 2, open field, `line` billmen), lost by rout
Replayed on the engine, 139 of 139 moves. Ended 15 v 25 (the Hussites break at 16.8).
- **Where it went:** level at 40 v 40 after ply 30, 29 v 39 after ply 49. In plies 43-49 one knight took a horseman, a flailman and a
  crossbowman (7 points) before the Commander took it (3).
- **The end:** at 18 left, the loss of any 3-point man was the rout. Ply 138 took a longbowman and left the wounded crossbowman at g4 in
  another's line. 6 of the 27 legal moves did not lose at once.
- **The wagons never shot.** One had a target on 10 of the author's 69 turns and took none. Both wagons lost had gone forward to f4 and were
  taken by foot. Is it known that they shoot? Ask before changing anything.
- Third loss in a row by rout (12, 13, 14), each on the reply to a move that left a man hanging at the edge of breaking.

### Mongols v the Vikings at depth 3 (2026-12-26)
Both sides looking three moves ahead, 80 games: Mongols 26% ±10, 4.6 arrows a battle (depth 2, 120 games: 30% ±8, 3.4 arrows). Looking
further does not help them, so as far as depth 3 can tell the fault is the army's. Against
Carthage it is the same: 34% ±10 at depth 3 (80 games), 38% ±9 at depth 2 (120 games).

### Round 41: two horse archers into a shield wall, and a testudo (2026-12-26)
Depth 2, V04, open field, fresh seeds.

**Two horse archers** (`volleyHa`, the longbowmen's volley given to horse archers), 120 games against the Vikings: Mongols 28% ±8 (30% ±8
without). 0.9 shots into the wall a battle: two riders at range 2 are seldom in line on one man. It changes nothing, so it is removed.

**Testudo** (`testudo`: four legionaries in a square can't be shot but by a scorpion, can't throw, and don't count as formed against horse).
80 games a cell, both rows on the same seeds, Rome's wins:

| | ENG | MON | HUS | JPN | CAR | VIK | All six |
|---|---|---|---|---|---|---|---|
| without | 41% ±11 | 53% ±11 | 25% ±9 | 44% ±11 | 56% ±11 | 65% ±10 | 47% ±4 |
| with | 48% ±11 | 56% ±11 | 45% ±11 | 51% ±11 | 53% ±11 | 57% ±11 | 52% ±4 |

1. **Rome is not made too strong.** The average moves 4 points, inside the error.
2. **It mends Rome's one bad pairing,** the Hussites and their crossbows (25% to 45%, beyond the error), and no pairing is worse than 57-43.
3. **Watch the draws:** 14% ±8 against the Hussites, from 1%; most are the turn limit. A square stands on 80% of the turns there.
4. The bot is paid 20 a man for standing in a square, so how often it forms one says little about how often a person would.

### Playtest 15 (2026-12-26): England v the Hussites on the river, a draw at the turn limit (no record copied)
The author: "No one really wants to cross the river, and between their crossbows and their wagons, crossing is suicide without trees as
protection." The army was "1 or 2 captures away from losing" when a billman took a horse and the 300-ply limit ended it. The bot said the
same on 2026-12-25: 75% of this pairing's river battles were undecided. Fords widened; round 43 measures them.

### Round 43: the river's fords (2026-12-26)
Depth 2, V04 (testudo in), 40 games a cell, same seeds. First army's wins - second's, draws after:

| | Two fords, 1 wide (old) | Two fords, 2 wide | One ford in the centre, 3 wide |
|---|---|---|---|
| Hussites v England | 43-13, 45% ±15 | 48-15, 38% ±15 | 38-63, 0% |
| England v Mongols | 75-20, 5% ±7 | 68-33, 0% | 63-38, 0% |
| Rome v samurai | 0-5, 95% ±7 | 25-15, 60% ±15 | 50-50, 0% |
| England v Vikings | 33-13, 55% ±15 | 38-25, 38% ±15 | 83-10, 8% ±8 |
| Hussites v Mongols | 43-15, 43% ±15 | 63-30, 8% ±8 | 60-38, 3% ±5 |
| **Draws, all 200** | **49% ±7** | **29% ±6** | **2% ±2** |

1. **The wide ford in the centre is the river that gets fought over.** Two wider fords help, but three pairings in five still stall.
2. **It suits England too well against the Vikings** (83% ±12; 51% ±11 on open ground, round 42). A likely reason, not traced: the
   Vikings must cross where the longbows are aimed.
3. The river still costs the Mongols: 38% ±15 in both pairings.
4. The 75% of undecided battles for Hussites v England (2026-12-25, 24 games) is 45% ±15 under today's rules on the same river.

### Playtest 16 (2026-12-26): the author's Rome holds the hill against the Hussites (depth 3, attacker +40%), lost
Replayed 92 of 92 moves. Routed after 79 plies, 16 left of 42 against 38 of 60. 41 more plies and Rome wins the hill, 5.5 on it to 1.
1. Rome led the exchanges early: six bolts and one pilum in 12 of its turns; 42 v 60 became 41 v 54 by ply 24.
2. **A spent scorpion still counts 5 toward the rout.** b2 to b1 (ply 20) left it on the same diagonal as the crossbowman, who shot it on ply 29.
3. **Two advances off the line cost the battle.** Ply 36, three men to row 4 beside the flailmen and wagons: 5 points of legionaries for a 3-point
   wagon. Ply 42, three wounded and fresh men to row 3 in front of a flailman: the largest slip of the game by the depth 2 bot, 4.9 points.
4. The testudo stood only at the start (c1, d1, c2, d2), until d2 stepped out on ply 10; two of the six legionaries lost were shot, four cut down.
5. Rome against the Hussites on the hill has not been measured. Queued after round 42.

### Playtest 17 (2026-12-26): the author's Vikings take the hill from England (depth 3, attacker +40%), won
Replayed 99 of 99 moves. England routed after 84 plies, 15 left of 42 against 37 of 58.
1. One champion, from g7, made six of the thirteen captures by hand (10 points of 27), with bondi making the other seven (17 points).
2. **The computer defends badly.** England had a shot open on 39 turns and took 7. It sent its billmen across its own ditch from ply 10, and
   the army value it had on the hill (11 at ply 29) did not hold them: the bot counts a lead on the hill only up to 8 points, so past
   that a man may leave for nothing. Round 44 tests a stronger pull.

### Round 42: mud, rocks and a village (2026-12-26)
Depth 2, V04 without the testudo, 80 games a cell, same seeds. Mud and rocks: each side's second middle tile is one. First army's wins - second's:

| | Open field | Mud | Rocks | Village and carts |
|---|---|---|---|---|
| England v Vikings | 51-48 | 63-34 | 66-33 | 71-26 |
| Mongols v Vikings | 31-68 | 25-71 | 25-73 | 19-73 |
| Mongols v Rome | 44-56 | 39-60 | 35-65 | 21-79 |
| Carthage v Hussites | 51-49 | 44-56 | 43-57 | 63-31 |
| Samurai v Rome | 56-41 | 63-38 | 54-45 | 36-64 |

Each ±9 to 11; most draws 9% ±6 (Mongols v Vikings, village).
1. **Mud and rocks pass:** no pairing moves by more than the error between two cells (about 15). They go on the page.
2. **The village is fought over, not sat in:** houses held 27% to 49% of the turns, draws 0% to 9%. But three pairings move by 20 points or more,
   and it is the Mongols' worst ground. Off until that is mended.
3. **Mud does not help the Mongols,** which was the hope.

### Round 44: a stronger pull toward the hill (2026-12-26), dropped
The bot counts a lead on the hill up to 8 points; raised to 30, with the pull 20 or 40 a point instead of 8. Attacker +40%, depth 2, 60 games
a cell, same seeds. The holder's wins:

| | As it is | 30, pull 20 | 30, pull 40 |
|---|---|---|---|
| England holds against the Vikings | 20% ±10 | 13% ±9 | 13% ±9 |
| Rome holds against the Hussites | 77% ±11 | 65% ±12 | 75% ±11 |

Holding men on the hill does not make the holder win more, so the idea is dropped. Two things stay open: England is weak on the hill against the
Vikings, and in playtest 16 the author lost a side the bot wins 77% of the time against a depth 2 attacker (his was depth 3).

### Playtest 18 (2026-12-26): the author's Rome against the samurai on the wide ford (depth 3), lost
Replayed 191 of 191 moves. 16.5 left of 42 against 18.5 of 41.5, with the samurai 2 points from breaking.
1. **The last trade broke Rome.** Ply 190: a wounded horseman (3) took a follower (1) beside a mounted warrior and was taken. e6 kept the battle alive.
   Playtests 14 and 16 also ended on a move that could have kept it alive.
2. Mounted warriors took 18.5 of the 25.5 points Rome lost, 16 of them by riding.
3. The ford was fought over and the battle finished, which the old river seldom managed.

### Round 45: cavalry in straight lines, and the village moved (2026-12-26)
Household knights and Rome's cavalry were the last cavalry moving as a chess knight. Straight ride in any of 8 directions, taking at the end; depth 2,
80 games a cell, same seeds, ±8 to 11. Wins of the first army named (the rest are losses and draws):

| | Knight's move | Ride 2 | Ride 3 |
|---|---|---|---|
| England v Vikings | 56% | 66% | 64% |
| England v Mongols | 56% | 70% | 83% |
| England v Rome (both change) | 56% | 54% | 53% |
| England v Hussites | 55% | 53% | 61% |
| England v samurai | 57% | 71% | 73% |
| England v Carthage | 53% | 78% | 85% |
| Rome v Mongols | 54% | 74% | 81% |
| Rome v Hussites | 40% | 48% | 59% |
| Rome v samurai | 46% | 70% | 83% |
| Rome v Carthage | 50% | 68% | 70% |
| Rome v Vikings | 49% | 71% | 76% |

1. **The current rule is close to even** (England 55% over six, Rome 48% over five), and a straight ride breaks it: ride 2 takes them to 65% and 66%,
   ride 3 to 70% and 74%. Two pieces of 21 do this: a ride of 2 reaches 16 squares, a knight's move 8.
2. Ride 2 as it stands is not a fair trade for the leap. Round 46 tries rows and columns only (`cavCross`; 8 squares at range 2, 12 at range 3).

The village with its houses on the flanks (c5, h6) and carts in the centre, against round 42's (seeds 12000, 80 a cell):
England v Vikings 49-50 (71-26), Mongols v Vikings 28-70 (19-73), Mongols v Rome 20-80 (21-79), Carthage v Hussites 53-38 (63-31), samurai v Rome
31-61 (36-64). It mends England v Vikings; the Mongols and the samurai still lose badly to Rome there. It stays off the page.

### Round 46: the straight ride along rows and columns only (2026-12-26), passes at 2 squares
Same seeds and size as round 45 (80 games a cell, ±8 to 11; averages ±4 to 5). Wins of the first army named:

| | Knight's move | Rows and columns, 2 | Rows and columns, 3 |
|---|---|---|---|
| England v Vikings | 56% | 50% | 54% |
| England v Mongols | 56% | 49% | 55% |
| England v Rome (both change) | 56% | 48% | 48% |
| England v Hussites | 55% | 43% | 54% |
| England v samurai | 57% | 63% | 68% |
| England v Carthage | 53% | 59% | 60% |
| Rome v Mongols | 54% | 54% | 65% |
| Rome v Hussites | 40% | 41% | 49% |
| Rome v samurai | 46% | 45% | 66% |
| Rome v Carthage | 50% | 55% | 64% |
| Rome v Vikings | 49% | 63% | 59% |
| **England, six foes** | 55% | 52% | 57% |
| **Rome, five foes** | 48% | 52% | 61% |

Two squares along rows and columns keeps the balance of the leap and is recommended. Widest pairings: England v samurai and Rome v Vikings, 63%.
Made standard on the author's word ("Go ahead"), page version 7; battles in progress keep the knight's move.

### Round 48: the siege, first look (2026-12-26)
Depth 2, V04, map `siege`, attacker +40%, 160 plies, 80 games a row. The defender's wins:

| Defender v attacker | Holds | Attacker got in | Gate fell |
|---|---|---|---|
| ROM v CAR | 91% ±6 | 100% | 95% |
| HUS v ENG | 81% ±9 | 100% | 54% |
| VIK v ENG | 78% ±9 | 99% | 98% |
| ENG v VIK | 61% ±11 | 98% | 95% |
| JPN v MON | 21% ±9 | 96% | 93% |
| CAR v ROM | 14% ±8 | 100% | 71% |
| MON v JPN | 1% ±2 | 100% | 100% |

The mean is 50%, inside the 40 to 60% gate; the spread fails it (none may pass 70%). The bot does storm the wall. The Mongols have 4 men
who can stand on it and Carthage 11, against 14 to 16 for the others, so townsmen (`garrison`: the defender's own 1-point foot, up to 14
wall men) are tried next, over all 42 pairings.

### Round 49: townsmen, all 42 pairings (2026-12-26)
As round 48 with `garrison: 14`; 24 games a cell (one cell alone is ±20; a row's mean over six foes, 144 games, is about ±8). The defender's wins, %:

| Town | ENG | MON | JPN | VIK | ROM | CAR | HUS | Mean |
|---|---|---|---|---|---|---|---|---|
| ENG | - | 83 | 67 | 75 | 46 | 83 | 83 | 73 |
| MON | 58 | - | 8 | 42 | 50 | 46 | 58 | 44 |
| JPN | 63 | 21 | - | 58 | 25 | 67 | 58 | 49 |
| VIK | 75 | 63 | 29 | - | 38 | 58 | 83 | 58 |
| ROM | 88 | 29 | 67 | 100 | - | 92 | 100 | 79 |
| CAR | 54 | 67 | 25 | 42 | 25 | - | 54 | 44 |
| HUS | 83 | 67 | 71 | 75 | 79 | 75 | - | 75 |

Mean 60%; 15 cells over 70%, 7 under 30%. The attacker got in 98% of the time and the gate fell in 88%. Townsmen bring the Mongols and Carthage to 44%.
Rome, the Hussites and England hold too well; England, Vikings, Carthage and Hussites storm worst. Tried next, on fresh seeds: a besieger's army
sized to the pairing (`siegeBonus`, +35% to +70% in place of +40%).

### Round 50: a besieger sized to the pairing (2026-12-26)
As round 49 with `siegeBonus` in place of +40%, on fresh seeds; 24 games a cell (a cell ±20, a row's mean about ±8). The defender's wins, %:

| Town | ENG | MON | JPN | VIK | ROM | CAR | HUS | Mean |
|---|---|---|---|---|---|---|---|---|
| ENG | - | 33 | 54 | 42 | 46 | 54 | 83 | 52 |
| MON | 54 | - | 25 | 13 | 33 | 46 | 75 | 41 |
| JPN | 67 | 13 | - | 63 | 42 | 63 | 63 | 52 |
| VIK | 79 | 54 | 42 | - | 50 | 54 | 71 | 58 |
| ROM | 75 | 42 | 67 | 79 | - | 75 | 100 | 73 |
| CAR | 42 | 58 | 58 | 33 | 42 | - | 75 | 51 |
| HUS | 67 | 50 | 71 | 46 | 63 | 75 | - | 62 |

Mean 56%; 11 cells over 70% (15 before), 3 under 30% (7 before). Left: Rome holds 73%, and the Hussites take only 22% of the towns they storm.
Eight games of Rome v Vikings: 20 stones a battle, and 5 kills by pila, which gained a square from the wall. Changed for the next run: a town has 8
stones; a pilum gains no range from the wall; the Hussites storm with +15 points more (+50% to +70% became +65% to +85%).

### Round 51: eight stones, no gain in range for pila (2026-12-26)
The changes named at the end of round 50, fresh seeds, 24 games a cell (a cell ±20, a row's mean about ±8). The defender's wins, %:

| Town | ENG | MON | JPN | VIK | ROM | CAR | HUS | Mean |
|---|---|---|---|---|---|---|---|---|
| ENG | - | 46 | 50 | 25 | 46 | 63 | 75 | 51 |
| MON | 42 | - | 29 | 13 | 21 | 21 | 67 | 32 |
| JPN | 54 | 21 | - | 25 | 29 | 25 | 58 | 35 |
| VIK | 58 | 54 | 21 | - | 38 | 33 | 71 | 46 |
| ROM | 42 | 46 | 46 | 42 | - | 50 | 79 | 51 |
| CAR | 21 | 50 | 46 | 29 | 42 | - | 79 | 44 |
| HUS | 58 | 71 | 63 | 50 | 63 | 58 | - | 60 |

Mean 46%, inside the 40 to 60% target; 5 cells over 70%, 12 under 30%. Rome's town came down from 73% to 51%. Won by the besieger: ENG 54%, MON 52%, JPN 58%, VIK 69%, ROM 60%, CAR 58%, HUS 28%.

Left: Mongol and samurai towns hold 32% and 35%; the Vikings storm too well and the Hussites too badly. Changed for the next run: 10 points less for the
besieger of a Mongol or samurai town and for the Vikings storming, 5 more against a Hussite town, 10 more for the Hussites storming.

### Round 52: the besieger's bonus refitted (2026-12-26)
The bonuses named at the end of round 51, fresh seeds (30000), 24 games a cell (a cell ±20, a row's mean about ±8). The defender's wins, %:

| Town | ENG | MON | JPN | VIK | ROM | CAR | HUS | Mean |
|---|---|---|---|---|---|---|---|---|
| ENG | - | 50 | 38 | 38 | 50 | 46 | 79 | 50 |
| MON | 42 | - | 25 | 8 | 29 | 29 | 75 | 35 |
| JPN | 46 | 63 | - | 54 | 25 | 67 | 71 | 54 |
| VIK | 46 | 46 | 21 | - | 25 | 46 | 75 | 43 |
| ROM | 54 | 46 | 58 | 54 | - | 42 | 88 | 57 |
| CAR | 33 | 42 | 46 | 8 | 29 | - | 75 | 39 |
| HUS | 75 | 67 | 63 | 38 | 58 | 63 | - | 61 |

Mean 48%; cells over 70: 7 under 30: 9 (%). Won by the besieger: ENG 51%, MON 48%, JPN 58%, VIK 67%, ROM 64%, CAR 51%, HUS 23%.
The Hussites storm no better with 10 points more, so more men is not their answer: their siege tools are looked at next.

### Round 47: changes to the Mongol army (2026-12-26)
Depth 2, open field. The Mongols' wins, %, at 80 games a cell (±9 to 11). HA horse archers, KS Keshig, HL heavy lancers, LI levy foot:

| Army | VIK | CAR | HUS | JPN | ROM | ENG | Mean |
|---|---|---|---|---|---|---|---|
| Standard (6 HA, 1 KS, 2 HL, 4 LI) | 23 | 25 | 33 | 43 | 44 | 43 | 35 |
| 9 levy foot | 24 | 33 | 38 | 53 | 39 | 51 | 40 |
| Heavy horse may ride down wounded formed foot | 25 | 29 | 40 | 53 | 50 | - | 39 (five) |
| 4 HA, 2 KS, 2 HL, 5 LI, 42 points | 41 | 53 | 55 | 74 | 66 | 66 | 59 |
| 5 HA, 2 KS, 1 HL, 6 LI | 48 | 51 | 50 | 79 | 57 | 74 | 60 |
| 4 HA, 2 KS, 1 HL, 9 LI | 66 | 56 | 61 | 68 | 59 | 78 | 65 |
| 3 HA, 2 KS, 2 HL, 6 LI, 39 points | 57 | 56 | 63 | 71 | 66 | 63 | 63 |
| 4 HA, 2 KS, 1 HL, 5 LI, 37 points | 49 | 49 | 54 | 63 | 60 | 66 | 57 |
| 4 HA, 2 KS, 2 HL, 5 LI, Keshig ride 3 | 30 | 46 | 53 | 61 | 55 | 59 | 51 |

The last two again on new games (seeds 70000, 120 a cell, ±9), then both runs together (200 a cell, ±7; a mean ±3):

| Army | VIK | CAR | HUS | JPN | ROM | ENG | Mean |
|---|---|---|---|---|---|---|---|
| 37 points, new games | 49 | 53 | 57 | 63 | 64 | 68 | 59 |
| Keshig ride 3, new games | 43 | 48 | 48 | 66 | 61 | 51 | 53 |
| **37 points, together** | 49 | 51 | 56 | 63 | 62 | 67 | 58 |
| **Keshig ride 3, together** | 38 | 47 | 50 | 64 | 59 | 54 | 52 |

The second Keshig is what helps. Recommended: two Keshig that ride 3. It is level overall and has a full army; the 37-point army is strong while five points short of
everyone else. Left: weak against the Vikings (38%), strong against the samurai (64%). The standard army is unchanged until the author says.

### Round 53: the siege tower, and each engine taken away in turn (2026-12-26)
Seven pairings, each army once in the town and once outside; the same seeds (1000 on) in every row, 40 games a cell (±15), a mean of 280 (±6). The town's wins, %:

| Engines | ENG-MON | MON-JPN | JPN-VIK | VIK-ROM | ROM-CAR | CAR-HUS | HUS-ENG | Mean | Entries by ladder / gate / tower |
|---|---|---|---|---|---|---|---|---|---|
| Ladders, ram, tower | 30 | 20 | 48 | 10 | 65 | 73 | 73 | 46 | 39 / 41 / 20% |
| No tower | 48 | 23 | 53 | 30 | 63 | 73 | 78 | 53 | 50 / 50 / 0% |
| No ram | 75 | 33 | 45 | 10 | 93 | 88 | 60 | 58 | 48 / 22 / 30% |
| No ladders | 45 | 18 | 75 | 15 | 60 | 70 | 63 | 49 | 0 / 66 / 34% |

1. **No way in makes more than 60% of the entries with all three on the board: passed.** The tower lets its bridge down in 85% of battles and is lost in 8%.
2. **Taking one away must move the result by more than the error (about ±8 between two means).** The ram does (12 points). The tower (7) and the ladders (4) are
   not shown to. Run again with 80 more games a cell before deciding.
3. The Mongols land the tower in only 23% of battles: they have too few foot to spare two for pushing.

**Corrected the same day.** This was written up as a second run on new games, 840 a row together. It was not: the runner in the repo ignored the seed it was given, so
the second run played the first run's 40 games a cell again and 40 more. Only the 80-game run counts: 560 a row, ±4.2, about ±5.9 between two rows. Rounds 47 and 49 to 52
used a runner that read the seed, and stand. The runner now reads it and prints it on every line.

The town's mean over 560 games: 45.1 with all engines, 51.4 without the tower, 45.9 without ladders. (The cells below mix the two runs and are kept only as the record.)

| Engines | ENG-MON | MON-JPN | JPN-VIK | VIK-ROM | ROM-CAR | CAR-HUS | HUS-ENG | New games | Together |
|---|---|---|---|---|---|---|---|---|---|
| Ladders, ram, tower | 35 | 17 | 48 | 13 | 62 | 70 | 72 | 45 | **45.3** |
| No tower | 49 | 22 | 53 | 32 | 59 | 73 | 75 | 51 | **51.8** |
| No ladders | 44 | 15 | 66 | 14 | 59 | 67 | 65 | 46 | **47.0** |

**The tower is on the edge (6.3 points against an error of 5.9), not yet passed. The ladders don't count (0.8):** they make 4 entries in 10, but the men who go up them could as well have gone another way. Two changes are
measured next: a ladder can't be pushed off while one of the attacker's foot holds its base, and a climber who arrives unwounded.

### Round 54: two changes to the ladders (2026-12-26)
Round 53's pairings with all three engines, seeds 1000 on (the same games as round 53, not new ones), 80 games a cell (±11), 560 a row (±4.2; about ±5.9 between two rows). The town's wins, %:

| Ladders | ENG-MON | MON-JPN | JPN-VIK | VIK-ROM | ROM-CAR | CAR-HUS | HUS-ENG | Mean | Entries by ladder / gate / tower |
|---|---|---|---|---|---|---|---|---|---|
| None | 43 | 13 | 61 | 13 | 59 | 66 | 66 | 46 | 0 / 67 / 33% |
| As they were | 38 | 16 | 48 | 14 | 61 | 68 | 71 | 45 | 39 / 42 / 19% |
| Can't be pushed off while a man holds the base | 44 | 13 | 36 | 10 | 50 | 65 | 66 | 41 | 45 / 38 / 18% |
| Climbers arrive unwounded | 40 | 9 | 28 | 13 | 53 | 65 | 40 | 35 | 47 / 36 / 17% |
| Both | 45 | 11 | 29 | 5 | 51 | 68 | 46 | 36 | 53 / 32 / 15% |

Unwounded climbers make ladders count (10 points), but take away what sets the tower apart. Held ladders keep that and give both sides something to decide; their
5 points are inside the error, so they and "none" are run again on new games, with a row without the tower.

### Playtest 19 (2026-12-26): the author's Carthage against the Vikings on the wide ford (depth 3), lost by rout
His own layout. Replayed 108 of 108 moves; 16 left of 42 against 27.
1. **The last move was the rout.** At 21 points, with the break at 16.8, an elephant (5) took a bowman (3) beside the Viking Commander, who took it back. The
   depth 2 bot had a move that kept the battle alive. Playtests 12 to 14, 16 and 18 ended in the same way.
2. Viking bowmen shot 11 of the 26 points Carthage lost; the slingers, 3 of 15 going the other way.
3. The largest single error by the bot's count was ply 43 (Gauls g5 to g6 left the wounded Numidians on d5 to the next arrow): 4.6 points.

### Playtest 20 (2026-12-26): the author's Hussites against the Vikings on the open field (depth 3), in progress
His own layout. Replayed 106 of 106 moves; 25 left of 42 against 34 when the record was made. No notes.
1. **Even until ply 85 (36 against 35), then 11 points gone for 1 in seven plies of trades from 86 to 98.** One Champion took a flailman, a crossbowman, a war wagon
   and another flailman, 8 points in five moves (plies 90 to 98).
2. **The bot's largest disagreements are both in that stretch:** ply 93 (the wagon shot the Bondi on j6 while a Champion stood by the crossbowmen; it wanted the
   crossbowmen on f1 to shoot the Champion on j5: 5.8 points) and ply 95 (the wagon shot the Champion beside it instead of rolling away to g4: 5.3).
3. Flailmen took 6 of the Vikings' 8 points lost; the crossbows and wagons shot 2.

### Round 55: held ladders and the tower on new games (2026-12-26)
Seeds 60000 on, never used before; the new Mongol army; depth 2, 80 games a cell (±9 to 11), 560 a row (±3.7; ±5.3 between two rows). The town's wins, %:

| Engines | ENG-MON | MON-JPN | JPN-VIK | VIK-ROM | ROM-CAR | CAR-HUS | HUS-ENG | Mean | Same rows in round 54's games | Both |
|---|---|---|---|---|---|---|---|---|---|---|
| Ram, tower, held ladders | 30 | 20 | 29 | 15 | 46 | 70 | 69 | 40 | 41 | **40** |
| Ram, tower, no ladders | 59 | 15 | 56 | 5 | 54 | 73 | 71 | 48 | 46 | **47** |
| Ram, held ladders, no tower | 35 | 23 | 29 | 35 | 53 | 63 | 65 | 43 | 44 | **44** |

"Both" is 1,120 games a row, about ±3.7 between two rows; the two cells with the Mongols were played by the old army in round 54's games.
1. **Held ladders pass:** 7.7 points on new games, 6.5 over both. They stay (`ladderHeld: 1` for the siege).
2. **The tower does not pass beside them:** 3.4 on new games, 3.5 over both, just inside the error. Its effect is mostly one pairing: with the tower Rome storms the
   Viking town 85% of the time instead of 65% (90 against 74 in round 54's games). Picked out after seeing the table, so a lead, not a finding.
3. The spread is the larger fault: towns hold 15% to 70%. The Vikings and Mongols can't hold a town; the Hussites and Carthage hold easily.

### Round 56: the new Mongols on the other maps (2026-12-26)
Depth 2, seeds 80000 on. River and village 80 games a cell (±11), hill 60 (±13 at the middle). The Mongols' wins, %:

| Map | VIK | ROM | CAR | ENG | JPN | HUS | Mean |
|---|---|---|---|---|---|---|---|
| Open field (round 47) | 38 | 59 | 47 | 54 | 64 | 50 | 52 |
| River | 43 | 60 | 30 | 56 | 49 | 34 | 45 |
| Village | 36 | 55 | 35 | 38 | 40 | 39 | 41 |
| Attacking the hill, +55% | 48 | 48 | 70 | 60 | 53 | 40 | 53 |
| Holding the hill, foe +40% | 0 | 3 | 40 | 13 | 23 | 25 | **17** |

1. River and hill attack are in range. The village costs them about 11 points and stays "in testing".
2. **Holding the hill is broken for them,** and was before: round 57.

### Round 57: who can hold the hill (2026-12-27)
Depth 2, seeds 80000 on, 60 games a cell (±6 to 13), a row of six about ±4. The Mongols holding, their wins, %:

| Army, and the attacker's extra troops | VIK | ROM | CAR | ENG | JPN | HUS | Mean |
|---|---|---|---|---|---|---|---|
| Old army, +40% | 0 | 7 | 37 | 7 | 13 | 27 | 15 |
| New army, +40% (on the page) | 0 | 3 | 40 | 13 | 23 | 25 | 17 |
| New army, +20% | 7 | 10 | 60 | 22 | 15 | 72 | 31 |
| New army, no extra | 7 | 18 | 70 | 55 | 35 | 73 | 43 |

Other holders at +40%: England v Vikings 13, Vikings v Rome 13, Rome v Carthage 87, Carthage v Hussites 72, Hussites v Samurai 80, Samurai v England 52; mean 53.
1. **The new army is not the cause:** 15 before, 17 now.
2. With no extra troops against them the Mongols hold 43% of the time. Not changed: it is the author's call.
3. **One figure for every attacker does not work.** The average is even and the pairings run from 13% to 87%. A figure for each army, as the siege has, would be the
   cure; that takes the table of all 42 pairings.

### Round 58, a look, not a measurement: why the Hussites can't take a town (2026-12-27)
Depth 2, reinforcements of 80%, held ladders, 8 battles a row (±35 points: enough to see what happens, not who wins).
1. **They aren't beaten, they run out of time.** Against Carthage and England 12 of 16 battles ended on the clock with most of the army alive, though the gate was
   open in 15. In round 55 it was 56 of 80 against Carthage.
2. **The army is the cause.** 12 of its 42 points are wagons that can't climb or take anything by moving, 15 are crossbowmen who are worth more shooting; the nine
   men left to storm are 1-point flailmen.
3. **The bot was tried first.** Not valuing the wagon fort: no better (2 of 8 against 3). Keeping the wagons out of the gaps: worse (3 of 32 with and without a gun),
   so removed; the turns went to the horse riding about instead. One fault was real and is mended: men stayed beside a gun that had nothing left to shoot at.
4. **Two tools are built to be measured** (40 battles a cell, four towns): a great gun that opens a breach, and pavises for the crossbowmen. 84 siege rule checks pass.

### Round 59: the hill's reinforcements, pairing by pairing (2026-12-27)
Standard armies, waves at 10 points down, 120 plies, double turns, depth 2. First, one figure for every attacker: 42 pairings, 40 games each, 1,680 a row (±2.4), seeds 300000 on.

| Attacker's reinforcements | Holder wins | Ends on the clock |
|---|---|---|
| None | 75 | 2 |
| 40% of the army | 39 | 21 |
| 80% | 30 | 31 |

A curve through those gave each pairing its figure; the figures were played on new games, corrected, and played on new games again. Holder's wins, %:

| | Games | Mean | From 35 to 65 | Lowest and highest |
|---|---|---|---|---|
| First figures, seeds 320000 | 40 a cell (±15) | 53 | 30 of 42 | 18, 98 |
| Second figures, seeds 340000 | 60 a cell (±13) | 52 | 33 of 42 | 28, 93 |
| of those, the 33 below the maximum | 1,980 | 48 | 28 of 33 | 28, 70 |
| of those, the 9 at the maximum | 540 | 69 | 5 of 9 | 50, 93 |
| **The figures in the game,** seeds 360000 | 40 a cell (±15) | 55 | 31 of 42 | 18, 80 |
| of those, the 33 below the maximum | 1,320 (±2.7) | **51** | 27 of 33 | 18, 75 |
| of those, the 9 at the maximum | 360 (±4.8) | 69 | 4 of 9 | 55, 80 |

1. **It works for 33 of the 42.** The spread between them is 10 points where chance alone gives 6. The figures in the game were fitted once more on the
   5,880 games before the last row, moved by 0.1 or less (and cut to 80%), and confirmed on new games. The widest cells are not the same ones from set to set
   (the Mongols holding against the samurai: 55, 43, then 18), so they are not chased.
2. **Most need little:** 25 of 42 wanted from none to 45%. Six want the men given to the holder instead (the Mongols against the Vikings and Rome most of all).
3. **More than 80% does nothing.** Over the ten pairings that asked for it, the holder won 67% at 80% and 66% at 120%, so 80% is the most anyone gets.
4. **The Hussites are the fault still open.** Eight of those nine pairings are theirs. Holding, they lose to Carthage 1 time in 20 whatever it brings; attacking, 57% to 80% of
   their battles end on the clock. More men is not the cure; a longer clock is being tested.

### Round 60: the Hussites' great gun and pavises (2026-12-27)
Storming England, Carthage, Rome and Japan, reinforcements of 80%, held ladders, 40 games a cell (±15), 160 a row (±7), seeds 500000 on. The town's wins, %:

| Tools | ENG | CAR | ROM | JPN | Mean |
|---|---|---|---|---|---|
| None | 82 | 62 | 92 | 57 | 74 |
| Pavises | 85 | 70 | 95 | 60 | 78 |
| Great gun | 77 | 45 | 95 | 52 | 68 |
| Both | 90 | 37 | 80 | 47 | 64 |

1. **Pavises change nothing:** 71% with them and 71% without, 320 games each. Removed from the rules.
2. **The gun is a lead, not a pass:** 66% with it, 76% without, 10 points, ±7. It needs new games. It helps against Carthage most and Rome not at all.
3. **Every battle the town won, it won on the clock** (452 of 452). The next thing to test is a longer siege.

### Round 61: longer clocks (2026-12-27)
**The hill,** the nine pairings at the 80% maximum, 40 games a cell (±15), 360 a row (±4.8), the same seeds (360000 on). Holder's wins, %:

| Clock | VIK-HUS | JPN-CAR | JPN-HUS | ENG-HUS | CAR-HUS | ROM-HUS | HUS-ENG | HUS-JPN | HUS-CAR | Mean | On the clock |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 120 plies | 75 | 60 | 58 | 70 | 70 | 62 | 62 | 80 | 80 | 69 | 69 |
| 160 plies | 25 | 22 | 22 | 20 | 18 | 22 | 32 | 48 | 62 | 30 | 20 |

**The siege,** the Hussites storming, reinforcements of 80%, new games (seeds 700000 on), 40 a cell, 160 a row (±7). The town's wins, %:

| Clock, and the gun | ENG | CAR | ROM | JPN | Mean |
|---|---|---|---|---|---|
| 160, no gun | 85 | 60 | 90 | 70 | 76 |
| 160, gun | 90 | 48 | 92 | 40 | 68 |
| 220, no gun | 48 | 32 | 38 | 48 | 41 |
| 220, gun | 32 | 5 | 35 | 15 | 22 |

1. **Time was the Hussites' trouble, not strength.** Forty more plies on the hill moves it 38 points; more men had moved it none. 160 is too many: 140 is next.
2. **The gun passes:** 45% with it, 59% without, 14 points ±7.6 on new games (320 a row), after 10 in round 60. It is worth more with time to use it.
3. The siege wants about 190 plies with a gun, or fewer men. Being measured, with the Viking and Mongol towns added.

### Round 62: 70 turns each on the hill when the Hussites are in it (2026-12-27)
140 plies instead of 120, the reinforcements unchanged, all twelve Hussite pairings, new games (seeds 390000 on), 40 a cell (±15), 480 in all (±4.5). Holder's wins, %:

| | ENG | MON | JPN | VIK | ROM | CAR | Mean, 140 plies | Mean, 120 plies (round 59, the game's figures) |
|---|---|---|---|---|---|---|---|---|
| Hussites attack | 45 | 35 | 48 | 38 | 35 | 42 | 40 | 64 |
| Hussites hold against | 45 | 68 | 60 | 65 | 30 | 78 | 58 | 63 |

All twelve: **49**, against 64. The nine lopsided pairings had been tried at 140 first, on seeds 380000 (360 games, ±5): 52, against 69.
1. **It passes, and is the rule** (the author, 2026-12-27; `setup.hillClock`). Carthage and the samurai keep 120 plies between them: at 140 the holder won 30%.
2. **Carthage still can't shift the Hussites:** 80% to the holder over both sets (80 games, ±9). Its elephants and horse have no answer to wagons. Open.

### Round 63: the siege at 190 plies, the Hussites storming with the gun (2026-12-27)
Seeds 720000 on, 40 games a cell (±15), 240 a row (±6). The town's wins, %:

| Reinforcements | ENG | CAR | ROM | JPN | VIK | MON | Mean |
|---|---|---|---|---|---|---|---|
| 40% | 75 | 15 | 70 | 25 | 72 | 30 | 48 |
| 80% | 70 | 12 | 68 | 22 | 72 | 10 | 42 |

The mean is even and the towns are not: 12 to 15% for Carthage, about 70% for England, Rome and the Vikings. Twice the men moves only the Mongols' town. What each town holds with is
the next thing to change, not the besieger.

### Playtest 21 (2026-12-26): the author's Vikings beat Rome in the village (depth 2)
His own layout. Replayed 137 of 137 moves; won by taking the Commander, 20 left of 42 against 18.5. No notes.
1. **Close all the way:** 41 v 41 at ply 15, 28 v 28 at 76, 25 v 21.5 at 99. The three Hirdmen took a scorpion and both cavalry, 11 points; one Champion took 6.
2. **The ending was earned, not a hung Commander.** Ply 135 (Champion h6 to h8, two squares from the Commander) left Rome no move that saved him. Rome's last mistake was
   ply 134: 7 of its 37 moves would have held. It takes four plies to see; depth 2 does not and depth 3 does. Left as it is: that is the difference between the levels.
3. The same win was there two plies earlier (133, Champion to g7) and he played a bowman instead: the only move the bot marks down by more than 2 points.
4. He asked what a ply was. The page now says turns, never plies.

### Playtest 22 (2026-12-26): the author's England holds the hill against Carthage (depth 3)
The first record with reinforcements set for the matchup. Replayed 135 of 135 moves, the order of the men who came included; Carthage routed at ply 116, 25 left of 42 against 14
(28 lost at the rout, with 19 points come as reinforcements). No notes.
1. **The longbows did it.** 47 of his 58 moves were longbowmen, 31 of them shots; they killed 12 of Carthage's 18 dead by arrows, and an elephant sent mad trampled another.
   The Commander stood behind the hill, and archers went back to him for arrows.
2. **The computer came in dribbles.** Of its men alive, 2 to 3 were within two squares of an Englishman at most times (6 of 11 at best). It made 56 moves forward and took a man by hand
   4 times. Its two elephants of the start walked up the middle one after the other and never charged; the third stood on the back rows at the end.
3. **Both waves came as they should** (plies 34 and 48) and were spent the same way. More men don't help a side that sends them one at a time.
4. **A computer fault first, not a rule.** Teach the attacker to form up out of bowshot and come on together, then measure the hill again: a better attacker will want fewer
   reinforcements. Until then the hill's figures are for a computer that attacks badly, and a person who shoots well will hold more often than they say.

### Round 64 (2026-12-27): Rome's siege tower, all six towns
The town's share of games, depth 2, 1,080 games each way (180 a town; ±3 for each total):

| Town | Without the tower | With it |
|---|---|---|
| England | 38% | 24% |
| The Mongols | 32% | 34% |
| The samurai | 44% | 46% |
| The Vikings | 37% | 37% |
| Carthage | 24% | 15% |
| The Hussites | 88% | 64% |
| **All** | **44%** | **37%** |

The tower is worth 7 points to Rome (±4), most of it against the Hussites, England and Carthage. It let its bridge down 1,515 times in 1,080 games' worth of sieges, so it is used.
It stays as Rome's engine. The Hussite town falls to Rome only when Rome brings much more or brings the tower.

### Round 65 (2026-12-27): an attacker that waits for its friends
After playtest 22 the hill's attacker was made to stay out of bowshot until enough of its men were up. The attacker's share, depth 2, all 42 pairings, 420 games each (±4.8):

| The attacker | Wins |
|---|---|
| As it was | 49% |
| Waits for half its men, or 40% of the clock | 55% |
| Waits for 70%, or 40% of the clock | 50% |
| Waits for 70%, or 25% of the clock | 52% |

The best is 6 points up, ±6.8: not proved. It stays off until a longer test, or until the plans of `docs/FRAME-tactics.md` do the same work better.

### Playtest 23 (2026-12-27): the author's Mongols lose to Rome at depth 3, open field
Replayed 98 of 98. Rome by rout, 13.5 left of 42 against 19. No notes.
- **Close until ply 80, then one piece decided it.** A Keshig worth 7 took a legionary at g7 and a scorpion shot it on the next move. He was already wounded.
- **Heavy horse traded for foot.** Both lancers (4.5 each) went into the middle of the Roman line for one legionary and one horseman, and each was taken straight back.
- **Rome did little for 40 plies.** It changed men about in its own lines and let the Mongols choose where to fight. The plans are to mend that.

### A computer fault (2026-12-27): the Sergeant's double turn was made blind
At depth 1 the first half of a double turn (the Mongols' tumen, the hill attacker's second man) was scored without looking at what the enemy could do after it. The Mongols won
2% of 118 games at depth 1 and gave their Keshig away in most. The first half is now always looked at together with the second: 57% of 1,000 games. Captain and Marshal looked
further already and play as before, so no balance figure in this file changes (all are at depth 2).

### Round 66 (2026-12-27): where ground helps, and which formation suits which enemy
15,296 quick games (depth 1) with random tiles on random squares and random formations, fitted for what each tile and formation was worth to each army (`src/ground.js`).
- **Formations matter most.** The Vikings' "Champions forward" loses 4 to 34 points against the shield wall, whoever the enemy. England does better with its archers in the
  second line against the samurai (14), the Mongols (9) and the Vikings (8). Rome's "Auxilia in front" loses 8 to 13 against England, the samurai and the Vikings. Carthage's bow at Cannae is
  9 to 10 better against the samurai and Rome. The Mongols do better with the Keshig at the Commander. Each figure is about ±7.
- **Tiles are worth 2 to 5 points each**, most of it no more than its error (±4). The clear ones: woods in front of the wagons cost the Hussites 8; rocks in the enemy's middle suit the
  samurai.

### Round 67 (2026-12-27): plans
Both sides were made to care at random about the fifteen things `src/mind.js` counts, 14,647 quick games. What helped nearly every army: staying out of bowshot, archers keeping
two squares from hand-to-hand men, foot side by side, friends beside the Commander, and closing together only once ahead. That is much what the histories say. What each
army cares about is `src/plans.js`.

**Against the plain computer**, depth 2, open field, every pairing and both seats, so that even is 50%:

| The new mind has | Games | Wins | Drawn |
|---|---|---|---|
| Ground and formation chosen for the enemy | 515 | 59% (±4.3) | 5% |
| Plans | 513 | 57% (±4.3) | 13% |
| Both | 513 | 68% (±4.3) | 12% |
| Both, and it goes in after 12 quiet turns each | 242 | 69% (±6.3) | 11% |
| The same, with changes to the plan for each enemy | 242 | 66% (±6.3) | 10% |

- **Ground and plans both pass** the frame's tests (4 and 5 points), and they add up.
- **Changes to the plan for each enemy are dropped.** They came from too few games for each pairing and won nothing. What a setting knows of its enemy goes into the ground, the
  formation and the timing.
- **More games are drawn** than the plain computer's 3 to 5%. Two careful computers wait for each other. A person who attacks should not see it; watch for it in playtests.

### Round 68 (2026-12-27): the three settings, and the other maps
Every pairing and both seats. "Old" is the computer before rounds 66 and 67, at the same depth 2.

| | Games | Wins | Drawn |
|---|---|---|---|
| Captain against Sergeant, open field, as the page plays them | 672 | 85% (±3.8) | 11% |
| New ground, formation and plans against old, river | 336 | 64% (±5.3) | 17% |
| The same, village | 336 | 60% (±5.3) | 19% |
| Hill: plans only against old | 336 | 50% (±5.3) | 0% |
| Hill: formation only against old | 336 | 51% (±5.3) | 0% |
| Hill: ground only against old | 336 | 49% (±5.3) | 0% |

- **On the hill nothing helped**, so the hill keeps the old computer whole: ground, formation and mind. All of it was learned in the open field. The hill needs lessons of its own.
- **Captain beats Sergeant by more than the 65 to 80% asked for.** The Sergeant is one move of looking ahead behind and strikes at once.
- **Marshal beats Captain 77%** (336 games, ±5.3), inside the 65 to 80% asked for, but 35% of the games are drawn, nearly all at the 150-turn limit.
- **New against old again**, on new games, open field, depth 2: Captain's knowledge 68% (672, ±3.8), 7% drawn; Sergeant's 56% (672, ±3.8), 5% drawn.
- **More draws on every map but the hill.** Two careful computers wait for each other. This is the fault to work on next.
- **Not slower:** 0.45 s a move with the plan against 0.52 without, 24 positions at depth 3.
- `sim/check-siege.js` stopped on a man inside the wall "without a way in". He had walked through a breach made by the Hussite gun, which the check did not count. The check was wrong,
  not the rules; it failed the same way on the last two pushed versions.

### Round 69 (2026-12-27): making careful computers finish
70 of 184 games between two copies of the new computer were drawn. Most were level at every stage: each waited to be 2 points ahead before it struck, so neither did.
The fix: once it strikes it closes harder, and by turn 80 it strikes whatever the score. Deadlines at turns 30 to 60 cut draws as well but won only 40 to 45%.

Depth 2, one side with the fix against the page's computer, then the page's computer against itself in the same games:

| | Games | Wins with the fix | Drawn with it | Drawn without |
|---|---|---|---|---|
| Open field | 1,008 | 48% (±3.1) | 17% | 30% |
| River | 252 | 48% (±6.2) | 34% | 56% |
| Village | 252 | 45% (±6.2) | 25% | 37% |

- **It may cost a little strength:** 47.5% (±2.5) over all 1,512.
- **By army**, against the same games without it (216 each, ±9): Hussites -9, Carthage -8, Vikings -5, Mongols -3, Rome -1, England +3, samurai +3. The Hussites are left out of it: their
  way is to wait in the fort. Carthage may be luck; watch it.
- **The exact version, Hussites left out, on new games:** 45% (672 games, ±3.8) against the page's computer. With both sides pressing, 14% drawn in the open field (252), 24% on the
  river (168) and 21% in the village (168).
- **On, at the author's word (2026-12-27):** "Attack sooner. I don't like a bot that never attacks." It halves the draws and is a few points weaker for it: whoever goes in first at level
  strength tends to lose by it. Captain and Marshal have it with every army. That includes the Hussites, who lose the most by it (29% against 38%, 216 games, ±9): left out, they
  would be the bot that never attacks.

### Playtest 24 (2026-12-27): the author's Rome loses to England at depth 2, open field
Replayed 206 of 206. England by rout, 19 left of 42 against 15. No notes. Which version of the page it was played on is not in the record.
- **A close game lost at the end.** Rome led 25 to 23 as late as ply 168, and lost ten points in the last 38 plies for four of England's.
- **The bows did it.** Seven of Rome's 13 dead were shot, five of them in those last 38 plies, mostly men who had come on alone.
- **The scorpions were empty by ply 47:** six bolts, two billmen dead, one longbowman and one man-at-arms wounded. They did nothing for the next 159 plies.
- **It took 103 turns.** England moved men about and waited to be come at, which is what "attack sooner" is meant to mend.

### Round 70 (2026-12-27): nothing in the tactics notes helps on the hill
4,200 quick games on the hill at depth 2, the page's own hill rules, both sides caring at random about the 15 things in `src/mind.js`. Holder and attacker were read apart, since they
want opposite things. The holder won 48%.

- **Holder: none of the 15 stands clear of the noise** (each ±1.4 points a step).
- **Attacker: one does, keeping formation** (+2.0 ±1.4 a step), and too much of it hurts, so at its best setting it is worth under 1 point. In 30 tries chance alone turns up one or two.
- **When to strike:** an attacker who waits to be 8 points ahead does worse (-4.2 ±3.5). Waiting for 2 or going in at once makes no clear difference.

So the computer stays as it is on the hill, and this part of the tactics plan is closed. The attacker already has a drill of its own there (gather out of bowshot, then go in together), and
the holder's ground is given to it: most of what a plan would teach is already done. The three settings differ on the hill only by how far ahead they look, and the page says so.

### Round 71 (2026-12-27): Assyria, from 4% to an army
Assyria (off the page) against all seven, depth 2, open field, both sides fighting to a plan, tiles and formations at random. Assyria's plan is a guess: what most of the others share.

| Version, each worth 42 | Games | Wins | Charges a game |
|---|---|---|---|
| The first guess (`docs/FRAME-assyria.md`) | 140 | 4% (±2.8) | 1.2 |
| Horse priced 3 and chariot 4, three more levies | 140 | 8% (±4.3) | 1.1 |
| ... and shield-bearers step any way | 140 | 32% (±7.6) | 1.4 |
| ... and archers shoot 4 | 140 | 47% (±8.1) | 1.2 |
| ... and the chariot may take formed foot | 140 | 47% (±8.0) | 1.9 |
| ... and the chariot drives 4 | 140 | 61% (±8.0) | 2.2 |

**The pair failed its first test.** As framed (an archer beside a shield can't be shot) it changed nothing: 47% with it, 47% without (140 each). Against the armies with bows it saved one
archer in three games (1.27 lost against 1.65) and the enemy shot somebody else. That is the Viking wall again. So the shield got a second use: while it stands, the archer goes on shooting with an
enemy right beside him, which no other bow can do. Then, with the chariot back at 5 points and two levies fewer, 420 games each on the same seeds:

| | Wins | ENG | MON | JPN | VIK | ROM | CAR | HUS |
|---|---|---|---|---|---|---|---|---|
| **The whole pair** | **57% (±4.6)** | 62 | 44 | 61 | 60 | 61 | 51 | 57 |
| It only stops arrows | 48% (±4.7) | 45 | 33 | 62 | 45 | 54 | 47 | 52 |
| No pair | 51% (±4.7) | 52 | 38 | 57 | 48 | 59 | 53 | 52 |

Each enemy is 60 games, about ±12.
- **The pair passes on its second use only:** +9 points. Archers stand paired 85% of the time.
- **The chariot passes, just:** 2.2 charges a game against the 2 asked for. It rides on 0.5 times a game; without riding on, 43% (±8.0) against 47%, which is not a clear difference. Watch it.
- **57% is a little strong.** Not trimmed yet: the other armies are being measured again with the new computer, and 50% means little until that is in.

### Round 72 (2026-12-27): all eight armies measured again with the new computer
Captain on both sides as the page plays it (ground, formation, plan, pressing), depth 2, every pairing from both seats, 40 games a pairing, 1,120 games a map. A cell alone is about ±15.
Assyria's games had tiles laid at random, since nobody's ground against it is measured.

Win rate against the other seven, a draw counting half (±5 to 6):

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| Open field | 51 | 40 | 58 | 55 | **65** | 41 | **35** | 54 |
| River | **67** | **33** | 51 | 61 | 49 | 47 | 43 | 50 |
| Village | 60 | **30** | 53 | 59 | 60 | 39 | **38** | 60 |
| Hill, both seats | 54 | 40 | 48 | 48 | 59 | **37** | 52 | 62 |

- **Assyria passes in the open and on the river** (54%, 50%), is a little strong in the village (60%), and **is wrong on the hill**: attacking it wins 80%, holding 45%. Its reinforcements there were never measured,
  only set at 40% for every enemy (mended in round 73).
- **The older armies have come apart.** They were tuned with a computer that fought every army alike. Now that each fights to its own plan, Rome leads in the open and England on the river;
  the Mongols trail on all four maps, the Hussites on all but the hill, and Carthage in the open, the village and on the hill.
- **Worst pairings:** in the open Rome beats Carthage 85% and the Vikings beat the Hussites 88%; on the river the Vikings beat the Hussites 85% and Carthage beats the Mongols 82%.
- **Part of the Hussites' fall was chosen:** pressing the attack cost them 9 points (round 69), and the author wants no bot that never attacks.
- **No standard army is changed by this.** Changes are to be tested and put to the author.

### Round 73 (2026-12-27): Assyria's reinforcements on the hill, pairing by pairing
Assyria's 14 hill pairings had stood at 40% extra for the attacker, a guess: attacking, Assyria won 80% (round 72). Fitted as in round 59, depth 2, the hill's own rules.
Four figures from -40% to +80%, 30 games a cell (1,680 games, seeds 1300000000); then 560 more on new seeds, pooled; then the final figures on 560 new games (seeds 1320000000), 40 a cell (one cell alone about ±15).

| Holder's wins, %, final figures | ENG | MON | JPN | VIK | ROM | CAR | HUS | Mean |
|---|---|---|---|---|---|---|---|---|
| Assyria holds | 42 | 35 | 42 | 48 | 30 | 40 | 48 | 41 ±6 |
| Assyria attacks | 48 | 58 | 65 | 48 | 62 | 62 | 30 | 53 ±6 |

- **Every pairing is between 30 and 65.** Assyria now wins 47% attacking and 41% holding.
- **Attacking, Assyria needs almost nothing** (0 to 15%; the Mongols get men to hold against it). The Hussites are the exception at 80%.
- Holding is a little hard for it. Not chased: single cells move by 15 from set to set.
- The playtest page keeps the old 40% for an Assyrian hill battle already in progress (`dv` 11).

### Round 74 (2026-12-27): strengthening the Mongols, the Hussites and Carthage
Asked for after round 72: the three weak armies first, Rome and England left alone. Captain both sides as the page plays it, depth 2, against all seven others.
New switches in `src/war.js`: `lancerNear`, `flLine`, `gaLine`, `nuRide`. **Standard since 2026-12-27 at the author's word** ("Go ahead"), with `elephantPanic` 1.

**The Mongols** (open, river, village; seeds 1400000000 and 1410000000):

| Version | Wins | Games |
|---|---|---|
| As they are | 34% ±4.3 | 433 |
| **Lancers may also take a man right beside them** (`lancerNear`) | **50% ±4.5** | 431 |
| The same, and heavy horse may ride down wounded men in formation | 58% ±4.4 | 430 |
| Only the riding down | 33% ±11 | 59 |
| Keshig ride 4 again | 42% ±12 | 60 |
| One lancer fewer, four more levy | 36% ±12 | 59 |
| No lancers | 34% ±11 | 58 |

The lancer cost 4.5 points and earned nothing: any man who walked up to him was safe from him. The riding down on top overshoots, and beats Rome 83%.
The small rows were stopped early, once the first row stood clear of them.

**The Hussites**, with the Mongols mended (168 games a row, seeds 1420000000):

| Version | Wins |
|---|---|
| As they are | 34% ±6.0 |
| **Flailmen step 1 along a row or column, as billmen do** (`flLine`) | **52% ±6.7** |
| Wagons shoot 3 | 41% ±6.2 |
| Both | 62% ±6.3 |
| The computer does not press | 45% ±6.0 |

**Carthage** (first 168 games a row, seeds 1430000000; then 294, seeds 1440000000, against the mended Mongols and Hussites):

| Version | First | Second |
|---|---|---|
| As it is | 38% ±7.0 | - |
| Gauls step 1 along a row or column (`gaLine`) | 45% ±7.1 | 41% ±5.4 |
| A wounded elephant runs 1 square, not 3 | 44% ±7.2 | - |
| Numidians ride 4 (`nuRide`) | 37% ±6.9 | - |
| Gauls, and the shorter panic | - | 45% ±5.5 |
| Gauls, and a fourth African at 2.5 points | - | 43% ±5.4 |
| **All three** | - | **50% ±5.6** |

England beats every version of Carthage about three times in four.

### Round 75 (2026-12-27): all eight armies with the three fixes together
As round 72, new games (seeds 1450000000), 896 a map, about ±6 a figure; the last column is all three maps, 672 games an army, ±3.5. Win rate against the other seven:

| | Open field | River | Village | Together | Before (round 72, the same three) |
|---|---|---|---|---|---|
| Rome | 59 | 45 | 60 | 55 | 58 |
| Vikings | 56 | 54 | 53 | 54 | 58 |
| England | 44 | 60 | 56 | 53 | 59 |
| Samurai | 55 | 52 | 54 | 53 | 54 |
| Hussites | 46 | 54 | 50 | 50 | 39 |
| Assyria | 48 | 48 | 52 | 49 | 55 |
| Carthage | 42 | 50 | 39 | 44 | 42 |
| Mongols | 50 | 38 | 37 | 42 | 34 |

- **The spread is halved:** 42 to 55 together, where it was 34 to 59. Rome and England came down without being touched, as hoped.
- **The Hussites are mended.** The Mongols are mended in the open and still weak on the river and in the village.
- **Carthage hardly moved** (42 to 44, inside the error). Round 74's 50% was the best of several versions and so flattered, and the others grew stronger too.

**The hill, fitted again.** The 36 pairings with one of the three armies in them, as in rounds 59 and 73: 1,853 games around the old figures (seeds 1460000000), 990 on new seeds, pooled and
fitted once more, then the final figures on 1,080 new games (seeds 1480000000), 30 a cell (one cell alone about ±18). Holder's wins, %, final figures:

| Holds \ attacks | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| ENG | | 27 | | | | 50 | 30 | |
| MON | 30 | | 57 | 60 | 33 | 67 | 37 | 23 |
| JPN | | 47 | | | | 40 | 37 | |
| VIK | | 47 | | | | 67 | 60 | |
| ROM | | 70 | | | | 40 | 43 | |
| CAR | 53 | 57 | 67 | 67 | 50 | | 30 | 63 |
| HUS | 67 | 37 | 77 | 80 | 50 | 80 | | 53 |
| ASY | | 50 | | | | 33 | 43 | |

- **Even overall:** 50.6% ±3.0. 20 of 36 fall between 35 and 65; the rest run from 23 to 80. The wide cells are not the same from set to set, so they are not chased.
- **The Hussites are now a little strong on the hill:** 63% holding, 60% attacking (210 games each, ±6.6). Against the samurai and Carthage their attackers already have the most men that help (80%).
- The Mongols hold 44% and take 52%; Carthage holds 55% and takes 46%.

### Playtest 25 (2026-12-27): the author's Rome loses the village to the samurai Captain
Replayed 274 of 274. The samurai by rout after 137 turns each, 17 left of 41.5 against 16. Played with rule set 10, so in a page opened before Assyria was added; no notes.
- **Rome led for most of it** and was level at 17 each with four turns to go. It lost its last points one man at a time: a horseman beside a retainer, an auxiliary beside a mounted warrior.
- **The samurai Commander walked c8 to c9 and back** for most of the last forty turns. Put to the same 62 positions, the computer as it was this morning still did it 17 times.
- **Why:** going back where he came from costs a man 50 (round 39), but the Commander was let off, in case he had to dodge. With nothing to win, he was the free move.
- **Mended:** he pays it too. 4 times in the 62 positions, not 17. New against old, Captain both sides: 51.6% ±5 (335 games, all four battlefields, seeds 1520000000), so it costs nothing. A real
  threat outweighs 50 in the search, so he still gets out of the way.

### Round 76 (2026-12-27): the Mongol lancers ride down wounded men in formation
`rideWounded: 'HL'`: the heavy lancers alone may take a wounded man though he stands in formation. In round 74 the lancers and the Keshig together did it and beat Rome 83% of the time.
Mongols against all seven armies, Captain both sides, open field, river and village, 274 games a row, seeds 1490000000.

| | ENG | JPN | VIK | ROM | CAR | HUS | ASY | Open | River | Village | All |
|---|---|---|---|---|---|---|---|---|---|---|---|
| As they are | 36 | 44 | 28 | 55 | 21 | 53 | 32 | 38 | 35 | 42 | 38 ±5.5 |
| Lancers ride down the wounded | 38 | 40 | 41 | 63 | 44 | 71 | 38 | 52 | 42 | 48 | **48 ±5.7** |

- **It works, and no pairing runs away:** 38 to 71, each cell ±15. Draws fall from 9 to 6.
- **It is how they fought:** the arrows open the line, then the lances go in. Off, waiting on the author's yes.

### Round 77 (2026-12-28): the siege, all 56 pairings, with reinforcements
Captain both sides, eight armies, set 12 rules, garrison of 14, ladders held, Rome's tower and the Hussites' gun when they storm. The besieger's men come when he is 10 points down.

| Extra men | Games | Town holds |
|---|---|---|
| None | 448 | 74% |
| 40% of the army | 448 | 39% |
| 80% | 448 | 40% |

- **Past 40% more men change nothing:** the battle is over before they come. So the most any besieger gets is 45%, but for one case.
- **The Hussite town held 88%** whatever was sent (168 games): the wagons sit inside until time runs out. At 110 turns each, not 80, with 80% more men, it held 45% ±13 (56 games). Double
  moves every other turn did less (66% ±13). So a siege of the Hussites lasts 110 turns each.
- **The first figures were too low.** A straight line through the table above gave small numbers, and on 490 new games the town held 68% ±4.4: under about 30% extra the men hardly matter.
- **Refitted on 1,666 games, then played on 560 new ones** (seeds 1560000000), 10 a cell, each cell ±31. Town's wins, %:

| Holds \ storms | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY | All |
|---|---|---|---|---|---|---|---|---|---|
| ENG | | 90 | 40 | 30 | 50 | 50 | 60 | 70 | 56 |
| MON | 40 | | 20 | 20 | 50 | 30 | 40 | 40 | 34 |
| JPN | 60 | 20 | | 20 | 20 | 90 | 20 | 20 | 36 |
| VIK | 60 | 50 | 50 | | 30 | 30 | 60 | 70 | 50 |
| ROM | 90 | 40 | 10 | 50 | | 50 | 40 | 40 | 46 |
| CAR | 40 | 60 | 40 | 50 | 20 | | 10 | 50 | 39 |
| HUS | 90 | 70 | 50 | 10 | 40 | 60 | | 60 | 54 |
| ASY | 40 | 50 | 40 | 10 | 20 | 60 | 40 | | 37 |

- **Even enough to play in testing:** 43.9% ±4.1 together. The Vikings (73%) and Rome (67%) storm best, England (40%) worst.
- After it, 5 points of extra were taken off the besiegers of the four weakest towns (Mongols, samurai, Carthage, Assyria) and off the Vikings and Rome when they storm, England's town apart.
  That last step has not been measured. The figures are `SIEGE_EXTRA` in `src/setup.js`.

### Round 78 (2026-12-28): two tries for Carthage
Carthage against all seven, Captain both sides, open field, river and village, the Mongols as they are, seeds 1530000000.

| | ENG | MON | JPN | VIK | ROM | HUS | ASY | All | Games |
|---|---|---|---|---|---|---|---|---|---|
| As it is | 21 | 64 | 46 | 43 | 39 | 61 | 52 | 47 ±6.8 | 193 |
| Numidians ride down wounded men in formation | 24 | 64 | 52 | 43 | 37 | 61 | 44 | 46 ±6.8 | 193 |
| Slingers reach 5, not 4 | 46 | 75 | 46 | 30 | 50 | 63 | 73 | 55 ±6.8 | 190 |

- **The Numidians' version does nothing.** Dropped.
- **Longer slings may mend the England game**, 21 to 46, by outreaching the longbow. The gain together, 8 points, is inside the error (±9.6), and the Mongols and Assyria would suffer for it (75 and 73).
  Not proven; to be played again on new games beside round 76's Mongols before anyone decides.

### Round 79 (2026-12-28): after the Mongols' new rule, and Hannibal's battles for the first time
Captain both sides, rule set 13.
- **The hill, the Mongols' 14 pairings** (420 games, three figures each, seeds 1570000000): the holder won 46%. Twelve figures in `HILL_EXTRA` moved, most of them so that fewer men come for the
  Mongols. On 168 new games (seeds 1610000000) the holder won 49.4% ±7.6 and the Mongols 52%. A battle already begun keeps the old ones (`HILL_BEFORE_13`).
- **The siege, the same pairings** (196 games, seeds 1590000000): the town held 51.5% ±7. Left alone.
- **Carthage's slings to 5, again, beside the new Mongols** (273 games each, seeds 1580000000): 55% ±5.7 against 46% ±5.7. Stronger, but not where it was wanted: England 29 against 28, so round 78's 46 was
  luck. Not adopted. Carthage at 46% is inside the band.
- **Hannibal's battles, first rosters** (40 games each, ±15, seeds 1600000000), Carthage's wins: Saguntum 78, Trebia 58, Trasimene 40, Cannae 8, Zama 54. The aim is 50 to 70.
- **Re-cut twice**, Carthage's wins:

| Battle | First, 40 games | Second, 50 games | Now, 60 games (±13) | Rome or the town now |
|---|---|---|---|---|
| Saguntum | 78 | 46 | 63 | 42 points; your reinforcements are 30% of your army (40, then 20 before) |
| Trebia | 58 | | 58 (the first 40, ±15) | 42 points |
| Trasimene | 40 | 50 | 62 | 36 points (42, then 38.5) |
| Cannae | 8 | 31 | 48 | 24 men worth 39 (28 worth 52, then 26 worth 44) |
| Zama | 54 | | 54 (the first 40, ±15) | 42 points |

  Seeds 1620000000 and 1630000000. Cannae is the hardest and a little under the aim of 50, on purpose. All five were lost or won by rout as a rule. Trasimene must be measured again once the lake and the hidden men are in.
- **A point of Rome's army is not worth a point of Carthage's in the open:** at 44 points against 42 Rome won 69%. To remember when the shop sets its prices.

### Playtest 26 (2026-12-28): the author's Assyria beats Carthage at depth 2, open field
Replayed 184 of 184. Assyria by rout, 21 of 42 left against 14. Rule set 12, the author's own layout, no notes.
- **Carthage's computer never came forward.** From the first ply to ply 160 not one of its men stood past its own middle, and on average they drew back: 1.35 rows out at the start, 0.25 at ply 160.
- **It was level for a long time** (39 each at ply 64, 31 to 27 at ply 128) and lost by being shot at while it waited.
- **Why it waited:** it strikes when 2 points ahead, after 24 quiet plies, or at ply 160. The author's bows broke the quiet over and over, and it was never ahead.

### Round 80 (2026-12-28): a computer that also goes in when it falls behind. Not adopted
It strikes when 2 (or 4) points down as well, against the page's Captain; open field, river and village, seeds 1640000000, stopped early:

| Goes in when behind by | Games | Won | Drawn |
|---|---|---|---|
| 2 points | 96 | 39% ±10 | 7% |
| 4 points | 95 | 44% ±10 | 11% |

- **It plays worse,** as in round 69: whoever goes in at a disadvantage loses by it. `behind` stays in `src/mind.js`, off, to be tried again now that the levy can fight what is in front of it (rule set 14).

### Hidden men and the lake (2026-12-28)
`node sim/check-ambush.js`: 12 checks passed; 12 random games, 2,992 plies, nobody in the water, Rome never called the ambush. Trasimene has not been measured since they went in.

### Round 81 (2026-12-28): the levy takes the enemy straight in front (`levyFront`, rule set 14)
Every pairing of the eight armies, open field, Captain both sides, the same seeds (1650000000) with the rule and without it: 448 games each, 112 for each army (±9).

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY | Drawn | Taken by levies, of all taken |
|---|---|---|---|---|---|---|---|---|---|---|
| Diagonals only | 48 | 52 | 50 | 48 | 59 | 44 | 48 | 48 | 6% | 4.7 of 21.0 |
| All three in front | 49 | 55 | 48 | 51 | 55 | 41 | 47 | 50 | 3% | 5.6 of 21.0 |

- **No army moved by more than the error.** Rome came nearer the middle; fewer games are drawn; levies do a fifth more of the killing.
- **Carthage at 41 is the lowest** and the one to watch. It was 44 without the rule, so the rule is not the cause.
- The hill, the siege, the river and the village have not been measured with it.

### Playtest 27 (2026-12-28): the author's England holds the town against Rome at depth 2
Replayed 186 of 186. Held to the end, 80 turns each, England 29 of 42 left against 32.5. Rule set 13. No notes.
- **Not one Roman got inside.** From ply 48 the gate was one blow from breaking; Rome had lost its ram at ply 28, to a sortie by the men-at-arms, and its tower to stones at ply 44.
- **Two or three ladders stood for most of the last 100 plies and one man climbed**, at ply 113; he was cut down at once. After ply 60 Rome changed places nine times.
- **Why:** it looks two moves ahead, sees the first man up cut down, and never sends him. On all 50 of its later turns there was a way in; asked again, today's computer takes it once.
- **Being tested** (`climb` in `src/war.js`, off until measured): going over the wall is worth more the later it is, and places are changed only to bring a fresh man up for a wounded one. From the
  same 50 positions it goes in 9 times at a weight of 150, 20 at 300, 39 at 600.

### Round 82 (2026-12-28): a computer that stops waiting
Playtest 26's Carthage never came forward. Four mends, the open field, all eight armies, 112 games each (±9), seeds 1660000000, rule set 14. Each played the page's Captain, and an opponent made to
stand off and shoot and never go in, as a careful person does.

| | Won against the Captain | Won against the one that stands off | Drawn there | Rows forward at ply 120 |
|---|---|---|---|---|
| As it was | | 38% | 32% | 1.91 |
| **Strikes by turn 40, not 80** | 51% | 35% | 18% | 2.31 |
| Isn't paid to back away | 55% | 33% | 24% | 2.07 |
| Waits 12 quiet plies, not 24, and never calls the attack off | 33% | 42% | 13% | 2.49 |
| Both of the last two | 38% | 26% | 11% | 2.51 |

- **Standard: the deadline at turn 40** (`PRESS_BY` in `src/plans.js`). As strong as it was, and it comes. In round 69 earlier deadlines cost 5 to 10 points; the levy's front attack may be what changed that.
- **Still open: whoever stands off and shoots beats the Captain,** 62 to 65 times in 100. The computer goes in now, but it does not yet go in well.

### Playtest 28 (2026-12-28): the author's Carthage fails to take Saguntum at depth 2
Replayed 186 of 186. The town held for its 80 turns: 19 of 42 left against 37. Rule set 14. The first campaign battle played by the author. No notes.
- **One man short.** Saguntum breaks at 16.8; it had 19. One more shield-man or spearman (2.5 or 3 points) and it was over.
- **The gate fell at ply 11 and nobody held a square inside until ply 153,** but for one elephant that rode in alone at ply 19 and was cut down. For most of 100 plies no man of Carthage's stood next to the wall.
- **The slingers won it, too slowly:** 12 of the town's 23 lost points by shooting, about one man every 12 plies.
- **The position was won.** The Captain, given Carthage at plies 40, 80 and 110 against the Captain in the town, won 18 of 18.
- **Losing on the clock with twice the army left:** the author, asked, "it was fine". It stays. The campaign's text should still say before the first turn that time is on the town's side.

### Round 83 (2026-12-28): a storming computer that goes over the wall
`climb` (playtest 27), all 56 pairings twice, Captain both sides, rule set 14, seeds 1680000000, 112 games each (±9):

| Weight | Town holds | Ended by rout | By the Commander | On the clock |
|---|---|---|---|---|
| 0, as it was | 54% | 57 | 14 | 41 |
| 150 | 51% | 57 | 20 | 35 |
| **300** | 49% | 52 | 25 | 35 |
| 600 | 62% | 58 | 19 | 35 |

- **Standard: 300.** No weaker than before, and from playtest 27's 50 positions it goes in 20 times, not once. At 600 it throws men away.
- **The siege stays even with the levies' new attack** (49%), so the reinforcements are left as they are.
- Between computers somebody always got in, with or without it. Only a person who stands behind his ladders showed the fault.

**Round 82, confirmed on new games** (seeds 1690000000, open field, river and village in turn, 336 games): striking by turn 40 won 47.3% ±5.3 against striking by turn 80 (open 47, river 50, village 44, about ±9 each);
7% drawn. It may cost a point or two. Kept, for the reason in round 69: the author wants a computer that comes.

### Round 84 (2026-12-28): the shop's prices, a first look
Random armies of 42 points against each other, 4,000 quick games (depth 1), seeds 1670000000, about 1,000 an army. What one more of a kind did to the win rate, in points of 100, with the purse the same (so in place of other men):

- **Worth more than they cost:** slingers +5.8 ±1.9, champions +3.7 ±2.3, Assyrian archers +3.6 ±1.6, mounted warriors +2.8 ±1.9, flailmen +2.6 ±1.0, legionaries +2.3 ±1.2.
- **Worth less:** Rome's cavalry -6.4 ±2.1, heavy chariots -5.1 ±2.6, war wagons -4.3 ±1.7, elephants -4.3 ±2.6, the samurai's foot archers -4.2 ±2.3, Viking bowmen -3.2 ±1.7, household knights -3.2 ±2.3.
- **The rest within 3 of nothing.**
- **No price is changed on this.** A computer that looks one move ahead rides horses, chariots and elephants badly. The same games are to be played by the Captain first. The shop stays off the page (add #shop to its address to see it).

### Round 85 (2026-12-28): Hannibal's battles with both ambushes, and the other three maps, rule set 14
Captain both sides, with the turn-40 attack and the climbing besieger.

**Hannibal's battles** (60 games each, ±13, seeds 1700000000), Carthage's wins: Saguntum 73, the Trebia 52, Trasimene 53, Cannae 52, Zama 52. In the aim of 50 to 70, Saguntum a little over, which an
opening battle may be. The ambush was sprung in 119 of 120 games, half of them by ply 47 at the Trebia and ply 38 at Trasimene.

**The maps** (448 games each, 112 an army, ±9, seeds 1710000000). The open field is round 81's, played before the turn-40 attack:

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| Open field | 49 | 55 | 48 | 51 | 55 | 41 | 47 | 50 |
| River | **72** | 50 | 38 | 53 | 39 | 42 | 62 | 45 |
| Village | 58 | 46 | 48 | 58 | 52 | 39 | 51 | 48 |
| The three together (±5) | **60** | 50 | 45 | 54 | 49 | **41** | 53 | 48 |
| Hill, both seats | 53 | 42 | 40 | **68** | 52 | 53 | 58 | **35** |

- **Six of eight armies are inside 45 to 55 over the three maps.** England is too strong, all of it at the river's ford; Carthage is too weak on every one of them.
- **The Mongols are mended** on the river and in the village (38 and 37 in round 75).
- **The hill is even between holder and attacker (52%),** but the Vikings win 68% from either seat, and Assyria 39% holding and 30% attacking. Their reinforcements are to be fitted again.

### Round 86 (2026-12-28): the shop's prices, by the Captain
Round 84's test at depth 2: 2,400 games of random armies of 42 points, seeds 1720000000, 600 an army. The Captain and the quick games agree in direction on every man priced below.
What one more of a kind did, in points of 100, and the price set from both rounds (`PRICE` in `src/shop.js`; half a point for a middling miss, a whole one for a big miss):

| Worth more | One more did | Price | | Worth less | One more did | Price |
|---|---|---|---|---|---|---|
| Champions | +7.5 ±3.2 | 4 to 5 | | Rome's cavalry | -8.7 ±2.9 | 3 to 2 |
| Legionaries | +5.1 ±1.6 | 2.5 to 3 | | Scorpions | -7.0 ±3.3 | 5 to 4 |
| Assyrian archers | +5.1 ±2.2 | 3 to 3.5 | | War wagons | -6.5 ±2.3 | 3 to 2 |
| Slingers | +4.2 ±2.5 | 3 to 3.5 | | Heavy chariots | -6.4 ±3.5 | 5 to 4 |
| Mounted warriors | +4.0 ±2.4 | 4 to 4.5 | | Samurai foot archers | -5.8 ±3.0 | 3 to 2 |
| Crossbowmen | +3.5 ±2.1 | 3 to 3.5 | | Household knights | -4.7 ±3.1 | 3 to 2.5 |
| | | | | Viking bowmen, African spearmen | -4.6 ±2.5 | 3 to 2.5 |

- **Only the shop's prices change.** The rout still counts the old values, so the standard armies and every recorded battle stay as they are. Each standard army costs 40 to 42 at the new prices.
- **Being tested on new games.** Passes when two more of a kind move no army past 55%.

### Round 87 (2026-12-28): the hill fitted again for the Vikings and Assyria
The 26 pairings with either of them, their help cut or raised by 0, .15 and .3 (936 games, seeds 1730000000), read together with round 85's 208:

| Change | Vikings win | Assyria wins |
|---|---|---|
| None | 61% (280 games, ±6) | 36% (280, ±6) |
| .15 against the Vikings, for Assyria | 34% (168, ±8) | 62% (168, ±8) |
| .3 | 18% (168, ±8) | 77% (168, ±8) |

- **.1 of help moves the result about 14 points,** so the changes are small: 23 of 56 pairings move, most by .05 to .15 (`HILL_EXTRA` in `src/setup.js`).
- **Rule set 15.** A battle already under way keeps the numbers it began with.
- **Not yet confirmed.** All 56 pairings are to be played on new games (448, seeds 1760000000), since the fit was made on these.

### Round 88 (2026-12-28): Carthage's mix, England's ford and the second look at prices
Captain both sides, rule set 14, seeds 1740000000 (Carthage and the ford) and 1750000000 (prices).

**Carthage** (168 games a mix over the open field, river and village, ±7.6; all 42 points at the old values). Men: elephants, Numidians, Africans, slingers, Gauls.

| Mix | Wins |
|---|---|
| 2, 3, 3, 3, 5 (standard) | 40% |
| 2, 2, 3, 4, 5 | 47% |
| 2, 3, 2, 4, 5 | 49% |
| 2, 3, 2, 3, 8 | 48% |
| **2, 2, 2, 5, 5** | 62% |

**The ford** (England against each of the others, 168 games each, ±7.6): as it is 72%; one square wider 64%; two woods on each bank 59%, but 17% of those games are drawn, against 8%.

- **Nothing is changed yet.** The best of four tries always looks better than it is. The standard army, 2-3-2-4-5 and 2-2-2-5-5 are being played again on new games (336 each, seeds 1770000000), with the ford as it is, with woods, and with both changes (210 each).
- **A worry the numbers cannot settle:** five slingers is a stand-off army, and the Captain is known to be weak against those (round 82).

**The new prices** (round 86's, 2,400 new games, 600 an army): better, not passed. The mark was two more of a kind moving no army past 55%, so about 2.5 points a man. The furthest out were heavy chariots -4.7 ±3.1,
lancers +4.6 ±3.0, the Keshig -4.5 ±3.9, Numidians -4.1 ±2.6, flailmen +3.4 ±1.3; the worst before was -8.7. At ±3 a man, some will miss that mark by luck alone, so a price moves only where every round agreed.

| | One more did | Price | | | One more did | Price |
|---|---|---|---|---|---|---|
| Flailmen | +2.8 ±0.7 (rounds 84, 86, 88) | 1 to 1.5 | | Numidians | -3.0 ±1.3 (all three) | 3 to 2.5 |
| Lancers | +2.6 ±1.5 (all three) | 4.5 to 5 | | Assyrian horse | -3.1 ±1.5 (all three) | 3 to 2.5 |
| Heavy chariots | -4.7 ±3.1 (at 4) | 4 to 3.5 | | Horse archers | -1.7 ±1.2 (all three) | 3.5 to 3 |
| War wagons | -3.2 ±2.3 (at 2) | 2 to 1.5 | | Hussite horse | -1.7 ±3.5, inside the error | 3 to 2.5 |

- The Hussite horse moves for the army's sake: with dearer flailmen the standard Hussites would cost more than 42.
- Being tested again (2,400 games, seeds 1780000000). The mark for this one, set before it is played: no kind is **clearly** past 2.5 points a man, that is, by more than its own error. That is looser than the old mark, and by it round 86's prices would have passed too.

### Round 89 (2026-12-28): round 87's hill numbers fail on new games
All 56 pairings, 448 new games (112 an army, ±9, seeds 1760000000), holder 53%: ENG 54, MON 54, JPN 51, **VIK 39, ROM 39**, CAR 45, HUS 60, ASY 57.

- **Overshot.** The Vikings went from 68% to 39%, Assyria from 35% to 57%. Each pairing had been fitted by itself on 44 games, which is mostly luck, and only two armies' pairings were looked at. Never on the page.
- **Fitted again, all together:** rounds 85, 87 and 89's 1,832 hill games in one model, where an army's strength on each side is shared by its seven pairings and each pairing may stray a little from that. How far it may stray was
  chosen by games held back from the fit. It puts the old numbers' true spread at 43 (Assyria) to 60 (the Hussites), not 35 to 68.
- **The rest of rule set 15 is as it was.** To be confirmed on 896 new games (seeds 1790000000) before it goes on the page.

### Round 90 (2026-12-28): Carthage's mix and the ford on new games; the prices miss again
Captain both sides, rule set 14, seeds 1770000000. In brackets, round 88's games and these together.

| Carthage (open, river, village; 336 games each, ±5.3) | Wins | | England at the ford (210 games each, ±6.8) | Wins | Drawn |
|---|---|---|---|---|---|
| Standard: 2 elephants, 3 Numidians, 3 Africans, 3 slingers, 5 Gauls | 45% (43 ±4.4) | | As it is | 75% (73 ±5) | 10% |
| **One African fewer, one slinger more** | **53%** (52 ±4.4) | | Woods on both banks | 60% (60 ±5) | 21% |
| A Numidian and an African fewer, two slingers more | 58% (59 ±4.4) | | **One square wider, and the woods** | **56%** | 9% |

- **Carthage, recommended: one slinger for one African.** Five slingers wins too much, and is a stand-off army. The Vikings (35%) and England (21%) still beat the recommended mix. Waits on the author, since it changes a standard
  army; Hannibal's battles, the hill and the siege would be measured again with it.
- **The ford, wider and with woods, brings England near even.** What it does to the other seven armies is not known; all 56 pairings are to be played on it (448 games) before it is put to the author.

**The second set of prices** (2,400 games, seeds 1780000000) misses the mark set before it was played: elephants -7.1 ±3.5. Every other kind is inside it; the next furthest are Assyrian horse -5.1 ±3.1 and mounted warriors +4.0 ±2.9.
Over four rounds at the same price elephants are -2.6 ±1.5, so a good part of that is luck. Elephants 5 to 4.5 and Assyrian horse 2.5 to 2, and one more run (2,400, seeds 1800000000). **That is the last one:** if a kind still misses,
it goes to the author as it is, not to another round of prices.

### Round 91 (2026-12-28): the hill's second refit is even on the whole but not army by army
896 new games (224 an army, ±6.5, seeds 1790000000), holder 50%: ENG **38**, MON 57, JPN 51, VIK 49, ROM 54, CAR **38**, HUS **62**, ASY 51. Foretold: 48 to 54 for all. Not on the page.

- **The fault was in the fit.** It took a step of .1 in the help as worth 11.8 points. Counting only changes inside one pairing it is about 15 (3.6 a point of men). The help had already been set larger where the attacker was weaker, and the
  fit laid part of that on the men themselves.
- **Not a slip in the runs:** the code was the same, and the 32 pairings with the same men coming in this run and an earlier one agree as well as chance allows (chi-squared 29.8). Even the mended fit foretells 49 for England in
  this run, so some of its 38 was luck.
- **Fitted a third time,** from all 2,728 hill games, on the points of men who really come.
- **Two pairings cannot be mended with men:** the Hussites hold against the samurai and against Carthage over 80% of the time at the most help there is.
- **To be confirmed on 896 new games** (seeds 1810000000). The mark, set before they are played: every army between 42 and 58, the holder between 45 and 55.

### Round 92 (2026-12-28): the shop's prices pass; the wider, wooded ford does not
**Prices**, the last run (2,400 games, 600 an army, seeds 1800000000, Captain both sides): no kind is clearly past 2.5 points a man, the mark round 88 set. Furthest out: mounted warriors +4.8 ±3.0, Rome's cavalry -4.5 ±4.0,
heavy chariots -4.1 ±3.0, Assyrian horse -3.9 ±3.3. **The shop is opened.** What it doesn't promise: random armies are not even against each other (Carthage 58%, the Hussites 34%, ±4), because the Hussites' own mix does much of their work.

**The ford one square wider with woods on both banks**, all 56 pairings, 448 games (112 an army, ±9, seeds 1710000000, the same as round 85's):

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| As it is (round 85) | 72 | 50 | 38 | 53 | 39 | 42 | 62 | 45 |
| Wider, with woods | 55 | 48 | 57 | 61 | 57 | 54 | **30** | 39 |

- **Not recommended.** It mends England, Japan, Rome and Carthage and breaks the Hussites. The two halves are to be played apart, 448 games each.

### Round 93 (2026-12-28): the hill's third refit misses its mark by one game, and is used
896 new games (224 an army, ±6.5, seeds 1810000000), holder 46%:

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| Rule set 14 (round 85, 112 games each, ±9) | 53 | 42 | 40 | 68 | 52 | 53 | 58 | 35 |
| **Third refit** | 41.5 | 58 | 46 | 50 | 43 | 49 | 58 | 55 |

- **A miss.** The mark was every army between 42 and 58; England won 93 of 224, one short.
- **Used all the same,** because what it replaces is worse: 35 to 68, against 41.5 to 58. The mark isn't moved, and the hill stays open in the roadmap.
- **No fourth refit yet.** If Carthage's army changes, its fourteen pairings have to be fitted again anyway; England and Rome holding the hill (34 and 35) are to be looked at then. Rome held against the Mongols in 1 game of 16.

### Round 94 (2026-12-28): the wider ford and the woods apart
All 56 pairings each, 448 games a ford (112 an army, ±9, seeds 1710000000):

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY | Spread | Drawn |
|---|---|---|---|---|---|---|---|---|---|---|
| As it is | 72 | 50 | 38 | 53 | 39 | 42 | 62 | 45 | 11 | 7% |
| One square wider | 67 | 45 | 39 | 59 | 48 | 51 | 48 | 44 | 8 | 2% |
| Woods on both banks | 59 | 52 | 46 | 60 | 45 | 53 | 54 | 32 | 9 | 12% |
| Both | 55 | 48 | 57 | 61 | 57 | 54 | 30 | 39 | 10 | 6% |

(Spread: how far the armies lie from 50, in points. Luck alone gives about 5.)

- **The ford is left as it is.** Each change moves the trouble to another army: woods take Assyria to 32, both take the Hussites to 30, and the wider ford leaves England at 67.
- **The wider ford is the one to come back to** if the river is ever changed: no army falls below 39 and fewest games are drawn. It is not clearly better at these counts.
- England at the ford stays a known weak spot, 73% ±5 against the field.

### Round 95 (2026-12-28): Hannibal's battles with the proposed Carthage army
Two Africans and four slingers in place of three and three, waiting on the author. 60 games a battle, ±13, seeds 1700000000 as in round 85, Carthage's wins:

| | Saguntum | The Trebia | Trasimene | Cannae | Zama | All five (±6) |
|---|---|---|---|---|---|---|
| Standard army | 73 | 52 | 53 | 52 | 52 | 57 |
| Proposed | 55 | **78** | 65 | 54 | 60 | 62 |

- **Four of five stay inside 50 to 70.** The Trebia would be too easy and Rome there would need more men.
- Saguntum is harder with fewer spearmen to storm the wall, though 73 to 55 is about at the edge of what luck gives.

### Round 96 (2026-12-28): the new Carthage at the Trebia and in the siege; the hill run stopped
Rule set 16, Captain both sides. **The Trebia** (100 games each, ±10, seeds 1820000000), Carthage's wins against Rome with 2 points more 78%, **3.5 points more 54%**, 5 more 37%. The middle one is used: a legionary and an
auxiliary more. **The siege** (168 games a seat, ±7.5, seeds 1830000000): Carthage holds a town 65% and storms one 45%; its figures are left alone.

**The hill was stopped at 42 of 672 games and will not be fitted by pairing again.** The author, the same day: "I don't want too many expections and special set ups for each army. I want this to eventually be a boardgame." 56 numbers
for the hill and 56 for the siege cannot be printed on a card. See `docs/FRAME-boardgame.md`.

### Round 97 (2026-12-28): the hill with one figure for everybody, worked out and not played
From the fit of rounds 85 to 91 (2,728 games, the old Carthage), not a run of its own. The attacker is given a quarter more men (about 10 points) whoever he is; the holder then wins 49%:
ENG 42, MON 40, JPN 46, **VIK 70**, ROM 57, **CAR 26**, HUS 59, ASY 60.

- One figure is enough to make the two seats even. Six armies stay within 40 to 60; the Vikings and Carthage don't, and no single figure mends them.
- **To be played before it is believed,** with the new Carthage. The siege has not been worked out at all.

### Round 98 (2026-12-28): the hill and the siege with the same rules for every army, played
Rule set 16's armies, quivers, Captain both sides. Every attacker's reinforcements are one more of each kind of man in his army (`attackBonus: 'each'`, 10 to 16 points), in waves. Wins: all, then (holding / attacking).

**The hill**, 60 turns, 448 games, seeds 1860000000. **The holder wins 41% ±5.** Armies ±9:
ENG 40 (33/46), MON 41 (14/69), JPN 43 (41/46), **VIK 66 (46/87)**, ROM 48 (30/66), **CAR 32 (32/32)**, **HUS 62 (80/44)**, **ASY 64 (51/76)**.

**The siege**, 80 turns, ladder climb 300, garrison made up to 14 foot, 168 games an arm (holder ±7, armies ±15), the same seeds:

| The attacker's engine, whoever he is | Holder wins | Armies outside 40 to 60 |
|---|---|---|
| Ram only | 61% | none |
| Ram and tower | **54%** | JPN 69 |
| Ram and tower, two more of each kind | 49% | MON 61, JPN 64, HUS 35 |
| Ram and great gun | 48% | MON 64 |

- **The siege can be the same for everybody.** Ram and tower with one more of each kind is even within its error, and so is the gun. At ±15 an army, one of eight outside the range is what chance would give. The tower is the one to propose: a great gun is out of place for Rome, Carthage, Assyria and the Vikings, and a wooden tower is not (from memory, not checked).
- **The Hussites hold a town 66 to 85% and storm one 4 to 19%, with every engine.** They are even over both seats, but a single siege against them is not.
- **The hill is not there yet.** The attacker is too strong and four armies are out of range.
- **More points is not what separates the armies on the hill.** Carthage attacks with 15 points more and wins 32%; the Vikings with 11 and win 87%. So giving every attacker the same points (`attackBonus: 'points10'`, built this day) may move the two seats toward even, but should not be expected to mend the Vikings or Carthage.
- Neither is on the page. The hill has to be played again with the armoury, once its number of beads is known, since fewer shots will move it.

### Playtest 29 (2026-12-28): the author's Carthage takes Saguntum at depth 2
Replayed 166 of 166. Carthage won by rout at ply 142 of 160, with 19 of 42 left against 14 (the town breaks at 16.8). Rule set 16, the author's own formation, the four slingers of the new army. No notes. Playtest 28 was the same battle lost on the clock.
- **It was close.** Carthage was 2.2 points from its own rout when it won, 9 turns before the town would have been relieved. One battle proves no balance, but this is what a good siege should feel like.
- **What took the town's 28 points:** elephants 10, slingers 9, Gauls 5, African spearmen 3, Numidians 1.
- **The gate fell at ply 11, as before,** and the first man to stay inside came near ply 130. The last assault, three Gauls in line with two ladders and an elephant behind them, took about 20 plies.
- **The town came out through its gate** at ply 50 and had a man outside for 28 plies. It lost 7 points out there and 21 inside, so by points this was not what lost it. By time it did its work: in those 19 moves Carthage shot once and took one man, against 7 shots in the 33 moves before. The author: "it interrupted the momentum of my assault." The sortie stays.
- **Shots: Carthage 10, the town 8.** An armoury of 15 would not have bitten on either side; one of 10 would have been spent by Carthage exactly.

### Round 99 (2026-12-28): the armoury against quivers
One stock of shots an army, a bead a shot, bolt or pilum, no refill beside the Commander. All 56 pairings, the open field, the ford and the village in turn, Captain both sides, 168 games an arm (armies ±15), seeds 1870000000.

| Beads | Turns each | Drawn | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|---|
| Quivers, as now | 95 | 7% | 55 | 46 | 42 | 53 | 51 | 66 | 48 | 34 |
| 10 | 94 | 7% | 38 | 40 | 55 | 55 | **77** | 48 | 42 | 40 |
| 15 | 90 | 1% | 51 | 33 | 40 | 64 | **78** | 61 | **17** | 52 |
| 20 | 89 | 2% | 63 | 30 | 40 | 58 | **80** | 57 | **21** | 47 |

- **Rome is too strong at every number,** so the number is not the fault. A legionary could throw once and can now throw as often as there are beads; a scorpion had 3 bolts and now has all of them.
- **The Hussites fall at 15 and 20.** Bolts are the only shots that hurt a wagon, but that is a guess at the cause and only touches their games with Rome.
- **Shots taken** at 15: England 14, Rome 13, Assyria 11, Carthage and the Hussites 10, Mongols and Vikings 7, samurai 5. England runs dry in 47% of its games, Rome in 42%, the samurai in 2%.
- **Not much shorter,** 90 turns against 95.
- **Next:** Rome alone, with a pilum, a bolt, or both taking two beads (`pilumCost`, `boltCost`). That needs no mark on any man.

### Round 100 (2026-12-28): Rome's pila and bolts
Rome against the other seven, both seats, three maps, 15 beads, Captain both sides, 84 games an arm (±10), seeds 1880000000.

| | Rome wins | Pila a game | Bolts a game | Turns each |
|---|---|---|---|---|
| Quivers, as now | 55% | 5.2 | 3.7 | 105 |
| A bead for everything | **73%** | 8.1 | 5.2 | 97 |
| A pilum takes 2 | 55% | 4.6 | 5.2 | 97 |
| **A bolt takes 2** | **58%** | 7.7 | 3.1 | 95 |
| Both take 2 | 39% | 4.2 | 2.9 | 97 |

- **Either one mends Rome; both together break it.** "Heavy shots cost two" is too much.
- **The bolt is the one taken on to all eight armies.** The two are level within the error. One big machine costing more is easier to remember than a thrown spear costing more than an arrow, and it leaves the legions their volleys.

### Round 101 (2026-12-28): the armoury with all eight armies, a bolt taking two beads
As round 99, new seeds (1890000000), 168 games an arm, armies ±15.

| Beads | Turns each | Drawn | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|---|
| Quivers | 93 | 4% | 72 | 55 | 36 | 51 | 47 | 34 | 59 | 41 |
| 12 | 91 | 4% | 52 | 64 | 36 | 59 | 63 | 52 | **29** | 41 |
| 15 | 92 | 5% | 47 | 47 | 39 | 57 | 60 | 64 | **33** | 50 |

- **Rome is mended** (60 to 63%) and England comes down to even: it runs dry in about 70% of its games.
- **The Hussites' fall is real.** With round 99: 54% on quivers (84 games) against 27% at 15 beads (78 games, ±11), on all three maps. They shoot as often as before (10 a game against 11).
- **They lose their Commander twice as often,** 24% of games against 12%. A guess at the cause: empty wagons and crossbows had to come back beside him to refill, and so guarded him. Being tested, with the computer's care for its Commander (`guard`), which the Hussites' plan leaves out.
- 12 and 15 can't be told apart by balance.
- **It does not shorten battles:** 91 and 92 turns against 93. Round 99's five turns were not there again.

### Round 102 (2026-12-28): why the Hussites fall with beads
The Hussites against the other seven, both seats, three maps, 15 beads, a bolt at two, 84 games an arm (±10), seeds 1900000000. `guard` is how much the computer cares for foot and flails beside its own Commander.

| | HUS wins | Commander lost | Routed | Men beside him |
|---|---|---|---|---|
| Quivers | 44% | 10% | 41% | 3.1 |
| Beads | 35% | 13% | 48% | 3.0 |
| Beads, guard 2 | 45% | 7% | 45% | 3.9 |
| Beads, guard 4 | **49%** | 5% | 41% | 4.3 |

- **The guess of round 101 was wrong.** Refilling did not keep men beside him: 3.1 with quivers, 3.0 without. What does bring them down is not known.
- **The fall is smaller than it looked:** over rounds 99, 101 and 102 together, 49% on quivers (168 games) and 31% on 15 beads (162 games).
- **Guarding him is a good mend all the same,** and it is the computer's play, not a rule. Guard 4 is the best of three tried on the same games, so it is played again on new ones before it is used, with quivers too.

### Round 103 (2026-12-28): the guard does not hold up
As round 102, new seeds (1910000000), 84 games an arm (±10). The Hussites win: quivers 60%, quivers and guard 4 51%, beads 41%, **beads and guard 4 40%**.

- **Guard 4 is dropped.** 49% was the best of three on one set of games. It does lose the Commander less often (5% against 11%) and is routed more.
- **The Hussites' fall is the rule's doing:** over rounds 99 to 103, 53% on quivers (252 games) and 35% on 15 beads (246 games), each ±6.
- Nor are they short of shots: at 20 beads they won 21% (round 99, 42 games). What the one stock changes is that a single well-placed archer can shoot all battle. That would favour armies with few archers over one with nine; a guess, being tested with a stock that goes by the army: two or three beads for each archer.

### Round 104 (2026-12-28): the hill with 15 beads
Rules of round 98 with 15 beads, a bolt at two, 60 turns, 112 games an arm (holder ±9), seeds 1920000000. The holder wins:

| Reinforcements | One of each kind | 10 points | 8 points | 10 points, coming only when 14 are lost |
|---|---|---|---|---|
| | 33% | 35% | 41% | 41% |

All 448 games together, (holding / attacking): ENG 29 (18/39), MON 40 (20/61), JPN 46 (30/62), **VIK 78 (73/82)**, **ROM 69 (52/86)**, CAR 37 (30/43), HUS 43 (45/41), ASY 59 (39/79). Armies ±9.

- **How many men come, and when, hardly matters.** None of the four brings it to even.
- **Next:** the attacker's two moves every third turn, taken away, with and without reinforcements. It was given him when the computer could not attack, and it is one more thing to keep count of at a table.

### Round 105 (2026-12-28): beads by the number of archers
Two or three beads for each archer, and one for each legionary; every shot takes one, a bolt too. All 56 pairings, three maps, 168 games an arm (armies ±15), seeds 1930000000.

| Beads | Turns each | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|
| Three an archer (12 to 27) | 90 | 65 | 33 | 40 | 55 | **76** | 47 | 45 | 35 |
| **Two an archer** (8, 12 or 18) | 91 | 50 | 45 | 55 | 48 | **78** | 45 | **51** | **25** |

- **The Hussites are even again at two,** with 18 beads, and six of the eight stand between 45 and 55. At ±15 that is closer than the armies are proved to be.
- **Rome has too many at 12** (with a bolt at one), and **Assyria too few at 8**: it spent them all in 57% of its games.
- **Next, a number on each army's card:** Mongols, Vikings, Carthage and Rome 8, England, the samurai and Assyria 12, the Hussites 18, and every shot one bead. Rome is also tried at 12 with a bolt at two.

### Round 106 (2026-12-28): the hill without the double move
15 beads, a bolt at two, the seeds of round 104, 112 games an arm (±9). The holder wins:

| | No reinforcements | 10 points | One of each kind |
|---|---|---|---|
| Two moves every third turn | 66% | 35% | 33% |
| One move a turn | not played | 80% | 75% |

- **The double move is worth about 40 points, and cannot simply go.** Without it the attack does not get up the hill: 66 to 69 of 112 games run out the clock.
- **Between the two lies even:** the double move less often, or fewer men with it. Every fourth turn, every fifth, and 5 points of men are being played, with the beads of the card above.

### Round 107 (2026-12-28): a bead number on each army's card
Every shot, bolt and pilum one bead; no refill but at a supply cart. All 56 pairings, three maps, Captain both sides, 336 games, 84 an army (±11), seeds 1940000000. 94 turns each, 5% drawn.

| | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|
| Beads | 12 | 8 | 12 | 8 | 8 | 8 | 18 | 12 |
| Wins | 42 | 44 | 57 | 66 | 53 | 38 | 49 | 47 |
| Shots a game | 11.7 | 6.1 | 6.3 | 5.8 | 8.1 | 7.2 | 11.2 | 10.5 |
| Spent them all | 67% | 25% | 8% | 26% | 80% | 55% | 9% | 41% |

- **Every army but the Vikings (66) and Carthage (38) is within 40 to 60,** and those two are out by less than the error. With round 105, where they had the same 8 beads: Vikings 60, Carthage 40 (126 games each, ±9).
- **No worse than quivers,** where rounds 99 and 101 put England at 64 and Assyria at 38.
- **The bolt needs no price of its own.** Rome at 12 with a bolt at two wins 55% ±11 (84 games, seeds 1950000000): no better than 8 beads and no extra rule.

### Round 108 (2026-12-28): the hill between the two
The card's beads, 60 turns, 112 games an arm (holder ±9), seeds 1960000000. The holder wins: one of each kind and a double move every fourth turn 33%, every fifth 37%; 5 points of men and every third turn 42%.
- **Still the attacker's.** No army figure is worth reading at 28 games, but over the last 10 arms of the hill the Vikings are always between 71 and 85 and Carthage mostly under 45.
- **Next:** one of each kind for both sides, which is one rule less to remember than reinforcements for one; and the siege again with beads.

### Round 109 (2026-12-28): the siege with beads, and a hill where both sides are reinforced
The card's beads (round 107), 112 games an arm (holder ±9), seeds 1970000000.

**The siege of rule set 17 stands with beads:** the town wins 55% (54% with quivers, round 98). 68 turns each.

**The hill,** one of each kind for both sides: the holder wins 68% with a double move every third turn, 73% every fourth, 71% every fifth.
- **The holder's own reinforcements are worth as much as the attacker's:** 66% with none (round 106), 33% with the attacker's only, 68% with both.
- All 336 games (holding / attacking): ENG 38 (55/21), MON 48 (60/36), JPN 49 (81/17), **VIK 80 (95/64)**, ROM 44 (62/26), CAR 38 (62/14), HUS 44 (79/10), ASY 60 (76/43). Armies ±11. Six stand within 40 to 60 or two points of it; the Vikings do not, on any hill tried.
- **Next:** the double move every second turn, with reinforcements for both sides and with none.

### Round 110 (2026-12-28): the hill, two moves every second turn
As round 109, 112 games an arm (holder ±9), seeds 1980000000.

| The attacker moves twice every second turn, and | Holder wins | Run to the clock |
|---|---|---|
| **both sides get one more of each kind** | **52%** | 12 |
| nobody is reinforced | 45% | 1 |

- **Both are even within the error, and the first is the one to take on:** the author wants men arriving on the hill, and it is the same for both sides and all armies. "Every other turn" is also easier to keep than every third.
- **The armies are not even** (±18): VIK 75, ASY 75, HUS 53, ROM 60, MON 46, JPN 42, **CAR 25, ENG 21**.
- **Next:** it is played again on new seeds, and with the armies' own plans, which the computer leaves out on the hill (round 68, under other rules).

### Round 111 (2026-12-28): the even hill again, and with the armies' own plans
The rule of round 110, new seeds (1990000000), 168 games an arm (holder ±7, armies ±15).

- **The seats are even: confirmed.** 52% again, 53% ±6 over both rounds (280 games).
- **The armies' plans do not even the armies out.** With them the holder wins 47%; England 38 for 28, Vikings 64 for 78, but Carthage 23 for 40 and Rome 64 for 45, all inside the error. Left out, as before.
- **The armies over both rounds** (70 games each, ±12), (holding / attacking): **VIK 77 (77/77)**, ASY 63 (63/63), HUS 54 (74/34), JPN 54 (57/51), ROM 51 (60/43), MON 40 (31/49), CAR 34 (37/31), **ENG 26 (23/29)**.
- **What the pair-by-pair figures bought:** on the page's hill of today the armies stand between 41.5 and 58. One rule for all costs that. The Vikings and England are the price, and no change to the reinforcements has moved them. Not on the page; it waits for the author.

### Playtest 30 (2026-12-28): the author's Carthage wins the Trebia at depth 2
Replayed 140 of 140. Won by rout at ply 139: 27 of 42 left against 16.5 of 45.5. Rule set 16, the author's own formation, the stronger Rome. No notes.
- **What took Rome's 29 points:** slingers 11 by shooting, elephants 7.5, Gauls 5, Numidians 3, spearmen 2.5. Rome took 11 of its 15 hand to hand.
- **The author shot 22 times,** 8 of them kills; Rome threw 5 pila. The computer's Carthage shoots 7 to 12 times a game. On round 107's card (8 beads) the author would have been empty after ply 60 of 139, with the battle still level.
- **So a bead number cannot be read off the computer's games alone.** Being played: the Captain against somebody who stands off and shoots, as the author does, with Carthage at 8 and at 12.
- **The ambush did its work at the last:** three men sprung at ply 137, and a Gaul of theirs took the legionary that broke Rome.
- **A fault in the record:** the author's ambush was written down as "Reinforcements for Rome". Mended.

### Round 112 (2026-12-28): beads against somebody who stands off and shoots
The page's Captain against a computer made to stand off, shoot and never go in, as the author partly does. Three maps, both seats, seeds 2000000000 and 2010000000. The one that stands off wins:

| | Quivers | Carthage at 8 beads | Carthage at 12 |
|---|---|---|---|
| Carthage standing off, 56 games an arm (±13) | 67% | 45% | **57%** |
| Any army standing off, 112 games an arm (±9) | 65% | not played | 59% |

- **Carthage's card should say 12.** At 8 its slingers can't carry a battle; at 12 they shoot as often as with quivers (11.8 a game against 11.9). In ordinary play it won 47% and 52% with 12 beads (rounds 105 and 101, 42 games each) against 38 to 45% with 8.
- **Beads do not mend the Captain's weakness.** 59% against 65% is inside the error, and a quarter of those games are drawn either way. That stays on the road map as the computer's to learn.
- The author's 22 shots at the Trebia would have been 12, spent by ply 82 of 139, unless a supply cart was near. Only playing will tell whether that is a better battle.

### Round 113 (2026-12-28): rule set 18 as it was put on the page, 10 beads for every army
Captain both sides, seeds 2020000000 to 2040000000.

**The open field, the ford and the village,** with the 10-bead games of round 99, 448 games, 112 an army (±9): **ROM 78**, CAR 58, VIK 54, JPN 50, MON 40, ASY 40, HUS 39, ENG 38. Rome is empty in 77% of its games, England in 78%. 94 turns each.

**The siege** (140 games, ±8): the town wins 57%. Armies 37 to 64 (±16). It stands.

**The hill** (140 games, ±8): the holder wins 52%. It stands as between the seats. Armies (±16): **VIK 86, ROM 69**, JPN 62, ASY 60, MON 51, CAR 35, **HUS 17, ENG 16**. Worse for the Hussites than with 18 beads (54).

**Hannibal** (56 games a battle, ±13), Carthage's wins, against what it was on quivers: Saguntum 55 (55), **Trebia 5 (54), Trasimene 37 (65), Cannae 17 (54), Zama 25 (60)**.
- **Four of the five campaign battles are broken.** Every one of them is against Rome.
- **Next, at once:** the same with quivers again, to be sure that it is the beads; and at 10 beads with a bolt, or a pilum, taking two.

### Round 114 (2026-12-28): Rome at 10 beads, and what a shot should cost
Captain both sides. Hannibal's battles: 28 games each (±19), seeds 2050000000. Rome against the other seven in ordinary play: 84 games an arm (±10), seeds 2060000000.

| | Trebia | Trasimene | Cannae | Zama | Rome in ordinary play |
|---|---|---|---|---|---|
| Quivers | 53 | 71 | 53 | 71 | 51 to 55 (earlier rounds) |
| 10 beads, all at one (round 113) | 5 | 37 | 17 | 25 | 78 |
| 10 beads, a bolt takes 2 | 7 | 35 | 7 | 17 | 59 |
| **10 beads, a pilum takes 2** | 17 | 64 | 28 | 26 | **54** |

- **It is the beads:** with quivers, in the same code, the campaign stands where it did.
- **The bolt was the wrong fix.** None of the campaign's Roman armies has a scorpion. Round 100 left the two level, and the campaign settles it: the pilum.
- **A pilum at two is not enough for the Trebia, Cannae and Zama.** Those Romans were sized against a Carthage with quivers. They are being played a legionary short, and a legionary and an ally short.
- Not on the page: what a shot costs waits for the author.

### Rounds 115 and 116 (2026-12-28): Hannibal's Romans sized for 10 beads and a pilum at two
Captain both sides, seeds 2070000000 (48 games a battle, ±14) and 2080000000 (56, ±13). Carthage's wins:

| Taken from the Roman army | Trebia | Cannae | Zama |
|---|---|---|---|
| Nothing (round 114, 28 games) | 17 | 28 | 26 |
| 1 legionary | 27 | 22 | **54** |
| 1 legionary, 1 ally | 34 | 27 | 58 |
| 2 legionaries, 1 ally | 36 | **48** | not played |
| 2 legionaries, 3 allies | **50** | 60 | not played |

- **Proposed:** the Trebia 2 legionaries and 3 allies fewer (37.5 points for 45.5), Cannae 2 and 1 (33 for 39), Zama 1 legionary (39.5 for 42), Trasimene as it is (64% of 28 games).
- Picked from the same games they are quoted from, so the true figures will be a little less even. Waits for the author, with the pilum at two.

### Round 117 (2026-12-29): rule set 19, on new games
A pilum takes 2 beads; Rome smaller at the Trebia and Zama; Cannae whole at the author's word ("keep that tough"). Captain both sides, seeds 2090000000 and 2100000000, a new runner
(the old one was lost with its machine; it plays the page's rules and gives Cannae the 28% that round 114 did). Carthage's wins in the battles, Rome's in ordinary play:

| Trebia | Trasimene | Cannae | Zama | Rome, field, ford and village | Rome, the hill | Rome, the siege |
|---|---|---|---|---|---|---|
| **62** (84 games, ±10) | **62** (56, ±13) | **29** (56, ±12) | **43** (84, ±11) | **44** (84, ±11) | 62 (56, ±13) | 59 (56, ±13) |

- **It holds up.** With the games of rounds 114 to 116: the Trebia 57% of 140, Zama 47% of 132, Rome 49% of 168 (±8 or 9).
- **Cannae is the hardest by a distance, as it is meant to be,** then Zama. The other three are 55 to 62.
- Saguntum has no pila in it and was not played again (55%, round 113).
- Battles are no shorter: 76 to 98 turns each off the hill and the siege.

### Playtest 31 (2026-12-28): the author's Carthage wins Trasimene at depth 2
Replayed 122 of 122. Won by rout at ply 122, 21 of 42 left against 14 of 36. Rule set 19. No notes.
- **What took Rome's 22 points:** slingers 10 by shooting, Gauls 7.5, elephants 4.5. The author shot 9 times and had 1 bead left. Rome took 21, all hand to hand.
- **The computer never threw a pilum.** It could have on 6 of its turns (plies 27 to 41) and ended with all 10 beads.
- **From ply 72 to 121 nobody took anything.** Rome's three horsemen rode about for 50 plies, 4 points behind and 3 from its rout, and then walked into reach one at a time. It neither struck nor held. This is the computer's worst habit left, and it makes battles long as well as poor.

### Round 118 (2026-12-29): one hill for every army that the armies are level on
Ten changes, each the same for everybody, on the hill of rule set 19, Captain both sides. 56 pairings; "spread" is how far the armies stand from 50 on average (about 9 is luck at 168 games, 6 at 398).

| | Games | Holder wins | Spread | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The hill as it is | 168 | 50% | 17 | 36 | 45 | 60 | **86** | 62 | 40 | **26** | 45 |
| Two supply carts a side | 168 | 74% | 15 | 55 | 19 | 45 | 69 | 57 | 36 | 55 | 64 |
| 20 beads | 168 | 60% | 19 | 48 | 24 | 31 | 74 | 67 | 31 | 52 | 74 |
| No ditch | 168 | 39% | 18 | 14 | 67 | 45 | 64 | 50 | 64 | 29 | 67 |
| Ditch at e4 and f4 only | 168 | 39% | 15 | 26 | 69 | 48 | 64 | 48 | 55 | 29 | 62 |
| **One cart a side (b4, i7), ditch e4 and f4** | **398** | **56% ±5** | **9** | **31** | 53 | 55 | 51 | 42 | 58 | 50 | 60 |
| One cart a side, ditch d4 to g4 | 393 | 55% ±5 | 10 | 43 | 45 | 51 | 64 | 41 | 43 | 43 | 69 |

Seeds 2110000000, 2120000000 and, for the last two, 2130000000 as well (281 and 277 of their games: 54% and 57%). Armies in the last two rows ±10.
- **Two faults, two mends.** Carts bring back the armies that live by shooting. The ditch stopped horses and nobody else, which is what made the Vikings.
- **England still holds well (50) and storms badly (12).**
- Five other arms (carts at mid board; two carts with the ditch cut four ways) were worse. The one-cart, two-square hill is on the page since rule set 20 (the author: "yes"); built in, it replays the measured games exactly.

### Playtest 32 (2026-12-28): the author's Carthage loses Cannae at depth 2
Replayed 139 of 139. Rome won by rout, 16.5 of 39 left against 16 of 42: half a point from going the other way. Rule set 19, the author's own formation.
The author: "Cannae did not play historically. Each campaign battle should be played historically by the bots."
- **The record agrees, and it can be counted.** Rome's foot took 13 single steps forward and 14 back, and changed places 10 times. The great column went round in circles while Carthage came to it.

### Round 119 (2026-12-29): standing orders for the enemy in Hannibal's battles
`src/orders.js`. Captain both sides, Carthage without orders. Seeds 2140000000 (24 games) and 2150000000 (56).

| | Carthage wins, without orders (24 games) | With | Steps back, a battle | Places changed | Rows forward at ply 70 | Plies |
|---|---|---|---|---|---|---|
| Trebia | 50 | **57 ±11** (80) | 7.4 to 1.9 | 9.4 to 1.2 | 1.7 to 3.3 | 151 to 105 |
| Trasimene | 50 | **68 ±10** (80) | 8.0 to 4.4 | 9.1 to 0.7 | 1.8 to 2.2 | 135 to 131 |
| Cannae | 25 | **31 ±10** (80) | 14.3 to 1.1 | 12.3 to 0.2 | 1.2 to 3.4 | 187 to 135 |
| Zama | 33 | **60 ±11** (80) | 7.0 to 1.1 | 9.0 to 0.8 | 1.7 to 3.0 | 166 to 122 |

- **The enemy does what it came to do, and Cannae is as hard as it was** (29% in round 117). At Cannae and Trasimene the orders stand in place of the general plan; at the other two they are added to it. Each was the better of the two tried.
- **Zama has become too easy.** With the legionary taken away in rule set 19 given back, Carthage wins 46% ±13 (56 games, seed 2160000000). Accepted, and on the page since rule set 20.
- **Battles are shorter:** by a quarter to a third at the Trebia, Cannae and Zama. An enemy that comes on is the best cure for length found so far.
- Saguntum has no orders: its town already mans the wall and sallies, as Livy has it doing.
- Nothing outside the campaign has changed: eight ordinary games replay to the byte.

### Round 120 (2026-12-29): the computer throws its pila
The author: "teach the computer to throw its pila." In playtests 31 and 32 it could have thrown on 29 of its turns and threw once.

**Why.** Its plan scores a move by how it rearranges its own men. A throw moves nobody, so it earned nothing, was sometimes marked down, and lost to shuffling. On five turns at Cannae the search had the throw level or better.

**What didn't work: a bonus for every throw.** 56 games a battle, seed 2190000000; ordinary battles 168, seed 2180000000. Captain both sides.

| Bonus, hundredths of a point | Cannae: Carthage wins | Zama: Carthage wins | Ordinary: Rome wins |
|---|---|---|---|
| None | 18% ±10 | 59 ±13 | 54 ±8 |
| 50 | 30 | 46 | 44 (-10 ±8 on the same games) |
| 100 | 36 | 54 | 50 (-4 ±8) |
| 200 | **46** | 68 | not run |
| 100, only at a wounded man | 25 | 48 | not run |
| **Up to 100 from turn 30, by the beads left** | **21 ±11** | **62 ±13** | **54 (0 ±5)** |

- **A first throw only wounds**, and the turn is often better spent taking somebody. In ordinary battles it also takes two beads from the scorpions.
- **What is on the page:** the plan never marks a throw down, and beads kept past turn 30 are worth throwing, unless a scorpion is left to use them. At the Trebia and Trasimene it changes nothing either (43 v 41, 80 v 77; 56 games each).
- **On the author's own Cannae positions** (23 chances) it throws on 8, against 1 before orders and 4 with them. On Trasimene's six, none: there it had a capture or a better move by its own reckoning.
- Zama with the legionary back is 53% ±9 over this round's 56 games and round 119's (46 was the low end of luck). Cannae is 26% ±8 over 136 games with orders and before this rule.

### Playtest 33 (2026-12-28): the author's Carthage wins Zama at depth 2
Replayed 96 of 96. Rule set 20. Carthage by rout, 20 of 42 left against 14.5 of 42; 21 each at ply 80. No notes.
- **Rome fought to its orders:** 15 single steps forward, 1 back, no places changed, and every bead thrown.
- **The slings did the damage:** 10.5 points, a third of what Rome lost, mostly at men standing or walking up in the middle. Standing off and shooting is still what beats the Captain.

### Round 121 (2026-12-29): Trasimene harder for Carthage
The author: "make Trasimene harder for Carthage." Captain both sides, seeds 2210000000 (56 games) and 2220000000 (100).

| Rome | Points | Carthage wins |
|---|---|---|
| As it was | 36 | 71% ±12 (56) |
| As it was, given its general plan back once the woods empty | 36 | 73% ±12 (56) |
| **One more legionary** | **38.5** | **56% ±8 (156)** |
| Two more | 41 | 36% ±13 (56) |

- **One more it is, rule set 21.** Two would crowd Cannae, which is meant to be the hardest. Thinking better did nothing: once the ambush lands it is short of men, not of wits.

### Round 122 (2026-12-29): shorter battles, by a computer that keeps marching
All eight armies, the open field, the ford and the village, Captain both sides unless said. Marching: every foot soldier's step forward is worth a fifth of a point more to the computer (`20`), or two fifths (`40`). Seeds 2170000000 and 2200000000.

| | Games | Turns each | Draws | Spread between armies | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| As it is | 448 | 90 | 4% | 9 | 45 | 54 | 48 | 69 | 49 | 44 | 38 | 53 |
| Both march, 20 | 448 | 77 | 1% | 13 | **27** | 58 | 56 | 71 | 49 | 50 | 36 | 54 |
| **Both march, 20, but England stands** | 280 | **78** | 1% | 10 | 36 | 55 | 52 | 69 | 52 | 49 | 34 | 52 |
| Both march, 40 | 168 | 68 | 1% | 18 | 25 | 71 | 51 | 76 | 48 | 60 | 26 | 43 |
| An army breaks at half its value | 168 | 80 | 2% | 9 | 46 | 43 | 48 | 63 | 57 | 55 | 33 | 55 |

- **It plays as well as it did:** marching against today's computer it wins 50% ±5 (448 games).
- **Against one that stands off, shoots and never goes in** (167 games each, seed 2230000000): as it is 48% ±8, 20% drawn, 107 turns; marching 50% ±8, 11% drawn, 95 turns.
- **Standing off no longer beats the Captain.** It won 62 to 65 in 100 on quivers (round 82) and 59 at 12 beads (round 112). Ten beads run out.
- **Recommended:** march at 20, England standing on its archers. No rule changes. Waits for the author.

### Playtest 34 (2026-12-29): the author's England storms the town, Rome holding (depth 2)
Replayed 176 of 176, rule set 20. England by rout, 22 of 42 left against 16.5. No notes.
- **The gate was open from ply 21 and Rome never stood a man in it.**
- **Three legionaries went out through it after single men** (plies 54, 92 and 112 among four trips over the wall's line) and 24 of Rome's 45 quiet single moves were sideways. Swords took 17 points for Rome, but one at a time and in the open.
- **The way in was the far corner:** a ladder at a4 at ply 95, and three men up it and down behind the wall while the Consul walked to j1.
- **For the computer to learn:** fill a broken gate, and turn the line toward the side that is being climbed.

### Playtest 35 (2026-12-29): the author's Hussites hold the town against Assyria, Marshal (depth 3)
Replayed 186 of 186, rule set 21. Held to the clock, 19 of 42 left against 18. The first record against the Marshal. No notes.
- **Flailmen won it:** 25 of the 38 points Assyria lost, in blows and stones. The crossbows took 7.
- **Assyria could have won it at the end and rode in circles.** The gate was open from ply 42. From ply 100 its horse made 31 quiet moves and its foot 4, and nobody went in.

### Round 123 (2026-12-29): manners in a siege
From playtests 34 and 35. The siege on the page, all pairings, Captain both sides. The town holds:

| | Same 56 games (seed 2250000000) |
|---|---|
| As it was | 57% ±13 |
| A man steps into a broken gate | 52 (-5 ±12) |
| The line turns to whichever way in is most crowded | 45 (-12 ±16) |
| The line turns only once somebody is inside | 45 (-12 ±15) |
| Nobody leaves the wall | 52 (-5 ±12) |
| Nobody goes out past the wall | 55 (-2 ±13) |
| No places changed but to relieve a wounded man | 55 (-2 ±6) |
| The besieger's horse make for an open gate in the last 40% of the clock | 57 (0 ±9) |

- **Filling the gate and turning to the climbers look right and don't help:** a man in the gateway stands where most of them can reach him, and a line that turns leaves the rest of the wall empty.
- **On the page: the last three together.** 51% ±9 against 51% ±9 on 112 new games (seed 2270000000). They win nothing; they stop three things that looked foolish.
- The author's own win over an empty gate is still open: the computer defends no better than it did, only more sensibly.

### Round 124 (2026-12-29): Hannibal's campaign as one road
The Captain leads Carthage through all five battles by the page's rules, buying back the fallen first and marching on when beaten. 80 campaigns a row (`sim/road.js`, seeds 2260000, 2270000 and 2280000).

| Pay for a win | Biggest army | Beaten, made up to | Saguntum | Trebia | Trasimene | Cannae | Zama | Battles won, of five: 0 / 1 / 2 / 3 / 4 / 5 |
|---|---|---|---|---|---|---|---|---|
| 10, to 18 for a clean one | 54 | 32 | 56% | 58 | 54 | 40 | 46 | **20** / 14 / 5 / 11 / 4 / **26** |
| 6, to 10 | 48 | 38 | 65 | 44 | 44 | 21 | 35 | 6 / 16 / 29 / 23 / 6 / 0 |
| **8, to 12** | **48** | **38** | **64** | **52** | **41** | **34** | **32** | 6 / 13 / 32 / 17 / 9 / 3 |

Each figure ±11.
- **The first plan snowballed.** With more than 44 points of men Carthage won the Trebia 90 in 100, with under 36 it won 18. The first battle decided the rest.
- **On the page: the last row.** A win leaves about 23 of 42 points and pays 10, which buys back most of what fell. The army reaches Zama at 39.5 on average.
- Each battle can be fought again as often as you like, so a person will do better than this.

### Round 125 (2026-12-29): the veteran
A gold ring on a man who has come through the last two battles. The first shot or blow takes the ring and nothing else, and whoever struck the blow stays where he was. Captain both sides, Carthage's usual army.

**In single battles** (Trasimene, Cannae and Zama together, seed 2300000000; Carthage without a ring wins 47%, 53 games). This run was stopped early, once three rings were plainly too many:

| | Carthage wins | Against no ring, same games |
|---|---|---|
| African spearman | 66% (53 games) | +19 ±14 |
| Elephant | 64 (53) | +15 ±17 |
| Gaul | 58 (53) | +11 ±16 |
| Numidian | 57 (53) | +9 ±12 |
| Slinger | 48 (52) | 0 ±14 |
| Any one of them, averaged over the five | | +9 ±10 (57 battles) |
| Three rings: elephant, Numidian, African | **83** (52) | **+35 ±16** |
| Three rings that stop only a shot | 49 (146) | -4 ±15 |
| Three rings that don't save him, but whoever cuts him down is wounded | 51 (159) | -9 ±16 |

**Over whole campaigns** (100 each way, seed 2290000, the ring on the dearest kind that may have it):

| | Trasimene | Cannae | Zama | The three together | Battles won, of five: 0 / 1 / 2 / 3 / 4 / 5 |
|---|---|---|---|---|---|
| No ring | 52% | 35 | 41 | 43 ±6 | 4 / 20 / 30 / 30 / 8 / 8 |
| One ring | 62 | 33 | 47 | 47 ±6 | 4 / 17 / 33 / 19 / 19 / 8 |

Each battle's figure ±10.
- **On the page: one ring in the army.** Three won too much, and the two softer rings did nothing that could be measured.
- **One ring is worth something small, and these runs can't say exactly what.** The slinger looks the poorest choice and the African spearman the best, but the errors overlap.
- Cannae stays as hard as it was, as the author wants it.
- The build now fails if a 3D file doesn't parse. One didn't during this work, and the page had gone to the flat board without a word.

### Round 126 (2026-12-29): Žižka's five battles
Five enemies from our own troops, repainted, each with orders from what that army did (`src/orders.js`). Captain both sides, the Hussites' usual army.

| Battle | Enemy, points | First try, 24 games | As it is on the page, seed 2340000000 |
|---|---|---|---|
| Sudoměř | The Iron Lords, 45 | 100% at 39 points | 74% ±11 (60 games) |
| Vítkov Hill | The crusaders, 59 | 96% at 44 | 73 ±11 (60) |
| Kutná Hora | King Sigismund's army, 49.5 | 50% | 49 ±13 (59) |
| Německý Brod | The town, 23 | 0% at 42 | 48 ±13 (60) |
| Malešov | The Praguers, 60 | 92% at 43 | 78 ±10 (60) |

**Whole campaigns, 80 (seed 2350000):** won 84, 70, 61, 51 and 72% in order, each ±8 to 11. Battles won of five: none 0, one 4, two 16, three 24, four 17, five 19.
- Sudoměř is too easy even for a first battle, Vítkov and Malešov are at the top of the 50 to 70% mark or just over it. They stay for now: Vítkov and Malešov are hills, and the hill is being changed (round 127).
- The wagons are at their best standing still, so the battles where Žižka is attacked are the ones he wins, as it was.

### Round 127 (2026-12-29): what is the point of a hill?
The author: "What's the point of a hill with only 2 ditches??" He was right: height gave a longer shot and nothing else. Two rules, the same for everybody, off until he says yes:
- **The slope (`hillStop`):** going up onto a hill ends the move, and horse, chariots and elephants take a man on it from below only from the next square.
- **High ground (`hillGuard`):** the first blow from below only wounds, and whoever struck stays where he was.

Captain both sides, all 56 pairings three times, seed 2370000000. "Spread" is how far the armies stand from 50 on average; about 9 is luck at this many games.

| 168 games each | Holder wins | Spread | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|---|
| As it is (ditch e4, f4) | 55% ±8 | 14 | 31 | 62 | 43 | 67 | 31 | 60 | 40 | 67 |
| **The slope, ditch e4, f4** | 64 ±7 | **7** | 33 | 43 | 48 | 62 | 48 | 52 | 52 | 62 |
| High ground, no ditch | 37 ±7 | 7 | 21 | 55 | 62 | 52 | 52 | 50 | 52 | 55 |
| Both, no ditch | 37 ±7 | 8 | 29 | 52 | 64 | 60 | 45 | 45 | 48 | 57 |
| **The slope, no ditch at all** | 55 ±8 | 10 | 26 | 48 | 62 | 62 | 43 | 43 | 62 | 55 |
| The slope, ditch along six files (c4 to h4) | 62 ±7 | 15 | 55 | 33 | 50 | 86 | 43 | 26 | 38 | 69 |

- The slope does what was wanted. High ground does not help the holder: he wins less, not more.
- A long ditch pulls the armies apart: Carthage 26, the Vikings 86. It is out.
- **Recommended: the slope, and no ditch.** The holder wins as often as now (55%), the armies stand no further apart than luck allows, and the ditch goes: one rule about the ground in place of two odd squares. The slope with the two-square ditch reads 7 on spread against 10, which these runs can't tell apart, and tips the battle to the holder. Each army's own figure is on 21 games, ±20.
- England holds a hill badly under every version but the long ditch. That is a fault of its own and still open. (Round 135: it was storming that was bad, not holding. Mended.)
- The author: "Yes, make the slope rule standard and re-measure the hills". It is rule set 22 (round 129). High ground (`hillGuard`) is taken out of the code.

### Round 128 (2026-12-29): Edward III's five battles
Five enemies from our own troops, repainted: the Scots are the Vikings' free farmers with knights on foot, the French are England's own figures in the King of France's blue and gold. Captain both sides, England's usual army.

| Battle | Enemy, points | First try, 24 games | As it is on the page, seed 2430000000, 60 games |
|---|---|---|---|
| Halidon Hill | The Scots, 55 | 92% at 44 | 55% ±13 |
| Caen | The town, 32 | 75% at 24 | 63 ±12 |
| Blanchetaque | Godemar du Fay's men, 47 | 58% | 62 ±12 |
| Crécy | The King of France's army, 67 | 92% at 61 | 67 ±12 |
| Calais | Geoffroi de Charny's men, 47 | 38% at 59 | 63 ±12 |

**Whole campaigns, 36 (seed 2440000):** won 53, 56, 72, 72 and 61% in order, each ±16. Battles won of five: none 1, one 3, two 6, three 9, four 14, five 3.
- The two hills were easy because the enemy was driven so hard he came up in ones and twos. Asked for less haste (`drive` 12 to 25, not 30 to 45) he comes in a body, and that did more than extra men.
- The last battle is not the hardest one. Halidon and Caen are.

### Round 129 (2026-12-29): the slope is standard, and the campaign's hills again
Rule set 22: `hillStop` in `V04`, no ditch. It holds on every hill, the tiles of the open field too. A battle saved under set 21 keeps its ditch. `sim/check-hill.js` holds the rule.

**The campaign's four hills**, Captain both sides, the usual army, 60 games each, seed 2450000000:

| | Before (rounds 126, 128) | On the slope |
|---|---|---|
| Halidon Hill | 55% ±13 | 57% ±13 |
| Crécy | 67 ±12 | 63 ±12 |
| Vítkov | 73 ±11 | 75 ±11 |
| Malešov | 78 ±10 | 82 ±10 |

None has moved by more than luck. Edward's two are inside the 50 to 70% mark, Žižka's two are not.

**The open field**, the same games with the slope and without (seed 2460000000, every pairing in turn, stopped at 70 pairs of the 224 asked for because it was plain): 67 of 70 had the same winner and 66 ran the same length. A hill of one square is seldom ridden over.

**Making Žižka's easy ones harder** (tried, not on the page):

| | Men added | Hussites win |
|---|---|---|
| Sudoměř, asked for less haste (`drive` 12, with the general plan) | none | 83% ±15 (24 games) |
| Sudoměř, the same | 2 knights on foot | **57 ±13** (60) |
| Vítkov, the same | 1 knight, 2 on foot, 1 foot | 57 ±18 (28), then 76 ±14 (38) on new games |
| Vítkov, the board full at 30 | 3 knights, 2 on foot, 1 crossbow fewer | 70 ±12 (56) |
| Malešov, the same | 1 knight, 2 levy, 1 crossbow | 57 ±18 (28), then 71 ±14 (41) |
| Malešov | 3 knights | 75 ±12 (55) |

- Two men on foot put Sudoměř right. Recommended.
- Vítkov and Malešov hardly answer to more men, and there is no room for more. Recommended: leave them. Both were one-sided in history too.
- The first 28 games said both were mended and new games said not. Nothing is settled on 28 games.
- The hill is ochre now, with a stony lip: from the holder's side its front edge could not be seen, and that edge has become a rule.

### Round 130 (2026-12-29): Yoshitsune's five battles, and Sudoměř
The author: "Yes and go ahead". Sudoměř has two more knights on foot and comes in a body. Two sets of 60 games read 57 and 43%, so **50% ±9** (120); it was 84.

Yoshitsune's enemies are our own samurai with other lacing. Captain both sides, the samurai's usual army.

| Battle | Enemy, points | Alone, with a whole army | On the campaign, 48 of them, seed 2580000, ±14 |
|---|---|---|---|
| Uji | Yoshinaka's men, 44.5 | 57% ±14 (48 games) | 50% |
| Awazu | Yoshinaka's last men, 35 | 82 ±10 (60) | 54 |
| Ichi-no-Tani | The Taira, 45 | 55 ±13 (60) | 62 |
| Yashima | The Taira, 40.5 | 72 ±11 (60) | 42, with one archer more than now |
| Koromogawa | Yasuhira's men, 45.5 | 72 ±11 (60) | 56 |

Battles won of five: none 2, one 14, two 3, three 13, four 12, five 4.
- **Fitted to the campaign and not to the single battle.** The first fit had every battle at 55 to 60% alone, and 36 campaigns then won 53, 33, 53, 33 and 33%. The samurai are few and dear: they come out of a win with about 20 points and reach the next battle at 39 of 41.5. Three battles lost a few men for it, so from the scenario list they are easy.
- Yashima lost its archer after the campaigns were run, and has not been run on the road since.
- **Hidden men in a siege** needed no new rule. Two riders behind the wall were worth a great deal: 95% (20 games) against 34.5 points, about even against 45.
- **A fault found on the way:** men in hiding were counted as lost, so the besieger's reinforcements came 8 points early. Mended (`reinforceTurn`), and held by `sim/check-ambush.js`. No earlier battle had both.

### Round 131 (2026-12-30): Subutai's five battles
The author: "While I play a campaign, start on Subutai's". Fitted to whole campaigns from the start, after round 130. Captain both sides, the Mongols' usual army, 48 campaigns, seed 2640000, ±14.

| Battle | Enemy, points | Won |
|---|---|---|
| Kalka | The Rus and the Cumans, 49.5 | 54% |
| Sanfeng | The Jin, 37 | 50 |
| Vladimir | The Rus, 40 | 60 |
| Kiev | The Rus, 43 | 60 |
| Mohi | The King of Hungary, 50.5; two horse archers hidden behind him | 67 |

Battles won of five: none 3, one 8, two 7, three 11, four 10, five 9.
- **The runs jump about.** Kalka read 72 and then 82% on two runs of 40 with nothing changed, Mohi 60 and 88. Kalka and Mohi were each given one man more after that, and Sanfeng was changed twice. Kiev was never touched after its first whole run: 55, 70, 60, so 62% ±8 over 128.
- **Winning feeds itself more than for the samurai.** The Mongols come out of a win with 23 to 28 points and can reach the last battles stronger than they set out: with over 44 points Mohi was won 16 times in 18.
- Not measured one at a time with a whole army, so from the scenario list they may be easier or harder than this.

### Round 132 (2026-12-30): Trajan's five battles
The author: "start on Trajan's campaign". Captain both sides, Rome's usual army, 48 whole campaigns, seed 2750000, ±14.

| Battle | Enemy, points | Won |
|---|---|---|
| Tapae | The Dacians, 40 | 48% |
| Adamclisi | The Dacians and the Roxolani, 44 | 46 (48% ±8 over all 152 games, never changed) |
| Sarmizegetusa | Dacians on the wall, 49 | 56 (51 ±9 over 128 since it was last changed) |
| The Tigris | Riders and spearmen, 44.5 | 52 (55 ±9 over the same 128) |
| Hatra | Spearmen, riders, slingers, townsmen, 51 | 58 |

Battles won of five: none 1, one 6, two 14, three 18, four 8, five 1. **The hardest campaign to win outright so far:** Subutai's gave nine clean sweeps in 48, this one gave one.
- **Shooters can't hold a wall against Rome.** Hatra with six slingers and five spearmen fell 88% (32 games) and 79% (48) of the time at 50 points. Whose plan the computer borrowed made no difference (16 games, the same results). With three slingers, seven spearmen and four riders it fell 35% ±21 (20 games). It has six spearmen now. The roof of shields stops every shot, as it should.
- Not measured one at a time from the scenario list.

### Round 133 (2026-12-30): Sennacherib's five battles
The author: "Finish the campaigns." Captain both sides, Assyria's usual army, 48 whole campaigns, seed 2830000, ±14.

| Battle | Enemy, points | Won |
|---|---|---|
| Kish | Babylon and Elam, 45 | 62% (58 ±9 over 128 games since it was last changed) |
| Lachish | Judah on the wall, 43 | 54 (58 ±10 over 96) |
| The Diyala | Elam, 45 | 65 (62 ±10 over 96) |
| Halule | Babylon and all its friends, 49 | 40 |
| Babylon | Babylon on the wall, 40 | 54 |

Battles won of five: none 1, one 9, two 12, three 10, four 11, five 5. Four rounds of games: 24, 32, 48 and 48 campaigns.
- **Halule is left hard.** Both sides claimed it, and the Babylonians wrote that the Assyrians went home. It swings on very little: 48 points of enemy read 75% (24 games), 50 read 44 (48), 52 read 19 (32).
- **The Diyala was a walkover without shield-bearers:** 24 wins in 24 against six bowmen, ten levy and one chariot.
- Not measured one at a time from the scenario list.

### Round 134 (2026-12-30): Harald's five battles
As round 133, with the Vikings' usual army and the same seeds.

| Battle | Enemy, points | Won |
|---|---|---|
| Stiklestad | Farmers and landed men, 50 | 65% (60 ±10 over 96) |
| Sicily | The town, 46; never changed | 52 (62 ±8 over all 152) |
| Bulgaria | The Bulgars on a hill, 38 | 52 (57 ±10 over 96) |
| Fulford | Edwin and Morcar, 46 | 71 |
| Stamford Bridge | Harold of England, 44 | 42 |

Battles won of five: none 6, one 3, two 11, three 11, four 8, five 9.
- **Stamford Bridge is left hard,** because he died there. With over 44 points it was won 7 times in 8; with less, 32%. What a player saves for it matters more than how he fights it.
- **Farmers do not stop Vikings.** Seventeen farmers and three landed men lost 88% (24 games), with five landed men 91 (32). Eight landed men and fourteen farmers made a battle of it.
- **Bulgaria is the only campaign battle where the player goes up a hill.** Nothing new was built for it.
- Not measured one at a time from the scenario list.

### Playtest 36 (2026-12-30): the author's Carthage wins the Trebia on the road, depth 2
Replayed 94 of 94, rule set 22. Won by rout, 28 of 48 left against 15 of 37.5. Battle 2 of the campaign, after winning Saguntum. No notes.
- **It set out with 48 points, the most a campaign army may have.** Rome had 37.5. Winning feeds itself, as it did for the Mongols (round 131).
- **Rome's horse did nothing.** Its four horsemen took 14 of its 47 turns and never struck a blow; they are told to hunt horse, and trotted about their own back rank. Mended in round 136.
- Both sides ran out of beads. The ambush was sprung at move 80 and the battle was over at 94.

### Playtest 37 (2026-12-30): the author's Carthage loses Cannae on the road, depth 2
Replayed 114 of 114, rule set 22. Lost by rout, 16 of 41 left against 21 of 39, after winning the first three battles. No notes.
- **Close to the last:** 27 to 26 at move 80. Carthage's one elephant rode round behind the column after the Consul and died taking two legionaries, and that was the rout.
- **The column was not one.** No legionary moved before move 72. The Italian allies went down both wings in twos and threes and did all the fighting until then, and Rome's allies took 11 of its 25 points. The order pays every man the same for a step forward, so the nearest go first. With playtest 36's idle horse this is the next thing to mend in the enemy's orders. Mended in round 136.

### Round 135 (2026-12-30): England and the hill
The author: "fix England holding the hill". Captain both sides, the page's hill, rule set 22.

**Holding was not what was wrong.** Rounds 118 and 127 gave England one figure for holding and storming together. Taken apart, on the slope:

| England | Won | Games |
|---|---|---|
| Holds the hill | 46% ±7 | 224 |
| (the other seven hold it) | 56 ±8 | 147 |
| **Storms it** | **17 ±7** | 112 |

- **Three mends for holding looked good and were luck.** Bowmen paid to stay on the crest, a Commander kept from harm, and both: 61 and 55% for 41 on 56 games, then 51 and 52 for 52 on 112 new ones. Left out.
- **Storming, the computer marched its bowmen into the bills with everybody else.** It now lets a bowman on foot stop once he is three squares from the hill, and shoot. On the same games:

| England storms | Bowmen go on | Bowmen stop at three |
|---|---|---|
| Archers on the flanks, 56 games | 34% | 54% |
| The same, 98 new games | 41 ±10 | **66 ±9** |
| Archers in the second line, 98 | 7 ±5 | 24 ±9 |

- Stopping at two squares did nothing (32%). Hurrying everybody more is ruin (12%).
- **England's computer always storms in its first formation now.** In the second the archers stand in their own men's way.
- **It is how every army's computer plays, and it evens the hill.** All 56 pairings three times, the same 168 games each way:

| | Holder wins | ENG | MON | JPN | VIK | ROM | CAR | HUS | ASY |
|---|---|---|---|---|---|---|---|---|---|
| Before | 64% ±7 | 40 | 43 | 43 | 52 | 40 | 71 | 48 | 62 |
| Now | **48 ±8** | **52** | 36 | 45 | 52 | 33 | 67 | 45 | 69 |

- Each army's own figure is on 42 games, ±15. Rome storms worst of all now, 14% of 21: it has no bowmen for this to help. Round 136.
- **The campaign's six hills,** 44 games each, ±15: Halidon 57, Crécy 48, Vítkov 64 (75 before), Malešov 73 (82), Koromogawa 61, Bulgaria 66.
- No rule, army or formation has changed. `sim/check-climb.js` holds it; `standOff: 0` plays as before.

### Round 136 (2026-12-30): Rome does as it is told, and goes up a hill better
The author: "Yes, fix Rome's orders, then Rome storming hills". Captain both sides, usual armies, rule set 22.

**Cannae.** The orders paid a legionary and an ally the same for a step, and small habits gave every tie to the allies. 108 games as it was and with the new orders (seeds 3100000 to 3120000; the last two rows 24 to 52):

| | You win | First legionary moves | Rows forward at ply 40 |
|---|---|---|---|
| As it was | 32% ±9 | ply 17 | 2.0 |
| **Legions paid twice the allies (80 and 40), horse keep their place** (84 games) | **30 ±10** | **ply 9** | **3.4** |
| Paid 80 and 20 | 61 (28 games) | 2 | 4.2 |
| Paid 60 and 45 | 18 (28) | 15 | 2.2 |

- Pushed harder than that, the legions outrun the allies and are cut up. On the author's own positions (playtest 37) the legions move 5 times before ply 71; they had not moved at all.

**The Trebia.** The horse ride out for twelve plies, as they did, and then keep their place until there is a man to take.

| | You win | Turns the horse spend riding about |
|---|---|---|
| As it was (108 games) | 61% ±9 | 13 |
| **As it is now** (84) | **48 ±11** | **5** |
| Hunting in straight lines, or after the slingers (24 to 28 each) | 62 to 71 | 15 to 17 |

- On the author's positions (playtest 36) the horse ride twice, not 14 times.

**Hannibal's whole campaign,** 44 of them, seed 3240000, ±15: 48, 55, 59, 32 and 36% in order. On record (round 124): 64, 52, 41, 34, 32. Cannae is as hard as it was.

**Rome storming a hill.** Against all seven, the same games in each column:

| | 98 games, seed 3220000 |
|---|---|
| Two lines, as it was | 14% ±7 |
| Allies in front | 20 ±8 |
| **Allies in front, scorpions stop at five squares, the testudo kept together on the way up** | **35 ±9** |

- **40% ±6 over all 231 games** of the last row. It took either formation as it came before, so about 17.
- Hurrying less added nothing on top (32). Nor did sending the allies ahead of the legions, the legions ahead of the allies, or valuing the testudo more still (34 to 47 for 43, 77 games each).
- Still under the 52% that storming armies win on the whole. What is left looks like its army more than its play: a third of its losses to the clock, on foot, with little to shoot. Changing that needs the author's word.
- Nothing else plays differently: games with Rome holding, and without Rome, replay the same.

### Playtest 38 (2026-12-30): the author's England holds Halidon Hill, depth 2
Replayed 111 of 111, rule set 22. England by rout, 25 of 42 left against 21 of 55 at the start, level at move 64 (32 to 31). No notes.
- **No Scot was standing on the hill when it counted:** England had 9 points or more there at every count, the Scots 3 once.
- **They came one schiltron at a time.** The right went up and was broken by move 30 while the left had taken two steps. The bows took 16 points, the billmen 10, and the Commander himself 6.
- **Their bowmen helped:** 6 points shot from below. Scottish knights on foot took 13, more than any other kind on the field.

### Playtest 39 (2026-12-30): the author's England storms Caen and is held, depth 2
Replayed 186 of 186, rule set 22. Lost on the clock after 80 turns each: 15 points of Caen's inside the walls, none of England's. 18 of 42 left against 15 of 32. No notes.
- **The breach was made early and not used.** The gate fell on move 11. England went in seven times, one man at a time, and each was cut down before a second stood beside him.
- **The siege tower's bridge was down on g4 from move 25 and nobody crossed it.**
- **Caen's crossbows did the most, 13 points,** from e2 straight up the gateway; its men-at-arms took 9 and its townsmen 8. England's bows killed 2 points in 8 shots, and two of its ten beads were left at the end.
- 73 of England's 106 moves were single steps. The second wave took from move 63 to move 119 to reach the gate.


### Playtest 40 (2026-12-30): the author's England fails to force Blanchetaque, depth 2
Replayed 131 of 131, rule set 22. Lost by rout, 14 of 42 left against 19 of 47. No notes.
- **England spent its ten beads by move 32 and was ahead for it,** 42 to 38; the French still had eight and used them from f8, out of reach, on men waiting at the ford. Their crossbows took 11 points and England's bows 12.
- **The crossing was made one man at a time:** 38 of England's 65 moves were single steps of its billmen, men-at-arms and archers, and only two were lines.
- **It was 17 to 19 one turn before the end.** The last three knights on each side decided it on d6.
- **The French knights were coming up, not wandering.** This entry first called their 21 quiet moves out of 66 a waste. The author, who faced them: "from my end it seemed like positioning and moving them forward". Counted move by move he is right: 12 forward, 7 in towards the middle, 1 back, 1 away, and 16 of the 21 after turn 50, when their order is to close.
- **Their order stays as it is.** Bots at depth 2 on both sides, France's quiet knight moves in a battle:

  | Knights' order | Battles | French win | Forward or to the middle | Back or away | To a square they had left |
  |---|---|---|---|---|---|
  | As it is (a step costs 15 until turn 50) | 72 | 33% ±11 | 20.3 | 8.1 | 2.6 |
  | Hold harder (25) | 68 | 32% ±11 | 20.4 | 6.9 | 1.6 |
  | Close from turn 37 | 72 | 28% ±10 | 21.0 | 8.8 | 2.8 |

  Neither change made them win more, so neither was made.

### Round 137 (2026-12-31): the levies that can only go forward

The author: "I noticed both Assyrian and vikinking bondi/levy can only move forward". He is right. Eight kinds of one-point foot strike alike, but the billmen, auxilia, Gauls and flailmen step one square along a row or column, and the Mongol levy, the followers, the bondi and the Assyrian levy step only forward. Giving the last four the same step (`levyLine`, off) was played on the same seeds, computer against computer at two turns deep, on open ground, the ford and the village.

| Share won | As it is | All four kinds step sideways | Change | Battles |
|---|---|---|---|---|
| Samurai | 44% | 72% | **+29 ±14** | 47 |
| Mongols | 68% | 48% | **-20 ±17** | 48 |
| England | 55% | 42% | -12 ±12 | 52 |
| Vikings, Assyria, Rome, Carthage, Hussites | | | within the error (+4, +9, -7, -4, +4) | 46 to 49 each |

193 set-ups, stopped there because the samurai's change was already twice its error.

| Share won | As it is | Bondi and Assyrian levy only | Change | Battles |
|---|---|---|---|---|
| **Vikings** | 64% | 72% | +8 ±11 | 126 |
| **Assyria** | 57% | 60% | +3 ±11 | 126 |
| Samurai | 44% | 33% | -11 ±11 | 69 |
| Carthage | 47% | 38% | -9 ±10 | 72 |
| Others | | | within 3 points | 71 to 73 each |

340 set-ups. About 88 turns a battle either way. The Vikings are already the strongest army (69%, 448 games) and this does not bring them down. **Nothing is changed: it waits for the author.**

**What the Vikings could pay** (the author: "Yes to both"). Bondi and Assyrian levy step sideways in every row but the first; the same 125 set-ups each time, all with the Vikings in them.

| The Vikings | Share won | Against today | Turns |
|---|---|---|---|
| Today | 64% ±8 | | 87 |
| The step, nothing paid | 72% ±8 | +8 ±11 | 87 |
| The step, and one bondi fewer | 73% ±8 | +8 ±11 | 87 |
| **The step, and a hirdman becomes a bondi** (3 and 11) | 64% ±8 | -1 ±12 | 86 |
| The step, and the shield wall needs a shield on both sides (`shieldWall: 2`) | 65% ±8 | +0 ±11 | 91 |

- Two of the three bring them back to where they are. The numbers cannot choose between those two.
- Neither brings the Vikings down from being the strongest army.
- By enemy it is about 18 battles each (±23), too few to read. Hills, towns and Harald's campaign are not measured.
- **Recommended: the hirdman.** One piece swapped, no rule added. Waits for the author.

### Round 138 (2026-12-31): every levy moves alike (rule set 23, standard)

The author: "Yes, but maybe all levy types move the same way". All eight kinds step 1 square along a row or column (`levyLine`), and a Viking hirdman becomes a bondi (3 and 11). Same seeds, two turns deep, open ground, ford and village, 336 set-ups each way, 84 battles an army.

| Share won | Set 22 | Set 23 | Change |
|---|---|---|---|
| Samurai | 48% | 61% | +13 ±13 |
| Vikings | 67% | 58% | -8 ±14 |
| Carthage | 53% | 52% | -1 ±12 |
| Mongols | 60% | 51% | -10 ±13 |
| Assyria | 51% | 51% | +0 ±15 |
| Rome | 42% | 43% | +1 ±10 |
| Hussites | 33% | 43% | +10 ±9 |
| England | 45% | 41% | -4 ±9 |

- The armies run from 41 to 61%, for 33 to 67 before. The first half of round 137 (samurai +29, Mongols -20) was under 50 battles an army, and about twice too large.
- **Nobody else needs to pay.** Against set 23, 84 battles each: a retainer become a follower -5 ±13, a mounted warrior become one -4 ±12, a Mongol levy become a horse archer -5 ±14, two more Mongol levies +3 ±13.
- **Hills, sieges and campaigns, set 22 against 23.** The hill's holder 45% to 40% (-5 ±8, 201 set-ups); the town's 60% to 64% (+4 ±11, 112). The player over 23 campaign battles with these men 62% to 53% (-9 ±8, 276 set-ups).
- **Babylon breaks:** 62% to 31% (-31 ±23, 39 set-ups). Lachish 71% to 45% (-26 ±20, 38). Vladimir, Uji, Tigris, Kish, Stamford and Hatra looked at again on 28 to 38 set-ups each: 64, 51, 50, 64, 50 and 29%, none moved further than its error but Vladimir (86 to 64, -21 ±21).
- **Lighter enemies there, under set 23** (40 fresh set-ups each). Babylon as it is 28% ±14; with 11 townsmen for 13, 40% ±15 (+12 ±21 on the same set-ups); with 9, 45% ±15 (+18 ±19). Lachish as it is 57% ±15; with 8 townsmen for 10, 72% ±14 (+15 ±18). Both runs together, set 23 as it is: Babylon 29% of 79, Lachish 51% of 78. Recommended: Babylon to 9 townsmen, Lachish left alone. An enemy army is the author's to change, so set 23 waits on that.
- **Adopted (2026-12-31).** The author: "Yes, make them standard, make it lighter". Babylon has 9 townsmen for 13, stood evenly on both sides, and reads **50% ±9 over 120 fresh set-ups**. Lachish and Vladimir are left alone. On the page and in the app.

### Round 139 (2027-01-01): heavy horse for Carthage

Hannibal had about 6,000 Gallic and Spanish heavy horse at Cannae and our army has none (`HISTORY-rosters.md`). The author: "test the heavy horse, but didn't get rid of slingers. Or at least only 1". Rome's horseman (2 along a row or column, value 3) put in Carthage's army, every swap of equal value, on the same 252 set-ups: two turns deep, open ground, ford and village, 36 against each of the seven others, half of them moving from either side.

| Carthage | Slingers | Share won | Change | Men the horse took, a battle |
|---|---|---|---|---|
| **As it is** | 4 | 44% ±6 | | |
| A slinger becomes a horseman | 3 | 41% ±6 | -3 ±8 | 0.2 |
| A slinger and a Numidian become two | 3 | 37% ±6 | -7 ±8 | 0.6 |
| A Numidian becomes one | 4 | 39% ±6 | -5 ±7 | 0.3 |
| An African spearman becomes one | 4 | 35% ±6 | **-9 ±8** | 0.3 |
| Three Gauls become one (47 set-ups, stopped) | 4 | 17% ±11 | **-28 ±13** | 0.3 |

- None helps. Two are worse by more than their error; the other three lean down and can't be told from no change.
- Carthage reads 44% here and read 52% ±11 of 84 battles in round 138: the two agree within their errors.
- The computer has no plan of its own for these horsemen in Carthage's army, and they took few men. A player might do better with them than it does.
- **Recommended: leave Carthage as it is.** Nothing changed.

### Round 140 (2027-01-01): the hill as it plays today

Asked for because round 118 had England storming the hill 12% of the time. That was the hill with a ditch, before round 135 taught the computer's bowmen to stop and shoot. Today's hill, rule set 23, the page's own formations, Captain both sides, seed 920000, 280 battles.

| | Holds the hill (36 battles; England 28) | Storms it (28 battles; England 84) |
|---|---|---|
| **England** | 43% ±18 | **73% ±10** |
| Mongols | 39 ±16 | **82 ±14** |
| Samurai | 42 ±16 | 39 ±18 |
| Vikings | 42 ±16 | 57 ±18 |
| Rome | 36 ±16 | **29 ±17** |
| Carthage | 36 ±16 | 46 ±18 |
| Hussites | 47 ±16 | **25 ±16** |
| Assyria | 56 ±16 | **79 ±15** |

- **England needs nothing.** Against each of the seven it storms at 50% or better, 12 battles each.
- Every army storming counted alike, the holder wins 46%.
- **The hill is not level between armies when they storm.** Mongols, Assyria and England do well, Rome and the Hussites badly, all five by more than their error.
- **The Mongols win it by the Commander:** 16 of their 23 wins, and 7 of Assyria's 22 and 7 of the samurai's 11. The computer holding a hill leaves its Commander open to riders.
- Rome and the Hussites mostly lose by rout (13 of 20, 15 of 21), then the clock (6 and 5).
- No rule, army or order changed.

### Round 141 (2027-01-02): the Commander guarded on the hill, and Rome and the Hussites going up it

The author: "Yes, guard the Commander, then the Hussites and Rome. Rome should be utilizing it's testudo, and I feel like the wagons are too weak to arrows if they just take 2 shots to kill".
Rule set 23, the page's formations and clock, Captain both sides. Changes are judged on the same games.

**Two faults in the computer's play.** It dawdled: a win now and a win three turns later scored the same, so it saw your Commander was lost and made other moves. Now the sooner win scores more. And it looked one enemy
turn ahead, too short to see its own Commander being shut in. Now, having chosen a move, it looks two enemy turns deep at his life alone, and takes another move if that one lets him be forced (`dooms` in `sim/bot.js`).

| Every pairing three times, seed 940000, 168 games each | Holder wins | Change | Holders who lost their Commander |
|---|---|---|---|
| As it was | 45% ±8 | | 39 |
| No dawdling | 45 ±8 | 0 ±0 | 40 |
| And the guard, for the holder | 48 ±8 | **+4 ±3** | **27** |

Open field, one side guarded, 168 games: +1 ±1, and its Commander lost 11 times for 14. So it is on for both sides in the open and for whoever holds a hill; not for those climbing it, nor in a siege, which were not measured.
Longest think seen on the hill is 1.6 s, the median under 0.1 s.

**How they climb.** None of these won more, and none was kept:

| Change, for the climber | Games each | Holder's wins, as it is | With it | Change |
|---|---|---|---|---|
| Wagons stop at 2, 3 or 4 squares | 42 | 48% | 45, 50, 45 | -2 ±19, +2 ±18, -2 ±22 |
| Rome: a testudo worth 2 or 3.3 times as much to it | 17 | 71% | 82, 76 | +12 ±23, +6 ±20 |
| Rome: pila first | 17 | 71% | 76 | +6 ±31 |
| Rome: legions in front | 17 | 71% | 88 | +18 ±25 |
| Rome: **a testudo steps forward as one move** (a rule, only tried) | 70 | 56% | 61 | +6 ±16 |
| Rome: gather out of bowshot, then go in together | 56 | 70% | 71 | +2 ±12 |
| The other seven: the same | 98 | 51% | 54 | +3 ±10 |

- **Rome does use the testudo:** one stands in 85% of its first 20 turns on the way up and 42% of the next 20 (28 games). It loses its legionaries hand to hand at the top, 3.9 of 7 on the hill or a square from it.
- **Round 140 made both look worse than they are.** Over every game this round and last under the game's own play, Hussites storm 49% ±8 (133 games); **Rome 36% ±6 (220), which is still the weakest.** Open.
- **Arrows never could hurt a wagon.** Every shooter was set against one: only a scorpion can aim at it. Its card didn't say so, and now does.

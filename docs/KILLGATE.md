# War Chess: kill gate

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

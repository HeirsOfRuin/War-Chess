# Road map: everything left, and the order to finish it in (2026-12-28)

The author: "Review everything we have left to do (items left half finished our unstarted), then write a road map to complete it."
Read from every document in `docs/`, the code and the last 28 playtests. This file is the list of open work: an item is struck off here in the same commit that finishes it.

## Where the game stands
**Done:** eight armies, five battlefields (the siege and the village still in testing) and a lake for the campaign, three settings of computer, the painted 3D board with moving figures and sounds, your own layouts, a playtest record that can be
replayed. **Half done:** the siege, the shop, Hannibal's, Žižka's, Edward's, Yoshitsune's, Subutai's, Trajan's, Sennacherib's and Harald's campaigns: all eight can be played, and wait for the author to play them through. **Only planned:** the Android app.

**The recommendation: finish in this order, and start nothing new until each gate is passed.**
1. Make the computer worth beating.
2. Finish Hannibal whole.
3. You play Hannibal through, and that decides whether the other seven are built, and how.

The biggest risk is the third line. Seven more campaigns are 35 battles and about 30 enemy mixes. If the first is not fun from battle to battle, they are 35 copies of the same fault.

## The order now (2026-12-28, agreed with the author for the board game to come)
1. **The same army on every battlefield:** the hill and the siege lose everything that depends on which armies are playing (`docs/FRAME-boardgame.md`). **The siege is there** (KILLGATE round 98: ram and tower for everybody, holder 54% ±7); on the page since rule set 17. **The hill is level since rule set 20, and has a slope in place of its ditch since 22:** one more of each kind for both sides, the attacker moving twice every other turn, 60 turns, a supply cart a side, then with a ditch of two squares (holder 56% ±5, armies 42 to 60 but for England at 31, round 118). England stormed it 12% then; that was mended in round 135 and it now storms it well (round 140). Never fitted pair by pair again.
2. **The armoury:** one stock of shots for an army, as beads on a rail, in place of a quiver a man. **On the page since rule set 18, at 10 beads for every army** (the author's choice). **A pilum takes 2 since rule set 19** (round 117), which put Rome back to about 49% in ordinary play and Hannibal's battles back in range, Cannae kept hard on purpose. Left: battles are no shorter for it. The rail is drawn on the 3D board and in the bar at the top. `sim/check-armoury.js` holds its rules.
3. **Shorter battles.** 90 turns each between computers is too long for a table. A computer that keeps marching brings it to 78 with no rule changed, on the page since 2026-12-29 (round 122).
4. **The computer** (stage B). 5. **Hannibal whole** (stage C). Then a decision on whether the other seven campaigns (stage D) are worth building.

There is no printed test, since the author can't make one. What is awkward by hand has to be found by asking of every rule what a player would have to remember.

## Everything open

### Half finished
| # | Item | What is left | Stage |
|---|---|---|---|
| 1 | The computer waits instead of attacking (open field) | Done 2026-12-28 (round 82), on the page | A |
| 2 | The computer won't climb the wall (siege) | Done 2026-12-28 (round 83), on the page; no refit needed | A |
| 3 | The shop | Prices pass (round 92), open from the setup screen. Left: the computer's three lists per army; joined to the campaign | A, C |
| 4 | The Trebia's hidden men | Done 2026-12-28 (round 85): 52% | A |
| 5 | Rule set 14 on every map | Measured 2026-12-28 (round 85). Left: England at the ford (tried, left as it is), the hill for England and Rome | A |
| 6 | The computer attacks badly | Standing off no longer beats it since the beads: 48 to 50% (round 122). Left: it still trades badly in the middle | B |
| 6b | The computer dithers when it is behind | Playtest 31: three horsemen rode about for 50 plies near its rout, and it never threw a pilum. The pila are mended (round 120); marching (round 122) is on the page | B |
| 7 | The siege, "in testing" | The defender leaves a broken gate empty (playtest 34); filling it made it weaker (round 123), so it is left. Two sieges played, both ended on the clock, which the author calls fine. Single pairings rough (±31). The besiegers' last small cut was never measured | B |
| 8 | The village, "in testing" | Mongols won 37% there and Carthage 39% when last measured (round 75; the Mongols have been strengthened since) | B |
| 9 | Hannibal's campaign | All five in order, with story, pay, the fallen and saving, on the page since 2026-12-29 (round 124). Left: Polybius and Livy to be read. The veteran is in (round 125) | C |
| 10 | Assyria | Has no ground, formation or plan data of its own (its plan is what most of the others share); carved pieces made 2027-01-01; the two rams its frame promised for the siege were never built | B, E |
| 11 | Carved wood and marble | ~~Missing for the Hussites and Assyria~~ All eight armies have them since 2027-01-01 | E, done |
| 12 | Rome in Hannibal's battles | Wears armour three hundred years too late; only the colours change | E |

### Not started
| # | Item | Stage |
|---|---|---|
| 13 | The veteran: one gold ring in the army, on the page since 2026-12-29 (round 125) | C, done |
| 14 | Žižka's campaign: on the page since 2026-12-29 (round 126). Sudoměř made harder; Vítkov and Malešov left as they are, at the author's word (round 130) | D |
| 14a | Edward III's campaign: on the page since 2026-12-29 (round 128). Halidon and Crécy measured again on the new hill (round 129): done | D |
| 14c | Yoshitsune's campaign: on the page since 2026-12-29 (round 130) | D, done |
| 14d | Subutai's campaign: on the page since 2026-12-30 (round 131). A wall-breaker for Kiev was not needed | D, done |
| 14e | Trajan's campaign: on the page since 2026-12-30 (round 132) | D, done |
| 14b | Sennacherib's and Harald's campaigns: on the page since 2026-12-30 (rounds 133 and 134) | D, done |
| 14f | Rome's orders at the Trebia and Cannae, and Rome storming a hill: on the page since 2026-12-30 (round 136) | D, done |
| 15 | Rules some of those were to need: start surrounded (Kutná Hora), holding a river crossing (Stamford Bridge). Both campaigns were built without them; take up only if the author misses them | D |
| 16 | History checks. Everything marked * in the campaign plan; the armies' rosters and dress. Encyclopedias are good enough to choose by, not to write story from. **The stories are checked (`docs/HISTORY-CHECK.md`, 2026-12-31; seven changes of wording made).** Dress is checked and its faults redrawn (`docs/HISTORY-dress.md`). The line-ups are checked (`docs/HISTORY-rosters.md`, 2027-01-01): England's billmen are now Welsh spearmen; Carthage's missing heavy horse is measured in round 139: no swap helps, and leaving it out is recommended | C, D |
| 17 | Phone speed and battery: 60 pictures a second on the author's phone (2026-12-31), sharpness dropped and now given back (`docs/ANDROID.md`). Battery and heat not told yet | E |
| 18 | Playing without a connection | E |
| 18b | An Android app: the page wrapped, in five steps (`docs/ANDROID.md`). Steps 2 to 4, playing offline, phone manners and a test app to install by hand, are built (2026-12-30). It starts with item 17 | E |
| 19 | Moving your saves to another device | E, if wanted |
| 20 | Rules and records on ivory cards everywhere (`docs/STYLE.md`); faint signs of the fight on the ground (offered, not approved) | E |
| 21 | Old rule choices (v0.2, unlimited arrows, the leap): can't be chosen since 2026-12-31; battles begun under them play on | E, done |

### Known weak spots in the balance
- **Carthage** was the weakest army at 43% over three maps. A fourth slinger for the third African takes it to 52% (rule set 16). The Vikings and England still beat it.
- **England** wins 73% at the river's ford. A wider ford, woods, and both together were tried (rounds 90, 92, 94); each moved the trouble to another army, so the ford is left as it is.
- **On the hill** the Vikings won 68% and Assyria 35% (round 85). Fitted three times; the third runs from 41.5% (England) to 58%, one game short of its mark, and is on the page (round 93). Left: England and Rome holding, to be fitted with Carthage's new army if it is accepted. The Hussites hold over 80% against the samurai and Carthage at the most help there is.
- **Battles are long:** computers take about 105 turns each in the open. Rout comes at 60% of the army lost; an earlier rout line has never been tested since the early rounds.

## The stages

### A. Land what is in the air
1. Turn-40 attack confirmed, siege fix chosen and the siege refitted, both on the page.
2. Rule set 14 measured on the river, the village, the hill and the siege; figures that moved refitted.
3. Shop prices checked, wrong ones corrected, shop on the page.
4. All five of Hannibal's battles measured again and re-cut to 50 to 70% for the Captain, Cannae and Zama the hardest. (Done for rule set 19, round 117; Cannae is kept near 30% at the author's word.)

**Gate:** every army between 45 and 55% over the open field, river and village together; the town holds 45 to 55%; no unit's extra copies win above 55%. Nothing half built is left off the page.

### B. A computer worth beating, and a siege worth playing
1. **Teach it to attack a man who stands off:** come on together, by the covered side, at the archers whose arrows are spent. Measured against the stand-off opponent, which now exists. Target: 50%, from 35%.
2. ~~Carthage~~ Done 2026-12-28 by changing the army (rounds 88, 90), in place of waiting for that computer.
3. **The siege's clock stays at 80 turns** (the author: "it was fine"). Take "in testing" off the siege and the village, or take the maps off.
4. **Assyria's own ground, formations and plan.**
5. **Shorter battles:** test the rout at 50% against 60%. A change to the rules, so the author's to accept.

**Gate:** the author loses to the Captain about as often as not, and says the computer comes at them.

### C. Hannibal, whole
1. Check the history of the five battles in proper sources; only then the story pages.
2. Before and after each battle: a page of three or four sentences. The introduction says what the clock is and who is coming.
3. One army through all five: pay, the shop between battles, half price for the fallen, fight again or march on beaten.
4. Saving, and a record of the whole campaign to copy.
5. The computer plays 200 whole campaigns, to see that a bad first battle does not doom the rest and a good one does not decide it.
6. The veteran (done, round 125).

**Gate: the author plays all five in a row.** Did you want the next battle? Did the shop matter? Did losing hurt without ending it? If not, C is mended before anything in D is begun.

### D. The other seven
Two at a time, each pair sharing work, and a look at the end of each pair at whether to go on.

| Pair | Why together | New work |
|---|---|---|
| Žižka and Edward III | The same knights and crossbowmen | Holding until dark; starting surrounded |
| Yoshitsune and Subutai | Both use the lake map, hidden men or crossings | Hidden riders in a siege; a wall-breaker |
| Trajan and Sennacherib | Our Rome and our Assyria, three sieges between them and the most ready-made men | Sennacherib leaves out Egypt |
| Harald | The most battles from memory only, so the most checking | Holding a crossing |

**For each:** history checked, mixes repainted, battles measured to 50 to 70%, story, one play through by the author.

### E. Finish
~~Carved pieces for the two armies~~ (made 2027-01-01); the Republic's armour; phone speed; ~~playing offline~~ (made 2026-12-30, `docs/ANDROID.md`); the ivory cards; old options cleared out; every document read against the game. This can fill gaps while the
author is playing through a gate, but it never goes ahead of A to C.

### Parked, and what would bring each back
- **Egypt:** the author's word.
- **Catapults, mining, starving a town out:** the siege passing gate B.
- **Release to others:** the author's word; then a check on the name, store pages, and a teaching battle for someone who has never seen it.

## How long
- **Measuring is not what holds us up:** about 60 games a minute in the open and 50 in the siege, so a campaign's three rounds of balancing (about 700 games) take a quarter of an hour.
- **Hannibal's five battles went from plan to balanced in under three hours** of Claude's working time, before story. The later campaigns should be quicker, new rules aside.
- **The author's playing is the slow part.** Five battles of 80 turns or more, seven more times. That is the reason for the gate after C, and for testing shorter battles in B.

## Waiting on the author
Nothing now. Answered 2026-12-28: losing Saguntum on the clock "was fine", so the siege keeps its 80 turns; and Yoshitsune and Harald Hardrada stand ("Yup").

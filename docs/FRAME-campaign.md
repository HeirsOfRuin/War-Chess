# Frame: the campaign, and buying an army (2026-12-27)

Status (2026-12-30): **accepted, all eight campaigns built and waiting for the author to play them through.** Hannibal's five battles can be led by one army from first to last (`src/road.js`, `src/story.js`), or played one by one, marked "in testing". Carthage wins them 48 to 63 times in 100 with the Captain on both sides (KILLGATE round 79).
The author, on the four questions this frame ended with: "Yes make the changes as you suggest. The campaign I think we just use a mix of troops we have already made elsewhere, but repaint them as needed."
So: Hannibal first; a lost battle is fought again or marched on from, beaten; and **no new army is drawn for the campaign**. Every enemy is a mix of men we have, repainted.

The author: "A campaign mode where you fight through a story of 4 or 5 battles thought history with your chosen army. You follow some famous general or ruler during the
era of the army, fighting historically accurate enemies and battles. Add that to the docket once we get the base game down. It could even add things like upgrading your
army as you go. I have been waiting to look at adding a setting to purchase your army based on vakue". And: "we have begun planning out the campaign mode, though hold off on Egypt".

## The recommendation
1. **Build one campaign first, whole: Hannibal.** His enemy, Rome, is already an army in the game, and his five battles use the siege, the river and the open field. Everything the
   mode needs gets tested once before it is copied seven times.
2. **Buying an army by value is the same machine as upgrading one between battles.** Build the shop once; the setup screen and the campaign both open it.
3. **Enemies are mixes, repainted** (`src/mixes.js`). A mix has its own roster, formations, colours and badge. Its men keep the rules of the army they come from; the army has no special turn of its own.

## A campaign for each army
The author, 2026-12-28: "I think a campaign for each army would be marvelous, each following a famous general or ruler." So all eight, each following one person, five battles each.
"Mix" is whose men the enemy is made of. All eight are built (2026-12-30). A battle marked * is known from memory only and must be checked before it is built.

| Army | Who you follow | Why this one |
|---|---|---|
| Carthage | **Hannibal**, 219 to 202 BC | Built first, whole; the rest copy what works |
| The Hussites | **Jan Žižka**, 1420 to 1424 | Outnumbered every time; wagons, hills and dams. Said never to have lost |
| England | **Edward III**, 1333 to 1347 | Chosen ground and longbows: exactly what our England does |
| The samurai | **Minamoto no Yoshitsune**, 1184 to 1189 | The most famous of all samurai, bold to the edge of folly, hunted down by his own brother. Replaces Takezaki Suenaga, who had one enemy and is little known |
| The Mongols | **Subutai**, 1223 to 1241 | Khan's general rather than khan; a different enemy in every battle |
| Assyria | **Sennacherib**, 703 to 689 BC | Two great sieges, and carvings of one of them |
| Rome | **Trajan**, 101 to 117 | Our Rome is his Rome. Ends in a failure, as Hannibal's does |
| The Vikings | **Harald Hardrada**, 1030 to 1066 | Exile, the emperor's guard, king, and the last great Viking dead in England. Replaces Olaf Tryggvason, who had two land battles |

### Žižka (Hussites)
| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Sudoměř, March 1420 | Open, water on one side (the lake map) | Knights (England), few and dear | A few hundred on a narrow dam against heavy horse; hold until dark |
| 2 | Vítkov Hill, July 1420 | Hill, you hold | Knights and crossbowmen | A handful behind earth and timber |
| 3 | Kutná Hora, December 1421 | Open | Knights, crossbowmen, Hungarian horse (Mongol horse archers) | Surrounded; break out with the guns |
| 4 | Německý Brod, January 1422 | Siege, you storm | Town foot, crossbowmen | The chase after it, and the town taken |
| 5 | Malešov, June 1424 | Hill, you hold | Prague's men: **other Hussites**, wagons and all | Rock-filled wagons rolled down on them as they crossed the valley |

### Edward III (England)
| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Halidon Hill, 1333 | Hill, you hold | Scots: spearmen (Viking bondi), knights on foot | The army that will win Crécy is invented here |
| 2 | Caen, July 1346 | Siege, you storm | French town foot, crossbowmen | Taken in a day |
| 3 | Blanchetaque, August 1346 | River, you cross | French men-at-arms, crossbowmen | A tidal ford, held against you |
| 4 | Crécy, August 1346 | Hill, you hold | Many knights, crossbowmen in front | Charge after charge |
| 5 | Calais, 1 January 1350 | Siege, you hold | Geoffroi de Charny's men | A gate bought, and Edward waiting behind it. (Planned as the siege of 1346 to 1347; its relief army never fought) |

### Yoshitsune (the samurai)
| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Uji, 1184 | River, you cross | Samurai against samurai: Yoshinaka's men, in green | Riders into the water at the broken bridge |
| 2 | Awazu, 1184 | Open | The same, few and desperate | Yoshinaka's last stand |
| 3 | Ichi-no-Tani, 1184 | Siege, you storm, with hidden riders | The Taira | Down the cliff behind the fort |
| 4 | Yashima, 1185 | Lake map, the sea on one side | The Taira on the beach | A small force comes by land, and fires make it look large |
| 5 | Koromogawa, 1189 | Hill, you hold | Yasuhira's men (500 against a few dozen, in history) | He is betrayed. Holding out is the win; the ending is his |

Dan-no-ura was fought in ships, so it is told on a story page, not played.

### Subutai (the Mongols)
Built (round 131). History: `docs/HISTORY-subutai.md`.

| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Kalka, 1223 | River | The Rus and the Cumans: Viking foot, armoured riders, horse archers | They chase you to the river, horse first; turn on them there |
| 2 | Sanfeng, 1232 | Open | The Jin: heavy lancers, crossbows, spearmen | An army caught hungry in the snow |
| 3 | Vladimir, 1238 | Siege, you storm | The Rus behind their wall | Their prince is away |
| 4 | Kiev, 1240 | Siege, you storm | The same, more guardsmen | Dmytro holds it alone |
| 5 | Mohi, 1241 | River, you cross | Hungary: knights, crossbowmen, light horse | Two of your riders are already behind them |

### Sennacherib (Assyria)
Built (round 133). History: `docs/HISTORY-sennacherib.md`.

| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Kish, 703 BC | Open | Babylon and Elam: Assyria's own men, more bowmen | The man on Babylon's throne runs |
| 2 | Lachish, 701 BC | Siege, you storm | Judah: slingers, bowmen, town foot | The siege his palace walls show |
| 3 | The Diyala, 693 BC | River | Elam: bowmen, shield-bearers, two chariots | His son has been taken |
| 4 | Halule, 691 BC | Open | All of them together, many chariots | He claimed a great win. It may not have been one |
| 5 | Babylon, 689 BC | Siege, you storm | Babylon | The city destroyed. The ending says what that cost him |

Eltekeh, against Egypt and Kush, is left out while Egypt is on hold.

### Trajan (Rome)
Built (round 132). History: `docs/HISTORY-trajan.md`. Ctesiphon gave way to the crossing of the Tigris: Dio has no fighting at the first and plenty at the second.

| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Tapae, 101 | Open | Dacians: Viking champions and bowmen, Gauls | The pass to the capital |
| 2 | Adamclisi, 102 | Village | Dacians and Sarmatian lancers | They strike far behind the front |
| 3 | Sarmizegetusa, 106 | Siege, you storm | Dacians on the wall | The mountain capital |
| 4 | The Tigris, 116 | River, you cross | Horse archers, armoured riders, spearmen | Boats carried there on wagons |
| 5 | Hatra, 117 | Siege, you storm | Spearmen, riders, a few slingers | **He failed.** You may take it |

### Harald Hardrada (the Vikings)
Built (round 134). History: `docs/HISTORY-harald.md`.

**Harald or Ragnar?** Looked at again on 2026-12-30, at the author's word, and settled: "lock in Harald".
- **Harald** has five battles of different kinds in four countries, most of them placed and dated, and a death everyone agrees on. 1066 is in the Anglo-Saxon Chronicle; his service in Sicily and Bulgaria is in Greek writing. The sagas came over a century later and flatter kings, so the birds set alight stay a tale.
- **Ragnar** has one dated event behind him, the raid on Paris in 845, led by a Reginherus who is known from nothing else and may not be him. The snake pit and the rest are saga. Four battles of five would be made up, and Paris was paid off, not fought out.
- **Ragnar's sons** are the good campaign hiding in his name: the Great Army of 865 to 878. It could be an expansion. Not checked yet.

| # | Battle | Map | The enemy's mix | What makes it that battle |
|---|---|---|---|---|
| 1 | Stiklestad, 1030 | Open | Norwegian farmers: Vikings against Vikings | He is fifteen, and on the losing side |
| 2 | Sicily, about 1038 | Siege, you storm | Slingers, light horse, town foot | The emperor's guard; the tale of the birds set alight |
| 3 | Bulgaria, 1041 | Hill, you attack | Slavic foot, horse | The revolt put down |
| 4 | Fulford, 20 September 1066 | Lake map | English earls: axemen and farmers | His last win |
| 5 | Stamford Bridge, 25 September 1066 | River, you hold the crossing | Harold's army: housecarls, shire men | Caught by surprise. He died there. You may not |

### What they share
- **New ground, two pieces for all eight:** the lake map (Trasimene, Sudoměř, Yashima, Fulford) and hidden men (Trebia, Trasimene, Ichi-no-Tani). Both are built for Hannibal.
- **About 30 mixes.** Hannibal's five took three rounds of games to come right. The same men come round again: the knights serve Žižka, Edward and Subutai.
- **An army that meets its own kind** (Malešov, Awazu, Stiklestad) needs the repaint most: the two sides must never look alike.
- **Two in each campaign are defeats or half-defeats in history.** The game lets you win them, and the ending says what really happened.
- **Not in the game:** a siege tool that throws stones, a tide, snow. The nearest rule we have is used, and the battle's page says so.

**Order:** Hannibal finished whole (lake, hidden men, story, shop). Then Žižka and Edward III, who share the knights. Then Yoshitsune, Subutai, Trajan, Sennacherib, Harald.

## Hannibal, battle by battle
| # | Battle | Map | What makes it that battle | What history did |
|---|---|---|---|---|
| 1 | Saguntum, 219 BC | Siege, you storm | The first lesson in ladders and the ram | Fell after about eight months |
| 2 | Trebia, December 218 | River, Rome attacks | Rome comes across the ford first; one Numidian and two bands of Gauls start hidden in reeds on Rome's own bank (built 2026-12-28) | The Romans were drawn out onto ground he had chosen |
| 3 | Trasimene, 217 | The lake (built 2026-12-28): water along one side, woods on the other | Two Numidians and two bands of Gauls start hidden in the woods; one whole turn brings them all out | A Roman army ambushed on the lakeside path |
| 4 | Cannae, 216 | Open field, river on one edge | Rome has far more men (24 to 17), though not more value; you win by getting round it. Kept the hardest of the five at the author's word (2026-12-29: "keep that tough"); the Captain wins it 29% | The larger army was surrounded and destroyed |
| 5 | Zama, 202 | Open field | Rome has the better horse, for once; your elephants are raw | Hannibal lost. **You may win it**, and the ending says what that would have changed |

New ground needed: one map (the lake) and one rule (men who start hidden). The other three are maps we have.

## How the enemy fights (built 2026-12-29, `src/orders.js`)
The author: "Each campaign battle should be played historically by the bots." Every new campaign battle gets its orders before it is measured.

| Battle | What Rome does | From |
|---|---|---|
| Trebia | The horse cross first, then all the foot push through the ford and at the middle | Drawn over the cold river by the Numidians ([Wikipedia](https://en.wikipedia.org/wiki/Battle_of_the_Trebia)); the foot breaking through the middle is from memory |
| Trasimene | Marches along the shore as if nobody were there. When the woods empty, the head of the column cuts its way on and the rest turn and fight | The column in the mist, and the vanguard hacking its way out ([Livius](https://www.livius.org/articles/battle/lake-trasimene/)) |
| Cannae | The whole of the foot straight through the middle, packed deep; the horse go for Hannibal's horse | Deep centre, horse on the wings ([World History Encyclopedia](https://www.worldhistory.org/Battle_of_Cannae/)) |
| Zama | The line stands 12 turns while the elephants come and the horse clear the wings; then it goes in, and the horse come back behind you | Lanes, Masinissa and Laelius, and their return ([Wikipedia](https://en.wikipedia.org/wiki/Battle_of_Zama)) |
| Saguntum | No orders needed: the town mans its wall and sallies | Livy 21, by way of [this extract](https://hannibal-barca-carthage.blogspot.com/2012/02/hannibals-attack-on-saguntum-by-livy.html) |

The pages found are encyclopedias and summaries. Polybius and Livy themselves are still to be read before the story is written.

## How a campaign plays
1. **A page of story, then the battle, then a page.** Three or four sentences each: where you are, who stands against you, what winning buys. It says plainly what is known and what the game made up.
2. **You lead one army through all five.** It starts at the standard 42 points.
3. **After each battle you are paid in points of army value**, more for a clean win. You spend them in the shop.
4. **The fallen cost half to replace.** A victory with your army intact is worth more than a bloody one, and a poor battle hurts the next without ending the story.
5. **A veteran.** From the second battle on, one man in the army may wear a gold ring, of any kind with men who came through the last two battles. The first shot or blow against him only takes the ring away, and whoever struck the blow stays where he was. You choose him afresh after every battle. The first plan was a different mark for each kind of man, three to an army. That was five more rules to remember, and three rings of this one kind won Carthage 83 battles in 100 for 47 (KILLGATE round 125).
6. **Losing:** fight it again as it was, or march on beaten: no pay, and the fallen still to replace. At Zama it is the end either way.
7. **The enemy grows on a fixed line written into each battle**, not by what you bought. If it kept pace with you, buying would mean nothing.

## The shop: an army by value
- **Prices are the values the game already uses** (a longbowman 3, spearmen 1, an elephant 5). They came from measurement, not from history.
- **Setup setting: standard army, or your own up to 30, 42 or 54 points.** Both sides get the same purse. The computer buys from three lists measured for each army.
- **Limits, so nobody brings eight elephants:** one Commander and 9 to 23 men; no more than two of a kind above the usual number for anything worth 3 or more, eight for the rest (at 54 points the
  usual number is stretched to the purse first); and at least half the share of points the standard army spends on foot. A third for everybody was the first idea, and it shut out the Mongols' own army.
- **Built 2026-12-28** (`src/shop.js`, `node sim/check-shop.js`), on the open field, the river and the village. The computer brings its usual mix, cut or stretched to the purse; the prices passed on 2026-12-28 (KILLGATE round 92); the three measured lists are still to be made.
- **The risk is real.** A set army is balanced once; a bought one has thousands of forms, and one of them will be too strong. So before it goes on the page, the computer plays armies of random
  purchases against each other, and any unit whose extra copies keep winning gets dearer or a lower limit. The prices are only right if a point buys the same everywhere.

## Saving
One campaign under way for each army, kept on the device, as a battle is now. Each battle keeps the rules it began with. A record of the whole campaign can be copied for our talks.

## Build order
| Step | What | Passes when |
|---|---|---|
| 1 | The shop on the setup screen, standard limits | Random bought armies: no unit's extra copies win above 55%. Passed on a looser mark set in KILLGATE round 88: no kind clearly past 2.5 points a man, beyond its own error |
| 2 | Hidden men and the lake map | Rule checks pass; Trasimene can be won by either side |
| 3 | Hannibal's five battles without story, played by the computer | Captain-level play wins each battle 50 to 70% of the time, Cannae and Zama the hardest (since 2026-12-29 Cannae is left at about 30% on purpose) |
| 4 | Story pages, pay, replacing the fallen, saving | The author plays it through |
| 5 | A veteran (built, `road.js` honour, `war.js` markVets) | One ring moves the result by about 4 points in 100 over a campaign and 9 in a single battle, each with an error of 8 to 10 |
| 6 | Žižka: the knights as a mix, then his five battles (built, round 126; three of the five above 70%, round 129) | As step 3 |
| 7 | Edward III: his five battles (built, round 128) | 55 to 67% each |
| 8 | Yoshitsune: his five battles (built, round 130) | 42 to 62% each on the road |
| 9 | Subutai: his five battles (built, round 131) | 50 to 67% each on the road |
| 10 | Trajan: his five battles (built, round 132) | 46 to 58% each on the road |
| 11 | Sennacherib: his five battles (built, round 133) | 40 to 65% each on the road |
| 12 | Harald: his five battles (built, round 134) | 42 to 71% each on the road |

## Decided (the author, 2026-12-28)
1. Hannibal first. 2. Mixes of our own troops, repainted, always said on the page. 3. When you lose: fight again, or march on beaten with no pay. 4. No separate army of knights; Egypt stays on hold.

## What was checked, and what wasn't
Checked in web searches on 2026-12-27, mostly encyclopedias, so good enough to choose by and not yet to write story text from:
- Saguntum, eight months: [World History Encyclopedia](https://www.worldhistory.org/hannibal/.md). Some give the start as 218. Trasimene and the count of the dead differ from source to source: [Lake Trasimene](https://en.wikipedia.org/wiki/Battle_of_Lake_Trasimene).
- Cannae, the river on the Roman right and a plain: [World History Encyclopedia](https://www.worldhistory.org/Battle_of_Cannae/). Zama, open ground that suited Scipio's horse: [The Past](https://the-past.com/?p=17209).
- Blanchetaque on 24 August, Crécy's hillside on the 26th, Calais from 4 September 1346 to 3 August 1347: [Crécy campaign](https://en.wikipedia.org/wiki/Cr%C3%A9cy_campaign), [Blanchetaque](https://en.wikipedia.org/wiki/Battle_of_Blanchetaque).
- Vítkov, 14 July 1420, a handful of defenders behind earth and timber, helped by a sally from Prague; every number is disputed: [Vítkov Hill](https://en.wikipedia.org/wiki/Battle_of_V%C3%ADtkov_Hill), [bellum.cz](https://www.bellum.cz/en/battles-of-vitkov-hill-and-vysehrad.html).
- Suenaga, Akasaka and Torikai-gata, and the wall built after 1274: [Nippon.com](https://www.nippon.com/en/japan-topics/c13702/the-battle-of-bun%E2%80%99ei-the-first-mongol-invasion-of-japan.html). That he led men at Takashima is not settled.
- Kalka 1223 and Mohi 1241: [Mohi](https://en.wikipedia.org/wiki/Battle_of_Mohi). Eltekeh, Lachish, Babylon in 703 and 689: [World History Encyclopedia](https://www.worldhistory.org/sennacherib). Tapae and Sarmizegetusa: [Trajan's Dacian Wars](https://en.wikipedia.org/wiki/Trajan%27s_Dacian_Wars). Whether Olaf was at Maldon is disputed: [Maldon](https://penelope.uchicago.edu/~grout/encyclopaedia_romana/Britannia/anglo-saxon/maldon/tryggvason.html).

Checked on 2026-12-28, encyclopedias again:
- Sudoměř (knights against wagons on a dam, ended by night and fog): [Sudoměř](https://en.wikipedia.org/wiki/Battle_of_Sudom%C4%9B%C5%99). Malešov (7 June 1424, rock-filled wagons rolled downhill): [Malešov](https://en.wikipedia.org/wiki/Battle_of_Male%C5%A1ov). Německý Brod: [Radio Prague](https://english.radio.cz/node/8738591).
- Halidon Hill as the pattern for Crécy, and Genoese crossbowmen at both Blanchetaque and Crécy: [The Past](https://the-past.com/feature/the-battle-of-crecy-26-august-1346/), [World History Encyclopedia](https://www.worldhistory.org/article/1510/battle-of-crecy/).
- Yoshitsune: Uji, Awazu, the attack from behind at Ichi-no-Tani, Yashima taken from the land, and his end at the Koromo river in 1189: [Yoshitsune](https://www.newworldencyclopedia.org/entry/Yoshitsune), [Ichi-no-Tani](https://en.wikipedia.org/wiki/Battle_of_Ichi-no-Tani), [Yashima](https://en.wikipedia.org/wiki/Battle_of_Yashima).
- Subutai at Kalka, Kiev and Mohi, where crossbowmen held the bridge at night: [HistoryNet](https://historynet.com/right-hand-khan/), [the invasion of Europe](https://en.wikipedia.org/wiki/Mongol_invasion_of_Europe).
- Sennacherib: Kish 703, Lachish 701, Halule 691 (won at heavy cost, says one), Babylon 689: [World History Encyclopedia](https://www.worldhistory.org/Sennacherib/), [Universalis](https://www.universalis.fr/encyclopedie/sennacherib-sin-ahe-eriba/).
- Trajan: Tapae 101, Sarmizegetusa 106, the failure at Hatra: [Dacian Wars](https://en.wikipedia.org/wiki/Trajan%27s_Dacian_Wars), [Trajan](https://www.worldhistory.org/Trajan/).
- Harald: the guard, Sicily with Maniakes, Bulgaria, Fulford on 20 September and Stamford Bridge on 25 September 1066: [English Heritage](https://www.english-heritage.org.uk/learn/histories/1066-and-the-norman-conquest/northern-battles-1066/), [TheCollector](https://www.thecollector.com/harald-hadrada-last-viking/).
- Trebia: about 2,000 hidden men under Mago, foot as well as horse: [History of War](https://www.historyofwar.org/articles/battles_trebia.html). Trasimene: light troops hidden in woods on the heights: [Livius](https://www.livius.org/articles/battle/lake-trasimene/).

What the story pages may say is in `docs/HISTORY-<campaign>.md`, one for each.

From memory and not yet checked: everything marked * above; Malešov; how good Hannibal's horse and elephants were at Zama; every army's size.

# Frame: the campaign, and buying an army (2026-12-27)

Status (2026-12-28): **accepted, step 1 begun.** Hannibal's five battles can be played one by one from the setup screen, marked "in testing". There is no story, pay or shop yet. Carthage wins them 48 to 63 times in 100 with the Captain on both sides (KILLGATE round 79).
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

## Which campaign fits what we have
"Mix" is where its men would come from. Only Hannibal's are built.

| Army | Who you follow | Battles | The enemy's mix |
|---|---|---|---|
| **Carthage** | Hannibal, 219 to 202 BC | Saguntum (siege), Trebia, Lake Trasimene, Cannae, Zama | **Built:** Saguntum (Carthage's and Rome's foot), four Romes, with Gauls at the Trebia and Numidians at Zama |
| **The samurai** | Takezaki Suenaga, 1274 to 1281 | Akasaka and Torikai-gata (1274), the wall at Hakata, the raids on the ships, Takashima (1281) | The Mongols as they are; Chinese and Korean foot from Assyria's shield-bearers and the Mongol levy |
| **Hussites** | Jan Žižka, 1420 to 1424 | Sudoměř, Vítkov Hill, Kutná Hora, Německý Brod, Malešov | Knights and men-at-arms from England, crossbowmen from the Hussites. Vítkov is our hill map almost as it stands |
| **England** | Edward III, 1346 to 1347 | Caen (storm), Blanchetaque (ford), Crécy (hillside), Calais | The same knights in French colours. The three middle maps are already ours |
| **The Mongols** | Subutai, 1223 to 1241 | Kalka River, Vladimir (siege), Mohi (river crossing) | Hungary: knights, crossbowmen, wagons. The Rus': the Viking foot with Mongol-style horse |
| **Assyria** | Sennacherib, 703 to 689 BC | Kish, Eltekeh, Lachish (siege), Halule, Babylon (siege) | Babylon and Elam from Assyria's own foot and archers, repainted. Eltekeh was against Egypt and Kush: on hold with Egypt |
| **Rome** | Trajan, 101 to 117 | Tapae, Adamclisi, Sarmizegetusa (siege), Hatra (siege) | Dacians from Vikings and Gauls; Hatra from horse archers and slingers |
| **The Vikings** | Olaf Tryggvason, about 991 to 1000 | Maldon, London (994) | The English from Viking foot; only two land battles found. Consider another leader |

Order proposed: Hannibal, Žižka, Edward III (the same knights in other colours), Subutai, Suenaga, then the rest.

## Hannibal, battle by battle
| # | Battle | Map | What makes it that battle | What history did |
|---|---|---|---|---|
| 1 | Saguntum, 219 BC | Siege, you storm | The first lesson in ladders and the ram | Fell after about eight months |
| 2 | Trebia, December 218 | River, Rome attacks | Rome comes across the ford first; a few of your men start hidden on its flank | The Romans were drawn out onto ground he had chosen |
| 3 | Trasimene, 217 | New: a lake along one side, woods on the other | You start in the woods, Rome strung out on the shore | A Roman army ambushed on the lakeside path |
| 4 | Cannae, 216 | Open field, river on one edge | Rome has far more men (24 to 17), though not more value; you win by getting round it | The larger army was surrounded and destroyed |
| 5 | Zama, 202 | Open field | Rome has the better horse, for once; your elephants are raw | Hannibal lost. **You may win it**, and the ending says what that would have changed |

New ground needed: one map (the lake) and one rule (men who start hidden). The other three are maps we have.

## How a campaign plays
1. **A page of story, then the battle, then a page.** Three or four sentences each: where you are, who stands against you, what winning buys. It says plainly what is known and what the game made up.
2. **You lead one army through all five.** It starts at the standard 42 points.
3. **After each battle you are paid in points of army value**, more for a clean win. You spend them in the shop.
4. **The fallen cost half to replace.** A victory with your army intact is worth more than a bloody one, and a poor battle hurts the next without ending the story.
5. **Veterans.** Men who come through two battles may be given one small mark, one for each kind of unit (say, a slinger with a fourth shot). At most three marks in an army. Each is measured like any other rule.
6. **Losing:** fight it again as it was, or march on beaten: no pay, and the fallen still to replace. At Zama it is the end either way.
7. **The enemy grows on a fixed line written into each battle**, not by what you bought. If it kept pace with you, buying would mean nothing.

## The shop: an army by value
- **Prices are the values the game already uses** (a longbowman 3, billmen 1, an elephant 5). They came from measurement, not from history.
- **Setup setting: standard army, or your own up to 30, 42 or 54 points.** Both sides get the same purse. The computer buys from three lists measured for each army.
- **Limits, so nobody brings eight elephants:** one Commander; 12 to 24 men; no more than two of a kind above the standard army for anything worth 3 or more; at least a third of the points in foot.
- **The risk is real.** A set army is balanced once; a bought one has thousands of forms, and one of them will be too strong. So before it goes on the page, the computer plays armies of random
  purchases against each other, and any unit whose extra copies keep winning gets dearer or a lower limit. The prices are only right if a point buys the same everywhere.

## Saving
One campaign under way for each army, kept on the device, as a battle is now. Each battle keeps the rules it began with. A record of the whole campaign can be copied for our talks.

## Build order
| Step | What | Passes when |
|---|---|---|
| 1 | The shop on the setup screen, standard limits | Random bought armies: no unit's extra copies win above 55% |
| 2 | Hidden men and the lake map | Rule checks pass; Trasimene can be won by either side |
| 3 | Hannibal's five battles without story, played by the computer | Captain-level play wins each battle 50 to 70% of the time, Cannae and Zama the hardest |
| 4 | Story pages, pay, replacing the fallen, saving | The author plays it through |
| 5 | Veterans | Each mark moves the result by 2 to 6 points in 100 |
| 6 | Žižka: the knights as a mix, then his five battles | As step 3 |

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

From memory and not yet checked: Malešov, Kish, Halule, Adamclisi, Hatra; the hidden men at the Trebia; how good Hannibal's horse and elephants were at Zama; every army's size.

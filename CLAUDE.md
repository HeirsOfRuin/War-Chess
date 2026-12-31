# Campus Martius (the repo and files still say war-chess): working rules

- Read `docs/SPEC.md` first in every new session (the rules and every decision in the
  author's words), then `docs/KILLGATE.md` (what the numbers showed). Do not re-derive
  either from chat.
- `docs/ROADMAP.md` is all the open work and its order. Read it before starting anything; strike an item off in the commit that finishes it.
- Built with the HeirsOfRuin game-building skills (`Game-Workshop/skills/`). Read
  `game-building/SKILL.md` before writing game logic.
- The rules are `src/war.js`, pure: no DOM, no `Math.random`. The bot and the batch
  runner are `sim/`. `node sim/run.js <games> <depth> <label> '<rules JSON>'` runs a
  variant on four cores.
- When a result surprises, check the bot before the design. Round 1 read 160 draws out
  of 160; the search was scoring every win as a loss.
- After any change to the rules or their numbers, re-run the gate and put the numbers,
  with their run counts and ± error, in the commit message and in `docs/KILLGATE.md`.
- A rule choice taken off the settings must still play in battles begun under it: the default goes into `newDefaults` in `play/page.html`, never into `rules()`. `node sim/check-old.js` holds it.
- `node app/build.mjs` makes the Android app from the offline game (`docs/ANDROID.md`, step 4). Never commit `app/keys/`: the repository is public. Never make a new key in place of a lost one without asking the author: the phone would refuse the update, and removing the app removes its saves.
- `node play/build.mjs` also makes the offline game, one file (`play/offline.mjs`). After touching the page, the build or anything in `art3d/`, run `node sim/check-offline.js`: it plays it from disk with the network off. `node sim/check-board3d.js` holds the 3D board's weight: anything that changes what casts a shadow must set `shade` in `art3d/table.js`, or the shadow stays behind. In the offline game `localStorage` in the page becomes `CM_STORE`, which is IndexedDB: Chrome loses localStorage for a page opened from a file. `node sim/check-phone.js` holds the Back button and the sound: a new panel or page must count in the page's `depth()`, or Back will skip it. In the page the browser's history is `window.history`; `history()` is the page's own. A new thing kept in `localStorage` that a player would miss goes in `SAVED` in the page.
- `node sim/check-armoury.js` checks the shared stock of shots; run it after touching shooting, the pilum or supply carts.
- `node sim/check-siege.js` and `node sim/check-waves.js` check the siege and the reinforcements rule by rule; run both after touching either. `node sim/check-hill.js` does it for the slope (`hillStop`). `node sim/check-climb.js` does it for the computer's bowmen when it storms a hill. `node sim/check-ambush.js` does it for hidden men and the lake. `node sim/check-shop.js` does it for bought armies. `node sim/check-assyria.js` does the same for Assyria.
- `SEED=<n>` gives `sim/run.js` new games, and each result prints its seed. A confirming run uses seeds never used before: rounds 53 and 54
  were once reported as new games and were the same ones.
- On the hill and in the siege both sides start with the standard army, and extra men come as reinforcements (`rules.reserves`, `waveAt`,
  `setup.reserves`; the figure for each pairing is `HILL_EXTRA` and `SIEGE_EXTRA`). Never crowd the board at the start instead.
- A change is pushed together with every document it makes out of date (SPEC, KILLGATE, the FRAME file's status, this file), and
  the playtest page is updated when what it plays has changed (the author, 2026-12-27: "make sure updates are pushed to keep consistent and accurate").
- The campaign is `docs/FRAME-campaign.md`. Its battles are `src/campaign.js`; its enemies are `src/mixes.js`, men of the eight armies repainted (`enlist` in `art3d/table.js`). Never draw a new army for it (the author, 2026-12-28). the shop (`src/shop.js`) is built and open from the setup screen. Egypt is on hold at the author's word.
- The menu writes itself from the game's tables (docs/STYLE.md, "The menu"). Never add a campaign, battle, army or map to it by hand; a new kind of page is one line in `PAGES` in `play/page.html`.
- A part that changes nothing is redesigned or removed, never excused.
- History is from memory until checked; say so beside the claim.
- Art direction is `art/direction.html`: each army in its own period's art. The badge and
  terrain drawings sit between `// <pieces>` markers there; `npm run play` builds the
  playtest page (`play/page.html` -> `dist/war-chess.html`) with them and with the real
  `src/` rules and `sim/bot.js`. Never copy rules or art into the page by hand.
- The campaign's road (army, fallen, pay, order) is `src/road.js`, pure; its words are `src/story.js` and say only what `docs/HISTORY-<campaign>.md` allows. `node sim/check-road.js` checks both; `sim/road.js` plays whole campaigns. Measure the whole road after changing any battle on it: a change to one moves the army that reaches the next.
- A veteran's gold ring is -1 in `s.w`, where a wound is 1. Test `s.w[q] > 0` for wounded, never `s.w[q]` alone. `node sim/check-veterans.js`.
- The enemy's standing orders in each campaign battle are `src/orders.js`, from what that army did on the day; a new campaign battle needs them (the author, 2026-12-29). `node sim/check-orders.js` checks them.
- What the computer knows about tactics is `src/mind.js` (what it counts), `src/plans.js` (each army's plan and what each setting knows) and `src/ground.js` (tiles and formations, generated) (`docs/FRAME-tactics.md`). On the hill it uses none of them. A plan goes in only when it beats the plain computer on new games.
- Sounds are `play/sound.js`, made from numbers; `hear()` in `play/page.html` says which move makes which (`docs/STYLE.md`). No sound may warn of a move to come.
- The grass, the table under the board, each battlefield's light and the ring colours are `art3d/scene.js` (`docs/STYLE.md`, "The setting").
- The 3D board is `art3d/table.js`, approved 2026-12-24 and framed in `docs/FRAME-art3d.md`. The
  playtest page uses it for all eight armies (`troops.js`, `troops2.js`, `troops3.js`, shared `parts.js`), in the painted style or in maple or
  marble (`carve.js`; its pieces are separate, simpler sculpts in `carved.js`, cut into one piece by `block.mjs` at build time), with the flat
  board as a choice and as the fallback. It knows no rules: the page's `scene3()` tells it what to draw. `node art3d/build.mjs`
  builds the look sample from the same file. Figures and ground are sculpted in code; `vendor/` is three.js 0.170 (MIT), unedited.
- `src/setup.js` holds the formations and terrain placement for both the page and the
  sim. Moving it out of `sim/sim.js` replayed ten recorded games byte for byte.
- Decisions go in the SPEC's dated table with the author's words quoted.
- Scratch files are `tools/_*` or `*.tmp.*` and are never committed.
- Do not open a pull request unless the author asks.
- **It is to be a board game** (the author, 2026-12-28; `docs/FRAME-boardgame.md`). The armies' own pieces and rules stay ("I like the uniqueness of each army"), but an army is the same on every battlefield: no reinforcements, clock, engine or set-up that depends on which armies are playing. Campaign battles may have their own armies.

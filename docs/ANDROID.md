# Campus Martius on Android: where to begin (2026-12-30)

The author: "What begin with on the android app". Read as: what do we start with? Step 2 is built (2026-12-30); the rest is not.

**Recommendation: wrap the page we have.** The game is already one page that runs in a phone's browser. Putting that page inside an Android app keeps one set of rules, one computer player and one look. Rewriting it for Android would mean two games to keep in step.

## In this order
1. **Time it on the author's own phone.** It has never been done (ROADMAP 17). Frames a second with the 3D board, how long the computer thinks at each rank, heat and battery over one battle. If the 3D board is too slow, that changes everything after it.
2. **Make it run with no network. Done.** `node play/build.mjs` also makes `dist/campus-martius-offline.html`: the whole game in one file of 6.3 MB, with the fonts and the 3D figures inside. `node sim/check-offline.js` opens it from disk with the network off, fights, closes it, opens it again and carries its saves to a second device.
   - It keeps its own saves. Settings, "Move your saves" copies them as text from one copy of the game and takes them in at the other.
   - **Not known until it is tried on a phone:** whether the phone's browser keeps saves for a page opened from its files. Some do not. The app (step 4) would not have that trouble.
3. **Phone manners.** The Back button should step back through the menu and never throw away a battle; the game should save when it is put away; sound should stop when it is; there is no icon or opening picture yet.
4. **Wrap it** with Capacitor, a free tool that puts a web page in an app, and make a test file (an APK) to install by hand.
5. **The store, only if wanted.** It needs a Google developer account, a privacy page and a round of testers. The terms and the fee are to be checked on the day.

## Risks
- Saved games in the page on claude.ai will not follow into the app. "Move your saves" in the settings carries them over.
- Older phones may not manage the 3D board. The flat board is there to fall back on.
- Android's own web view is updated apart from the app, so test on more than one phone.

# Campus Martius on Android: where to begin (2026-12-30)

The author: "What begin with on the android app". Read as: what do we start with? Steps 2, 3 and 4 are built (2026-12-30).

**Recommendation: wrap the page we have.** The game is already one page that runs in a phone's browser. Putting that page inside an Android app keeps one set of rules, one computer player and one look. Rewriting it for Android would mean two games to keep in step.

## In this order
1. **Time it on the author's own phone.** It has never been done (ROADMAP 17). Frames a second with the 3D board, how long the computer thinks at each rank, heat and battery over one battle. If the 3D board is too slow, that changes everything after it.
2. **Make it run with no network. Done.** `node play/build.mjs` also makes `dist/campus-martius-offline.html`: the whole game in one file of 6.5 MB, with the fonts and the 3D figures inside. `node sim/check-offline.js` opens it from disk with the network off, fights, closes it, opens it again and carries its saves to a second device.
   - It keeps its own saves. Settings, "Move your saves" copies them as text from one copy of the game and takes them in at the other.
   - **Saves were being lost, and are not now (2026-12-30).** For a page opened from a file, Chrome's simple store (localStorage) read empty on 11 of 100 loads, and on 66 of 450 in a second test; a move made then wrote over the battle. For a page from a web address it was 0 of 300, so the page on claude.ai was never at risk. The offline game now keeps everything in the browser's sturdier store (IndexedDB), which was right 450 times of 450. It takes over what an older copy left.
   - **Not known until it is tried on a phone:** whether the phone's browser keeps anything for a page opened from its files. If it keeps nothing, the front page now says so. The app (step 4) would not have that trouble.
3. **Phone manners. Done, but for the author's phone.** `node sim/check-phone.js` holds all of it.
   - **Back** closes a panel or climbs one page of the menu. From laying the ground it returns to the menu. In a battle with nothing open it says "Press Back again to leave. Your battle is kept."
   - **Saving:** every move already saved the battle, so putting the game away loses nothing and nothing was added.
   - **Sound** stops when the phone is put away and does not catch up on coming back.
   - **Icon and opening picture:** a centurion's helmet on a walnut coin. `play/icon/icon.svg` is the drawing; `play/icon/make.cjs` makes the picture files, those for the app included. The offline game carries the icon and shows the opening picture while it loads.
   - **Not known until it is tried on a phone:** that a real press of Back does what the check's does, in Chrome with the offline file and on claude.ai, where the page sits inside another.
   - **A lighter 3D board (2026-12-30).** Counted at a phone's size, England against the Mongols; `node sim/check-board3d.js` holds it.

     | | Before | Now |
     |---|---|---|
     | Faces drawn when only the camera moves | 1,305,000 | 338,000 |
     | Faces drawn when a man walks | 1,305,000 | 668,000 |
     | Memory for the figures | 29 MB | 4 MB |

     Shadows are drawn again only when something other than the camera has moved. Seen small, the men have fewer faces; close to, they have them all, built one kind at a time so the zoom doesn't catch. A board slower than about 33 pictures a second draws less sharply, in two steps, and says so under View with its speed. **Since 2026-12-31 it goes back up** once it holds 50 a second or better: on the author's phone it ran at 60 and stayed blurred, because one stutter, most likely while the battle loaded, was enough and nothing undid it. A sharpness that has failed three times is not tried again. At rest it draws nothing, as before. The carved maple and marble pieces keep all their faces: 410,000 for a move of the camera, half what it was.
4. **Wrap it. Done: a test app to install by hand.** `ANDROID_HOME=... node app/build.mjs` makes `dist/campus-martius.apk`, 8.7 MB. `app/` is Capacitor 9.2.1, a free tool that puts a web page in an app, round the same offline game: a check on the built file found the two identical.
   - **To install:** open the APK on the phone. Android asks once to allow installs from that source. It needs Android 8 or later.
   - **Back** goes to the game first. With nowhere left to go it puts the app away and does not close it.
   - **Saves** are the app's own. "Move your saves" in the settings brings them from the browser or claude.ai. Removing the app removes them.
   - **The signing key is not in git, because this repository is public.** It is `app/keys/campus-martius-test.jks`, and the author keeps the copy. A phone takes an update only if it is signed with the same key; with a new key the old app, and its saves, must be removed first. It is for testing only: a store release gets its own.
   - **It runs on the author's phone (2026-12-31):** "The app opens and plays, Back works fine", and "The saves work". View read 60 pictures a second, drawn less sharply. Not known yet: heat and battery over a whole battle, and that an update installed over the app keeps its saves.
   - **Its page runs under Android's own bars.** The menu was laid under the three buttons at the bottom (the author's phone, 2026-12-31) and now ends above them; `node sim/check-phone.js` measures it at that phone's size.
   - **It can't be tried on this machine.** On a simulated Android 15 phone the app installs and starts, but the simulator's web view crashes on any page, even one of a single word in another app.
   - **Building needs** Java 21, the Android SDK (platform 37, build tools 36 and 37), `npm ci` in `app/`, and a network that reaches dl.google.com.
5. **The store, only if wanted.** It needs a Google developer account, a privacy page and a round of testers. The terms and the fee are to be checked on the day.

## Risks
- Saved games in the page on claude.ai will not follow into the app. "Move your saves" in the settings carries them over.
- Older phones may not manage the 3D board. The flat board is there to fall back on.
- Android's own web view is updated apart from the app, so test on more than one phone.

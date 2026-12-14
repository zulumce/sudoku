# Sudoku PWA

An offline Sudoku game you can install. There is no build step: upload the files as they are. Online accounts use Firebase, which is bundled in firebase.js.

## Features
- Ten levels: Easy, Medium, Hard, Expert, Master, Killer, Quadruples, Arrow, Sandwich, X-Sums. Quadruples, Arrow, Sandwich and X-Sums unlock together after 5 Killer wins. Easy and Medium are open at first. Winning 3 games on a level unlocks the next one. When the page runs inside another page (for example the claude.ai preview), every level is unlocked for testing. Puzzles are generated on the device and each has exactly one solution. Difficulty is set by how much guessing a solver needs, not only by the number of clues. Master keeps searching (for up to about 1.5 s) for the hardest puzzle it can find.
- Killer is a maths sudoku. Dashed cages must add up to the small sum in their corner, with no repeated number inside a cage. Usually only 0–4 numbers are given at the start.
- Quadruples: a small circle where four cells meet lists numbers that must appear somewhere in those four cells. There are 20 circles and only a few starting numbers.
- Arrow: the digits along an arrow add up to the digit in its circle.
- Sandwich: each number outside the grid is the sum of the digits between the 1 and the 9 in that row or column.
- X-Sums: if the first digit seen from that side is X, the first X digits add up to the outside number.
- Pencil notes. Notes in the same row, column and box clear themselves when you place a number.
- Undo, Erase and Hint.
- Mistake counter, with wrong numbers highlighted.
- Highlights for the selected cell's row, column and box, and for matching numbers.
- Each pad button shows how many of that number are left.
- Timer that pauses automatically when the app is in the background. There's also a manual pause.
- Progress is saved automatically, and best times are kept for each difficulty.
- Eight themes (tap the palette button): Light and Night (with a "Match phone" switch, on by default, that follows the phone's light/dark setting), Sepia (warm, yellowish and low-glare), Deep Blue (dark blue), Galaxy (stars and a large moon; numbers become the Sun = 1 and Mercury to Neptune = 2–9; star hint icon), Borges Library (a warm, softly lit wall of old bookshelves full of leather volumes, sets, stacks and leaning books; parchment board, book-spine number buttons; hourglass, quill and book icons), Nature (forest, hills and a river; drop, leaf and tree icons) and Sarajevo (kaldrma cobblestones; Sahat-kula, Sebilj, pigeon and džezva icons).
- Seven fonts plus Roman numerals (I–IX) and Eastern Arabic numerals (١–٩) options, bundled in `fonts.css` so they work offline: System, EB Garamond, Fraunces, Josefin Sans, Courier Prime, Space Grotesk and Caveat. Every font is under the SIL Open Font License. Each theme has a default font, which you can override.
- Keyboard controls on desktop: 1–9, arrow keys, Backspace, N for notes, H for hint, Space to pause, Ctrl+Z to undo.

## Deploy
The service worker needs HTTPS. Any static host works:

- **GitHub Pages:** push these files to a repo, then go to Settings → Pages → Deploy from branch.
- **Netlify:** drag the folder onto app.netlify.com/drop.
- **Your own server:** upload the files to any folder, for example `https://sudoku.its.ba/`.

Paths are relative, so the game also works from a subfolder.

## Install on a phone
1. Open the URL once while you're online.
2. **Android (Chrome):** open the ⋮ menu and choose *Add to Home screen* (or *Install app*).
3. **iPhone (Safari):** tap Share, then *Add to Home Screen*.

After that, it opens full screen and works with no internet.

## Updating
After you change any file, bump `VERSION` in `sw.js` (for example to `sudoku-v2`) so phones download the new version.

## Local testing
Run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Settings panel
Tap the gear (top right) to open Settings:
- **Account:** sign up (username, email and password), log in, play as guest, sync now, log out and reset a forgotten password.
- **Appearance:** themes, the "Match phone" switch and fonts.
- **Gameplay:** "Show mistakes instantly". ON: wrong numbers turn red and are counted. OFF: nothing is marked until the board is full, then wrong numbers are highlighted.
- **Friends:** add friends by username or email. They accept or decline your request. Tap a friend to compare: games won, your challenge record, who has the best time on each level, and wins over the last 14 days. **Challenge** a friend: you choose the level, theme and font, and you both get the exact same puzzle. The fastest correct finish wins, and hints are off. Your friend can accept or decline.
- **Notifications:** each player decides on their own device. With notifications off, a red dot on the settings button and an in-app message show new requests and challenges.
- **Saved games:** puzzles you left unfinished. When you start a new game before finishing the current one, the app asks: *Save for later*, *Don't save* or *Cancel*. Saved games show a mini board, the level, the date, the time played and how much is filled in. Tap one to continue it, use the bin to delete one (tap twice to confirm), or *Delete all* at the top. Up to 30 are kept, and they sync with your account.
- **Progress:** games won, win rate, day streak, time spent solving, wins over the last 14 days, best and average time per level, and recent games.
- **Help:** how to play every variant, with examples, plus the contact email hanan.zulum@gmail.com.
- **About:** credits (made by Hanan Zulum) and a short history of sudoku.

## Turning on online accounts (Firebase), one time, about 10 minutes
Until this is done, the game works fully, but only as a guest.

1. Go to https://console.firebase.google.com, click **Create a project**, give it a name (e.g. `sudoku`) and finish. Google Analytics is not needed.
2. **Authentication:** Build → Authentication → Get started → Sign-in method → **Email/Password** → Enable → Save.
3. **Database:** Build → Firestore Database → Create database → pick a location (e.g. `eur3 (europe-west)`) → **Start in production mode** → Create.
4. **Security rules:** in Firestore → **Rules**, replace everything with the contents of **firebase/firestore.rules** from this zip and click **Publish**. (The short version below covers only accounts; the file also covers friends and challenges.)
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /players/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
5. **Web app config:** Project settings (gear icon) → General → Your apps → click the **</>** (Web) icon → give it a name → Register app. Copy the values from the `firebaseConfig` it shows into **firebase-config.js**, replacing the `PASTE_…` placeholders.
6. **Allow your site:** Authentication → Settings → **Authorized domains** → Add domain → `YOUR-USERNAME.github.io`.
7. Upload the edited **firebase-config.js** to GitHub. The app picks it up the next time it is opened while online.

Notes:
- The Firebase `apiKey` is not a secret. It is meant to be in web apps; the security rules above are what protect the data.
- The Firebase code is bundled in **firebase.js** (Firebase JS SDK 13.5, Apache-2.0 license), so the app does not need any outside CDN.
- Progress is saved on the device first and synced when online: after each finished game, when settings change, and when the app is closed. When two devices disagree, wins and best times are combined, and the most recently used device's game in progress and settings are kept.

## Friends, challenges and notifications
These need online accounts (see above). Two levels of notifications:

**1. In-app (works as soon as accounts are set up, free).** The app checks for news while it's open: a red dot appears on the gear button, a message pops up, and, if the player turned notifications on, a phone notification appears while the app is open in the background.

**2. Real push (optional), delivered even when the app is closed.**
1. In the Firebase console, upgrade the project to the **Blaze** plan (Usage and billing). You add a card, but a small app stays inside the free quota, so normally it costs €0. You can set a budget alert of €1 to be safe.
2. Project settings → **Cloud Messaging** → Web Push certificates → **Generate key pair**. Copy the key into `vapidKey` in **firebase-config.js** and upload that file to GitHub.
3. Install Node.js (version 20 or newer) on your computer. Then, inside the **firebase** folder from this zip, run:
   ```
   npm install -g firebase-tools
   firebase login
   firebase use YOUR-PROJECT-ID
   cd functions && npm install && cd ..
   firebase deploy --only functions,firestore:rules
   ```
   (`firebase use` saves your project ID; you can also put it in `.firebaserc` instead of PASTE_PROJECT_ID.)
4. In `functions/index.js`, the region must match your Firestore location: `europe-west1` for `eur3` / Europe (the default), or `us-central1` for `nam5` / US.

The **firebase** folder is only for this setup. Don't upload it to GitHub Pages.

**Security rules:** the file `firebase/firestore.rules` replaces the short rules from the accounts section above, because friends and challenges need more rules. Either deploy it with the command above, or paste its contents into Firestore → Rules and click Publish.

**iPhone and iPad:** notifications only work when the app has been added to the Home Screen (iOS 16.4 or newer).

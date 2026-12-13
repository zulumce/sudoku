# Sudoku PWA

An offline Sudoku game you can install. It has no dependencies and no build step.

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

# spot-difference-game-15-dec-2026

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dajinxiaodui/spot-difference-game-15-dec-2026/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dajinxiaodui/spot-difference-game-15-dec-2026/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Lantern Lane — Spot the Difference.** Two near-identical, hand-drawn
canvas pictures sit side by side; somewhere between them, details have
quietly changed. A gull is missing. The lighthouse lamp went dark. The
owl lost its little hat. Find every difference before the clock — and
your three hearts — run out.

Three original scenes of rising difficulty, all art drawn in code
(no images, libraries or network requests):

1. **Harbour Morning** — 7 differences, 2:00 on the clock
2. **Market Lane** — 8 differences, 2:30, sneakier colour swaps
3. **Garden at Dusk** — 10 differences, 3:00, small details in the dark

Found differences get a gold ring and a tick on **both** panels, the big
counter always shows how many remain, a wrong click costs a heart and
5 seconds, hints pulse a blue ring near a hidden difference (−30), and
finds in a row build a streak bonus. Clearing a scene banks a time and
heart bonus; clearing all three wins the lane.

## Run it

Serve the `game/` folder with any static server and open it in a desktop
browser — it plays fully offline:

```sh
python3 -m http.server -d game 8080
# then open http://localhost:8080
```

Hand the entry in (copies `game/` and `screenshots/` to the output
directory and writes `dossier.json`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-spot2 node main.ts
```

## Controls

- **Mouse:** click either picture where the two differ.
- **Keyboard:** arrow keys (or WASD) move the dashed ring, Tab switches
  picture, Enter/Space marks, **H** hint, **P** pause, **R** restart scene.
- Buttons under the pictures do the same for hint, pause and restart.

## Layout

- `game/index.html` — page, HUD and cards
- `game/src/main.js` — rounds, marking, hearts, timer, hints, keyboard
- `game/src/scenes.js` — the three scenes and their difference lists
- `game/src/paint.js` — shared canvas painting helpers
- `main.ts` — hand-in program; `vendor/makefun-game.ts` — kit library
- `screenshots/` — real renders of the game mid-hunt

---
<sub>Entered on [make.fun](https://make.fun/?ref=qtgxrqfw&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

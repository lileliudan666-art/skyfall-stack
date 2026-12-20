# Skyfall Stack

A 60-second, one-button stacking game built for the Cloud9 x JetBrains
"Sky's The Limit" Hackathon 2026, Category 3 (Event Mini Game).

**Play it:** https://lileliudan666-art.github.io/skyfall-stack/ (booth
mode: https://lileliudan666-art.github.io/skyfall-stack/?booth=1) — no
build step, no dependencies, no account. You can also open `index.html`
locally in any modern browser.

**Repository:** https://github.com/lileliudan666-art/skyfall-stack

## How to play

1. Press **Start game**.
2. A block slides back and forth above the tower. Tap, click, or press
   **Space** to drop it.
3. The overhanging part is cut off and tumbles away, so the tower narrows
   as you climb.
4. Land within 4 px of perfect alignment for a **Perfect**: bonus points
   (30, +5 per combo step), the block widens again by 14 px, a floating
   score popup and rising-pitch chime mark the streak, and milestone
   messages fire at combo ×3 / ×5 / ×8. Near-misses say "So close".
5. Difficulty ramps smoothly: block speed rises every layer, with a level
   step (and backdrop colour change) every 8 layers, capped for fairness.
6. A complete miss shakes the screen, flashes red, and counts down your
   remaining misses ("Last chance" on the final one). Three misses — or
   the 60-second clock — end the run.
7. The results panel shows score, rank title, layers, Perfects, max combo,
   accuracy, and a "New best" badge when you beat the locally saved best.

Designed for a busy event booth: one button, rules in one sentence, a full
run in a minute, and a score/best-score loop that invites "one more try".
Press **F** (or open `index.html?booth=1`; `?booth` also works, `?booth=0` turns it off) for fullscreen booth mode: larger
HUD and messages, instructions hidden, miss dots, level backdrops, and a
big results panel readable from the queue.

## JetBrains tool used

**JetBrains WebStorm** is the IDE for this project. The committed `.idea/`
folder is the WebStorm project configuration and the evidence:

- `.idea/modules.xml` + `.idea/skyfall-stack.iml` — a WebStorm `WEB_MODULE`
  with the project root as content root.
- `.idea/misc.xml` — JavaScript language level set to ES6, matching the
  codebase (`const`/`let`, arrow functions, template-free string building,
  `roundRect` canvas calls).
- `.idea/vcs.xml` — Git VCS mapping for the project directory.

How it is used in the workflow: the whole game is one dependency-free
`index.html` (markup, CSS, and JavaScript), edited and run as a WebStorm
web project — open the folder in WebStorm and it loads as the module above;
the built-in preview / local server serves `index.html` for play-testing,
and the ES6 inspection profile matches the code style. AI assistance was
used alongside the IDE for scaffolding, iteration, and self-checks; the
honest, step-by-step account (including what was generated vs. hand-tuned
and what still needs screenshot evidence) is in `AI_SHOWCASE.md`.

> TODO before submission (not yet done, listed so nothing is overstated):
> capture the WebStorm screenshots listed in `AI_SHOWCASE.md` and record
> the demo video.

## Screenshots

Captured from the current game logic running locally (score/combo/tower
state are real run state; see the capture note in `AI_SHOWCASE.md` —
replace with in-browser captures in the same session as the video if
judges require browser chrome):

![Gameplay — Perfect combo ×6](docs/gameplay.png)

![Booth mode (?booth=1) — Level 2](docs/booth-mode.png)

![Results panel](docs/results.png)

Demo video script (2:35 storyboard, narration, shot list):
[docs/VIDEO_SCRIPT.md](docs/VIDEO_SCRIPT.md).
TODO: YouTube video link — not yet recorded/uploaded.

## Tech

- Pure HTML/CSS/JavaScript + Canvas, zero dependencies, zero build.
- Responsive: keyboard (Space/Enter), mouse, and touch share one input path;
  taps register on `pointerdown` with no double-fire, the canvas blocks
  scroll/zoom gestures, and small screens get a compact layout with
  safe-area padding.
- Best score in `localStorage`; no backend, no data collection.
- Sound is synthesized with WebAudio — no copyrighted assets.
- Background-tab safe: the clock does not jump when you return.

## Deploy the hosted demo (GitHub Pages)

Live: https://lileliudan666-art.github.io/skyfall-stack/ (booth mode:
https://lileliudan666-art.github.io/skyfall-stack/?booth=1).

This folder is a static site — no build step. To publish it:

1. Push this folder as the root of a public GitHub repository (branch
   `main`). The included `.github/workflows/pages.yml` deploys the folder
   as-is; `.nojekyll` keeps GitHub Pages from processing files.
2. In the repository, open **Settings → Pages** and set **Source** to
   **GitHub Actions** (one-time).
3. After the workflow runs, the game is live at
   `https://<owner>.github.io/<repo>/` and booth mode at
   `https://<owner>.github.io/<repo>/?booth=1`.
4. Paste that URL into "Play it" above and into the Devpost demo field.

Any other static host works the same way: serve `index.html` as-is.

Self-check before submitting: `node test/selftest.mjs` (syntax, touch /
keyboard / booth handling, scoring constants, required files).

## License

MIT — see [LICENSE](LICENSE).

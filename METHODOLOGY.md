# Methodology — Skyfall Stack (Category 3: Event Mini Game)

Methodology write-up for the Cloud9 x JetBrains "Sky's The Limit"
Hackathon 2026, Category 3. This is the final text; it can be pasted into
the Devpost submission form as-is.

## The problem

A booth mini game has seconds to win a passer-by. The rules must be
obvious without a tutorial, a run must fit between conversations, the
screen must read from the back of a queue, and the final score must make
the next person in line want a turn — and the player want one more.

## Approach

- **One-button core loop.** A block slides back and forth above a tower;
  one tap, click, or Space press drops it. The overhanging part is cut
  off and tumbles away, so the tower narrows and difficulty rises
  naturally — no menus, no instructions beyond one sentence.
- **60-second runs, three-miss limit.** A visible countdown and miss dots
  bound every run to about a minute, keeping the booth queue moving.
  Misses are unmistakable even in a loud hall: screen shake, red flash,
  a "MISS" popup, and a spoken-style countdown ("Last chance — one miss
  left!").
- **Perfect-combo scoring.** Landing within 4 px of perfect alignment is
  a Perfect: 30 points plus 5 per combo step, the block widens again by
  14 px, and feedback escalates with the streak — floating score popups,
  a pulsing combo counter, a rising-pitch chime, and milestone messages
  at combo ×3, ×5, and ×8. Near-Perfect landings say "So close", which
  is the moment a crowd reacts and a player retries.
- **Fair difficulty curve.** Block speed ramps a little every layer with
  a level step (and backdrop colour change) every 8 layers, capped so
  the late game stays challenging rather than impossible. An early
  version jumped +15% every 10 layers and felt like a wall; the smooth
  ramp fixed that.
- **Booth-first presentation.** Fullscreen booth mode (**F** key or
  `index.html?booth=1`) hides instructions, enlarges the HUD and messages,
  and ends on a large results panel — score, rank title, layers,
  Perfects, max combo, accuracy, and a "New best" badge — readable from
  the queue, with one-tap Play again. The clock is background-tab safe,
  so switching away mid-run never steals time.
- **Zero-friction tech.** Pure HTML/CSS/JavaScript + Canvas in a single
  file: no build step, no dependencies, no account, no data collection.
  Keyboard (Space/Enter), mouse, and touch share one input path — taps
  register instantly on `pointerdown` without double-firing, and small
  screens get a compact safe-area layout — so the same link runs on a
  booth screen, a laptop, or a phone. Deployment is a static GitHub Pages
  workflow with no build step. Sound is synthesized with
  WebAudio; there are no copyrighted assets. Best score persists in
  `localStorage`.
- **Built with JetBrains WebStorm.** The project is a WebStorm web module
  (`.idea/` configuration committed as evidence: `WEB_MODULE`, ES6
  language level, Git mapping), developed with AI assistance alongside
  the IDE. The full, honest workflow account is in `AI_SHOWCASE.md`.

## Verification

Each iteration was checked three ways before being kept: JavaScript
syntax validation, serving the folder locally and confirming the page
loads, and a headless simulation of the drop logic (Perfect, cut, miss,
combo scoring, level-up) against the design constants.

## Result

A complete, original, booth-ready game: understandable in seconds,
finished in a minute, and replayable for the high score — exactly the
loop an event mini game needs.

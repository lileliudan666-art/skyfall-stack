# AI-Powered Workflow Story — Skyfall Stack

Best AI-Powered Workflow Story bonus entry for the Cloud9 x JetBrains
"Sky's The Limit" Hackathon 2026, Category 3 (Event Mini Game).

This document only describes what actually happened during development.
Anything not yet captured is marked **TODO** rather than described as done,
and no metrics are invented.

## Tools used

- **JetBrains WebStorm** — the IDE this project is set up for. The `.idea/`
  folder committed in this repository is the WebStorm project
  configuration: a `WEB_MODULE` (`skyfall-stack.iml`), module registry
  (`modules.xml`), JavaScript language level ES6 (`misc.xml`), and a Git
  VCS mapping (`vcs.xml`). Opening the folder in WebStorm loads it as that
  module; `index.html` is previewed/served from the IDE for play-testing.
- **AI coding assistance** — used alongside the IDE for the one-page design
  draft, the first playable scaffold, polish iterations, and automated
  self-checks (syntax check, local-server check, logic simulation),
  described step by step below. Every generated change was reviewed and
  re-verified before being kept.

### Game screenshots (captured 2026-12-18)

- `docs/gameplay.png` — core gameplay, Perfect combo ×6, score 255.
- `docs/booth-mode.png` — booth mode (`?booth=1`), Level 2, score 380.
- `docs/results.png` — results panel, score 450, 9 layers / 9 Perfects /
  ×9 max combo / 100% accuracy, "New best" badge.
- Capture note (honest method): the headless browser in the build
  environment could not start, so these were rendered from the game's
  own JavaScript executed locally — real tower/score/combo state and the
  game's actual canvas draw calls, composited with the page UI. They are
  not AI-generated artwork and no scores were invented, but they are
  also not in-browser screenshots; re-capture in a real browser during
  the video session below if browser chrome is required.
- Video script: `docs/VIDEO_SCRIPT.md` (2:35 storyboard + narration).
  Live demo: https://lileliudan666-art.github.io/skyfall-stack/ ; public
  repo: https://github.com/lileliudan666-art/skyfall-stack .
  TODO: YouTube link — not yet recorded/uploaded; do not fill it in until
  阿乐 records and uploads it.

### TODO — evidence capture checklist (not yet taken)

Capture everything in one session, in this order: screenshots 1–2 first,
then the video in item 3 (the edit–play clip is cut from the video).
General settings for all three: 1920×1080, browser zoom 100%, mouse
cursor visible, notifications off, no e-mail address, API key, licence
popup, or unrelated project/chat visible in frame. Hold every screen
still for 3–5 seconds so it stays readable when paused.

> 拍摄说明（中文）：按 1→2→3 顺序一次拍齐；分辨率 1920×1080、浏览器
> 100% 缩放、鼠标要露出来、关通知，画面里不要出现邮箱、API key、
> 授权弹窗或无关项目；每个界面停稳 3–5 秒再切。

- [ ] **1. Screenshot — JetBrains tool evidence**
  (`docs/webstorm-evidence.png`)
  - Interface: the full WebStorm window with this project open. Left
    Project tool window expanded showing `.idea/` (expand it so
    `skyfall-stack.iml`, `modules.xml`, `misc.xml`, `vcs.xml` are
    readable) plus `index.html`, `README.md`, `AI_SHOWCASE.md`,
    `METHODOLOGY.md`, `LICENSE`. Editor open on `index.html`, scrolled
    to recognisable game code (e.g. the Perfect/drop logic), file tab
    visible.
  - Clicks: open the `skyfall-stack` folder in WebStorm → expand
    `.idea/` → click `index.html` → scroll to the drop/Perfect code →
    screenshot the whole window (do not crop).
  - Must be readable in one frame: WebStorm UI/branding, project name
    `skyfall-stack`, the four `.idea` files, and real `index.html` code.
    This is the frame that proves a JetBrains tool was used; a cropped
    code-only shot does not count.
  - 中文：WebStorm 全窗口截图，左侧展开 `.idea/` 四个文件，编辑器打开
    `index.html` 并滚到 Perfect/落块逻辑处，不要裁图。

- [ ] **2. Screenshot — AI-assist editing session**
  (`docs/ai-workflow-session.png`)
  - Interface: `index.html` in the editor next to the AI assistant
    session actually used (in-IDE panel, or WebStorm and the AI session
    side by side if the assistant runs outside the IDE). Show one real
    exchange — e.g. the combo-feedback or difficulty-curve change —
    with the human prompt, the AI's suggested change/diff, and the
    resulting code all readable; highlight/select the changed lines.
  - Clicks: open the AI session → scroll to that exchange → select the
    changed lines in `index.html` → screenshot both panes together.
  - Must be readable: prompt → AI suggestion → code in the file, i.e.
    the review step, not just a chat window. Only show the tool that
    was really used; do not stage a Junie/Air session that did not
    happen.
  - 中文：提示词、AI 建议、落到 `index.html` 的代码三样要同框可读；
    只拍真实用过的工具，不要摆拍没用过的 Junie/Air。

- [ ] **3. Video — submission demo (< 3 min, YouTube public) +
  edit–play clip/GIF cut from it**
  - Hard rules: total under 3:00 (target ≈2:35; judges need not watch
    past 3:00), uploaded to YouTube as **Public** (Unlisted does not
    comply), English narration or English captions, game audio only —
    no copyrighted music or third-party trademarks. After upload, open
    the link in a private/incognito window to confirm it plays logged
    out, then paste the link into the submission form.
  - Storyboard （分镜秒表，照此拍；每段多拍一遍备用）:

    | Time | Screen / clicks | Must be visible |
    | --- | --- | --- |
    | 0:00–0:12 | WebStorm: project tree with `.idea/` expanded, click `index.html`, then open/preview the game | JetBrains tool + project name; caption “Skyfall Stack — 60-second one-button booth game” |
    | 0:12–0:22 | Browser start screen; click **Start**; first 2–3 drops (click/tap/Space), one overhang cut piece falls away | Title, “One button. 60 seconds.”, HUD (time/score/combo/lives), cut-away mechanic |
    | 0:22–1:12 | One continuous real run: normal drops, at least one Perfect (popup “+30”, combo rises, block widens), reach Level 2 (8 layers, background shifts, “faster!”), one genuine miss (shake, red flash, “MISS”, lives dot empties) | Perfect/combo feedback, difficulty ramp, miss feedback; keep HUD in frame, no cuts mid-drop |
    | 1:12–1:27 | Press **F** (or the “Booth fullscreen (F)” button) and play 3–4 drops fullscreen | Booth mode: instructions hidden, enlarged HUD/score, readable from booth distance |
    | 1:27–1:42 | Finish the run (time out or third miss); hold on the results panel ~4 s | Score, rank title, layers, Perfects, max combo, accuracy (“New best” only if actually achieved) |
    | 1:42–2:07 | Back in WebStorm: change one value (e.g. speed cap or `PERFECT_PX`), save, refresh the game, replay a few drops showing the difference; flash `AI_SHOWCASE.md` | The edit–play loop and the AI workflow doc — this segment is also the bonus evidence |
    | 2:07–2:25 | Repository page: file list, MIT licence in About, README “JetBrains tool used” section, demo link | Public repo + licence + WebStorm evidence + playable demo |
    | 2:25–2:35 | Closing frame: game title, demo URL and repo URL as large text, hold 5 s | URLs readable when paused |

  - Edit–play clip/GIF: export 1:42–2:07 (≈25 s) as a standalone clip
    or GIF for this showcase; it must show value changed → save →
    refresh → visibly different replay, in that order.
  - 中文：总长压到约 2:35、必须 YouTube 公开（不能 Unlisted）、英文
    解说或英文字幕、只用游戏原声；上传后用无痕窗口验证能播。1:42–2:07
    那段单独导出就是 edit–play 短片。

## How the workflow went

1. **Requirements first.** Before any code, the official hackathon rules
   were read and turned into a checklist: Category 3 booth mini game, at
   least one JetBrains tool, public open-source repository, playable demo
   link, under-3-minute public YouTube video, methodology write-up, and
   this AI showcase for the bonus. Design decisions were checked against
   that list, not added afterwards.
2. **Design on one page.** The concept was fixed before implementation:
   60-second runs, one button, sliding block, overhang cut away, Perfect
   drops (within 4 px) widen the block and build a combo, three misses end
   the run. The booth constraint — rules obvious in seconds, a full run
   between conversations — drove every choice.
3. **First playable scaffold.** AI assistance generated the initial
   single-file game (`index.html`, zero dependencies): canvas tower,
   overlap cutting, Perfect detection, HUD, localStorage best score, and
   WebAudio-synthesized sound. The scoring constants (Perfect 30 + 5 per
   combo step, +14 px width recovery) came from the design page and were
   kept after play-testing the loop.
4. **Booth mode iteration.** A fullscreen booth mode was added next
   (**F** key or `index.html?booth`): hidden instructions, larger HUD,
   cut-off pieces tumbling away, miss dots, backdrop colour shifting per
   level, and a background-tab guard so the clock does not jump when the
   booth screen loses focus.
5. **Feedback polish.** Combo feedback (floating score popups, HUD pulse,
   rising-pitch chime, milestone messages at ×3/×5/×8, "So close" for
   near-Perfect landings), miss feedback (screen shake, red flash,
   remaining-miss countdown with a "Last chance" warning), a smoother
   difficulty curve (speed ramps every layer, level step every 8 layers,
   capped), and a proper results panel (score, rank title, layers,
   Perfects, max combo, accuracy, "New best" badge).
6. **Verification each round.** After every change: JavaScript syntax
   check, serving the folder locally and confirming the page loads, and a
   headless simulation of the drop logic (Perfect, cut, miss, level-up,
   combo scoring) to confirm the numbers still match the design. Results
   were reported honestly, including what was *not* yet done (hosted demo,
   video, screenshots, repository publication).

7. **Touch + deployment close-out.** Mobile/touch input was hardened
   (instant `pointerdown` taps with click suppression, canvas gesture
   blocking, compact small-screen layout), `?booth=1` was made explicit,
   and a GitHub Pages workflow plus a Devpost field-by-field checklist
   (`DEVPOST_SUBMISSION.md`) were added so publishing is a push, not a
   project. A runnable self-check (`node test/selftest.mjs`) now covers
   syntax, input handling, booth parameter, scoring constants, and the
   required submission files.

## What worked / what didn't

- **Worked:** fixing the design and scoring constants on one page before
  generating code. The scaffold landed close to the intended feel, so
  iteration time went into feedback and booth readability instead of
  re-balancing the core loop.
- **Worked:** keeping the game a single dependency-free file. Judges and
  booth visitors open one link; there is no build to break, and the
  WebStorm project stays a plain web module.
- **Didn't (at first):** the original difficulty step (+15% speed every
  10 layers) felt like a wall. It was replaced with a per-layer ramp plus
  a smaller level step every 8 layers, capped so late game stays fair.
- **Didn't (at first):** misses were silent apart from a dot change —
  easy to miss on a loud booth floor. Shake, red flash, popup, and an
  explicit remaining-miss message fixed that.

## Evidence

- `.idea/` — WebStorm project configuration (in this repository).
- `METHODOLOGY.md` — the category methodology write-up.
- `test/selftest.mjs`, `.github/workflows/pages.yml`, `DEVPOST_SUBMISSION.md`.
- TODO screenshots/clip listed under "Tools used" above; they will be
  added from the real WebStorm session before submission, not mocked up.

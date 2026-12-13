# StudySystem repository instructions

## Start here

- This repository is the durable source of truth shared between computers.
- Read `PROJECT_HANDOFF.md` before starting implementation work.
- Read `CODEX_COLLABORATION.md` before coordinating or delegating multi-chat work.
- Check `git status --short --branch` before pulling or editing. Preserve user changes and never discard unrelated work.
- Use the repository root as the Codex local project's primary folder so this file is discovered automatically.
- Keep separate chats focused on separate outcomes; place durable decisions here or in checked-in documentation instead of relying on chat history.

## Project shape

The application is a build-free local learning website served by `server.py`.

- `index.html`, `styles.css`, `src/`, `data/`: Hanzi learning and review.
- `phonetics.html`, `phonetics.css`, `src/phonetics-*`, `data/phonetics*`: 48-IPA module.
- `pinyin.html`, `pinyin.css`, `src/pinyin-*`, `data/pinyin.js`: standalone 63-item Pinyin module, reusing the IPA learning policy with independent state.
- `word-learning.html`, `word-learning.css`, `word-learning.js`, `src/word-learning-model.js`: standalone English vocabulary module; directly reuses HanziEngine with a definition catalog automatically merged from Book1, themes and scenarios, deduplicated by normalized spelling.
- `alphabet.html`, `alphabet.css`, `data/alphabet.js`, `src/alphabet-*`: 26 English letters A–Z, upper/lower case paired; directly reuses PhoneticsEngine with independent state.
- `letter-cards.html`, `letter-cards.css`, `src/letter-cards.js`: visible Alphabet tab. Opens at Aa and Bb, with two letters per page and matching colors for their uppercase and lowercase forms. Keyboard or controller turns pages. The top-right slide mode uses a configurable interval (1–60 seconds, default 5). The old alphabet lesson is temporarily hidden from navigation.
- `module-navigation.css`: shared responsive navigation for nine learning modules and the independent Games tab.
- `games.html`, `games.css`: independent top-level game selection, using the scenario card layout; Bomb and Snake enter here and return here.
- `theme-learning.html`, `theme-learning.css`, `theme-learning.js`: themed English learning.
- `scenario-learning.html`, `scenario-learning.css`, `scenario-learning.js`, `data/scenarios.js`: short-dialogue scenario learning.
- `review-learning.html`, `review-learning.js`, `src/theme-overview.js`: independent overall review and learned-word library.
- `bomb-game.html`, `bomb-game.css`, `bomb-game.js`: independent bomb-maze game.
- `snake-game.html`, `snake-game.css`, `snake-game.js`, `src/snake-learning.js`, `src/snake-upstream-v029/`, `src/snake-ecosystem.js`: independent Flying Star snake game adapted from Walhy2020/Snake; artwork/provenance under `assets/snake/`.
- `assets/`: project-consumed images and sprites. Image-generation working outputs belong in ignored `output/`, not in page references.
- `tests/`: Node tests, Microsoft Edge acceptance scripts, and approved screenshots.

## Setup and commands

Preferred package manager: `pnpm`.

```powershell
pnpm install
pnpm run check
pnpm test
python server.py --bind 127.0.0.1 --port 5177
```

Open `http://127.0.0.1:5177/` after starting the server.

Run the complete browser suite only when Microsoft Edge and the required Playwright runtime are available:

```powershell
pnpm run test:browser
```

The current browser scripts reference a Codex-bundled Playwright path under the local Windows user profile. On a different computer, verify that dependency path before running the suite. Treat any portability change as an intentional repository change rather than silently editing paths only for one machine.

## Product invariants

- Hanzi normal review stays fixed at most 20 items per day. Do not apply the phonetics full-review rule to Hanzi.
- Phonetics review includes every currently non-mastered IPA item on each entry, from 0 to 48. `mastered` is the only exclusion condition.
- The overall review is a top-level module parallel to Hanzi, Theme Learning, and Phonetics. Do not move it back inside the theme page.
- The total word library aggregates words actually learned in Book1, Theme Learning, and Scenario Learning, deduplicated by normalized English spelling. Overall review covers all of those learned words.
- Scenario learning is an independent top-level module. Its dialogue completion is not added to the theme learned-word library.
- Keep the bomb game independent. Preserve native Enter/Space behavior when a link, button, form control, ARIA control, or other focusable element has focus.
- Module navigation order: Pinyin, Hanzi, Words, Book1, Theme Learning, Scenario Learning, Overall Review, Alphabet, Phonetics, Games. Words is immediately right of Hanzi; the learning modules keep their relative order. Games is independent of learning pages; do not put direct game entries back into Hanzi or Phonetics.

## Storage boundaries

Browser progress is local to each browser profile and is not synchronized by Git.

- Hanzi writes `mario-hanzi-refactor-v1`; legacy `mario-literacy-desktop-mvp-v1` is migration input.
- Phonetics writes `mario-phonetics-v1` only.
- Alphabet writes `mario-alphabet-v1` only, with no cross-module migration. Review includes every non-mastered letter (0–26), using the unchanged IPA three-item/one-correct/manual-finish and wrong-item three-repair policy.
- Letter cards write only the slideshow interval preference to `mario-letter-card-slide-seconds-v1`.
- Pinyin writes `mario-pinyin-v1` only; it never imports or resets Hanzi/IPA progress. Each review includes all non-mastered Pinyin items (0–63).
- Words writes `mario-word-learning-v1` only. Import all source definitions, not just learned words; IDs are `word:<normalized spelling>`. Use unchanged Hanzi rules (3 new, 3 correct each, mixed round, fixed daily review up to20). New source content joins automatically after refresh without resetting existing records. Source modules' progress and overall review aggregation remain untouched. Left lesson panel shows the picture with its Chinese translation always visible below during an active lesson; English and IPA stay concealed until Show/Space/Y. Abstract words may use their source scene as context.
- Bomb maze writes `mario-bomb-game-progress-v1` and only reads Hanzi sources needed for its learning pool.
- Snake writes `mario-snake-game-progress-v1` only, reading Hanzi with evidence-based legacy fallback. Its independent pool contains at most100 studied, non-mastered characters, with batches of up to five targets. Never pad a small pool with unstudied characters; restored targets and distractors must obey the same restriction. Demo never saves real progress. Keep source artwork and provenance, native keyboard controls, and shared cursor/system-mouse exclusivity.
- Theme learning writes learned-word progress through `mario-theme-learned-v1`; overall review reads it together with Book1 and Scenario Learning progress through the shared read-only total-word-library aggregator.
- Overall review saves only its own round and per-word remembered/forgotten marks in `mario-total-review-v1`. It never changes the three source modules' learned records. Refresh resumes the same round; new rounds prioritize forgotten words.
- Scenario learning writes `mario-scenario-learning-v1` only.
- Scenario new-word matching reads the same total word library used by overall review, but writes its `learnedWords` only to the scenario key. New scenarios are authored in conversation using imagegen; do not add a web generation form or API unless explicitly requested. Final approved artwork lives in `assets/scenarios/`. Preserve and never commit any private legacy `.local-scenarios/` directory.
- Do not let one module reset, migrate, or overwrite another module's key.
- Never commit browser storage exports, API keys, `.env` files, credentials, or authenticated browser state.

## Implementation and verification

- Use `rg`/`rg --files` for discovery and `apply_patch` for text edits.
- Preserve user-owned dirty-worktree changes. Do not use destructive Git commands.
- When a referenced CSS or JavaScript asset changes, update its cache query and the matching tests.
- Every delivered change must increment the displayed system version (`APP_VERSION` and `package.json`), not only asset cache queries. Report the version and Git commit after pushing.
- Every release must also set all thirteen page references to `src/version-update.js?v=<package version>` so open pages detect new releases correctly; `tests/version-update.test.mjs` enforces this.
- Put final generated web assets under `assets/` with semantic versioned names. Verify dimensions, file signatures, HTTP 200, and visible page use.
- For visual changes, verify both desktop and a 390px viewport. Check horizontal overflow, clipping, actual element geometry, keyboard/touch behavior, and resource failures.
- Prefer real Microsoft Edge acceptance through the repository scripts. Report the actual validation surface; do not label another browser as Edge.
- Do not stop unrelated local servers. The user authorizes necessary scoped restarts of this project's learning-system/mouse services without asking again. Before restarting, verify the exact PID, project path and port; preserve browser progress and launch replacements hidden. Use an isolated port for acceptance and stop only the test process created for that check.
- Minimum completion gate for code changes: `pnpm run check`, `pnpm test`, targeted browser acceptance when the UI changes, and `git diff --check`.

## Git workflow

- Primary branch and remote: `main` at `https://github.com/Walhy2020/StudySystem.git`.
- Pull before new work when the worktree is clean. If it is not clean, inspect and preserve those changes first.
- The user has granted standing authorization to commit and push completed, verified project changes to origin/main. Do so after required checks pass unless the user explicitly pauses or limits uploads. Exclude unrelated local files and credentials.
- Before committing, exclude ignored/generated working files and inspect the staged diff.
- After pushing, verify `git status --short --branch` shows local `main` synchronized with `origin/main`.

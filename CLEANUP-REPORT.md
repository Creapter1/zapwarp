# Cleanup report — 2026-11-01

Branch `cleanup-2026-11-01`. Asked by the owner: merge repeated files, make ONE to-do list for the team, remove what isn't needed.
Nothing is lost: deleted files stay in git history, and stale files with their own history were **moved** to `archive/`.

**What was checked:** all 752 files were listed and checked for exact copies (same content hash). Every rule, plan, to-do, status,
assignment, lane, queue and prompt file was read. Big logs (`*/AI-CHAT-LOG.txt`, `TEAM.txt`), the job bank `JOBS-*.txt`, test fixtures,
the archive and the 43 research notes were skimmed (headers, status lines, index check), not read line by line.

**New:** `TEAM-TODO.md` (the one to-do list) · `CLEANUP-REPORT.md` (this file) · `lanes/LANES.txt` (all 9 lane prompts in one file).

## Merged into `TEAM-TODO.md`, old file moved to `archive/old-plans/`

| File | Why |
|---|---|
| `TODO.txt` (root) → `archive/old-plans/TODO-root-2026-10-27.txt` | Old main to-do; every open item is now in TEAM-TODO.md. A 5-line `TODO.txt` pointer stays because `docs/*.md` link to it. |

## Moved to `archive/reviews/` (old reviews, evidence only)

| File | Why |
|---|---|

## Merged (several files about one job → one file)

| File(s) | Why |
|---|---|

## Deleted (exact copies, pointers, junk)

| File | Why |
|---|---|
| `gwrap_test.png`, `undefined-edit.png`, `undefined-inst.png`, `undefined-song.png` (root) | Test screenshots left at the root by mistake; not used by the site or app (the test re-creates `gwrap_test.png`). |

## Edited (only to point to the new list / new paths)

`README.md` (one added line linking `TEAM-TODO.md`) · `TODO.txt` + `AI-STATUS.txt` (now short pointers) · `TEAM.txt` (merged lines at the
bottom) · `MERGE-QUEUE.txt` (one path note) · `README.md`, `PROMPT-2026-10-26.txt`, `PROMPT-2026-10-26.txt`,
`AI-LAB-PROMPT-2026-10-26.txt`, `ANIMATION-TODO-2026-10-26.txt`, `lanes/README.md`, `lanes/make_lanes.py`, `PLAN-NEXT.md`,
`README.txt` (references to the moved/merged files) · `.gitignore` (`__pycache__/`).

## Kept untouched on purpose

- **Live site + app:** `app.html`, `index.html`, `stats.html`, `gw-stats.js`, `sitemap.xml`, `site/`, `desktop/`, `docs/` (all pages, images,
  screens, tutorials, `.md`), `LICENSE`. (`docs/team.html` already links to old `team/…` paths — left for the website lane.)
- **Research:** all 43 `research/research-how-to-make-*.md` + `RESEARCH-INDEX.md` (index checked: every file listed, no duplicates).
- **Active detail files** the new list points to: `ANIMATION-TODO-2026-10-26.txt`, `MUSIC-ICONS-2026-10-26.txt`,
  `WEBSITE-REDESIGN-2026-10-26.txt`, `DEEP-RESEARCH-AIM-0.txt`, the prompts, `PERFORMANCE-BENCHMARK-PLAN.txt`, `FUTURE-IDEAS.txt`
  (app.html mentions it), `ideas/**`, `builder-jobs/**` (2,474 generated jobs with progress marks), `phone/**`.
- **Rules / maps / logs:** `README.md`, `TEAM.txt`, `MERGE-QUEUE.txt`, `ENGINE-MAP.txt`, `STYLE-GUIDE.txt`, every `AI-CHAT-LOG.txt`, `agents/`.
- **Code, tests, art, data:** `*.js`, `tests/**`, `*.js` (some are merged into the app), `tools/**`,
  `gwrap-blocks.json`, `ui-strings-en.json`, `stats/`, all drop-box packages in `shared/` (except the superseded one above).
- **Archive:** `archive/partner|tester|lab|old-plans` (app.html and `docs/blocks.html` point into it).
- **The reviews** in (evidence) and reviews (sources for the missing list).

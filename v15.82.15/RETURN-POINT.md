# Return point v15.82.15

- Saved from: main at commit 5a070ba (2026-12-15)
- What it is: Version 15.82.15: the Unverified question for a helper extension says which extension needs it

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### Web: update to the current desktop build (song voice volume, packs, Spark Studio v2, costume fixes) (e63b684, 2026-11-04)


### Add Terms of Service page (docs/terms.html) and link it from every docs page, the site footer and the sitemap (3af2859, 2026-11-09)

Plain-language terms for the website, web editor and desktop app: what G-Warp is (independent, beta),
your projects are yours, rights to content, acceptable use, extensions, AI helpers, online features and
privacy (visit counter, cloud variables, LAN, local bug reports with action log), MIT code and name,
no warranty, enforcement, changes, contact.

### Add a full site footer (like PenguinMod/TurboWarp) to the website and every docs page (9fcfcdd, 2026-11-09)

Columns: G-Warp (editor, docs, start, tutorials, changelog), Community (report a bug, source, team,
troubleshooting), Info (Terms of Service, safety + privacy, parents & teachers, credits, MIT licence),
Thanks to (Scratch, TurboWarp, PenguinMod), plus the not-affiliated line. Shared CSS in site/footer.css.

### Merge pull request #16 from Creapter1/terms-of-service (6b3ea7b, 2026-11-09)

Website: Terms of Service + full site footer
### Terms: add 'Kids and parents' (parent/guardian/teacher OK under 13 or local age, no data collected, online AI 18+) and a Song maker music licence (free to use, credit appreciated, no Content ID claiming, no selling raw songs) (04266b0, 2026-11-09)


### Website: more fun and high-tech look (electric grid, neon glow, block-shaped cards, animated wires) + Meet the crew (G-Spark, Grapher, Graffy) (65d8bb3, 2026-11-09)


### Website: the crew says hello when you hover (or tab to) their card (a3d26ac, 2026-11-09)


### Merge pull request #17 from Creapter1/terms-kids-music (31109aa, 2026-11-09)

Terms: Kids and parents + Song maker music licence
### Merge pull request #18 from Creapter1/website-fun (1f8e90e, 2026-11-09)

Website: fun + high-tech look, Meet the crew (with hello bubbles)
### Expand G-Warp terms and clarify privacy (a2da04a, 2026-11-20)


### Clarify G-Warp safety and privacy details (cb50208, 2026-11-20)


### Simplify public credits and AI disclosure (3ac8c29, 2026-11-20)


### Clarify MIT license coverage (ac4ad37, 2026-11-20)


### Update sitemap for current public pages (02f1e6c, 2026-11-21)


### Add robots.txt sitemap discovery (041e7a6, 2026-11-21)


### Remove subdirectory robots.txt Google ignores (0b81c98, 2026-11-21)


### Explain counter retention in privacy terms (7fe5454, 2026-11-21)


### Website: update the app to Beta v15.65.0 and sync the docs (5d6e7c8, 2026-11-22)

- app.html v15.65.0 (same as the owner's tested desktop build; the private
  local-AI helper gwarp-ollama.js is left out of the website build)
- helper files the new app loads: gw-turbo.js, gw-turbo-ui.js, gw-run-throttle.js,
  lan-live.js, the gw-song-*/gw-anim/bone/identity/sb3 modules, newer gw-perf.js and lan-share.js
- lib/jszip.min.js and lib/fontawesome (were loaded from CDNs before)
- gw-stats.js unchanged (the website counter stays on)
- docs: changelog v15.50-v15.65, credits list the bundled libraries and sounds
  with their licences, safety page mentions files loaded from unpkg.com

Checked: 76/76 automatic checks on the build, and a website smoke test over
http (loads, Developer mode off, a script runs, .sb3 export works).

### Sitemap: new dates for the updated app and docs pages (8c4454c, 2026-11-22)


### v15.66.0: SVG 360 and Big map tools (Developer mode) (68358de, 2026-11-23)

- gw-svg360.js: 3D turn of a vector costume on X/Y/Z, frames added as costumes
- gw-bigmap.js: giant X/Y scrolling maps and parallax side layers, plain Scratch blocks
- app.html: load both tools, sb3 addSprites helper, version 15.66.0
- changelog entry

### v15.67.0: Big map 1.1 (player + world objects) and SVG 360 1.1 (Play, ranges, turn code) (6343690, 2026-11-23)

- Big map: the Stage sends "map: draw" every frame, so layers and sprites use the same camera
- Big map: "Sprites on the map" - Player (camera follows, try-out keys) and World object roles
  add world x / world y code to the user's own sprites; "Add sprite code only"
- SVG 360: Play preview, "How far" (full / half / lean, odd frames for a lean),
  "Add turn code" My Block "show <folder> at angle (angle)", folder names never clash
- app.html: addSprites can add scripts to existing sprites and the Stage, imports My Blocks
- version 15.67.0, changelog

### v15.68.0: Song maker - Duplicate / Add under every phrase, Surprise keeps the length (0d5f2e1, 2026-11-23)

- a row under the grid: each phrase has its own Duplicate (copy goes right after it) and Add (empty phrase after it)
- Surprise me / Grapher no longer cut the song back to the old 45 s length; Generate and Surprise fill every part
- a slower surprise speed that would pass the 3-minute Scratch limit keeps the old speed
- changelog

### v15.69.0: remove the Turbo Player (top-bar 30/60 FPS button, second run engine) (a019faa, 2026-11-23)

Owner: not approved, not needed, made projects lag or break. Start / Pause / Stop always
use G-Warp's own engine; Scratch-style Turbo Mode stays in the More menu.
- app.html: no longer loads gw-turbo.js / gw-turbo-ui.js; version 15.69.0
- gw-turbo.js, gw-turbo-ui.js deleted
- gw-run-throttle.js: drop the Turbo Player flag
- changelog

### Merge pull request #20 from Creapter1/release-v15.66.0 (576d7d0, 2026-11-25)

v15.66.0 - v15.69.0: SVG 360, Big map, Song maker phrase buttons, Turbo Player removed
### G-Warp v15.70.18: website memory fix + Turbo-style fast code (step 1-2) (8323c80, 2026-11-26)

Tested with the real Scratch referee and the app test list; same build as the owner's desktop v15.69.0q.

### G-Warp v15.70.18 on the website (owner request) (3bf7e6d, 2026-11-26)

G-Warp v15.70.18 (memory fix + fast code)
### G-Warp v15.70.19 on the website (owner request): stage 2.4 speed + clean main (#22) (8a47a3a, 2026-11-29)

- gw-fast.js stage 2.4: hot loops as plain functions (faster made code for
  count, maths, if, text and plain loops), frame-steady timer, premade code.
- main cleaned: research notes and the old home page removed (they live on
  team; old main kept on backup-main-v15.70.18). README row updated.

### G-Warp v15.70.20 on the website (owner request): stage 3.0 speed + Scratch parity fix (36e8fe1, 2026-12-01)

- Scratch parity: a variable with the same name as an input of its My Block
  ("Set P1 (x1)" does "set [x1] to (x1)") now sets the variable, like Scratch
  (G-Warp set the input). Found in GTA ONLINE; its 3D points now move.
- gw-fast.js stage 3.0: small My Blocks written in place, call inputs as made
  code, variable homes kept per sprite, "contains" and typed "set" text made,
  pen and x/y position as made code, list adds keep Scratch's 200,000 limit.
- My Blocks inside each other: no 128 limit (Scratch: none); key scripts work
  before the green flag and after Stop; trophy card off the sprite list.
- Fair test (Turbo off, 30 FPS, 7 runs, middle value): every bench40 row
  G-Warp (lists 0.021 s vs TurboWarp 0.048, text 0.023 vs 0.057).
- Whole test list passed (team VS-TURBOWARP.md Table 10). Old main kept on
  backup-main-v15.70.19.

### G-Warp v15.70.21 on the website (owner request): Episode 5.1 - the look and motion are back (f06040d, 2026-12-01)

- Loop electricity and the running-block dot work again while a game runs
  (they were updated once every 5 s; made code now tells them where it is).
- Power-line sparks move every frame again; in-place My Block calls light
  their wire.
- Clicking a block category glides straight there (it scrolled three times:
  up, down, then there).
- "when backdrop switches to" is a hat again; dropdowns are as wide as what
  they show, like Scratch.
- Costumes tab shows the opened project's costume (it kept G-Spark).
- Pen, cloud variables, monitors, speech bubbles and the run glow keep their
  speed while a project runs.
- Whole test list passed; speed test still G-Warp on every row. Old main kept
  on backup-main-v15.70.20.

### G-Warp v15.70.22 on the website (owner request): no Developer mode for regular users (89855e5, 2026-12-02)

Developer mode exists only in the owner's admin desktop app. On the website (and in a downloaded
file) there is no Developer mode switch and ?dev=1 does nothing; the Project Book check follows
the same rule. Nothing else changes: the Episode 5.3 and 6 engine fixes stay on the owner's PC.

### Website uses the whole screen from left to right (owner request) (fbcd862, 2026-12-03)

- Landing page: no more 1080 px column. Every band runs edge to edge; on wide screens the hero
  screenshot is bigger, the crew cards lie down, the story runs in two columns beside "Good to know",
  the 4 steps share one row, the two big features sit side by side, and the small features, devlog
  and questions spread into columns. Phones and tablets keep their layout.
- Docs and tutorials (27 pages): full width, page list on the left, readable text in the middle and
  an "On this page" list on the right on wide screens (site/wide.css + site/wide.js).
- Footer: full width on every page.
The app itself (app.html) is not changed.

### G-Warp v15.70.23 on the website (owner request): the five ideas (8a0a10a, 2026-12-03)

- Power switches in the header (Code, Music, Art): each one lights its own wire across the page;
  switching a wire off dims its mascot. Remembered on the visitor's computer.
- Song maker player: three real songs made with the Song maker (Trap, Lo-fi, Rock), 30-second
  previews, nothing changed after the Song maker made them.
- Safety labels explain themselves on hover, focus or tap (the app's own wording, with an example).
- Animation flipbook: G-Spark's real costumes from the sprite library, slider, play and onion skin.
- Bug Hunter board: a ticker of the real bug reports on GitHub (security reports left out), with a
  Report a bug button.
- App: the "G-Spark Poses" sprite's costumes 2-4 were empty (drawn outside their frame); fixed.
Full test list: same results as v15.70.22.

### G-Warp v15.70.24 on the website (owner request): sprite folders drawn as folders (93d3d92, 2026-12-05)

- A sprite folder is drawn as a folder: its first 4 sprites inside, the folder name and how many sprites it holds.
- Softer folder colours; sprites of an open folder get a thin strip in the folder colour (no colour fill);
  one outline when a sprite inside a closed folder is selected.
- Folders work with the keyboard (Tab, Enter / Space) and tell screen readers their name, count and open / closed state.
Tile sprites are NOT on the website (desktop only, owner).
Full test list on the website build: same results as v15.70.23.

### G-Warp v15.70.25 on the website (owner request): all PC updates since Dec 2 except tile sprites (85520dc, 2026-12-06)

Song maker: 3D / 8D space, stereo mix, refined Playful sound, sparser modern tunes, 27 new melodies.
Effect maker (new tab): 23 kinds, stable filter, Room / Body / Snap polish.
Code area: hover shows what a drag picks up, Ctrl+drag one block, empty C blocks wrap like Scratch,
number arrows, Shift+click flag = Turbo. G-Spark animation fix and waddle walk.
Dec 2-3: speed and TurboWarp-compatibility work (Episodes 5.2-6), Scratch costume fonts, desktop updater
brings every script. Private files checked: clean.

### G-Warp v15.70.26 on the website (owner request): random Scratch projects strip (6445a96, 2026-12-08)

- Home page: a "Random Scratch projects" strip above Meet the Crew. Cards slide right to left;
  a card that has gone past the left side is removed and a new random shared Scratch project
  comes in. Every card credits its Scratch maker (link to their page) and opens the project in
  G-Warp. Pauses on hover/focus and off screen; still cards with reduced motion; keeps retrying
  after a Scratch outage.
- app.html: a project opened from G-Warp's own home page loads straight away; links from
  anywhere else still ask first. Includes all PC fixes since v15.70.25 (volume slider, clone
  volume, sprite pane, Bug Hunter idle fix, Song maker melodies and Surprise, .gb3 loading fix).

### Website: random projects strip fills faster and fills before it slides (ac8a690, 2026-12-08)

- Looks up 4 random project numbers at a time (most numbers are not shared projects),
  so a new card comes in about every second instead of every 4 seconds.
- The row fills up first, then starts to slide, so it never shows half empty at the start.

### Website: projects strip asks Scratch one number at a time again and fills before you scroll to it (415830f, 2026-12-08)

- Live check: TurboWarp's trampoline answers 4 parallel asks no faster than 1 at a time, so
  the strip is back to one ask at a time (lighter on their free service).
- The row fills while the page is open (only up to one row), so it is full by the time you
  scroll down to it; it slides only while on screen.

### Website: Google Search Console verification file (cdbcdc4, 2026-12-08)

Lets the owner's Google Search Console account confirm it owns
https://creapter1.github.io/gwarp/ so Google can index G-Warp.
Keep this file: removing it un-verifies the site.

### Bug robot (every hour) + rules for every contributor + one backup branch (3e3aa14, 2026-12-08)

- .github/workflows/bug-robot.yml + tools/bug-robot/hunt.mjs: every hour GitHub's own computers
  open random shared Scratch projects in this repository's G-Warp, run each for a few seconds
  (green flag, a key, a click) and file ONE issue per new kind of problem (label bug-robot):
  errors, freezes, projects that do not open, unsupported blocks. The same problem again only
  updates that issue's count; a closed issue that comes back is reopened. Free on public repos.
- AGENTS.md: the rules the bug hunter, the coder and every other agent read first: backup before editing,
  one smallest fix per bug, never delete, test, write down what was done, never touch main.
- tools/return-point.sh: saves main into the one backup branch (backup-return-point) before any
  change to main; that branch now holds every old backup-main version as a folder with its notes.

### G-Warp v15.71.0 on the website (owner request): faster run-without-screen-refresh blocks, variable boxes as saved, Song maker melody loop markers and Spark Studio button (befdd21, 2026-12-08)

- gw-warp.js (new): "run without screen refresh" My Blocks run as plain JavaScript (Cycles Raytracer 316K samples/s
  vs TurboWarp 269K on the same machine); long blocks still let the screen draw every 500 ms; off: GW_WARP_ON = false.
- gw-fast.js: pen blocks ask for a redraw; long deliberate warp frames are noted so the Bug Hunter does not call them
  freezes, hiccups or lag.
- Variable monitors open exactly as saved (place, mode, slider range, shown/hidden), Scratch look, right-click menu.
- Song maker: Melody loop row (red start / purple end on every loop), Spark Studio button next to every layer name,
  saved songs keep their melody (gw-song-recipe.js; old saved songs get it back from their seed).
- Checked: compiler vs real Scratch 83/83, engine diffs as before, Song maker tests, variable boxes, Bug Hunter,
  website tests, A and B lists, private check clean. Return point v15.70.26-b saved first.

### v15.71.0: version tags on gw-fast.js and gw-warp.js so browsers never mix a cached old file with the new page (c7cd080, 2026-12-08)


### Website: Song maker is the proudest part; Terms, Privacy Policy, Security and rules (9 Dec 2026) (582aba4, 2026-12-09)

Home page
- New "The Song maker" section right under the top (owner: "our most proud thing is
  the Song maker"): genre, mood and theme, Generate or Surprise me with Grapher the DJ,
  editing parts, Spark Studio, Save song to sprite or WAV, free to use. The song player
  moved here from "What's in it"; nav link added; hero line mentions it.
- Random Scratch projects: each card now links to its Scratch page (credit for the
  CC BY-SA 2.0 licence, and Report is there); a project Scratch took down (451) is
  skipped instead of pausing the strip for 10 s; licence and report note under the strip.

Legal and safety (all "Last updated: December 9, 2026", plain language)
- docs/terms.html rewritten: projects made by other people (home page strip, web
  loader, bug robot), CC BY-SA 2.0 and credit, no affiliation (Scratch, MIT, TurboWarp,
  PenguinMod), Song maker music rules, acceptable use, no warranty, changes, contact.
- docs/privacy.html (new): what stays on the device, the visit counter, every outside
  website G-Warp connects to and when, what is public (bug robot issues), children's
  privacy, how to remove something.
- docs/safety.html: safety tips plus "Report a security problem" (#security).
- SECURITY.md (new): private reporting, scope, testing rules.
- Footer of every page: Privacy Policy and Security links; MIT added to the
  "not affiliated" line. Docs side menu: Privacy Policy.
- docs/credits.html: the instrument samples come from scratch-vm 5.0.238, which is
  AGPL-3.0-only on npm (the page said BSD 3-Clause; that was versions before 5.0.0).
- docs/parents.html links the Privacy Policy; changelog entry; sitemap updated.
- Owner placeholders are marked "[OWNER TO FILL IN: ...]" (contact email, governing
  law, optional minimum age).

Agents
- the bug-hunting rules (new): the job is bug hunting and fixing only; where to look,
  what it must never do, how to report. AGENTS.md points the bug hunter to it.

No app code changed (app.html, gw-*.js, tools/, .github/ untouched).

### Privacy and licence fixes: robot posts no titles or usernames, local heading font, BSD instrument sounds (9 Dec 2026) (279b5c6, 2026-12-09)

- Bug robot: public issues and run summaries show only the project number and links, no project titles or
  Scratch usernames (many makers are children); "@name" / "#12" in an error message no longer pings or links.
- Home page: the Chakra Petch heading font is served from site/fonts (SIL OFL 1.1), so the page no longer
  contacts Google Fonts. Privacy Policy and Credits updated.
- Instrument sounds: load scratch-vm 4.8.115 (the last BSD-3-Clause release) instead of 5.0.238 (AGPL-3.0);
  the music sample files are byte-identical. Credits updated.

### Home page shows the editor as it really looks: Animation tab demo, Song maker Generate demo, real screenshots (9 Dec 2026) (8a5f169, 2026-12-09)

Owner (11:16): "everything the app has must be showcased ... the way it really looks in the app".
- What's in it: the old flipbook demo is now a working copy of the Animation tab. Its 8 frames are
  G-Spark's real walk made by the editor itself, and the bones are drawn where the editor's own
  solver puts them, in the editor's colours (play, step, frames, onion skin, loop, floor, pick a bone).
- Song maker: a "Generate" button next to Play, clearly marked Demo: it picks one of the three songs
  on the page at random and plays it. Fresh screenshot of the Sounds tab and Song maker.
  Numbers: 28 genres, 16 moods, 12 themes, 114 ready melodies.
- Safety labels drawn like the editor's badges, plus Unverified (next update).
- New "More of the editor" gallery: Spark Studio, Effect maker, G-Spark AI, SVG 360, Big map
  (real screenshots, SVG 360 and Big map marked Preview like in the editor). New hero screenshot (v15.71.0).
- New sections: speed (the measured Cycles Raytracer test only: about 50 s vs about 112 s, same 2-core
  computer) and an honest comparison with Scratch, TurboWarp and PenguinMod. Devlog, FAQ and nav updated.
Old images are kept (not deleted). Visit counter not touched.
Tested in headless Chrome: 0 JavaScript errors, no sideways scrolling at 390 px, demos clicked through.

### Docs and rules in sync: getting started, FAQ, compare, speed, roadmap; guides rewritten from the current editor (9 Dec 2026) (79c15d1, 2026-12-09)

Owner: "add more information ... synchronization of the rules ... on GitHub: synchronize the rules and everything".
- New pages: Getting started, FAQ, How G-Warp compares, Speed, Roadmap.
- Rewritten in short, plain sentences from the current editor: costumes (with SVG 360 and Big map),
  animation, sounds and Song maker, extensions, AI helpers, keyboard shortcuts, parents and teachers,
  changelog (v15.70.18 to v15.71.0 + next update), team, docs home.
- Rules synced: extension labels use the editor's own words on every page (Unverified described as
  coming in the next update); privacy lists Camera photos, the backup trampoline and when unpkg sounds
  load, and says G-Spark AI sends nothing; terms, safety, glossary, SECURITY.md match.
- AGENTS.md: a team section (the developer leads, bug hunting and fixing only, only the owner and
  The developer touch main, one backup branch). README: same team, emojis out, broken notices link fixed.
- Every docs page: one sidebar menu with the new pages; header logo is the bolt icon, not an emoji.
- Sitemap: new pages and dates.
Tested in headless Chrome: 34 pages, 0 JavaScript errors, 1673 internal links and anchors OK,
no sideways scrolling at 390 px. OWNER TO FILL IN placeholders left as they were.

### Docs: Scratch link note uses the real website address, troubleshooting points to private security reports (9 Dec 2026) (af73abe, 2026-12-09)

- docs/scratch.html: the old "website address awaiting owner confirmation" note is replaced by the real
  app.html#scratch= link (links from other websites ask first); "Look like Scratch" is in Settings.
- docs/troubleshoot.html: GitHub issues are public; security problems go to the private report form; FAQ link.
- Sitemap dates.
Tested in headless Chrome: 34 pages, 0 JavaScript errors, 1676 internal links OK, no sideways scrolling at 390 px.

### Credits: drop the line about a desktop copy of the instrument sounds (public pages describe the website only) (1736034, 2026-12-09)


### Visit counter: totals start again from 9 Dec 2026; the owner can stop counting his own browser with #nocount (cd6d3fb, 2026-12-09)

Before 9 Dec the visitors were only the owner and his friends. The database can only count up,
so stats.html shows the numbers after the 9 Dec values. Opening any page once with #nocount
(or ?nocount) stops that browser's visits being counted; #count switches it back.

### Contact without email (GitHub's private report form), US law line, age rule kept (owner, 9 Dec) (ead22f4, 2026-12-09)


### Bug robot: also report scripts that G-Warp's engines stopped with an error (logged as warnings), found by A1 on 9 Dec (cdbb320, 2026-12-09)


### Website update 9 Dec: Song maker showcase, real Animation demo, new docs, terms/privacy/security, rules (#24) (29c493e, 2026-12-09)

2 of 3: Website update (9 Dec): Song maker showcase, real Animation demo, new docs, terms/privacy/security, rules

### G-Warp v15.72.0 on the website (owner request): Song maker with 114 melodies, faster and calmer engine, kid-test fixes (0e655d7, 2026-12-09)

- Song maker: 114 melodies, matching themes and moods, "No theme", one help button, 3-column settings, bigger DJ
- Engine: idle editor uses far less CPU, scripts compiled ahead of time, faster pen drawing, no freeze when a menu shows a value
- Safety: crash guards, cloud-variable question asked before the project starts (Stop always free), Unverified extension warning
- Extensions: more gallery extensions load; Animated Text and Lily's Skins work
- SVG 360 2.0 (works in real Scratch), Big map 2.0 with a tutorial, Spark Studio pro, Graffy self-draw
- UI polish: real icons instead of symbols, tidier dialogs, block list fits every block, music tour points at the Song maker

### Merge pull request #26 from Creapter1/app-update-1209 (46346c3, 2026-12-09)

G-Warp v15.72.0 on the website: Song maker 114 melodies, faster engine, kid-test fixes

### G-Warp v15.72.1 on the website (owner request): lag-challenge fixes (b069691, 2026-12-09)

- A list full of huge texts no longer crashes the tab (fingerprints and restore points no longer copy giant texts)
- "ask and wait": one question at a time like Scratch, question text shown up to 330 letters, Stop always free
- Variable and list boxes show at most 10,000 / 2,000 letters (the data itself is never cut)
- 500 broadcast receivers no longer freeze the editor (at most 400 power-line wires drawn, more frequent frame checks)
- "repeat (1/0)" loops forever like Scratch (it ran 0 times)

### Merge pull request #29 from Creapter1/lag-fixes-1209 (aba4c64, 2026-12-09)

G-Warp v15.72.1 on the website: lag-challenge fixes

### G-Warp v15.72.2 on the website (owner request): list items get an x, "G Wrapper" as second name (227160c, 2026-12-10)

- List boxes on the stage: an x at the end of each item deletes just that item (shows on hover, while typing, always on touch screens)
- "Clear all items" left the list's right-click menu, so a whole list can't be wiped by mistake (Undo only undoes code, like Scratch)
- Home page: G-Warp is also called G Wrapper (title, description, intro text), so both names can find it

### Merge pull request #31 from Creapter1/app-update-1210 (f35d483, 2026-12-10)

G-Warp v15.72.2 on the website: x on list items, G Wrapper as second name

### ZapWarp v15.73.0 app: G-Warp is now called ZapWarp (visible names, page title, links to the new address) (b7b7ae8, 2026-12-10)

Hidden code names, log prefixes, saved-file metadata and file names stay as they were, so old projects open as before.

### Website and docs: G-Warp is now ZapWarp, new address creapter1.github.io/zapwarp (5e88d72, 2026-12-10)

- Every page and document a reader sees says ZapWarp: titles, meta and og: tags,
  headings, header and footer, image alt text, the three diagram SVGs.
  "G Wrapper" is gone and "GWrap AI" is now "G-Spark AI".
- Home page: title, description, og:title and the intro start
  "ZapWarp (formerly G-Warp)"; the big heading says ZapWarp.
- First mention in terms, privacy, safety, README.md and brand/TRADEMARK.md is
  "ZapWarp (formerly G-Warp)". TRADEMARK.md now names "ZapWarp" as the protected
  name. Terms, privacy and safety "Last updated" is December 10, 2026.
- Changelog: a new first entry for 10 Dec 2026 about the new name and address;
  older entries use the new name too.
- Absolute addresses now use https://creapter1.github.io/zapwarp/ and
  https://github.com/Creapter1/zapwarp (canonical, og:url, og/twitter images,
  sitemap.xml, footers, docs, README, SECURITY, AGENTS, the Bug Hunter
  board's GitHub API address). Relative links and file names are unchanged.
- AGENTS.md: one line saying ZapWarp (formerly G-Warp) is the same app with a
  new name and address, and that bug robot issues still use the old name.
- Kept on purpose: G-Spark, G-Spark AI, G Packager and the G logo letter; the
  hidden trace mark in site/anim/walk-*.svg; the comment in site/footer.css.
  app.html, root .js files, lib/, packs/, desktop/, tools/bug-robot/ and
  .github/ are untouched.

### Bug robot: new repo name and address (ZapWarp, 10 Dec 2026) (01cbd2d, 2026-12-10)


### Merge pull request #33 from Creapter1/zapwarp-1210 (66f2790, 2026-12-10)

ZapWarp v15.73.0: G-Warp is now called ZapWarp (app, website, docs, new address)

### Footer: Partnership column with a link to Evie by Orvix Solutions (30b5e64, 2026-12-10)

Added on all 24 pages that have the site footer, next to Thanks to.

### Merge pull request #36 from Creapter1/partner-link (2c35299, 2026-12-10)

Footer: Partnership link to Evie by Orvix Solutions

### v15.74.0: Song maker variety (Surprise me picks every part, new sounds, patterns and 34 melodies) (ec4eac0, 2026-12-10)

- Surprise me picks the melody, backing, bass and drums each on its own, with their patterns and fills; no pick repeats from one click to the next.
- New sounds: 10 backing, 5 bass, Chip Lead, 4 drum kits plus bongos and tambourine; 12 backing, 7 bass and 10 drum patterns.
- 34 new melodies (148 in all), grouped as Mood · Style in the melody list.
- Pattern box at the top of the Backing, Bass and Drums lists (starts on Style's own).
- Old songs play the same notes. Website: melody counts 114 -> 148, changelog entry, roadmap/changelog 'next update' sections marked as out now.

Tests: t_b 27/0, loop2 42/42, abc3 36/0, motifs PASS, themes 16/16, fit 131/0, cycles same as base, t_mon PASS, t_songvar 23/23 (also on this build), t_rename 17/0, t_lists 10/0, t_polish 25/0, t_app2 32/0, site check ALL PASSED.

### Merge pull request #39 from Creapter1/song-variety-1210 (7e9e2df, 2026-12-10)

v15.74.0: Song maker variety

### v15.75.0: more like Scratch, smoother big projects, faster lists and My Blocks (0f195c6, 2026-12-10)

- Compatibility: exact Scratch numbers for move/turn/bounce/distance/trig (checked against scratch-vm, 622 answers), say/think number format, 1/0 in wait/volume/glide/costume, touching color ignores fully ghosted sprites, PenguinMod switch/case and custom reporter blocks (load, run, save).
- Big projects: effect copies capped (250 sprites with colour effects: ~1.7 GB -> under 100 MB, frame JS ~3x faster), huge SVG costumes open as one object, giant-picture restore points in the background, faster costume edge check, broadcast lookup 4-5x faster (same order), gw-perf.js add-ons get the build's ?v= tag.
- Speed: list position checks inline, typed My Block parameters, plain-function warp My Blocks that still pause every 500 ms, less work per step.
- UI: phone layout (stage under the code), Tutorials in More > Help & info, empty code area hint, browser Settings without desktop-only rows and restart prompt, G menus open on click/tap, Quit only on desktop, wording fixes.
- Website: Cycles Raytracer numbers from today's rerun (ZapWarp ~50 s, TurboWarp ~117 s), stale 'next update' labels removed (Unverified label and multi-core are out), changelog entry.

Tests: regression = base (t_b 27/0, loop2 42/42, abc3 36/0, motifs, themes 16/16, fit 131/0, cycles 83/83 83/83 58/60 157/159 68/72, t_mon); t_ux 27/0, t_compat 57/0 (also on this build), t_speed 57/0, t_bigproj 16/0, t_songvar 23/23, t_rename 17/0, t_lists 10/0, t_polish 25/0, t_app2 32/0 (also on this build); site check ALL PASSED.

### Merge pull request #41 from Creapter1/v1575-1210 (42c9f17, 2026-12-10)

v15.75.0: more like Scratch, smoother big projects

### v15.76.0: Song maker as its own tool (shared files, own window, new melodies arrive by themselves) (15b20c9, 2026-12-11)

- The Song maker moved out of app.html, unchanged, into gw-songmaker.js + gw-song-library.js (version 1: 148 melodies and the song data) + gw-instrument-studio.js, with one host API (GW_SONG_HOST). app.html loads them at the same place and order.
- songmaker.html: the Song maker in its own window (button next to its ?), a song saved there goes into the project.
- songmaker/gw-song-library.js: the online library. A newer version adds new melodies (only new ids) the next time the app starts, cached for offline use. Old songs play the same notes.
- Docs: changelog entry, Sounds page lines about the own window and new melodies.

Tests: regression = base (t_b 27/0, loop2 42/42, abc3 36/0, motifs, themes 16/16, fit 131/0, cycles 83/83 83/83 58/60 157/159 69/72, t_mon); t_songmod 22/0 (web build: 20/2, only its exact untagged script-src string checks; 22/0 with the ?v= tags stripped), t_songvar 23/23, t_app2 32/0, t_ux 27/0, t_compat 57/0; site check ALL PASSED.

### Merge pull request #43 from Creapter1/v1576-1211 (8f9e15b, 2026-12-11)

v15.76.0: Song maker as its own tool

### ZapWarp v15.77.0: Save as always offers the ZapWarp format (.gb3) and Scratch 3 (.sb3); fixes found while building ZapWarp 3D (c729fea, 2026-12-12)

- Save as (desktop and browsers with the save picker): both types are offered, the project's own first; the picked type decides.
- Clone, receive and key-press hats no longer miss scripts edited while a project runs (the hat list now follows every edit at once).
- A sound is never saved or copied as {} (it stayed silent after reopening).
- The tiny box at the bottom-right corner of the window (the stage dock scrollbar's arrow button) is gone.
- Variable boxes keep their size in full screen (they were scaled twice).

### Merge pull request #45 from Creapter1/app-update-v15770 (167a23d, 2026-12-12)

ZapWarp v15.77.0: Save as offers the ZapWarp format; four fixes

### v15.77.1: Song maker fixes - Surprise me no longer shrinks the music grid; scrolling the parts sideways while a song plays stays where you put it (b8d83a7, 2026-12-13)

- Surprise me's long message took room from the colour key; the key wrapped onto a second line and the music grid got smaller (and the app could switch to its tighter look). The message line now has a fixed width; the whole message shows on hover.

- While a song played, the page turning pulled the view back to the play line (at once after the scroll bar or a touchpad, 2.5 s after the wheel), and a 2-pixel overflow stopped the mouse wheel from sliding the parts. Every sideways move you make now counts, and the page turning waits until the play line is back in view.

### Merge pull request #47 from Creapter1/song-fix-1213 (ca6401b, 2026-12-13)

v15.77.1: Song maker fixes (Surprise me no longer shrinks the grid; scrolling sideways while playing stays put)

### v15.77.2: the Song maker genre "Sexy Drill" is now called "Melodic Drill" (kid-friendly name; same sound and id, old songs still open) (feba29f, 2026-12-13)


### Merge pull request #49 from Creapter1/song-rename-1213 (b3269b6, 2026-12-13)

v15.77.2: rename the Song maker genre Sexy Drill to Melodic Drill

### Tidy up code notes and docs (b9e36df, 2026-12-13)

Shorter notes in the code, docs cleaned up, the developer-only AI connection removed.

### v15.77.3: Song maker fixes - pressing Play no longer changes the Song maker's size; songs no longer stutter on some headsets (f13c057, 2026-12-14)

- While a song played, the little cart at the bottom of the play line stuck out 2 pixels below the music grid. The fit check read that as "does not fit" and switched the Song maker to its tighter look, and it stayed that way. The cart now ends at the edge.

- The Song maker played through the same sound output as game sounds, which asks for the smallest sound buffer (about 10 ms), so songs could stutter or cut out on some headsets when a busy part started. The Song maker now has its own sound output with the bigger "playback" buffer. Songs are planned ahead, so there is no delay; game sounds and the instrument keys stay as quick as before.

### v15.77.4: Song maker secret reward - "Creapter's Original", a hidden melody that Surprise me can find (26900db, 2026-12-14)

- A new secret melody, "Creapter's Original" (Dark, Orchestra, E-flat minor): it keeps the opening of Creapter's own theme for The worst day, and the rest is new.
- It stays out of the Melody box and the Surprise deck until Surprise me finds it (about 1 in 20 presses). Then a trophy says "Congrats, you found it!" (Creapter's original song), the whole song plays, and from then on it is in the Melody box under Dark, Orchestra. Found ones are remembered on the device.
- A saved song that uses it still shows it in the Melody box. The melody count in the Melody box and the help counts only the melodies you can see.
- The melody library is now version 2 (one new melody; nothing that shipped changed).

### v15.77.5: Song maker tour with the DJ, and a little DJ in Spark Studio (9dc33e3, 2026-12-14)

- Double-click the Song maker's ? and the DJ stands up, says hi and sits back down. Then his pointing hand reaches out to each control (genre, mood, theme, Generate, Surprise me, Play, Stop, melody, speed, key, space, volume, the squares, the energy icons, the instruments, phrases, Undo, Save and Download) while a speech bubble explains it, with Back, Next and an X to stop. Esc stops it too. Controls that are not on the screen are skipped. A single click still opens the help, which now mentions the tour.
- Spark Studio (Advanced): a little DJ at a table with a laptop sits at the right end of the toolbar, next to the zoom buttons. He types when you scroll or type in Spark Studio, and nods along while it plays. He hides when the toolbar has no room for him, and he never takes a click.

### v15.77.6: Song maker - Download no longer freezes the browser; part volumes for Melody, Backing, Bass, Drums and Fills (39cbd39, 2026-12-14)

- Download froze the app, and sometimes all of Chrome, before the song came: the WAV went to the browser as one huge data: link (a 2-minute song is about 30 MB of text), which Chrome reads in one go. Download now hands the WAV over as a file (a Blob), written with a typed array. The longest freeze on a 32-part 3D + 8D song went from 1.5 s to 0.7 s on a slow test machine, and the browser no longer stops.
- The Volume slider is the master volume. A new arrow at its end opens one volume per part (Melody, Backing, Bass, Drums, Fills), all 100% at the start, 0-150%. They change the sound at once while the song plays, are used by Download and Save song to sprite, are kept with the saved song and in Undo, and Surprise me, Generate, melodies and styles never change them. The tour and the help mention the arrow.

### v15.77.7: Song maker styles - every style change is its own style with its own instruments and Spark Studio parts (c8b3b5a, 2026-12-14)


### v15.77.8: Spark Studio help - the ? explains everything, Simple and Advanced (e926733, 2026-12-14)


### v15.78.0: Effect maker rework - realistic sounds (zombie, sword swing, door creak and 17 more), Retro 8-bit kept (32cb6ea, 2026-12-14)


### README: Try it now link, feature list and tour GIF (e9a819a, 2026-12-14)


### v15.78.1: Song maker - steady sound on every headset; the if-else "else" bar fits its plug (9729de0, 2026-12-14)

- Songs cut in and out, then stopped, on a headset set to a high sound rate. The sound output worked at the headset's own rate, and that rate decides how much work every sound is: measured on the Song maker, 96 kHz is about 3 times the work of 48 kHz and 192 kHz about 9 times (in 3D / 8D more than a computer can do in time). Every sound output in ZapWarp (Song maker, Spark Studio, Loop maker, game sounds) now works at 48 kHz and the computer turns that into the headset's rate.

- If the song's clock stands still for 2 seconds while a song plays (a headset that went to sleep or was unplugged), the Song maker makes a new sound output and goes on from the part that was playing. After 3 tries it stops and says so.

- The "else" bar of the if-else block was narrower than its plug, so half of the plug floated past the end. The bar is now always wide enough to hold it.

### v15.78.2: random projects open faster (1c8b003, 2026-12-14)

- Home page: the random Scratch projects took 10 to 25 seconds per card. Scratch's helper answers one project number in 1 to 4 seconds and only about 1 number in 7 is a shared project, and the numbers were asked one at a time. Now six are asked at the same time, projects found on the last visit (6 hours) show right away, and a picked project's details go with the click. Measured with a pretend Scratch that answers like the real one: 3 cards in 7.5 s instead of more than 60 s; on the next visit at once.

- Opening a project from the web downloads 48 pictures and sounds at a time instead of 12 (a 69-file project: 0.35 s became 0.15 s on the owner's PC), and a project picked on the home page opens without asking Scratch about it a second time (a 105-file test project: 4.6 s became 2.3 s).

- The zip check number (used when a web project is opened and when a project is saved) is worked out 8 bytes at a time: the same number, about twice as fast.

### v15.78.3: no restore point for the untouched starting project; Lag Monster not while a project loads (7bc83a2, 2026-12-14)

- Opening a project saved a restore point of the project that was open first, even when that was the starting project nobody had touched. On the owner's PC that took about 0.6 s before a project from the web could start loading. The starting project's fingerprint is now kept at start, and while it is unchanged no point is made. A changed project still gets its point, as before.

- The Lag Monster trophy (a project running under half speed for 5 seconds) came while a project from the web was still drawing its pictures. The slow-running watch now waits until the project has opened and its pictures are ready, plus 5 seconds.

### v15.79.0: Fan Made extensions (Gandi IDE) and the extension list as its own file (17d9c9f, 2026-12-14)

- The Extensions library has four tabs: ZapWarp (opens first), TurboWarp, PenguinMod and Fan Made. Fan Made is for extensions from other Scratch fan editors and starts with 33 of Gandi IDE's community extensions (github.com/Gandi-IDE/custom-extension, LGPL-2.1, FurryR's Not.js MIT). Each one is in extensions/gandi/ as one file (its own code unchanged), with its makers, licence and a link to the original; the README lists them. Ones already in the TurboWarp gallery (Consoles, rxFS, Variable and list) are not added twice. Left out: ones that need Gandi's own website services or renderer (Dolly Pro, Tilemap, lpp, Cocrea Fetch).

- Gandi IDE extensions run in ZapWarp: they hand themselves over as window.tempExt, and get the Gandi things they ask for (their words in several languages, a project id, a log, the editor's question listener that gives them the vm, a stand-in for the editor's block library). Also new for every extension: target comments and drawn direction and size, renderer.drawableTouching / setDrawableOrder / extractColor, vm.getLocale, a stack frame list on threads. Tested: 33 load, every block called once with its default values, and projects that use them open and run.

- The list of gallery extensions (159 KB) is no longer inside app.html: it is extensions/catalog.json, read after the app starts and when the library opens, kept in the browser for offline use. Checks and project loading wait for it.

- tools/fan-extensions/build.mjs: how the Gandi files are made.

### v15.80.0: 70 more Fan Made extensions (SharkPool, Mistium, AstraEditor, 02Engine) and every extension tab in safety order (5868a09, 2026-12-15)

- Fan Made: unchanged copies with their makers' licence comments, a README and licence texts per folder; each tested in ZapWarp
- Library: Safe first, then Moderate, then Dangerous, Unverified last, in every tab; plain-word reasons on Moderate and Dangerous cards
- Bridge: one thread-wide frame (stackFrames[0]) and frame.op.id, used by SharkPool loop blocks
- Terms, Privacy, Credits, Extensions help and the in-app agreement explain where Fan Made extensions come from and their licences

### v15.80.1: YouTube Operations and SoundCloud API load from SharkPool's own GitHub (54f2dda, 2026-12-15)

Their code has SharkPool's own service keys inside, so ZapWarp no longer keeps copies of these two files; the catalog points to
SharkPool's repository at the same tested commit (aa0a1a8) through jsDelivr. Privacy page and changelog say so.

### Customization panel, version 1 (ccb05cc, 2026-12-15)

- "Look like Scratch" in More > Settings is now "Customization…"; it also opens from the G logo menu and the Settings window
- Theme: Dark (default, unchanged) or Light purple
- Ways: ZapWarp way (default), Scratch way (the old Scratch look), TurboWarp way, PenguinMod way - look and editor extras only
- 12 new editor tools, each its own file in customize/, fetched only when switched on and fully removed when switched off
- Kept on / off: the existing Addons helpers, with a lock so Ways and Reset leave them alone
- Nothing switched on = no extra request at start (gw-customize.js loads only when needed)
- Fix: the Scratch look on at start no longer throws "recs is not iterable"

### Languages: pick ZapWarp's language in the G menu or in Settings (3279269, 2026-12-15)

English stays the default and loads nothing extra. Picking another language
reads languages/<code>.json (from this folder, else from ZapWarp's website),
keeps it in this browser (IndexedDB) for offline use and drops it when
switching back to English.

- gw-i18n.js: the picker (own names, search, English first) and the
  translator. Interface words are swapped where people read them (text,
  title, placeholder, aria-label); user content and other makers'
  extensions are never touched. Block words are drawn on top of each block
  (shadow root), so the blocks themselves keep their English words: projects
  run, save, restore and share exactly as before. Right-to-left languages turn
  dialogs and menus right-to-left; the code area keeps its layout.
- app.html: the script tag, GW_SETTINGS.language(), the G menu item and the
  Settings row (both open the same picker).
- languages/: 302 language files. Translations written for ZapWarp in 17
  languages; block words and some interface words from Scratch's translations
  (scratch-l10n 4.0.46, BSD); common words from Wikimedia (MIT); language
  names from CLDR. Credits in docs/credits.html, licences in
  languages/LICENSES.txt.
- tools/i18n/: the scripts that list the English words, build the language
  files and list what each language still misses (missing.py).

### v15.81.0: version number and changelog for Customization and Languages (a9d7239, 2026-12-15)


### Ask before deleting a sprite: delete the sprite ZapWarp itself picks (21a3c3e, 2026-12-15)

Counting the sprite tiles went wrong with sprite folders (Folder//Name):
the folder tile and the folder's own order moved the count, so it asked
about, and deleted, another sprite. After Delete the click now goes on to
ZapWarp's own button.

### Languages: keep options that have no value in English (e47721a, 2026-12-15)

An option with no value attribute uses its text as its value. Translating
it changed what was picked: the Song maker's instrument pickers showed
nothing and ignored every pick in German and many other languages.

### Languages: Group, Ungroup, Delete and Flip work on the whole vector selection (a59a6a0, 2026-12-15)

The vector editor finds these buttons by their English title. A language
translates the title, so only one shape was grouped, deleted or flipped.
GW_I18N.orig() gives the English title back, and the editor uses it.

### Sprite folders: right-click on a folder tile no longer deletes a sprite, and every tile's menu acts on its own sprite (5d45c8c, 2026-12-15)


### Changelog: sprite folder menu fix (1c97845, 2026-12-15)


### Speed: several scripts at once run as fast as one (628fa2d, 2026-12-15)

- A script's turn no longer reads the clock: the frame loop keeps the time it read (GW.__tNow) and waits, says and glides are checked against it; a wait that is over is cleared.
- Lean turns (gw-fast.js): a loop of set / change / if blocks that pauses because other scripts run leaves a note, and the frame loop does its next pass with one small function instead of the whole step. Everything else goes the normal way. Off: window.GW_FAST_LEAN = false
- A script whose wait is not over is skipped without its step; a pass made only of such turns reads the clock about every 20 microseconds.
- Engine is kept in the browser's fast object form; window.GW / window.Engine are not looked up on every pass.
B5 (4 scripts): about 1.1 M -> 9 M passes per second. Same results in every correctness test.

### Speed: open projects about 2x faster (49822c0, 2026-12-15)

- SVG costumes are read from a data: address and decoded with img.decode() before drawing (72 costumes: about 15 ms instead of 300). Same pixels, also for text in the 7 Scratch fonts.
- All costumes are drawn inside the import (shown ones first), so the project is ready when it ends; the loading screen still shows how many are done.
- Zip files go straight into the unzipper, without a Blob first.
- Projects without song comments are no longer read a second time with JSZip.
load-test.sb3 (4 MB, 24 sprites): about 1.3 s -> 0.65 s. Same code area, sprites, costume pixels, sounds and variables after opening.

### Play-only page: app.html?play (8102efe, 2026-12-15)

app.html?play&project_url=ADDRESS (or a file chosen on the page) shows only the stage with a green flag, stop and full screen button, and none of the editor. It is the game player that apps made with G Packager already use, on the same engine; in a browser nothing starts by itself, the stage keeps its normal size (drawn at 480 x 360) until full screen, and the project's own settings are used. Without ?play nothing changes.

### Speed: lean turns check "alone" and follow a raised pen without extra calls (d30885e, 2026-12-15)

The same checks as rt.solo1 and the pen wrapper's Pen.follow, written in place in the lean turn (about 10% more passes per second with 4 scripts).

### Play page: the top bar shows the project's name (8194891, 2026-12-15)


### v15.82.0: version number and changelog for faster scripts, faster opening and the play-only page (445359d, 2026-12-15)


### v15.82.0: browsers load the new gw-fast.js, gw-warp.js and gw-song-sb3.js (new version numbers in their addresses) (ac55bee, 2026-12-15)


### v15.82.1: Settings menu switches stop swapping places, top bar makes room for long words, right-to-left text keeps its full stops in place (55cfcad, 2026-12-15)


### v15.82.2: Light theme - extension list, About, trophies, bug report, extension builder and other labels are readable (3cfc5a7, 2026-12-15)


### v15.82.3: stage buttons and sprite boxes make room in small windows and with long words (f674448, 2026-12-15)


### v15.82.4: languages keep translating after many quick changes; costume buttons, block list names and Song maker fit small windows (680b340, 2026-12-15)


### Tiles tab online: Beta tag and a plain message instead of the not-allowed sign; Song maker name tags no longer cut (3e2c052, 2026-12-15)


### v15.82.5: touching color sees pen drawings like Scratch; online Tiles tab marked Beta; Song maker tags fit (235e70b, 2026-12-15)


### v15.82.6: costumes and backdrops by number like Scratch, switch backdrop and wait understands next/previous, when timer > runs, old hidden blocks open quietly (cf2fd5c, 2026-12-15)


### v15.82.7: Customization gets 12 tools from other Scratch editors (accent colour, block colour sets, wallpaper, hide the menu bar, follow the computer, running script glow, bookmarks, green flag order, broadcast diagram, project checker, frame step, stage snapshot), all off by default (423ed2c, 2026-12-15)


### v15.82.8: three more Customization tools (add a block by typing, block pinning, code minimap), Scratch 2's old stretch blocks do nothing like Scratch 3, and the changelog shows one list per week (72eb143, 2026-12-15)


### Bug robot: ZapWarp name in its issues and report, newer GitHub actions (checkout and setup-node v5) (2f40efb, 2026-12-15)


### v15.82.9: the Pinned blocks bar stays in view at the bottom of the block list (it was squeezed flat and scrolled away) (7fd1830, 2026-12-15)


### v15.82.10: Customization's 16th tool, Scratch-only blocks (hides ZapWarp's own extra blocks so what you make also opens in Scratch) (ed4e625, 2026-12-15)


### v15.82.11: Customization can be saved as a file (ZapWarp custom.cb3) and opened again, also with the G menu's Open; the desktop app keeps it after Done (40ec04a, 2026-12-15)


### v15.82.12: moving editor wallpapers (G logo rain, G-Spark sparks, electric lines) that stop by themselves while a project runs slowly (00a6900, 2026-12-15)


### Customization: Category + buttons (a + next to each block category opens the extensions that add to it) (7ad6908, 2026-12-15)


### Version 15.82.13: Category + buttons in this week's list (bf0d1a6, 2026-12-15)


### Version 15.82.14: a permission question asked while an extension starts names that extension (68b4a2c, 2026-12-15)


### Version 15.82.15: the Unverified question for a helper extension says which extension needs it (5a070ba, 2026-12-15)



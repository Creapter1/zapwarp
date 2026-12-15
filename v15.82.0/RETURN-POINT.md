# Return point v15.82.0

- Saved from: main at commit 62ed7b7 (2026-12-15)
- What it is: v15.82.0: browsers load the new gw-fast.js, gw-warp.js and gw-song-sb3.js (new version numbers in their addresses)

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### Speed: several scripts at once run as fast as one (b4180a7, 2026-12-15)

- A script's turn no longer reads the clock: the frame loop keeps the time it read (GW.__tNow) and waits, says and glides are checked against it; a wait that is over is cleared.
- Lean turns (gw-fast.js): a loop of set / change / if blocks that pauses because other scripts run leaves a note, and the frame loop does its next pass with one small function instead of the whole step. Everything else goes the normal way. Off: window.GW_FAST_LEAN = false
- A script whose wait is not over is skipped without its step; a pass made only of such turns reads the clock about every 20 microseconds.
- Engine is kept in the browser's fast object form; window.GW / window.Engine are not looked up on every pass.
B5 (4 scripts): about 1.1 M -> 9 M passes per second. Same results in every correctness test.

### Speed: open projects about 2x faster (1844613, 2026-12-15)

- SVG costumes are read from a data: address and decoded with img.decode() before drawing (72 costumes: about 15 ms instead of 300). Same pixels, also for text in the 7 Scratch fonts.
- All costumes are drawn inside the import (shown ones first), so the project is ready when it ends; the loading screen still shows how many are done.
- Zip files go straight into the unzipper, without a Blob first.
- Projects without song comments are no longer read a second time with JSZip.
load-test.sb3 (4 MB, 24 sprites): about 1.3 s -> 0.65 s. Same code area, sprites, costume pixels, sounds and variables after opening.

### Play-only page: app.html?play (9be2340, 2026-12-15)

app.html?play&project_url=ADDRESS (or a file chosen on the page) shows only the stage with a green flag, stop and full screen button, and none of the editor. It is the game player that apps made with G Packager already use, on the same engine; in a browser nothing starts by itself, the stage keeps its normal size (drawn at 480 x 360) until full screen, and the project's own settings are used. Without ?play nothing changes.

### Speed: lean turns check "alone" and follow a raised pen without extra calls (2573e77, 2026-12-15)

The same checks as rt.solo1 and the pen wrapper's Pen.follow, written in place in the lean turn (about 10% more passes per second with 4 scripts).

### Play page: the top bar shows the project's name (d9abca0, 2026-12-15)


### v15.82.0: version number and changelog for faster scripts, faster opening and the play-only page (939619a, 2026-12-15)


### v15.82.0: browsers load the new gw-fast.js, gw-warp.js and gw-song-sb3.js (new version numbers in their addresses) (62ed7b7, 2026-12-15)



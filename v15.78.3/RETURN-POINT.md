# Return point v15.78.3

- Saved from: main at commit d92e0e6 (2026-12-14)
- What it is: v15.78.3: no restore point for the untouched starting project; Lag Monster not while a project loads

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.78.3: no restore point for the untouched starting project; Lag Monster not while a project loads (d92e0e6, 2026-12-14)

- Opening a project saved a restore point of the project that was open first, even when that was the starting project nobody had touched. On the owner's PC that took about 0.6 s before a project from the web could start loading. The starting project's fingerprint is now kept at start, and while it is unchanged no point is made. A changed project still gets its point, as before.

- The Lag Monster trophy (a project running under half speed for 5 seconds) came while a project from the web was still drawing its pictures. The slow-running watch now waits until the project has opened and its pictures are ready, plus 5 seconds.


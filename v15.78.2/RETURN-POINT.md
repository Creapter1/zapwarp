# Return point v15.78.2

- Saved from: main at commit aa7feeb (2026-12-14)
- What it is: v15.78.2: random projects open faster

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.78.2: random projects open faster (aa7feeb, 2026-12-14)

- Home page: the random Scratch projects took 10 to 25 seconds per card. Scratch's helper answers one project number in 1 to 4 seconds and only about 1 number in 7 is a shared project, and the numbers were asked one at a time. Now six are asked at the same time, projects found on the last visit (6 hours) show right away, and a picked project's details go with the click. Measured with a pretend Scratch that answers like the real one: 3 cards in 7.5 s instead of more than 60 s; on the next visit at once.

- Opening a project from the web downloads 48 pictures and sounds at a time instead of 12 (a 69-file project: 0.35 s became 0.15 s on the owner's PC), and a project picked on the home page opens without asking Scratch about it a second time (a 105-file test project: 4.6 s became 2.3 s).

- The zip check number (used when a web project is opened and when a project is saved) is worked out 8 bytes at a time: the same number, about twice as fast.


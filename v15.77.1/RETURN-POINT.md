# Return point v15.77.1

- Saved from: main at commit 3238ebf (2026-12-13)
- What it is: Merge pull request #47 from Creapter1/claude/song-fix-1213

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.77.1: Song maker fixes - Surprise me no longer shrinks the music grid; scrolling the parts sideways while a song plays stays where you put it (70d5738, 2026-12-13)

- Surprise me's long message took room from the colour key; the key wrapped onto a second line and the music grid got smaller (and the app could switch to its tighter look). The message line now has a fixed width; the whole message shows on hover.

- While a song played, the page turning pulled the view back to the play line (at once after the scroll bar or a touchpad, 2.5 s after the wheel), and a 2-pixel overflow stopped the mouse wheel from sliding the parts. Every sideways move you make now counts, and the page turning waits until the play line is back in view.

### Merge pull request #47 from Creapter1/claude/song-fix-1213 (3238ebf, 2026-12-13)

v15.77.1: Song maker fixes (Surprise me no longer shrinks the grid; scrolling sideways while playing stays put)

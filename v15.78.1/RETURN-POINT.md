# Return point v15.78.1

- Saved from: main at commit 89e2631 (2026-12-14)
- What it is: v15.78.1: Song maker - steady sound on every headset; the if-else "else" bar fits its plug

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.78.1: Song maker - steady sound on every headset; the if-else "else" bar fits its plug (89e2631, 2026-12-14)

- Songs cut in and out, then stopped, on a headset set to a high sound rate. The sound output worked at the headset's own rate, and that rate decides how much work every sound is: measured on the Song maker, 96 kHz is about 3 times the work of 48 kHz and 192 kHz about 9 times (in 3D / 8D more than a computer can do in time). Every sound output in ZapWarp (Song maker, Spark Studio, Loop maker, game sounds) now works at 48 kHz and the computer turns that into the headset's rate.

- If the song's clock stands still for 2 seconds while a song plays (a headset that went to sleep or was unplugged), the Song maker makes a new sound output and goes on from the part that was playing. After 3 tries it stops and says so.

- The "else" bar of the if-else block was narrower than its plug, so half of the plug floated past the end. The bar is now always wide enough to hold it.


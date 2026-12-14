# Return point v15.77.3

- Saved from: main at commit f7d9eda (2026-12-14)
- What it is: v15.77.3: Song maker fixes - pressing Play no longer changes the Song maker's size; songs no longer stutter on some headsets

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.77.3: Song maker fixes - pressing Play no longer changes the Song maker's size; songs no longer stutter on some headsets (f7d9eda, 2026-12-14)

- While a song played, the little cart at the bottom of the play line stuck out 2 pixels below the music grid. The fit check read that as "does not fit" and switched the Song maker to its tighter look, and it stayed that way. The cart now ends at the edge.

- The Song maker played through the same sound output as game sounds, which asks for the smallest sound buffer (about 10 ms), so songs could stutter or cut out on some headsets when a busy part started. The Song maker now has its own sound output with the bigger "playback" buffer. Songs are planned ahead, so there is no delay; game sounds and the instrument keys stay as quick as before.


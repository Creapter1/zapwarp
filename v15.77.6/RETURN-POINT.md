# Return point v15.77.6

- Saved from: main at commit 464f484 (2026-12-14)
- What it is: v15.77.6: Song maker - Download no longer freezes the browser; part volumes for Melody, Backing, Bass, Drums and Fills

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.77.6: Song maker - Download no longer freezes the browser; part volumes for Melody, Backing, Bass, Drums and Fills (464f484, 2026-12-14)

- Download froze the app, and sometimes all of Chrome, before the song came: the WAV went to the browser as one huge data: link (a 2-minute song is about 30 MB of text), which Chrome reads in one go. Download now hands the WAV over as a file (a Blob), written with a typed array. The longest freeze on a 32-part 3D + 8D song went from 1.5 s to 0.7 s on a slow test machine, and the browser no longer stops.
- The Volume slider is the master volume. A new arrow at its end opens one volume per part (Melody, Backing, Bass, Drums, Fills), all 100% at the start, 0-150%. They change the sound at once while the song plays, are used by Download and Save song to sprite, are kept with the saved song and in Undo, and Surprise me, Generate, melodies and styles never change them. The tour and the help mention the arrow.


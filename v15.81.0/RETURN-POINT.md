# Return point v15.81.0

- Saved from: main at commit e4cdfb3 (2026-12-15)
- What it is: Changelog: sprite folder menu fix

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### Customization panel, version 1 (98b2b2e, 2026-12-15)

- "Look like Scratch" in More > Settings is now "Customization…"; it also opens from the G logo menu and the Settings window
- Theme: Dark (default, unchanged) or Light purple
- Ways: ZapWarp way (default), Scratch way (the old Scratch look), TurboWarp way, PenguinMod way - look and editor extras only
- 12 new editor tools, each its own file in customize/, fetched only when switched on and fully removed when switched off
- Kept on / off: the existing Addons helpers, with a lock so Ways and Reset leave them alone
- Nothing switched on = no extra request at start (gw-customize.js loads only when needed)
- Fix: the Scratch look on at start no longer throws "recs is not iterable"

### Languages: pick ZapWarp's language in the G menu or in Settings (1fbb478, 2026-12-15)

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

### v15.81.0: version number and changelog for Customization and Languages (5ed75e7, 2026-12-15)


### Ask before deleting a sprite: delete the sprite ZapWarp itself picks (2f80bd5, 2026-12-15)

Counting the sprite tiles went wrong with sprite folders (Folder//Name):
the folder tile and the folder's own order moved the count, so it asked
about, and deleted, another sprite. After Delete the click now goes on to
ZapWarp's own button.

### Languages: keep options that have no value in English (de6b58f, 2026-12-15)

An option with no value attribute uses its text as its value. Translating
it changed what was picked: the Song maker's instrument pickers showed
nothing and ignored every pick in German and many other languages.

### Languages: Group, Ungroup, Delete and Flip work on the whole vector selection (804e974, 2026-12-15)

The vector editor finds these buttons by their English title. A language
translates the title, so only one shape was grouped, deleted or flipped.
GW_I18N.orig() gives the English title back, and the editor uses it.

### Sprite folders: right-click on a folder tile no longer deletes a sprite, and every tile's menu acts on its own sprite (0fc172a, 2026-12-15)


### Changelog: sprite folder menu fix (e4cdfb3, 2026-12-15)



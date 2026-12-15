# Fan Made extensions: how the Gandi IDE files are made

`build.mjs` puts each Gandi IDE community extension (https://github.com/Gandi-IDE/custom-extension) together into one
file with esbuild, the way Gandi's own build does: shared helpers from the repository's `utils/` folder, pictures as
data, and the small libraries an extension imports. Nothing in the extensions' own code is changed.

    git clone --depth 1 https://github.com/Gandi-IDE/custom-extension
    npm i esbuild@0.24 jszip axios moment-timezone franc-min
    node build.mjs custom-extension out

Then copy the files that work in ZapWarp into `extensions/gandi/` and list them in `extensions/catalog.json`
(src "Gandi IDE", with makers, licence, a link to the original and "checked" = the day they were tested).

## More Fan Made galleries (15 Dec 2026)

These are copied unchanged (no build step): each file is a single TurboWarp-style extension.

| Folder | From | Commit |
|---|---|---|
| `extensions/sharkpool/` | https://github.com/SharkPool-SP/SharkPools-Extensions (`extension-code/`) | aa0a1a8 |
| `extensions/mistium/` | https://github.com/Mistium/extensions.mistium (`files/`) | a0ae2be |
| `extensions/02engine/` | https://github.com/02engine/02engine-extensions (`extension/`) | 00cf77a |
| `extensions/astraeditor/` | https://github.com/AstraEditor/extensions (`extensions/`) | bf7bc0a |

How they were picked:
1. Only files whose licence comment allows copying (MIT, LGPL, MPL, Apache, GPL, CC0, CC BY). No licence, "Unknown" or non-commercial (CC BY-NC) means it is not copied.
2. No repeats: an extension whose id, or whose name and job, is already in the library (TurboWarp, PenguinMod, Gandi IDE or ZapWarp's own) is left out. Older or deprecated versions are left out too.
3. Each one is loaded in ZapWarp and every block is run once; visual ones are also checked on the stage. Ones that need another editor's insides (its renderer, compiler, block editor or Redux store), or whose blocks are only in another language, are left out for now.
4. Each gets a ZapWarp safety label in `catalog.json` (`level` and `levelWhy`): Moderate when it uses the internet, the camera, the microphone, the clipboard or USB; Dangerous when it runs code it is given or downloads.

The CCW (Cocrea) user-extension list was looked at too, but its extensions have no licence or source, so none were copied.

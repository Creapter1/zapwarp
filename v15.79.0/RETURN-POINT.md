# Return point v15.79.0

- Saved from: main at commit 2149bba (2026-12-14)
- What it is: v15.79.0: Fan Made extensions (Gandi IDE) and the extension list as its own file

## How to go back to this version
Copy every file in this folder over the files of main (keep files main has that this folder does not), then test the website before pushing.

## Everything that changed in this version

### v15.79.0: Fan Made extensions (Gandi IDE) and the extension list as its own file (2149bba, 2026-12-14)

- The Extensions library has four tabs: ZapWarp (opens first), TurboWarp, PenguinMod and Fan Made. Fan Made is for extensions from other Scratch fan editors and starts with 33 of Gandi IDE's community extensions (github.com/Gandi-IDE/custom-extension, LGPL-2.1, FurryR's Not.js MIT). Each one is in extensions/gandi/ as one file (its own code unchanged), with its makers, licence and a link to the original; the README lists them. Ones already in the TurboWarp gallery (Consoles, rxFS, Variable and list) are not added twice. Left out: ones that need Gandi's own website services or renderer (Dolly Pro, Tilemap, lpp, Cocrea Fetch).

- Gandi IDE extensions run in ZapWarp: they hand themselves over as window.tempExt, and get the Gandi things they ask for (their words in several languages, a project id, a log, the editor's question listener that gives them the vm, a stand-in for the editor's block library). Also new for every extension: target comments and drawn direction and size, renderer.drawableTouching / setDrawableOrder / extractColor, vm.getLocale, a stack frame list on threads. Tested: 33 load, every block called once with its default values, and projects that use them open and run.

- The list of gallery extensions (159 KB) is no longer inside app.html: it is extensions/catalog.json, read after the app starts and when the library opens, kept in the browser for offline use. Checks and project loading wait for it.

- tools/fan-extensions/build.mjs: how the Gandi files are made.


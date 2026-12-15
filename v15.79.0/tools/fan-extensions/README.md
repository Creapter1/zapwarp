# Fan Made extensions: how the Gandi IDE files are made

`build.mjs` puts each Gandi IDE community extension (https://github.com/Gandi-IDE/custom-extension) together into one
file with esbuild, the way Gandi's own build does: shared helpers from the repository's `utils/` folder, pictures as
data, and the small libraries an extension imports. Nothing in the extensions' own code is changed.

    git clone --depth 1 https://github.com/Gandi-IDE/custom-extension
    npm i esbuild@0.24 jszip axios moment-timezone franc-min
    node build.mjs custom-extension out

Then copy the files that work in ZapWarp into `extensions/gandi/` and list them in `extensions/catalog.json`
(src "Gandi IDE", with makers, licence, a link to the original and "checked" = the day they were tested).

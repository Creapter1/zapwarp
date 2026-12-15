// Bundles Gandi community extensions (Gandi-IDE/custom-extension) into single files that ZapWarp loads like any extension.
// usage: node build.mjs <repo-dir> <out-dir>
import * as esbuild from 'esbuild';
import fs from 'node:fs'; import path from 'node:path';
const [REPO, OUT] = process.argv.slice(2);
const E = p => path.join(REPO, 'extensions', p);
const ENTRIES = [
  'Arkos/advancedControls.js', 'Arkos/arkosExtension.js', 'Arkos/Archivecode.js', 'Arkos/moreDataTypes/moreDataTypes.js', 'Arkos/moreSensing.js',
  'DilemmaGX/3DMath/Three.js', 'DilemmaGX/Animator/Animator.js', 'DilemmaGX/rxfs/rxFS.js', 'DollyPro/dollytest.js',
  'FurryR/lpp.js', 'FurryR/not.js.js', 'Nights/stats.js/src/main.js', 'Nights/tilemap/tilemap.js', 'SimonShiki/scopeVar.js',
  'YUEN/FeishuExtension/src/index.js', 'dannydev/scCOM.js', 'kukemc/I18n/index.js', 'kukemc/WebHook/index.js',
  'qxsck/easy-struct.js', 'qxsck/matrix.js', 'qxsck/str-mani.js', 'qxsck/var-and-list.js',
  'sipc.ink/CloudMusic/CloudMusic.js', 'sipc.ink/Consoles/Consoles.js', 'sipc.ink/Recording/Recording.js',
  'six-6/datetime.js', 'six-6/regexp.js', 'wit_cat/BBcode/index.js', 'wit_cat/FPS.js', 'wit_cat/File_Helper/File_Helper.js',
  'wit_cat/GamePad.js', 'wit_cat/IndexedDB.js', 'wit_cat/Input.js', 'wit_cat/Interpreter/Interpreter.js', 'wit_cat/MarkDown/index.js',
  'wit_cat/More_Mouse.js', 'wit_cat/Sensory_Control.js', 'wit_cat/Zip/index.js', 'wtkzq/complex/Complex.js', 'x10clkz/Biter.js', 'Fath/CocreaFetch.js'
];
fs.mkdirSync(OUT, { recursive: true });
// the repository keeps shared helpers in utils/ at its top; its own build finds them from any folder depth
const utilsPlugin = { name: 'gandi-utils', setup(b) { b.onResolve({ filter: /(^|\/)utils\/[^/]+$/ }, a => { const f = path.join(REPO, 'utils', path.basename(a.path)); for (const c of [f, f + '.js']) if (fs.existsSync(c)) return { path: c }; return undefined; }); } };
const res = [];
for (const rel of ENTRIES) {
  const name = rel.replace(/\/(src\/)?(index|main)\.js$/, '').replace(/\.js(\.js)?$/, '').replace(/\//g, '-');
  try {
    const r = await esbuild.build({ entryPoints: [E(rel)], bundle: true, format: 'iife', platform: 'browser', target: 'es2020', write: false, minify: false, legalComments: 'inline',
      loader: { '.png': 'dataurl', '.svg': 'dataurl', '.jpg': 'dataurl', '.gif': 'dataurl', '.json': 'json', '.css': 'text' },
      plugins: [utilsPlugin], define: { 'process.env.NODE_ENV': '"production"', DEPLOY_ENV: '"prd"' }, nodePaths: [path.resolve('node_modules')], logLevel: 'silent' });
    const code = r.outputFiles[0].text; fs.writeFileSync(path.join(OUT, name + '.js'), code);
    res.push({ rel, name, kb: Math.round(code.length / 1024) });
  } catch (e) { res.push({ rel, name, error: String(e.message || e).split('\n').slice(0, 3).join(' | ') }); }
}
console.log(JSON.stringify(res, null, 0).replace(/\},\{/g, '},\n{'));

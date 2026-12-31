// Builds the playtest page: play/page.html with the real rules engine, setup, bot and badge art inlined.
// usage: node play/build.mjs   ->  dist/war-chess.html
import { readFileSync, readdirSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// The three modules, wrapped so they run in a browser and in a worker. require('<anything>/war.js') -> war.
const mod = (name, path) => `  m.${name} = (function () { const module = { exports: {} }; ${read(path)}\n  return module.exports; })();`;
const engine = `function ENGINE() {
  const m = {};
  const require = (p) => m[p.replace(/^.*\\//, '').replace(/\\.js$/, '')];
${mod('war', 'src/war.js')}
${mod('ground', 'src/ground.js')}
${mod('mixes', 'src/mixes.js')}
${mod('campaign', 'src/campaign.js')}
${mod('setup', 'src/setup.js')}
${mod('shop', 'src/shop.js')}
${mod('road', 'src/road.js')}
${mod('story', 'src/story.js')}
${mod('mind', 'src/mind.js')}
${mod('plans', 'src/plans.js')}
${mod('orders', 'src/orders.js')}
${mod('bot', 'sim/bot.js')}
  return m;
}`;

// The badge and terrain drawings, between the markers in art/direction.html.
const art = read('art/direction.html');
const between = (a, b) => { const i = art.indexOf(a), j = art.indexOf(b); if (i < 0 || j < 0) throw new Error('marker missing: ' + a); return art.slice(i + a.length, j); };
const pieces = between('// <pieces>', '// </pieces>').replace(/^[^\n]*\n/, '');
const defs = between('<!-- <pieces-defs> -->', '<!-- </pieces-defs> -->');
const artJs = `const ART = (function () {\n${pieces}\n  return { badge, UNITS, terrain: T };\n})();`;

// The campaigns' pictures (play/scenes.mjs makes them). A campaign without one shows its badge.
const scenes = Object.fromEntries(readdirSync(join(root, 'play/scenes')).filter((f) => f.endsWith('.webp')).map((f) => [f.slice(0, -5), 'data:image/webp;base64,' + readFileSync(join(root, 'play/scenes', f), 'base64')]));

let page = read('play/page.html');
for (const [k, v] of [['/*ENGINE*/', engine], ['/*SOUND*/', read('play/sound.js')], ['/*ART*/', artJs], ['<!--DEFS-->', defs], ['/*SCENES*/{}', JSON.stringify(scenes)]]) {
  if (!page.includes(k)) throw new Error('placeholder missing: ' + k);
  page = page.replace(k, () => v);
}
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/war-chess.html'), page);
// The 3D board's modules sit beside the page and load only when it is used.
// The page falls back to the flat board without a word if a 3D file doesn't parse, so it has to be caught here.
for (const f of ['table.js', 'kit.js', 'troops.js', 'troops2.js', 'troops3.js', 'parts.js', 'carve.js', 'paint.js', 'looks.js', 'shields.js', 'blows.js', 'ground.js', 'works.js', 'rig.js', 'scene.js']) execFileSync(process.execPath, ['--input-type=module', '--check'], { input: readFileSync(join(root, 'art3d', f)), stdio: ['pipe', 'inherit', 'inherit'] });
mkdirSync(join(root, 'dist/art3d/vendor'), { recursive: true });
for (const f of ['table.js', 'kit.js', 'troops.js', 'troops2.js', 'troops3.js', 'parts.js', 'carve.js', 'paint.js', 'looks.js', 'shields.js', 'blows.js', 'ground.js', 'works.js', 'rig.js', 'scene.js', 'vendor/three.module.min.js', 'vendor/three-LICENSE']) copyFileSync(join(root, 'art3d', f), join(root, 'dist/art3d', f));
console.log('dist/war-chess.html', (page.length / 1024).toFixed(0) + ' KB');
await (await import('../art3d/block.mjs')).carveAll(); // the carved figures, only when their sources changed
(await import('./offline.mjs')).writeOffline(root); // the same game in one file, for playing with no network

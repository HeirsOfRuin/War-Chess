// Builds the playtest page: play/page.html with the real rules engine, setup, bot and badge art inlined.
// usage: node play/build.mjs   ->  dist/war-chess.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

// The three modules, wrapped so they run in a browser and in a worker. require('<anything>/war.js') -> war.
const mod = (name, path) => `  m.${name} = (function () { const module = { exports: {} }; ${read(path)}\n  return module.exports; })();`;
const engine = `function ENGINE() {
  const m = {};
  const require = (p) => m[p.replace(/^.*\\//, '').replace(/\\.js$/, '')];
${mod('war', 'src/war.js')}
${mod('setup', 'src/setup.js')}
${mod('bot', 'sim/bot.js')}
  return m;
}`;

// The badge and terrain drawings, between the markers in art/direction.html.
const art = read('art/direction.html');
const between = (a, b) => { const i = art.indexOf(a), j = art.indexOf(b); if (i < 0 || j < 0) throw new Error('marker missing: ' + a); return art.slice(i + a.length, j); };
const pieces = between('// <pieces>', '// </pieces>').replace(/^[^\n]*\n/, '');
const defs = between('<!-- <pieces-defs> -->', '<!-- </pieces-defs> -->');
const artJs = `const ART = (function () {\n${pieces}\n  return { badge, UNITS, terrain: T };\n})();`;

let page = read('play/page.html');
for (const [k, v] of [['/*ENGINE*/', engine], ['/*ART*/', artJs], ['<!--DEFS-->', defs]]) {
  if (!page.includes(k)) throw new Error('placeholder missing: ' + k);
  page = page.replace(k, () => v);
}
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/war-chess.html'), page);
console.log('dist/war-chess.html', (page.length / 1024).toFixed(0) + ' KB');

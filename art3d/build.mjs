// Builds the 3D sample: dist/art3d/ holds the page, its modules, and data.js, made from the real rules, setup, bot
// and badge art. usage: node art3d/build.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), out = join(root, 'dist/art3d');
const require = createRequire(import.meta.url), R = require('../src/war.js'), S = require('../src/setup.js'), BOT = require('../sim/bot.js');
const art = readFileSync(join(root, 'art/direction.html'), 'utf8'), cut = (a, b) => art.slice(art.indexOf(a) + a.length, art.indexOf(b));
const { badge } = new Function(cut('// <pieces>', '// </pieces>').replace(/^[^\n]*\n/, '') + '\nreturn { badge };')();
const KEY = Object.fromEntries(Object.entries(R.T).map(([k, v]) => [v, k])), LET = { ROM: 'R', CAR: 'C' };

function scene(map, plies, extra = {}) { // a real position: the test bot plays both sides for this many plies
  const rules = Object.assign({}, R.DEFAULT_RULES, R.V03, { armies: ['ROM', 'CAR'], map, hillWin: 'value' });
  const b = new Int8Array(100), t = new Int8Array(100), rng = BOT.mulberry32(11); S.placeTerrain(t, rng, rules);
  for (const [q, k] of Object.entries(extra)) t[q] = k;
  S.deploy(b, 0, S.FORMATIONS.ROM[0], false); S.deploy(b, 1, S.FORMATIONS.CAR[0], true);
  let s = R.newState(b, t, 0, rules); const bot = BOT.makeSearch(rules, { depth: 1, seed: 5, noise: 30 });
  while (s.ply < plies && s.winner < 0) s = R.play(s, bot.choose(s).move, rules);
  const pieces = []; for (let q = 0; q < 100; q++) if (s.b[q]) pieces.push({ q, side: R.sideOf(s.b[q]), key: KEY[R.typeOf(s.b[q])] + (R.typeOf(s.b[q]) === R.T.LG && !s.a[q] ? "x" : ""), name: R.NAME[R.typeOf(s.b[q])], w: s.w[q] });
  for (const p of pieces) { const seen = new Map(); for (const m of R.genMoves(Object.assign({}, s, { side: p.side, bonus: -1 }), rules)) if (m.f === p.q && (m.k === 'm' || m.k === 's')) seen.set(m.to, m.k === 's' ? 2 : s.b[m.to] ? 1 : 0); p.moves = [...seen]; }
  return { t: Array.from(s.t), pieces, plies: s.ply };
}
const W = R.TER;
// Pits belong to England and walls to the samurai; one of each is put in the river scene so every obstacle can be seen.
const scenes = { river: scene('river', 26, { 33: W.WOODS, 30: W.MARSH, 37: W.HILL, 36: W.PIT, 62: W.WALL, 63: W.WALL, 66: W.WOODS, 68: W.HILL }), hill: scene('hill', 20) };
const badges = {}; for (const [a, l] of Object.entries(LET)) for (const f of Object.values(R.T)) { const k = KEY[f]; if (S.FORMATIONS[a].length && ({ ROM: ['C', 'LG', 'AX', 'EQ', 'SC'], CAR: ['C', 'EL', 'NU', 'AF', 'SL', 'GA'] })[a].includes(k)) badges[a + k] = badge(l, k); }
mkdirSync(join(out, 'vendor'), { recursive: true });
writeFileSync(join(out, 'data.js'), `// Built by art3d/build.mjs from the real rules and badge art. Don't edit.\nexport const SCENES = ${JSON.stringify(scenes)};\nexport const DEFS = ${JSON.stringify(cut('<!-- <pieces-defs> -->', '<!-- </pieces-defs> -->'))};\nexport const BADGES = ${JSON.stringify(badges)};\n`);
for (const f of ['index.html', 'main.js', 'table.js', 'kit.js', 'troops.js', 'ground.js', 'vendor/three.module.min.js', 'vendor/three-LICENSE']) copyFileSync(join(here, f), join(out, f));
console.log('dist/art3d built:', scenes.river.pieces.length, 'and', scenes.hill.pieces.length, 'pieces');

// Checks hidden men (rules.ambush) and the lake. usage: node sim/check-ambush.js [games]
'use strict';
const R = require('../src/war.js'), S = require('../src/setup.js'), { battleOf, ambushOf } = require('../src/campaign.js'), { makeSearch, pass } = require('./bot.js'); const { T, TER } = R;
let ok = 0, bad = 0; const check = (c, what) => { if (c) ok++; else { bad++; console.log('FAILED: ' + what); } };
const bt = battleOf('trasimene'), amb = ambushOf(bt), rl = { ...R.DEFAULT_RULES, ...R.V04, armies: ['CAR', bt.foe], mixed: true, map: 'lake', ambush: amb };
const start = (f = 0, first = 0) => { const b = new Int8Array(100), t = S.mapTerrain(rl); S.deploy(b, 0, S.FORMATIONS.CAR[f], false); S.deploy(b, 1, S.FORMATIONS[bt.foe][f], false); const clash = [...t].some((k, q) => b[q] && (k === TER.RIVER || k === TER.WOODS)); S.hide(b, amb); return [R.newState(b, t, first, rl), clash]; };
const spring = (s) => R.genMoves(s, rl).find((m) => m.act === 'spring');
let [s] = start();
for (const f of [0, 1]) for (const m of [0, 1]) { const b = new Int8Array(100), t = S.mapTerrain(rl); S.deploy(b, 0, S.FORMATIONS.CAR[f], !!m); S.deploy(b, 1, S.FORMATIONS[bt.foe][f], !!m); check(![...t].some((k, q) => b[q] && k === TER.RIVER), 'nobody starts in the lake: ' + [f, m]); }
check(amb.men.every(([q]) => s.t[q] === TER.WOODS && !s.b[q]), 'they hide in woods, on empty squares');
check(s.start[0] === 42 && R.armyValue(s.b, 0) === 34 && R.strength(s, 0, rl) === 42, 'hidden men count in the army');
check(!!spring(s) && !spring(start(0, 1)[0]), 'only their own side can call them');
const eyes = R.seenBy(s, 1, rl); check(!eyes.hid && eyes.start[0] === 34 && s.hid && s.start[0] === 42, 'the enemy is not told'); check(R.seenBy(s, 0, rl) === s, 'their own side is');
let n = R.play(s, spring(s), rl); check(n.side === 1 && !n.hid && n.came.length === 4 && amb.men.every(([q, ty]) => n.b[q] === ty) && R.armyValue(n.b, 0) === 42 && s.hid.length === 4, 'all four step out, as a whole turn');
check(!spring(Object.assign({}, n, { side: 0 })), 'once only');
{ const x = R.newState(s.b.slice(), s.t, 0, rl), q = amb.men[0][0]; x.b[q] = T.AX + 32; const y = R.play(x, spring(x), rl); check(y.b[q] === T.AX + 32 && y.came.length === 4 && !y.came.includes(q), 'where an enemy stands, he comes out beside him'); }
const G = +process.argv[2] || 12; let plies = 0, sprung = 0; const ends = {};
for (let g = 0; g < G; g++) { let [x] = start(g & 1, g >> 1 & 1); const bot = makeSearch(rl, { depth: 1, seed: g + 3, noise: 200 });
  while (x.winner < 0 && x.ply < 300) { const p = bot.choose(x), m = p && p.move; if (!m) { x = pass(x); continue; } if (m.act === 'spring') { sprung++; if (x.side) check(false, 'Rome sprang it'); } x = R.play(x, m, rl); plies++; if ([...x.t].some((k, q) => k === TER.RIVER && x.b[q])) { check(false, 'a man in the lake'); break; } } ends[x.reason || 'stopped'] = (ends[x.reason || 'stopped'] || 0) + 1; }
console.log(bad ? `${bad} FAILED` : `${ok} checks passed`, `| ${G} games ${JSON.stringify(ends)} ${plies} plies, sprung ${sprung}`); process.exit(bad ? 1 : 0);

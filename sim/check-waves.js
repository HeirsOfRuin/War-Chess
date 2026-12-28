// The rules of the reinforcements (rules.reserves), checked one by one, then in whole games. usage: node sim/check-waves.js [games]
'use strict';
const R = require('../src/war.js'), S = require('../src/setup.js'), { playGame } = require('./sim.js');
const { T, sq, SIDE } = R; let n = 0; const ok = (c, m) => { n++; if (!c) { console.log('FAILED:', m); process.exitCode = 1; } };
const base = { ...R.DEFAULT_RULES, ...R.V04, map: 'hill', hillWin: 'value', holdPlies: 120, armies: ['ENG', 'VIK'], waves: 1 };
// The Vikings lose men until they are `down` points short; England then makes a quiet move.
function at(down, extra, fill) {
  const rl = { ...base, reserves: S.reserves('ENG', 'VIK', extra) }, b = new Int8Array(100);
  S.deploy(b, 0, S.FORMATIONS.ENG[0], false); S.deploy(b, 1, S.FORMATIONS.VIK[0], false);
  const s = R.newState(b, S.mapTerrain(rl), 0, rl); let gone = 0;
  for (let q = 0; q < 100 && gone < down; q++) if (s.b[q] === T.VB + SIDE) { s.b[q] = 0; gone++; }
  if (fill) for (let q = 80; q < 100; q++) if (!s.b[q]) s.b[q] = T.RM + SIDE;
  const m = R.genMoves(s, rl).find((x) => x.k === 'm' && !s.b[x.to]); return [s, R.play(s, m, rl), rl];
}
let [s, x] = at(9, .4); ok(!x.came && x.res[1].length === s.res[1].length, 'nobody comes at 9 points down');
[s, x] = at(10, .4); const v = R.armyValue(x.b, 1), full = s.start[1];
ok(x.came && x.came.length, 'they come at 10 down'); ok(v <= full && v > full - 5, 'made up to the starting army and not past it');
ok(x.came.every((q) => q >= 80 && R.sideOf(x.b[q]) === 1 && !s.b[q]), 'on empty squares of the two back ranks'); ok(x.res[1].length === s.res[1].length - x.came.length, 'and are struck off the list');
ok(s.res[1].length === at(10, .4)[0].res[1].length && s.b.filter(Boolean).length < x.b.filter(Boolean).length, 'the state before is untouched');
ok(x.came.every((q) => !R.hasQuiver(R.typeOf(x.b[q]), base) || x.a[q] === 3), 'archers come with full quivers');
[s, x] = at(10, .4, true); ok(!x.came && x.res[1].length === s.res[1].length, 'no room: they wait');
[s, x] = at(10, 0); ok(!x.came, 'no extra: nobody comes'); [s, x] = at(10, -.3); ok(!x.came && x.res[0].length > 0 && !x.res[1].length, 'below 0 the men are the holder\'s');
for (const [a, ar] of Object.entries(S.FORMATIONS)) { const l = S.reserves('ENG', a, .6)[1]; ok(!l.includes(T.C) && Math.abs(l.reduce((t, y) => t + R.VALUE[y], 0) - .6 * Object.entries(S.ARMY[a]).reduce((t, [y, n]) => t + R.VALUE[y] * n, 0)) <= 3, a + ': 60% is 60%'); }
ok(S.hillClock('HUS', 'ENG', 17) === 140 && S.hillClock('ENG', 'HUS', 17) === 140 && S.hillClock('JPN', 'CAR', 17) === 120, 'before set 18 the Hussites get 70 turns each, nobody else');
{ const A = ['ENG', 'MON', 'JPN', 'VIK', 'ROM', 'CAR', 'HUS', 'ASY'], all = new Set(); for (const a of A) for (const b of A) if (a !== b) all.add(JSON.stringify([S.hillClock(a, b), S.hillExtra(a, b), S.hillTempo(18), S.siegeClock(a, b), S.siegeExtra(a, b), S.siegeRules(a, b)])); ok(all.size === 1, 'from set 18 the hill and the siege are the same for all 56 pairings'); const r = S.reserves('ENG', 'ROM', S.hillExtra('ENG', 'ROM')); ok(r[0].length === 4 && r[1].length === 4, 'both sides of the hill have one of each kind to come'); }
const G = +process.argv[2] || 6, A = Object.keys(S.FORMATIONS); let w = 0, c = 0;
for (let g = 0; g < G; g++) { const hill = g % 2, r = playGame(g + 1, 1, { ...base, map: hill ? 'hill' : 'siege', holdPlies: hill ? 120 : 160, garrison: 14, ladderHeld: 1, armies: [A[g % 7], A[(g * 3 + 1) % 7]], attackBonus: .6 }); w += r.stats.waves || 0; c += r.stats.came || 0; }
console.log(n + ' checks', process.exitCode ? 'FAILED' : 'passed', '|', G, 'games,', w, 'waves,', c, 'men came');

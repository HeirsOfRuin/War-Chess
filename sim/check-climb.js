// The computer going up the hill: its bowmen on foot stop at bowshot, everybody else goes on. node sim/check-climb.js
const R = require('../src/war.js'), S = require('../src/setup.js'), { makeSearch } = require('./bot.js'), { T } = R; let ok = 0, bad = 0; const is = (x, w) => { if (x) ok++; else { bad++; console.log('FAILED', w); } };
const rl = { ...R.DEFAULT_RULES, ...R.V04, fireOverFriends: true, lbRange: 4, advance: 3, stock: 10, map: 'hill', hillWin: 'value', hillTempo: 2, holdPlies: 120, armies: ['ROM', 'ENG'] };
// How near the hill the two kinds have come after ten turns, with nobody holding it but one man and his Commander at the back.
function walk(ty, more) { const b = new Int8Array(100), r = { ...rl, ...more }; b[4] = T.C; b[0] = b[1] = T.LG; b[94] = T.C + 32; for (const q of [82, 84, 86]) b[q] = ty + 32; let s = R.newState(b, S.mapTerrain(r), 1, r); const B = makeSearch(r, { depth: 1, seed: 5 });
  for (let i = 0; i < 24 && s.winner < 0; i++) { if (s.side) { const p = B.choose(s); s = p ? R.play(s, p.move, r) : s; if (!p) break; } else { const m = R.genMoves(s, r).find((x) => x.k === 'm' && R.typeOf(s.b[x.f]) === T.C); s = R.play(s, m, r); } }
  let near = 99; for (let q = 0; q < 100; q++) if (s.b[q] === ty + 32) near = Math.min(near, Math.max(0, Math.floor(q / 10) - 2)); return near; }
for (const ty of [T.LB, T.VA, T.XB, T.SC]) { const a = walk(ty, {}), b = walk(ty, { standOff: 0 }); is(a >= 2, `${R.NAME[ty]} stop short of the hill (${a})`); is(b < a, `and went on before (${b})`); }
for (const ty of [T.MA, T.VH, T.BM]) is(walk(ty, {}) === walk(ty, { standOff: 0 }), `${R.NAME[ty]} go on as they did`);
const rng = () => .9; is(S.holdForm('ENG', 'hill', true, rng) === 0 && S.holdForm('ENG', 'hill', false, rng) === 1 && S.holdForm('ROM', 'hill', true, () => .1) === 1 && S.holdForm('VIK', 'hill', true, () => .1) === 0 && S.holdForm('ENG', 'siege', true, rng) === 1, 'England storms the hill in its first formation, Rome in its second');
console.log('climb', ok, 'passed', bad, 'failed'); process.exit(bad ? 1 : 0);

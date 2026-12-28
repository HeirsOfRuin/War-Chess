// Checks the shop (src/shop.js). usage: node sim/check-shop.js
'use strict';
const P = require('../src/shop.js'), S = require('../src/setup.js'), R = require('../src/war.js'), { mulberry32 } = require('./bot.js');
let ok = 0, bad = 0; const check = (c, what) => { if (c) ok++; else { bad++; console.log('FAILED: ' + what); } };
const count = (f) => { const b = new Int8Array(100), n = {}; S.deploy(b, 0, f, false); for (const p of b) if (p && p !== R.T.C) n[p] = (n[p] || 0) + 1; return [n, b.filter((p) => p === R.T.C).length]; };
const same = (a, b) => P.kinds.length && [...new Set([...Object.keys(a), ...Object.keys(b)])].every((t) => (a[t] || 0) === (b[t] || 0));
const rng = mulberry32(5), room = {};
for (const army of ['ENG', 'MON', 'JPN', 'VIK', 'ROM', 'CAR', 'HUS', 'ASY']) {
  check(P.fault(army, P.standard(army), 42) === '', army + ': the standard army can be bought: ' + P.fault(army, P.standard(army), 42)); check(P.cost(P.standard(army)) >= 41.5 && P.cost(P.standard(army)) <= 42, army + ' costs 42, or half a point less'); // the samurai: 41.5
  for (const k of [0, 1]) check(P.muster(army, P.standard(army), k).rows.join() === S.FORMATIONS[army][k].rows.join(), army + ': the standard army stands as it always has');
  for (const purse of P.PURSES) { const m = P.scaled(army, purse); check(P.fault(army, m, purse) === '' && P.cost(m) >= purse - 1, `${army} ${purse}: the computer's own list: ${P.fault(army, m, purse)} ${P.cost(m)}`); const seen = new Set(); for (let i = 0; i < 40; i++) { const men = P.anyArmy(army, purse, rng), [n, c] = count(P.muster(army, men, i & 1)); seen.add(JSON.stringify(men)); if (!same(n, men) || c !== 1) check(false, `${army} ${purse}: mustered as bought ${JSON.stringify([men, n, c])}`); } check(seen.size > 9, `${army} ${purse}: more than nine different armies (${seen.size})`); room[army + purse] = seen.size; }
}
check(/over/.test(P.fault('ENG', { ...P.standard('ENG'), 2: 7 }, 42)), 'over the purse is refused'); check(/No more/.test(P.fault('CAR', { 22: 5 }, 42)), 'five elephants are refused'); check(/serve/.test(P.fault('ENG', { 22: 1 }, 42)), 'another army\'s men are refused'); check(/fewest/.test(P.fault('ENG', { 2: 5 }, 42)), 'too few are refused');
console.log(bad ? bad + ' FAILED' : ok + ' checks passed'); process.exit(bad ? 1 : 0);

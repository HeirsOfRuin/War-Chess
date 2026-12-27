// node run.js <games> <depth> <label> <rulesJSON>  -> runs on 4 processes, prints a summary
const { execFile } = require('child_process');
const [n, depth, label, over = '{}'] = process.argv.slice(2);
const per = Math.ceil(n / 4); const SEED = +process.env.SEED || 1000; // printed on the result: rounds 53 and 54 thought they had new games and did not
const jobs = [];
for (let k = 0; k < 4; k++) jobs.push(new Promise((ok, no) => execFile('node', [require('path').join(__dirname, 'sim.js'), per, SEED + k * per, depth, over], { maxBuffer: 1e8 }, (e, out) => e ? no(e) : ok(JSON.parse(out)))));
Promise.all(jobs).then(parts => {
  const g = parts.flat(), N = g.length;
  const pc = (k) => { const p = k / N, e = 1.96 * Math.sqrt(p * (1 - p) / N); return (100 * p).toFixed(0) + '% ±' + (100 * e).toFixed(0); };
  const cnt = (f) => g.filter(f).length;
  const reasons = {}; g.forEach(x => reasons[x.reason] = (reasons[x.reason] || 0) + 1);
  const A = (JSON.parse(over).armies || ['ENG', 'MON']), W = { ENG: 42, MON: 42, JPN: 42, VIK: 42, ROM: 42, CAR: 42, HUS: 42, ASY: 42 }, NM = { ENG: 'England', MON: 'Mongols', JPN: 'Samurai', VIK: 'Vikings', ROM: 'Rome', CAR: 'Carthage', HUS: 'Hussites', ASY: 'Assyria' };
  const avg = (f) => (g.reduce((a, x) => a + f(x), 0) / N).toFixed(1);
  console.log(`${label} | seed=${SEED} n=${N} depth=${depth} | ${NM[A[0]]} ${pc(cnt(x => x.winner === 0))}  ${NM[A[1]]} ${pc(cnt(x => x.winner === 1))}  draw ${pc(cnt(x => x.winner === 2))}` +
    ` | ends ${JSON.stringify(reasons)} | plies ${avg(x => x.plies)} | value left ${A[0]} ${avg(x => x.left[0])}/${W[A[0]]} ${A[1]} ${avg(x => x.left[1])}/${W[A[1]]}` +
    ` | shots ${A[0]} ${avg(x => x.stats.shots[0])} ${A[1]} ${avg(x => x.stats.shots[1])} steps ${avg(x => x.stats.steps)} tumen ${avg(x => x.stats.tumen)} digs ${avg(x => x.stats.digs)}` +
    (JSON.parse(over).advance ? ` | line advances ${A[0]} ${avg(x => (x.stats.lines || [0, 0])[0])} ${A[1]} ${avg(x => (x.stats.lines || [0, 0])[1])}` : '') +
    (A.includes('CAR') ? ` | panics ${avg(x => x.stats.panics || 0)} trampled ${avg(x => x.stats.trampled || 0)}` : '') +
    (JSON.parse(over).volley ? ` | volleys ${avg(x => x.stats.volleys || 0)}` : '') +
    (JSON.parse(over).testudo ? ` | testudo stands ${avg(x => 100 * (x.stats.testudo || 0) / x.plies)}% of turns` : '') +
    (JSON.parse(over).map === 'village' ? ` | houses held ${avg(x => 100 * (x.stats.held || 0) / x.plies)}% of turns` : '') +
    (A.includes('HUS') ? ` | wagon moves ${avg(x => x.stats.wagonMoves || 0)} rolls ${avg(x => x.stats.rolls || 0)} strikes ${avg(x => x.stats.strikes || 0)}` : '') +
    (JSON.parse(over).map === 'siege' ? ` | siege ${['raise', 'push', 'blow', 'stone', 'ladder', 'gate', 'out', 'ram', 'open', 'entered', 'land', 'bridge', 'tower'].map((k) => k + ' ' + avg(x => ((x.stats.siege || {})[k] || 0) * (['ram', 'open', 'entered', 'land', 'tower'].includes(k) ? 100 : 1))).join(', ')}` : '') +
    ` | walking back ${[0, 1].map((k) => (100 * g.reduce((a, x) => a + x.stats.back[k], 0) / g.reduce((a, x) => a + x.stats.turns[k], 0)).toFixed(0) + '%').join(' ')}` +
    ` | first-mover wins ${pc(cnt(x => x.winner === x.first))}`);
});

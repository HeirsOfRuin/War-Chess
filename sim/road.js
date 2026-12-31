// node sim/road.js <worker> <of> <campaigns> <seed0> [out] ['{"pay":6}'] [hannibal|zizka]: the Captain leads the army through the whole of a campaign, by the page's rules. A lost battle is marched on from.
const fs = require('fs'), R = require('../src/war.js'), S = require('../src/setup.js'), P = require('../src/plans.js'), SHOP = require('../src/shop.js'), ROAD = require('../src/road.js'), { battleOf, ambushOf } = require('../src/campaign.js'), { ORDERS } = require('../src/orders.js'), { playGame } = require('./sim.js');
const [w, of, n, seed0, out, tune, id = 'hannibal'] = process.argv.slice(2); if (tune && require.main === module) Object.assign(ROAD.TUNE, JSON.parse(tune));
const pageRules = (id) => { const b = battleOf(id), r = { ...R.DEFAULT_RULES, ...R.V04, fireOverFriends: true, lbRange: 4, advance: 3, stock: 10, pilumCost: 2, armies: b.role === 'att' ? [b.foe, b.army] : [b.army, b.foe], map: b.map, mixed: true, ambush: ambushOf(b) }, A = r.armies;
  if (b.map === 'siege') Object.assign(r, S.siegeRules(...A, 23), { hillWin: 'value', hillTempo: 3, holdPlies: S.siegeClock(...A, 23), waves: true, attackBonus: S.siegeExtra(...A, 23) });
  else if (b.map === 'hill') Object.assign(r, { hillWin: 'value', hillTempo: S.hillTempo(21), holdPlies: S.hillClock(...A, 23), waves: true, attackBonus: S.hillExtra(...A, 23), orders: [null, ORDERS[id]] });
  else { r.ground = [2, 2]; r.forms = [2, 2]; const O = ORDERS[id]; r.plans = [P.planFor(b.army, 2, true), O.alone ? null : P.planFor(b.foe, 2, true)]; r.orders = [null, O]; } return [r, b.role === 'att' ? 1 : 0]; };
// Spend as a sensible player would: the fallen first, dearest first, then whatever the standard army is shortest of.
function refit(c) { const std = SHOP.standard(ROAD.army(c)), K = SHOP.kinds(ROAD.army(c)); for (;;) { const can = K.filter((t) => !ROAD.why(c, t)); if (!can.length) return c; const back = can.filter((t) => c.fallen[t] > 0).sort((a, b) => R.VALUE[b] - R.VALUE[a])[0]; c = ROAD.hire(c, back || can.reduce((a, b) => (c.men[b] || 0) / std[b] < (c.men[a] || 0) / std[a] ? b : a)); } }
const honours = (c) => Object.keys(c.old || {}).sort((a, b) => R.VALUE[a] - R.VALUE[b]).reduce((x, t) => ((x.vets || []).includes(+t) ? x : ROAD.honour(x, t)), c); // the dearest kind is honoured last, and keeps it
module.exports = { pageRules, refit, honours };
if (require.main === module) for (let i = +w; i < +n; i += +of) { let c = ROAD.start(id); const row = [];
  for (;;) { const b = ROAD.battleAt(c), [r, me] = pageRules(b.id); r.layouts = []; r.layouts[me] = SHOP.muster(ROAD.army(c), c.men, i % 2); r.ambush = ROAD.hiding(c, r.ambush); if ((c.vets || []).length) r.vets = { side: me, men: c.vets };
    const g = playGame(+seed0 + i * 10 + c.at, 2, r), from = ROAD.worth(c.men); c = ROAD.settle(c, g.winner === me, g.men[me], Math.ceil(g.plies / 2)); row.push({ b: b.id, from, won: +(g.winner === me), left: ROAD.worth(c.men), pay: c.log[c.log.length - 1].pay, t: Math.ceil(g.plies / 2) });
    if (c.phase === 'end') break; c = ROAD.march(honours(refit(c))); }
  const line = JSON.stringify(row); if (out) fs.appendFileSync(out, line + '\n'); else console.log(line); }

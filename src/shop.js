// The shop: an army bought by value (docs/FRAME-campaign.md, "The shop"). Pure: every draw comes from the rng passed in.
// `men` is how many of each type, the Commander left out: { [type]: count }. Prices are the values the rout already counts.
'use strict';
const R = require('./war.js'), S = require('./setup.js');
const { T, VALUE } = R;
const PURSES = [30, 42, 54], MOST = 23, FEWEST = 9; // men, beside the Commander
const HORSED = new Set([...R.CAVALRY, T.EL, T.WW]); // everything else is foot
// Where a point of value didn't buy a point of army (KILLGATE rounds 84, 86, 88 and 90). Only the shop's price: the rout still counts the value, or every
// recorded battle would end elsewhere.
const PRICE = { [T.VC]: 5, [T.SL]: 3.5, [T.LG]: 3, [T.AB]: 3.5, [T.JM]: 4.5, [T.XB]: 3.5, [T.HL]: 5, [T.FL]: 1.5, // worth more than their value
  [T.EQ]: 2, [T.SC]: 4, [T.CH]: 3.5, [T.WW]: 1.5, [T.HK]: 2.5, [T.VA]: 2.5, [T.AF]: 2.5, [T.FA]: 2, [T.NU]: 2.5, [T.HO]: 2, [T.HA]: 3, [T.HH]: 2.5, [T.EL]: 4.5 }; // worth less
const price = (ty) => PRICE[ty] || VALUE[ty];
const standard = (army) => { const m = { ...S.ARMY[army] }; delete m[T.C]; return m; };
const kinds = (army) => Object.keys(standard(army)).map(Number);
const cost = (men) => kinds2(men).reduce((a, t) => a + price(t) * men[t], 0), kinds2 = (men) => Object.keys(men).map(Number).filter((t) => men[t] > 0);
const heads = (men) => kinds2(men).reduce((a, t) => a + men[t], 0);
const onFoot = (men) => kinds2(men).reduce((a, t) => a + (HORSED.has(t) ? 0 : price(t) * men[t]), 0);
// The most of a kind one army may have: two more than usual of the dear ones (3 points and up), eight more of the cheap. A big purse stretches the usual number
// first: without that the Hussites had only four armies to choose from at 54 points.
const most = (army, ty, purse = 42) => Math.ceil((standard(army)[ty] || 0) * Math.max(1, purse / 42)) + (VALUE[ty] >= 3 ? 2 : 8);
// The least of the purse that must go on foot: half the share the standard army spends. A third for everybody shut the Mongols' own army out (5 of its 42).
const leastFoot = (army, purse) => Math.round(purse * onFoot(standard(army)) / cost(standard(army)) / 2);
// What is wrong with a list, in words for the page; '' if nothing is.
function fault(army, men, purse) {
  for (const t of kinds2(men)) { if (!(t in standard(army))) return `${R.NAME[t]} don't serve in this army`; if (men[t] > most(army, t, purse)) return `No more than ${most(army, t, purse)} ${R.NAME[t]}`; }
  const c = cost(men), h = heads(men), f = leastFoot(army, purse);
  if (c > purse) return `${c - purse} over the purse`;
  if (h > MOST) return `${h - MOST} too many: ${MOST} men beside the Commander is the most`;
  if (h < FEWEST) return `${FEWEST - h} more men needed: ${FEWEST} beside the Commander is the fewest`;
  if (onFoot(men) < f) return `At least ${f} points must be foot`;
  return '';
}
// The army's own mix, cut or stretched to a purse: what the computer brings, and where a player's list starts.
function scaled(army, purse) {
  const std = standard(army), K = kinds(army), men = Object.fromEntries(K.map((t) => [t, 0])); if (purse >= cost(std) && purse < cost(std) + 1) return std;
  for (let left = purse; ;) { const can = K.filter((t) => price(t) <= left && men[t] < most(army, t, purse) && heads(men) < MOST); if (!can.length) { // full, with points over: trade the cheapest man for the best that can be paid for
      const cheap = K.filter((t) => men[t] > 0).sort((a, b) => price(a) - price(b))[0], up = K.filter((t) => price(t) > price(cheap) && price(t) - price(cheap) <= left && men[t] < most(army, t, purse)).sort((a, b) => price(b) - price(a))[0];
      if (!up) return men; men[cheap]--; men[up]++; left -= price(up) - price(cheap); continue; }
    const t = can.reduce((a, b) => (men[b] + .5) / std[b] < (men[a] + .5) / std[a] - 1e-9 ? b : a); men[t]++; left -= price(t); }
}
// A random army that spends the purse, or comes within half a point of it. For measuring the prices.
function anyArmy(army, purse, rng) {
  const K = kinds(army);
  for (let tries = 0; tries < 4000; tries++) {
    const lean = K.map(() => rng() + .15), men = Object.fromEntries(K.map((t) => [t, 0])); let left = purse;
    for (;;) { const can = K.filter((t) => price(t) <= left && men[t] < most(army, t, purse)); if (!can.length) break;
      let x = rng() * can.reduce((a, t) => a + lean[K.indexOf(t)] / price(t), 0), pick = can[can.length - 1]; for (const t of can) { x -= lean[K.indexOf(t)] / price(t); if (x <= 0) { pick = t; break; } } men[pick]++; left -= price(pick); }
    if (left <= .5 && !fault(army, men, purse)) return men;
  }
  throw new Error('no army found: ' + army + ' ' + purse);
}
// Stand a bought army in one of its army's formations: men who weren't bought leave the outside of the rear ranks first, new ones
// stand as near as they can to others of their kind, in the same rank if there is room.
function muster(army, men, which = 0, dv) {
  const forms = S.formsOf(army, dv);
  const letter = Object.fromEntries(Object.entries(S.LETTERS[army]).map(([l, t]) => [t, l])), g = [...forms[which].rows.join('')], out = (i) => Math.abs(i % 10 - 4.5);
  const at = (t) => g.map((l, i) => (l === letter[t] ? i : -1)).filter((i) => i >= 0);
  for (const t of kinds(army)) { const here = at(t).sort((a, b) => (a / 10 | 0) - (b / 10 | 0) || out(b) - out(a)); for (let k = here.length - (men[t] || 0); k > 0; k--) g[here.shift()] = '_'; }
  for (const t of kinds(army).sort((a, b) => VALUE[b] - VALUE[a])) for (let k = (men[t] || 0) - at(t).length; k > 0; k--) {
    const pals = at(t).length ? at(t) : forms[which].rows.join('').split('').map((l, i) => (l === letter[t] ? i : -1)).filter((i) => i >= 0);
    const far = (i) => Math.min(...pals.map((p) => Math.abs((p / 10 | 0) - (i / 10 | 0)) * 4 + Math.abs(p % 10 - i % 10)));
    const free = g.map((l, i) => (l === '_' ? i : -1)).filter((i) => i >= 0).sort((a, b) => far(a) - far(b) || out(a) - out(b)); g[free[0]] = letter[t];
  }
  return { name: forms[which].name, note: '', army, rows: [0, 10, 20].map((k) => g.slice(k, k + 10).join('')) };
}
module.exports = { PURSES, PRICE, MOST, FEWEST, price, standard, kinds, cost, heads, onFoot, most, leastFoot, fault, scaled, anyArmy, muster };

// The road: one army led through a campaign's battles in order (docs/FRAME-campaign.md, "How a campaign plays"). Pure: takes a state, gives back a new one.
//  at     which battle, from 0.   men   { [type]: count }, the Commander left out.   purse   points not yet spent.   fallen   men lost and not yet replaced.
//  before the army as it stood when this battle was reached, so a lost battle can be fought again.   log   one line a battle.   phase   'before' | 'after' | 'end'
//  stood  the men who came through the last battle.   old   how many of each kind came through the last two.   vets   the kind with a marked man (war.js markVets), one in the army: three of them won Carthage 83 in 100 for 47 (KILLGATE round 125)
'use strict';
const R = require('./war.js'), SHOP = require('./shop.js'), { CAMPAIGNS } = require('./campaign.js');
const { VALUE } = R;
// pay: for a win, and up to `clean` more by how much of the army came through whole. cap: the biggest army that may march.
// floor: beaten and marching on, new men join until the army is worth this.
// All four are narrow on purpose. At 10, 8, 54 and 32 whoever won the first battle won 90 to 95 in 100 of the next two, and whoever lost it 12 to 18 (KILLGATE round 124).
const TUNE = { pay: 8, clean: 4, cap: 48, floor: 38, vets: 1 };
const copy = (x) => JSON.parse(JSON.stringify(x)), half = (x) => Math.round(x * 2) / 2;
const worth = (men) => Object.keys(men).reduce((a, t) => a + VALUE[t] * men[t], 0);
const battleAt = (c) => CAMPAIGNS[c.id].battles[c.at] || null;
const start = (id) => { const men = SHOP.standard(CAMPAIGNS[id].army); return { id, at: 0, men, purse: 0, fallen: {}, before: null, log: [], phase: 'before' }; };
// A battle is over. won: true or false (a battle nobody won isn't won). left: the men still standing, by type; anyone past those he set out with came late and goes home.
function settle(c0, won, left, turns) {
  const c = copy(c0), was = copy({ men: c.men, purse: c.purse, fallen: c.fallen, stood: c.stood || null, old: c.old || {}, vets: c.vets || [] }), start = worth(c.men); c.before = was; c.fallen = {};
  for (const t of Object.keys(c.men)) { const n = Math.min(c.men[t], left[t] || 0); if (c.men[t] > n) c.fallen[t] = c.men[t] - n; c.men[t] = n; }
  // New men are counted as the first to fall: on a table nobody can tell two Gauls apart.
  const st = c.log.length ? c.stood || was.men : {}; c.old = {}; for (const t of Object.keys(c.men)) { const n = Math.min(st[t] || 0, c.men[t]); if (n) c.old[t] = n; } c.stood = copy(c.men); c.vets = (c.vets || []).filter((t) => c.old[t]);
  const share = worth(c.men) / start, pay = won ? TUNE.pay + Math.round(TUNE.clean * share) : 0;
  c.log.push({ battle: battleAt(c).id, won, turns, lost: Object.values(c.fallen).reduce((a, n) => a + n, 0), pay }); c.purse = half(c.purse + pay);
  c.phase = c.at === CAMPAIGNS[c.id].battles.length - 1 ? 'end' : 'after'; return c;
}
// Fight it again as it was: the day is struck from the story.
function again(c0) { const c = copy(c0); Object.assign(c, c.before, { before: null, phase: 'before' }); c.log.pop(); return c; }
// What one more man of this kind costs: half to replace one who fell, full price past that.
const price = (c, t) => (c.fallen[t] > 0 ? half(SHOP.price(t) / 2) : SHOP.price(t));
const army = (c) => CAMPAIGNS[c.id].army;
function why(c, t) { // why he can't be taken on, or ''
  if (price(c, t) > c.purse) return 'not enough points'; if (SHOP.heads(c.men) >= SHOP.MOST) return 'no room in the ranks';
  if ((c.men[t] || 0) >= SHOP.most(army(c), t, TUNE.cap)) return 'no more of that kind'; if (SHOP.cost(c.men) + SHOP.price(t) > TUNE.cap) return `the army is at its ${TUNE.cap} points`; return '';
}
function hire(c0, t) { if (why(c0, t)) return c0; const c = copy(c0), p = price(c, t); c.purse = half(c.purse - p); c.men[t] = (c.men[t] || 0) + 1; if (c.fallen[t] > 0) c.fallen[t]--; (c.taken = c.taken || []).push([+t, p, p < SHOP.price(t)]); return c; }
// Change your mind before marching: only men taken on here go back, at what they cost.
function dismiss(c0, t) { const c = copy(c0), i = (c.taken || []).map((x) => x[0]).lastIndexOf(+t); if (i < 0) return c0; const [, p, back] = c.taken.splice(i, 1)[0]; c.purse = half(c.purse + p); c.men[t]--; if (back) c.fallen[t] = (c.fallen[t] || 0) + 1; return c; }
// Give the mark to a man of this kind, or take it back. One in the army, so choosing another takes it from the first; whoever lost his in the battle may have it again.
function honour(c0, t) { const c = copy(c0), V = c.vets = c.vets || [], i = V.indexOf(+t); if (i >= 0) V.splice(i, 1); else if ((c.old || {})[t]) { V.push(+t); while (V.length > TUNE.vets) V.shift(); } else return c0; return c; }
// March to the next battle. Whoever was not replaced is gone, and points unspent are kept. Too small an army is joined by its commonest men, a kind at a time.
function march(c0) {
  const c = copy(c0), std = SHOP.standard(army(c)), K = SHOP.kinds(army(c)); c.joined = {};
  while (worth(c.men) < TUNE.floor || SHOP.heads(c.men) < SHOP.FEWEST) { const t = K.filter((k) => SHOP.price(k) < 4).reduce((a, b) => ((c.men[b] || 0) + .5) / std[b] < ((c.men[a] || 0) + .5) / std[a] ? b : a); c.men[t] = (c.men[t] || 0) + 1; c.joined[t] = (c.joined[t] || 0) + 1; }
  Object.assign(c, { at: c.at + 1, fallen: {}, before: null, taken: [], phase: 'before' }); return c;
}
// The men a battle hides, from those the army still has.
function hiding(c, ambush) { if (!ambush) return null; const n = { ...c.men }, men = ambush.men.filter(([, ty]) => (n[ty] || 0) > 0 && n[ty]--); return men.length ? { ...ambush, men } : null; }
module.exports = { TUNE, worth, battleAt, start, settle, again, honour, price, why, hire, dismiss, march, hiding, army };

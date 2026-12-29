// Runs England vs Mongols games: terrain placement, deployment, then bot vs bot.
// usage: node sim.js <games> <seed0> <depth> [ruleOverridesJSON]
'use strict';
const R = require('../src/war.js');
const { makeSearch, mulberry32, pass, trail } = require('./bot.js');

const { hide, formPick, FORMATIONS, deploy, checkArmy, placeTerrain, reinforce, placeRam, garrison, siegeBonus, reserves } = require('../src/setup.js');

function playGame(seed, depth, rules) {
  const rng = mulberry32(seed * 7919 + 13);
  const b = new Int8Array(100), t = new Int8Array(100);
  placeTerrain(t, rng, rules);
  const [A0, A1] = rules.armies;
  const lv = rules.forms || [0, 0], pick = (a, foe, l) => FORMATIONS[a][l ? formPick(a, foe, rng, l) : Math.floor(rng() * FORMATIONS[a].length)];
  const own = rules.layouts || []; // a bought army's rows (src/shop.js muster), or nothing
  deploy(b, 0, own[0] || pick(A0, A1, lv[0]), rng() < 0.5);
  deploy(b, 1, own[1] || pick(A1, A0, lv[1]), rng() < 0.5);
  if (!own[0]) checkArmy(b, 0, A0); if (!own[1]) checkArmy(b, 1, A1);
  hide(b, rules.ambush);
  if (rules.map === 'siege') { placeRam(b, rules.siegeTower || rules.siegeGun, rules.noRam); if (rules.garrison) garrison(b, A0, rules.garrison); }
  if (rules.map === 'hill' || rules.map === 'siege') {
    const extra = rules.attackBonus === 'sized' ? siegeBonus(A0, A1) : rules.attackBonus;
    if (rules.waves) rules = { ...rules, reserves: reserves(A0, A1, extra) }; else if (extra) reinforce(b, 1, A1, extra); // waves: the extra men come as he loses men
  }
  const first = seed % 2; // alternate who moves first
  let s = R.newState(b, t, first, rules);
  const old = rules.oldBot || [], bots = [0, 1].map((k) => makeSearch(rules, Object.assign({ depth: (rules.depths || [])[k] || depth, seed: seed * 3 + 1 + k }, { plan: (rules.plans || [])[k] || null, orders: (rules.orders || [])[k] || null, pila: (rules.pilaBonus || [])[k], ward: rules.ward }, old[k] ? { noise: 30, back: 0 } : {}))), hist = [[], []];
  const stats = { shots: [0, 0], digs: 0, tumen: 0, steps: 0, by: {}, lost: {}, struck: 0 };
  while (s.winner < 0) {
    const pick = bots[s.side].choose(s);
    if (!pick) { if (s.bonus >= 0) { s = pass(s); continue; } s.winner = 2; s.reason = 'stalemate'; break; }
    const m = pick.move, h = hist[s.side];
    // Dithering: a quiet move back to a square the same man stood on within his side's last 10 moves.
    stats.turns = stats.turns || [0, 0]; stats.back = stats.back || [0, 0]; stats.turns[s.side]++; if (m.k === 'm' && !s.b[m.to] && trail(h.slice(-10), m.f).includes(m.to)) stats.back[s.side]++; h.push(m);
    if (rules.map === 'village') { for (let q = 0; q < 100; q++) if (s.t[q] === R.TER.VILLAGE && s.b[q]) stats.held = (stats.held || 0) + .5; }
    if (rules.testudo && s.b.some((p, q) => p && R.testudo(s, q, rules))) stats.testudo = (stats.testudo || 0) + 1; // turns with a testudo standing
    if (m.k === 's') { if (rules.volley && [R.T.LB, R.T.XB].includes(R.typeOf(s.b[m.f])) && R.shielded(s, m.to, rules)) stats.volleys = (stats.volleys || 0) + 1; stats.shots[s.side]++; { const k = m.drop ? 'stone' : R.typeOf(s.b[m.f]); stats.shotBy = stats.shotBy || {}; stats.shotBy[k] = (stats.shotBy[k] || 0) + 1; } if (m.st >= 0) stats.steps++; }
    if (m.k === 'h') stats.strikes = (stats.strikes || 0) + 1;
    if ((m.k === 'm' || m.k === 'l') && R.typeOf(s.b[m.f]) === R.T.WW) { stats.wagonMoves = (stats.wagonMoves || 0) + 1; if (m.k === 'l') stats.rolls = (stats.rolls || 0) + 1; }
    if (R.typeOf(s.b[m.f]) === R.T.CH && s.b[m.to]) { stats.charges = (stats.charges || 0) + 1; if (m.on >= 0) stats.rideOns = (stats.rideOns || 0) + 1; }
    if (rules.armies.includes('ASY')) for (let q = 0; q < 100; q++) if (R.typeOf(s.b[q]) === R.T.AB) { stats.bows = (stats.bows || 0) + 1; if (R.shielded(s, q, rules)) stats.paired = (stats.paired || 0) + 1; }
    if (m.k === 'd') stats.digs++; if (m.act === 'spring') stats.sprung = s.ply;
    if (m.k === 'l') { stats.lines = stats.lines || [0, 0]; stats.lines[s.side]++; }
    if (m.tu) stats.tumen++;
    const before = s;
    s = R.play(s, m, rules);
    if (m.k !== 'd' && m.k !== 'w' && before.b[m.to] && R.sideOf(before.b[m.to]) !== before.side) {
      const att = R.NAME[R.typeOf(before.b[m.f])] + (m.k === 's' ? ' (shot)' : ''), vic = R.NAME[R.typeOf(before.b[m.to])];
      if (s.wounded) { stats.wounds = (stats.wounds || 0) + 1; }
      else { stats.by[att] = (stats.by[att] || 0) + 1; stats.lost[vic] = (stats.lost[vic] || 0) + 1; }
    }
    if (rules.map === 'siege') {
      const g = stats.siege = stats.siege || { raise: 0, push: 0, blow: 0, stone: 0, ladder: 0, gate: 0, out: 0, ram: 0, entered: 0, open: 0, land: 0, fire: 0, breach: 0, bridge: 0, tower: 0 };
      if (m.k === 'w') g[m.act]++; if (m.drop) g.stone++;
      const inn = (x) => { let n = 0; for (let q = 0; q < 40; q++) if (x.b[q] && R.sideOf(x.b[q]) === 1) n++; return n; };
      if (m.k === 'm' && before.side === 1 && R.outside(m.f) && !R.outside(m.to)) { g[before.t[m.f] === R.TER.BRIDGE ? 'bridge' : before.t[m.to] === R.TER.LADDER ? 'ladder' : 'gate']++; g.entered = 1; }
      if (m.k === 'm' && before.side === 0 && !R.outside(m.f) && R.outside(m.to)) g.out++;
      if (before.gate > 0 && s.gate <= 0) g.open = 1; if (m.act === 'fire' && s.t[m.to] === R.TER.NONE) g.breach++;
      if (m.k !== 'w' && before.b[m.to] === R.T.RM + 32 && s.b[m.to] !== R.T.RM + 32) g[R.isTower(before, m.to) ? 'tower' : 'ram'] = 1; // lost before it did its work
    }
    if (s.came) { stats.waves = (stats.waves || 0) + 1; stats.came = (stats.came || 0) + s.came.length; if (!stats.firstWave) stats.firstWave = s.ply; }
    if (s.struck) stats.struck++;
    if (s.panic) { stats.panics = (stats.panics || 0) + 1; stats.trampled = (stats.trampled || 0) + s.panic.trampled.length; }
  }
  const men = [{}, {}]; for (const [q, ty] of s.hid || []) men[rules.ambush.side][ty] = (men[rules.ambush.side][ty] || 0) + 1; for (const p of s.b) if (p && R.typeOf(p) !== R.T.C) { const m = men[R.sideOf(p)], t = R.typeOf(p); m[t] = (m[t] || 0) + 1; }
  return { men, seed, first, winner: s.winner, reason: s.reason, plies: s.ply, left: [0, 1].map((sd) => R.strength(s, sd, rules)), stats };
}

if (require.main === module) {
  const [n = 10, seed0 = 1, depth = 2, over = '{}'] = process.argv.slice(2);
  const rules = Object.assign({}, R.DEFAULT_RULES, JSON.parse(over));
  const res = [];
  for (let i = 0; i < +n; i++) res.push(playGame(+seed0 + i, +depth, rules));
  process.stdout.write(JSON.stringify(res));
}
module.exports = { playGame };

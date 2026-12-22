// Runs England vs Mongols games: terrain placement, deployment, then bot vs bot.
// usage: node sim.js <games> <seed0> <depth> [ruleOverridesJSON]
'use strict';
const R = require('../src/war.js');
const { makeSearch, mulberry32, pass } = require('./bot.js');
const { T, TER, sq } = R;

// Deployment templates, written from each army's own back row (row 0 = rear), front row = 2.
const E = { C: T.C, L: T.LB, M: T.MA, K: T.HK, B: T.BM, _: 0 };
const ENG = [
  ['__K_C__K__', 'LMM____MML', 'LLBBBBBBLL'], // archers on the flanks, as at Crécy
  ['_K__C___K_', 'MLLL__LLLM', 'BB_BMMB_BB'], // archers in the second line, shooting through gaps
];
const MON = [
  ['____C_____', 'HA__S__AH_', 'II_AAAA_II'],
  ['___SC_____', 'AH______HA', 'AA_IIII_AA'],
];
const MONMAP = { C: T.C, S: T.KS, A: T.HA, H: T.HL, I: T.LI, _: 0 };

function deploy(board, side, template, mirror) {
  const map = side === 0 ? E : MONMAP;
  template.forEach((rowStr, back) => {
    const r = side === 0 ? back : 9 - back;
    for (let c = 0; c < 10; c++) {
      const ch = rowStr[mirror ? 9 - c : c];
      const ty = map[ch] || 0;
      if (ty) board[sq(r, c)] = ty + 16 * side;
    }
  });
}

const ARMY = {
  0: { [T.C]: 1, [T.LB]: 6, [T.MA]: 4, [T.HK]: 2, [T.BM]: 6 },
  1: { [T.C]: 1, [T.KS]: 1, [T.HA]: 6, [T.HL]: 2, [T.LI]: 4 },
};
function checkArmy(board, side) {
  const got = {};
  for (let q = 0; q < 100; q++) if (board[q] && (board[q] >> 4) === side) { const t = board[q] & 15; got[t] = (got[t] || 0) + 1; }
  for (const t of Object.keys(ARMY[side])) if ((got[t] || 0) !== ARMY[side][t]) throw new Error('army ' + side + ' type ' + R.NAME[t] + ' has ' + (got[t] || 0));
}

function placeTerrain(t, rng) {
  // Each side places 2 tiles in the middle rows (3-6), alternating. v0.1 policy: England wants woods or marsh
  // on a flank; the Mongols want a hill near the centre. Both are simple stand-ins for a player's choice.
  const order = [0, 1, 0, 1];
  for (const side of order) {
    for (let tries = 0; tries < 50; tries++) {
      const r = 3 + Math.floor(rng() * 4);
      let c, kind;
      if (side === 0) { kind = rng() < 0.5 ? TER.WOODS : TER.MARSH; c = rng() < 0.5 ? Math.floor(rng() * 3) : 7 + Math.floor(rng() * 3); }
      else { kind = rng() < 0.6 ? TER.HILL : TER.WOODS; c = 3 + Math.floor(rng() * 4); }
      if (!t[sq(r, c)]) { t[sq(r, c)] = kind; break; }
    }
  }
}

function playGame(seed, depth, rules) {
  const rng = mulberry32(seed * 7919 + 13);
  const b = new Int8Array(100), t = new Int8Array(100);
  placeTerrain(t, rng);
  deploy(b, 0, ENG[Math.floor(rng() * ENG.length)], rng() < 0.5);
  deploy(b, 1, MON[Math.floor(rng() * MON.length)], rng() < 0.5);
  checkArmy(b, 0); checkArmy(b, 1);
  const first = seed % 2; // alternate who moves first
  let s = R.newState(b, t, first, rules);
  const bots = [makeSearch(rules, { depth, seed: seed * 3 + 1, noise: 30 }), makeSearch(rules, { depth, seed: seed * 3 + 2, noise: 30 })];
  const stats = { shots: [0, 0], digs: 0, tumen: 0, steps: 0, by: {}, lost: {} };
  while (s.winner < 0) {
    const pick = bots[s.side].choose(s);
    if (!pick) { if (s.bonus >= 0) { s = pass(s); continue; } s.winner = 2; s.reason = 'stalemate'; break; }
    const m = pick.move;
    if (m.k === 's') { stats.shots[s.side]++; if (m.st >= 0) stats.steps++; }
    if (m.k === 'd') stats.digs++;
    if (m.tu) stats.tumen++;
    if (m.k !== 'd' && s.b[m.to] && (s.b[m.to] >> 4) !== s.side) {
      const att = R.NAME[s.b[m.f] & 15] + (m.k === 's' ? ' (shot)' : ''), vic = R.NAME[s.b[m.to] & 15];
      stats.by[att] = (stats.by[att] || 0) + 1; stats.lost[vic] = (stats.lost[vic] || 0) + 1;
    }
    s = R.play(s, m, rules);
  }
  return { seed, first, winner: s.winner, reason: s.reason, plies: s.ply, left: [R.armyValue(s.b, 0), R.armyValue(s.b, 1)], stats };
}

if (require.main === module) {
  const [n = 10, seed0 = 1, depth = 2, over = '{}'] = process.argv.slice(2);
  const rules = Object.assign({}, R.DEFAULT_RULES, JSON.parse(over));
  const res = [];
  for (let i = 0; i < +n; i++) res.push(playGame(+seed0 + i, +depth, rules));
  process.stdout.write(JSON.stringify(res));
}
module.exports = { playGame };

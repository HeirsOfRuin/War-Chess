// Before the battle: each army's formations and the terrain placement. Pure: every draw comes from the rng passed in.
'use strict';
const R = require('./war.js');
const { MIXES } = require('./mixes.js');
const { T, TER, sq } = R;
const { GROUND, SECOND } = require('./ground.js');

// Formations by army, written from the army's own back row (row 0 = rear) to its front row (2).
const FORMATIONS = {
  ENG: [
    { name: 'Archers on the flanks', note: 'Longbowmen on both wings, as at Crécy, and the Welsh spearmen across the front.', rows: ['__K_C__K__', 'LMM____MML', 'LLBBBBBBLL'] },
    { name: 'Archers in the second line', note: 'Longbowmen behind a front of spearmen and men-at-arms.', rows: ['_K__C___K_', 'MLLL__LLLM', 'BB_BMMB_BB'] },
  ],
  MON: [
    { name: 'Riders behind the levy', note: 'The Keshig and horse archers behind a thin line of foot, lancers on the wings.', rows: ['____C_____', 'HAAS__SAAH', 'II__I___II'] },
    { name: 'Keshig at the Commander', note: 'The guard on either side of the Commander, horse archers on both wings.', rows: ['___SCS____', 'AH______HA', 'A__IIIII_A'] },
  ],
  JPN: [
    { name: 'Riders at the centre', note: 'Mounted warriors at the centre, ready to ride out; retainers and archers beside them.', rows: ['_J_RC__J__', 'AR_JRRJ_RA', 'G_GG_GGG_G'] },
    { name: 'Behind the retainers', note: 'Followers and retainers in front, archers at the centre, riders on the wings.', rows: ['__JRC_J___', 'J_RRAARR_J', 'GGG_G__GGG'] },
  ],
  ROM: [
    { name: 'Two lines', note: 'Legionaries in a double line, auxilia on the wings, scorpions and cavalry behind.', rows: ['_Q_S_CS_Q_', 'X_LLLLLL_X', 'XX_L__L_XX'] },
    { name: 'Auxilia in front', note: 'The auxilia open the fight; the legions wait behind them with the scorpions.', rows: ['Q_LLCLL__Q', '_SLL__LLS_', 'XXX____XXX'] },
  ],
  VIK: [
    { name: 'Shield wall', note: 'Bondi and hirdmen shoulder to shoulder across the front; bowmen and champions behind.', rows: ['_A_KCK_A__', 'A_BH__BB_A', 'BBBHBBHBBB'] },
    { name: 'Champions forward', note: 'A shorter wall with a gap for the champions; hirdmen and bowmen in the second rank.', rows: ['AB__C__BA_', 'HBAH__HABB', 'BBBK__KBBB'] },
  ],
  CAR: [
    { name: 'Elephants in front', note: 'Two elephants in the front rank, each with an empty lane behind it to run back through.', rows: ['____C___N_', 'N_S_SS_SFN', '_GGEFGEGG_'] },
    { name: 'The bow at Cannae', note: 'Gauls forward in the centre, Africans on the wings, horse in the rear to ride round.', rows: ['N___CSS_NN', '_S_E__E_SF', '__GGFGGG__'] },
  ],
  HUS: [
    { name: 'The fort', note: 'Four wagons chained across the centre, flailmen packed behind them, crossbows over their shoulders.', rows: ['_H_XCXX_H_', '_FXFFFFXF_', '_FFWWWWF__'] },
    { name: 'The road', note: 'Wagons in a column on one side, as on the march; horse on the other.', rows: ['_FWXCXF___', '_FWXFXXHH_', '_FWWFFFF__'] },
  ],
  ASY: [
    { name: 'Pairs in line', note: 'Archers behind their shield-bearers across the centre, a chariot on each wing.', rows: ['_H__C___H_', '_LAA_AA___', 'VLSSLSSSLV'] },
    { name: 'Chariots at the centre', note: 'The chariots side by side in the middle, pairs on either hand to clear the way.', rows: ['H___C___H_', '_AA_S_AAL_', 'LSSVLVSS_L'] },
  ],
};
const LETTERS = {
  ENG: { C: T.C, L: T.LB, M: T.MA, K: T.HK, B: T.BM },
  MON: { C: T.C, S: T.KS, A: T.HA, H: T.HL, I: T.LI },
  JPN: { C: T.C, J: T.JM, R: T.RT, A: T.FA, G: T.GN },
  VIK: { C: T.C, H: T.VH, K: T.VC, A: T.VA, B: T.VB },
  ROM: { C: T.C, L: T.LG, X: T.AX, Q: T.EQ, S: T.SC },
  CAR: { C: T.C, E: T.EL, N: T.NU, F: T.AF, S: T.SL, G: T.GA },
  HUS: { C: T.C, W: T.WW, F: T.FL, X: T.XB, H: T.HH },
  ASY: { C: T.C, S: T.SB, A: T.AB, V: T.CH, H: T.HO, L: T.AL },
};
for (const [k, m] of Object.entries(MIXES)) { // the campaign's mixed armies (src/mixes.js)
  LETTERS[k] = Object.fromEntries(Object.entries(m.units).map(([l, u]) => [l, u[0]]));
  FORMATIONS[k] = m.rows.map(([name, note, rows]) => ({ name, note, rows }));
}
for (const army of Object.keys(FORMATIONS)) for (const f of FORMATIONS[army]) f.army = army;

function deploy(board, side, formation, mirror) {
  formation.rows.forEach((rowStr, back) => {
    const r = side === 0 ? back : 9 - back;
    for (let c = 0; c < 10; c++) {
      const ty = LETTERS[formation.army][rowStr[mirror ? 9 - c : c]] || 0;
      if (ty) board[sq(r, c)] = ty + R.SIDE * side;
    }
  });
}

// Armies as they were before a rule set changed them: Carthage before 16, with a third African where the fourth slinger is now (KILLGATE rounds 88, 90
// and 95); the Vikings before 23, with a fourth hirdman where the eleventh bondi is (round 138). A battle begun then keeps its army, its formations and
// the reinforcements worked out from it. `man` is the letter that went and the one that came.
const BEFORE = {
  CAR: { dv: 16, man: 'FS', army: { [T.C]: 1, [T.EL]: 2, [T.NU]: 3, [T.AF]: 3, [T.SL]: 3, [T.GA]: 5 }, rows: [['____C___N_', 'NFS_S__SFN', '_GGEFGEGG_'], ['N___CS__NN', 'FS_E__E_SF', '__GGFGGG__']] },
  VIK: { dv: 23, man: 'HB', army: { [T.C]: 1, [T.VH]: 4, [T.VC]: 2, [T.VA]: 4, [T.VB]: 10 }, rows: [['_A_KCK_A__', 'A_BH__HB_A', 'BBBHBBHBBB'], ['AB__C__BA_', 'HBAH__HABH', 'BBBK__KBBB']] },
};
for (const a in BEFORE) BEFORE[a].forms = BEFORE[a].rows.map((rows, i) => ({ ...FORMATIONS[a][i], rows }));
const NOW = 99, old = (army, dv) => (BEFORE[army] && dv < BEFORE[army].dv ? BEFORE[army] : null); // no `dv` given: today's armies
const formsOf = (army, dv = NOW) => (old(army, dv) || { forms: FORMATIONS[army] }).forms, rosterOf = (army, dv = NOW) => (old(army, dv) || { army: ARMY[army] }).army;
// A layout of the player's own from before then: the man who went, the one furthest back, and of those the first from file a, becomes the one who came.
function renew(f) {
  const o = f && BEFORE[f.army]; if (!o || !layoutOk(f, f.army, o.forms[0])) return f;
  const all = f.rows.join(''), i = all.indexOf(o.man[0]), now = all.slice(0, i) + o.man[1] + all.slice(i + 1); return { ...f, rows: [0, 10, 20].map((k) => now.slice(k, k + 10)) };
}

// A layout of the player's own is a formation like the others: three rows of letters, back rank first, as seen from its own side.
const copyLayout = (f, mirror) => ({ name: 'Your own', army: f.army, rows: f.rows.map((r) => mirror ? [...r].reverse().join('') : r) });
// Two squares trade what stands on them; an empty one takes the man. i and j count from the back rank's file a: 0 to 29.
function swapLayout(f, i, j) { const all = [...f.rows.join('')]; [all[i], all[j]] = [all[j], all[i]]; return { ...f, rows: [0, 10, 20].map((k) => all.slice(k, k + 10).join('')) }; }
// Is a saved layout this army, whole? Anything else (an old roster, a damaged save) is thrown away, not mended.
function layoutOk(f, army, like = FORMATIONS[army][0]) { // like: a bought army's muster, to hold the same men as
  if (!f || f.army !== army || !Array.isArray(f.rows) || f.rows.length !== 3 || f.rows.some((r) => typeof r !== 'string' || r.length !== 10)) return false;
  const count = (rows) => [...rows.join('')].filter((c) => c !== '_').sort().join('');
  return count(f.rows) === count(like.rows);
}

// Hold the hill: the attacker (side 1) gets `rules.attackBonus` more army value (0.4 = 40% more), added
// one unit at a time, always the type it has least added of in proportion to its own roster, so the
// reinforcement has the army's own mix. They stand in the rank in front of the formation, centre
// outward, then in any empty square behind. No randomness.
function extraMen(army, frac, dv) {
  const roster = Object.entries(rosterOf(army, dv)).map(([t, n]) => [+t, n]).filter(([t]) => t !== T.C);
  const base = roster.reduce((a, [t, n]) => a + R.VALUE[t] * n, 0), target = base * frac;
  const added = {}; let value = 0; const list = [];
  for (;;) {
    let best = null;
    for (const [t, n] of roster) { const k = (added[t] || 0) / n; if (!best || k < best[1] - 1e-9 || (Math.abs(k - best[1]) < 1e-9 && n > best[2])) best = [t, k, n]; }
    const v = R.VALUE[best[0]];
    if (value + v / 2 > target) break;
    added[best[0]] = (added[best[0]] || 0) + 1; value += v; list.push(best[0]);
  }
  return list;
}
function reinforce(board, side, army, frac, dv) {
  const list = extraMen(army, frac, dv), value = list.reduce((a, t) => a + R.VALUE[t], 0);
  const order = [3, 0, 1, 2].map((back) => (side === 0 ? back : 9 - back));
  const cols = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9];
  const free = []; for (const r of order) for (const c of cols) if (!board[sq(r, c)]) free.push(sq(r, c));
  list.forEach((t, i) => { if (i < free.length) board[free[i]] = t + R.SIDE * side; });
  return value;
}

const ARMY = {
  ENG: { [T.C]: 1, [T.LB]: 6, [T.MA]: 4, [T.HK]: 2, [T.BM]: 6 },
  MON: { [T.C]: 1, [T.KS]: 2, [T.HA]: 4, [T.HL]: 2, [T.LI]: 5 },
  JPN: { [T.C]: 1, [T.JM]: 4, [T.RT]: 5, [T.FA]: 2, [T.GN]: 7 },
  VIK: { [T.C]: 1, [T.VH]: 3, [T.VC]: 2, [T.VA]: 4, [T.VB]: 11 },
  ROM: { [T.C]: 1, [T.LG]: 8, [T.AX]: 6, [T.EQ]: 2, [T.SC]: 2 },
  CAR: { [T.C]: 1, [T.EL]: 2, [T.NU]: 3, [T.AF]: 2, [T.SL]: 4, [T.GA]: 5 },
  HUS: { [T.C]: 1, [T.WW]: 4, [T.FL]: 9, [T.XB]: 5, [T.HH]: 2 },
  ASY: { [T.C]: 1, [T.SB]: 5, [T.AB]: 4, [T.CH]: 2, [T.HO]: 2, [T.AL]: 4 },
};
for (const [k, m] of Object.entries(MIXES)) ARMY[k] = Object.fromEntries(Object.values(m.units).map((u) => [u[0], u[2]]));
function checkArmy(board, side, army, dv) {
  const got = {};
  for (let q = 0; q < 100; q++) if (board[q] && R.sideOf(board[q]) === side) { const t = R.typeOf(board[q]); got[t] = (got[t] || 0) + 1; }
  const want = rosterOf(army, dv);
  for (const t of new Set([...Object.keys(want), ...Object.keys(got)])) if ((got[t] || 0) !== (want[t] || 0)) throw new Error(army + ' ' + R.NAME[t] + ': ' + (got[t] || 0) + ', not ' + (want[t] || 0));
}

// The squares terrain may go on. 'mid': the four middle rows. 'own': the side's own half (rows 0-4 for
// side 0, 5-9 for side 1); marsh not in its three deployment rows, where it would trap its own cavalry.
const terrainRow = (r) => r >= 3 && r <= 6;
const deployRow = (r, side) => (side === 0 ? r <= 2 : r >= 7);
function terrainOk(t, q, side, zone, kind) {
  if (t[q]) return false;
  const r = R.rowOf(q);
  if (zone === 'mid') return terrainRow(r);
  if (side === 0 ? r > 4 : r < 5) return false;
  return !((kind === TER.MARSH || kind === TER.ROCK) && deployRow(r, side));
}

const OPEN_GROUND = new Set(['MON', 'CAR']); // armies that want room to ride: the Mongols, and Carthage with its elephants and Numidians
// One tile for one side, by the test policy (a stand-in for a player's choice). The armies that stand and
// fight on foot or shoot (England, the samurai, the Vikings) want woods or marsh on a flank; the Mongols
// want a hill near the centre.
// `fresh` is one of the kinds of round 42 (rocks, mud): the foot armies anchor a flank on rocks, everyone puts mud in the middle.
function terrainPick(t, side, rng, zone = 'mid', army = side === 0 ? 'ENG' : 'MON', fresh = 0) {
  if (fresh) for (let tries = 0; tries < 50; tries++) {
    const r = 3 + Math.floor(rng() * 4), edge = fresh === TER.ROCK && !OPEN_GROUND.has(army), c = edge ? (rng() < 0.5 ? Math.floor(rng() * 3) : 7 + Math.floor(rng() * 3)) : 2 + Math.floor(rng() * 6);
    if (!t[sq(r, c)]) { t[sq(r, c)] = fresh; return sq(r, c); }
  }
  if (zone === 'own') return ownPick(t, side, rng, army);
  for (let tries = 0; tries < 50; tries++) {
    const r = 3 + Math.floor(rng() * 4);
    let c, kind;
    if (!OPEN_GROUND.has(army)) { kind = rng() < 0.5 ? TER.WOODS : TER.MARSH; c = rng() < 0.5 ? Math.floor(rng() * 3) : 7 + Math.floor(rng() * 3); }
    else { kind = rng() < 0.6 ? TER.HILL : TER.WOODS; c = 3 + Math.floor(rng() * 4); }
    if (!t[sq(r, c)]) { t[sq(r, c)] = kind; return sq(r, c); }
  }
  return -1;
}
// Own-half tiles, by the test policy: England, the samurai and the Vikings put woods on a flank of their line or a
// hill under their archers' rows; the Mongols put a hill or woods in front of their line.
function ownPick(t, side, rng, army) {
  const rel = (k) => (side === 0 ? k : 9 - k); // row counted from the side's own back edge
  for (let tries = 0; tries < 50; tries++) {
    let r, c, kind;
    if (!OPEN_GROUND.has(army)) {
      if (rng() < 0.5) { kind = TER.WOODS; r = rel(2 + Math.floor(rng() * 3)); c = rng() < 0.5 ? Math.floor(rng() * 2) : 8 + Math.floor(rng() * 2); }
      else { kind = TER.HILL; r = rel(1 + Math.floor(rng() * 2)); c = Math.floor(rng() * 10); }
    } else { kind = rng() < 0.6 ? TER.HILL : TER.WOODS; const x = Math.floor(rng() * 3); r = side === 1 ? 5 + x : 4 - x; c = 2 + Math.floor(rng() * 6); }
    const q = sq(r, c);
    if (terrainOk(t, q, side, 'own', kind)) { t[q] = kind; return q; }
  }
  return -1;
}
// The battlefields. Each is laid before the tiles; the tiles go on what is left.
// River: across the middle, a bend through rows 5 and 6 (board rows 4 and 5), the same seen from either
// side; two fords. No piece enters the river except at a ford; shots cross it. The bend is drawn so that
// no square on one bank touches a square on the other, even corner to corner.
// Hold the hill (a scenario): side 0 holds a hill (rows 2-3, files c-h) (until rule set 22 behind a ditch: e4 and f4, c-h before 20), a supply cart on either side of the field (b4, i7),
// and wins if it still stands after rules.holdPlies plies; side 1 must rout it or take its Commander.
const GATE_FILE = 4;
// The attacker's ram starts in front of his line, on the gate's file, and his siege tower two files along. They are no part of the army's count or value.
const TOWER_FILE = 6;
function placeRam(board, tower, noRam) { if (!noRam) board[sq(6, GATE_FILE)] = R.T.RM + R.SIDE; if (tower) board[sq(6, TOWER_FILE)] = R.T.RM + R.SIDE; }
// Hold the hill and the siege: men who come later instead of standing on the board at the start (the author, 2026-12-27), as a share
// of the side's own army. Above 0 the attacker's, below 0 the holder's. For rules.reserves.
// 'each': one more man of every kind in the attacker's army, whoever he is and whoever holds, the commonest first ('each2': twice over). No table (KILLGATE round 98).
const oneOfEach = (army, dv) => Object.entries(rosterOf(army, dv)).map(([t, n]) => [+t, n]).filter(([t]) => t !== T.C).sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([t]) => t);
// 'points10': the same worth of men for every attacker, one of each kind in turn, commonest first, until no kind fits in what is left.
function upTo(army, n) { const kinds = oneOfEach(army), out = []; let left = n; for (let on = true; on;) { on = false; for (const t of kinds) if (R.VALUE[t] <= left) { out.push(t); left -= R.VALUE[t]; on = true; } } return out; }
function reserves(holder, attacker, extra, dv) { if (/^points\d+$/.test(extra)) return [[], upTo(attacker, +extra.slice(6))]; if (extra === 'each') return [[], oneOfEach(attacker, dv)]; if (extra === 'both') return [oneOfEach(holder, dv), oneOfEach(attacker, dv)]; if (extra === 'each2') return [[], [...oneOfEach(attacker), ...oneOfEach(attacker)]]; return [extra < 0 ? extraMen(holder, -extra, dv) : [], extra > 0 ? extraMen(attacker, extra, dv) : []]; }
// The hill's figure for each pairing, holder first: what brought it nearest to even (KILLGATE rounds 59, 73, 75 and 79). .8 is the most: more men
// than that arrive too late to matter. The page works a saved battle's reinforcements out from this table, so a change to it needs a new `dv` there.
const HILL_EXTRA = {
  ENG: { MON: .2, JPN: .25, VIK: -.05, ROM: .15, CAR: .5, HUS: .4, ASY: .15 },
  MON: { ENG: .1, JPN: .1, VIK: -.35, ROM: -.05, CAR: .4, HUS: .1, ASY: -.1 },
  JPN: { ENG: .4, MON: .1, VIK: 0, ROM: .15, CAR: .5, HUS: .4, ASY: .1 },
  VIK: { ENG: .4, MON: .35, JPN: .3, ROM: .1, CAR: .45, HUS: .5, ASY: .1 },
  ROM: { ENG: .35, MON: .2, JPN: .15, VIK: .1, CAR: .3, HUS: .45, ASY: .15 },
  CAR: { ENG: .05, MON: .1, JPN: .15, VIK: -.25, ROM: 0, HUS: .25, ASY: 0 },
  HUS: { ENG: .8, MON: .4, JPN: .8, VIK: .15, ROM: .5, CAR: .8, ASY: .7 },
  ASY: { ENG: .25, MON: .2, JPN: .5, VIK: .05, ROM: .25, CAR: .5, HUS: .35 },
};
// The figures before round 74 changed the Mongols, the Hussites and Carthage: only for a battle that was already being played.
const HILL_BEFORE_12 = {
  ENG: { MON: .15, JPN: .2, VIK: -.05, ROM: 0, CAR: .45, HUS: .8, ASY: .15 },
  MON: { ENG: 0, JPN: 0, VIK: -.35, ROM: -.25, CAR: .2, HUS: .25, ASY: -.2 },
  JPN: { ENG: .3, MON: .15, VIK: .05, ROM: .15, CAR: .8, HUS: .8, ASY: .05 },
  VIK: { ENG: .35, MON: .4, JPN: .35, ROM: .05, CAR: .6, HUS: .8, ASY: .05 },
  ROM: { ENG: .3, MON: .15, JPN: .2, VIK: .1, CAR: .4, HUS: .8, ASY: .05 },
  CAR: { ENG: .1, MON: .15, JPN: .1, VIK: -.2, ROM: -.1, HUS: .8, ASY: 0 },
  HUS: { ENG: .8, MON: .4, JPN: .8, VIK: .1, ROM: .75, CAR: .8, ASY: .8 },
  ASY: { ENG: .4, MON: .25, JPN: .65, VIK: .15, ROM: .25, CAR: .8, HUS: .65 },
};
// The same, before the Mongols' lancers rode down wounded men in formation (round 79): the pairings that changed.
const HILL_BEFORE_13 = { ENG: { MON: .35 }, MON: { ENG: .15, VIK: -.4, CAR: .4, ASY: .1, HUS: .15 }, JPN: { MON: .2 }, VIK: { MON: .4 }, ROM: { MON: .05 }, CAR: { MON: .15 }, HUS: { MON: .5 }, ASY: { MON: .2 } };
// The same, before every pairing was fitted again from 2,728 games (round 91): the pairings that changed.
const HILL_BEFORE_15 = { ENG: { MON: .25, JPN: .2, ROM: 0, HUS: .6 }, MON: { ENG: .05, JPN: .05, VIK: -.3, ROM: -.15, CAR: .35, ASY: -.25 }, JPN: { ENG: .3, MON: .15, VIK: .05, HUS: .6, ASY: .05 }, VIK: { ENG: .35, MON: .3, JPN: .35, ROM: .05, CAR: .4, ASY: .05 }, ROM: { ENG: .3, MON: .15, JPN: .2, CAR: .35, HUS: .55, ASY: .05 }, CAR: { MON: .35, JPN: 0, VIK: -.2, ROM: -.2, HUS: .45, ASY: -.05 }, HUS: { MON: .2, ROM: .45, ASY: .8 }, ASY: { ENG: .4, MON: .1, JPN: .65, VIK: .15, CAR: .6, HUS: .5 } };
// From rule set 18 the hill is the same whoever plays it (the author, 2026-12-28): one more of each kind of man for both sides, 60 turns each, and the attacker
// moves twice every other turn (KILLGATE rounds 110 and 111).
const evenHill = (dv) => dv >= 18;
const hillTempo = (dv) => evenHill(dv) ? 2 : 3;
const hillExtra = (holder, attacker, dv = 18) => { if (evenHill(dv)) return 'both'; const at = t => (t[holder] || {})[attacker]; return (dv < 12 ? at(HILL_BEFORE_12) : (dv < 13 ? at(HILL_BEFORE_13) : undefined) ?? (dv < 15 ? at(HILL_BEFORE_15) : undefined) ?? at(HILL_EXTRA)) ?? .4; };
// How long a hill battle lasts, in plies. The Hussites, all wagons and foot, ran out of time instead of being beaten (KILLGATE round 62).
const hillClock = (holder, attacker, dv = 18) => !evenHill(dv) && (holder === 'HUS' || attacker === 'HUS') ? 140 : 120;
// Townsmen: a defender with too few foot to man the wall (the Mongols have 5, Carthage 11, everyone else 14 to 16) gets
// more of its own 1-point foot, on the free squares nearest the wall, until it has `men`.
const TOWNSMEN = { ENG: T.BM, MON: T.LI, JPN: T.GN, VIK: T.VB, ROM: T.AX, CAR: T.GA, HUS: T.FL, ASY: T.AL };
for (const [k, m] of Object.entries(MIXES)) TOWNSMEN[k] = m.men;
function garrison(board, army, men) {
  let have = 0; for (let q = 0; q < 30; q++) if (board[q] && !R.CAVALRY.has(R.typeOf(board[q])) && ![T.C, T.EL, T.WW, T.SC].includes(R.typeOf(board[q]))) have++;
  for (const r of [2, 1, 0]) for (const c of [4, 5, 3, 6, 2, 7, 1, 8, 0, 9]) if (have < men && !board[sq(r, c)]) { board[sq(r, c)] = TOWNSMEN[army]; have++; }
}
// How much more army the besieger brings, as a share of his own: more against a town that holds well (Rome, the Hussites,
// England) and for an army that storms badly. From the tables of rounds 49 and 51, all 42 pairings, not from history.
const TOWN_HOLDS = { ENG: .15, MON: -.1, JPN: -.1, VIK: .05, ROM: .2, CAR: 0, HUS: .2, ASY: 0 }, STORMS_BADLY = { ENG: .1, MON: 0, JPN: -.05, VIK: 0, ROM: -.05, CAR: .1, HUS: .35, ASY: 0 };
const siegeBonus = (town, storm) => .4 + TOWN_HOLDS[town] + STORMS_BADLY[storm];
// From rule set 17 a siege is the same whoever plays it (the author, 2026-12-28: "I like your plan for 1 tower and 1 ram each"): a ram and a tower, 80
// turns each, and one more of each kind of man for the besieger (KILLGATE round 98). Before that, and in the campaign, it went by the armies:
const evenSiege = (town, storm, dv) => dv >= 17 && (town in TOWN_HOLDS || (MIXES[town] || {}).even) && (storm in TOWN_HOLDS || !!(MIXES[storm] || {}).even);
// What each siege is played with, for the page: the garrison, held ladders, Rome's tower or the Hussites' gun when they storm; and its clock in
// plies, longer for the gun, which needs time to be rolled up and fired, and against the Hussites' wagons, who otherwise sit it out (KILLGATE rounds 55, 61, 64 and 77).
const siegeRules = (town, storm, dv = 17) => { const e = evenSiege(town, storm, dv); return { garrison: 14, ladderHeld: 1, climb: 300, siegeTower: e || storm === 'ROM' ? 1 : 0, siegeGun: !e && storm === 'HUS' ? 1 : 0 }; };
const siegeClock = (town, storm, dv = 17) => evenSiege(town, storm, dv) ? 160 : town === 'HUS' ? 220 : storm === 'HUS' ? 190 : 160;
// Reinforcements in a siege, as HILL_EXTRA: town first; above 0 the besieger's, below 0 the town's.
const SIEGE_EXTRA = {
  ENG: { MON: .3, JPN: .25, VIK: .15, ROM: .25, CAR: .45, HUS: .4, ASY: .3 },
  MON: { ENG: .35, JPN: .2, VIK: .1, ROM: .1, CAR: .15, HUS: .25, ASY: .25 },
  JPN: { ENG: .3, MON: .15, VIK: .1, ROM: .1, CAR: .35, HUS: .3, ASY: .25 },
  VIK: { ENG: .4, MON: .15, JPN: .25, ROM: .1, CAR: .25, HUS: .45, ASY: .25 },
  ROM: { ENG: .45, MON: .25, JPN: .45, VIK: .3, CAR: .4, HUS: .45, ASY: .4 },
  CAR: { ENG: .4, MON: .15, JPN: .25, VIK: .05, ROM: 0, HUS: .3, ASY: .4 },
  HUS: { ENG: .8, MON: .8, JPN: .8, VIK: .8, ROM: .8, CAR: .8, ASY: .8 },
  ASY: { ENG: .4, MON: .3, JPN: .25, VIK: .25, ROM: .25, CAR: .3, HUS: .3 },
  SAG: { CAR: .3 }, // the campaign's first battle, meant to be won more often than not (round 79)
};
const siegeExtra = (town, storm, dv = 17) => evenSiege(town, storm, dv) ? 'each' : (SIEGE_EXTRA[town] || {})[storm] ?? .4;
const MAPS = {
  open: { name: 'Open field', note: 'Each side places 2 tiles in the middle.' },
  river: { name: 'River, two fords', test: true, note: 'Two fords 2 squares wide; off the page since round 43, it stalls.' },
  ford: { name: 'River', note: 'A river bends across the middle, crossed at one ford in the centre, 3 squares wide on each bank. Each side then places 2 tiles.' },
  river1: { name: 'River, narrow fords', test: true, note: 'The first river, two fords 1 square wide; replaced 2026-12-26.' },
  hill: { name: 'Hold the hill (in testing)', trial: true, note: 'One army holds a hill for 60 turns each. Whoever climbs it has to stop at the edge, so nobody charges up it from afar. Each side has a supply cart.' },
  siege: { name: 'Siege (in testing)', trial: true, note: 'One army holds a walled town; the other brings a ram, a siege tower and four ladders.' },
  lake: { name: 'Lake', test: true, note: 'A lake along one side and woods along the other. No tiles.' }, // the campaign's (docs/FRAME-campaign.md)
  village: { name: 'Village (in testing)', trial: true, note: 'Not yet balanced: horse armies do badly here. A house stands on each flank and two supply carts in the centre. Each side then places 2 tiles.' },
};
function mapTerrain(rules) {
  const t = new Int8Array(100), map = (rules && rules.map) || 'open';
  if (map === 'river' || map === 'ford' || map === 'river1') {
    for (let c = 0; c <= 5; c++) t[sq(4, c)] = TER.RIVER;
    for (let c = 4; c <= 9; c++) t[sq(5, c)] = TER.RIVER;
    // Fords by their squares on row 5 (index 4); row 6 is the same seen from the other side.
    for (const c of { river1: [1], river: [1, 2], ford: [3, 4, 5] }[map]) t[sq(4, c)] = t[sq(5, 9 - c)] = TER.FORD;
  } else if (map === 'lake') { // the shore bends in and out; the woods stand on the slope across the road
    for (const [r, c] of [[3, 8], [3, 9], [4, 7], [4, 8], [4, 9], [5, 8], [5, 9], [6, 8], [6, 9]]) t[sq(r, c)] = TER.RIVER;
    for (const [r, c] of [[3, 0], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]]) t[sq(r, c)] = TER.WOODS;
  } else if (map === 'village') { // the same seen from either side
    // houses on the flanks, carts in the middle: with the houses at e5 and f6 (round 42) whoever reached the centre held everything
    if (rules.villageAt === 'centre') { t[sq(4, 4)] = t[sq(5, 5)] = TER.VILLAGE; t[sq(4, 8)] = t[sq(5, 1)] = TER.CART; }
    else { t[sq(4, 2)] = t[sq(5, 7)] = TER.VILLAGE; t[sq(4, 5)] = t[sq(5, 4)] = TER.CART; }
  } else if (map === 'siege') { // a stone wall right across row 4: a gate at e, towers at c and h
    for (let c = 0; c < 10; c++) t[sq(3, c)] = TER.RAMPART;
    t[sq(3, 2)] = t[sq(3, 7)] = TER.TOWER; t[sq(3, GATE_FILE)] = TER.GATE;
  } else if (map === 'hill') {
    for (let r = 1; r <= 2; r++) for (let c = 2; c <= 7; c++) t[sq(r, c)] = TER.HILL;
    if (!rules.hillStop) t[sq(3, 4)] = t[sq(3, 5)] = TER.DITCH; // gone with rule set 22: the slope does its work (round 129)
    t[sq(3, 1)] = t[sq(6, 8)] = TER.CART; // rule set 20 (KILLGATE round 118). Six squares of ditch stopped horses and nobody else, and made the Vikings
  }
  return t;
}
// Each side places 2 tiles in the middle, taking turns, side 0 first; then, if the rules say so, its own
// tiles in its own half, taking turns again.
const TERRAIN_ORDER = [0, 1, 0, 1];
function terrainSteps(rules) {
  if (rules && (rules.map === 'hill' || rules.map === 'siege' || rules.map === 'lake')) return []; // the scenario's ground is fixed
  const steps = TERRAIN_ORDER.map((side) => ({ side, zone: 'mid' }));
  for (let i = 0; i < ((rules && rules.ownTiles) || 0); i++) steps.push({ side: 0, zone: 'own' }, { side: 1, zone: 'own' });
  return steps;
}
function placeTerrain(t, rng, rules) {
  t.set(mapTerrain(rules));
  const armies = (rules && rules.armies) || R.DEFAULT_RULES.armies;
  // rules.tiles: each side's second tile in the middle is one of these ('rock', 'mud', or 'mix' for either; measured in round 42)
  terrainSteps(rules).forEach((st, i) => { const wise = rules && rules.ground && rules.ground[st.side]; if (wise) { groundPick(t, st.side, rng, st.zone, armies, wise); return; } const k = (rules && rules.tiles) || '', f = !k || i < 2 || i > 3 ? 0 : k === 'rock' ? TER.ROCK : k === 'mud' ? TER.MUD : rng() < 0.5 ? TER.ROCK : TER.MUD; terrainPick(t, st.side, rng, st.zone, armies[st.side], f); });
}

// ---------- the computer's own choices before the battle (docs/FRAME-tactics.md) ----------
const KINDS = [TER.WOODS, TER.MARSH, TER.HILL, TER.ROCK, TER.MUD];
// What a tile on square q is worth to `side`: 1 (Sergeant) sees only what it does for himself; 2 (Captain) half of what it does to the enemy as well; 3 (Marshal) all of it.
function groundWorth(kind, q, side, armies, level) {
  const k = KINDS.indexOf(kind), c = R.colOf(q), flank = c >= 3 && c <= 6 ? 0 : 1, band = (sd) => { const r = sd === 0 ? R.rowOf(q) : 9 - R.rowOf(q); return r <= 2 ? 0 : r <= 4 ? 1 : r <= 6 ? 2 : 3; };
  const of = (sd) => GROUND[armies[sd]] ? GROUND[armies[sd]][k][band(sd)][flank] : 0; // Assyria's ground is not measured yet: only the other army's counts
  return of(side) - [0, 0, .5, 1][level] * of(1 - side);
}
// One tile, the best there is give or take a little, so that no two battles are laid alike.
function groundPick(t, side, rng, zone, armies, level) {
  let best = null, top = -Infinity;
  for (const kind of KINDS) for (let q = 0; q < 100; q++) if (terrainOk(t, q, side, zone, kind)) { const v = groundWorth(kind, q, side, armies, level) + rng() * 1.5; if (v > top) { top = v; best = [kind, q]; } }
  if (!best) return -1; t[best[1]] = best[0]; return best[1];
}
// Which formation: the Sergeant's is the one that does best on the whole, the others' the one that does best against this enemy. Within 3 points it is a coin toss.
function formPick(army, foe, rng, level) {
  const row = SECOND[army] || {}, v = level >= 2 ? row[foe] || 0 : Object.values(row).reduce((a, x) => a + x, 0) / 6; return Math.abs(v) < 3 ? Math.floor(rng() * 2) : v > 0 ? 1 : 0;
}

// On the hill and in a siege the computer takes either formation as it comes, but for two going up the hill. England's archers in the second line stand in the way of
// their own men: 24 of 100 for 66 (KILLGATE round 135). Rome does better with the allies in front: 20 for 14 (round 136).
const holdForm = (army, map, storms, rng) => { const r = Math.floor(rng() * 2); return map !== 'hill' || !storms ? r : army === 'ENG' ? 0 : army === 'ROM' ? 1 : r; };

// Hidden men (rules.ambush): `men` is a list of [square, type]. They are the side's own, so they leave the ranks: the rearmost of each kind first.
function hide(board, ambush) { if (!ambush) return; const { side, men } = ambush;
  for (const [, ty] of men) { let q = -1; for (let i = 0; i < 100 && q < 0; i++) { const x = side === 0 ? i : 99 - i; if (board[x] === ty + R.SIDE * side) q = x; } if (q < 0) throw new Error('nobody to hide: ' + R.NAME[ty]); board[q] = 0; } }

module.exports = { holdForm, oneOfEach, formsOf, renew, LETTERS, hide, ARMY, groundWorth, groundPick, formPick, siegeBonus, siegeRules, siegeClock, siegeExtra, hillExtra, hillClock, hillTempo, reserves, garrison, placeRam, copyLayout, swapLayout, layoutOk, reinforce, MAPS, mapTerrain, FORMATIONS, deploy, checkArmy, terrainRow, terrainOk, terrainPick, TERRAIN_ORDER, terrainSteps, placeTerrain };

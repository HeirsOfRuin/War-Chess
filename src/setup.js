// Before the battle: each army's formations and the terrain placement. Pure: every draw comes from the rng passed in.
'use strict';
const R = require('./war.js');
const { T, TER, sq } = R;

// Formations by army, written from the army's own back row (row 0 = rear) to its front row (2).
const FORMATIONS = {
  ENG: [
    { name: 'Archers on the flanks', note: 'Longbowmen on both wings, billmen across the front, as at Crécy.', rows: ['__K_C__K__', 'LMM____MML', 'LLBBBBBBLL'] },
    { name: 'Archers in the second line', note: 'Longbowmen behind a front of bills and men-at-arms.', rows: ['_K__C___K_', 'MLLL__LLLM', 'BB_BMMB_BB'] },
  ],
  MON: [
    { name: 'Horse archers forward', note: 'Horse archers in the front rank, lancers on the wings.', rows: ['____C_____', 'HA__S__AH_', 'II_AAAA_II'] },
    { name: 'Keshig at the Commander', note: 'The guard beside the Commander, horse archers on both wings.', rows: ['___SC_____', 'AH______HA', 'AA_IIII_AA'] },
  ],
  JPN: [
    { name: 'Riders at the centre', note: 'Mounted warriors at the centre, ready to ride out; retainers and archers beside them.', rows: ['_J_JC__J__', 'AR_JRRJ_RA', 'G_GG__GG_G'] },
    { name: 'Behind the retainers', note: 'Followers and retainers in front, archers at the centre, riders on the wings.', rows: ['__J_C_J___', 'J_RRAARR_J', 'GGG_J__GGG'] },
  ],
  VIK: [
    { name: 'Shield wall', note: 'Bondi and hirdmen shoulder to shoulder across the front; bowmen and champions behind.', rows: ['_A_KCK_A__', 'A_BH__HB_A', 'BBBHBBHBBB'] },
    { name: 'Champions forward', note: 'A shorter wall with a gap for the champions; hirdmen and bowmen in the second rank.', rows: ['AB__C__BA_', 'HBAH__HABH', 'BBBK__KBBB'] },
  ],
};
for (const army of Object.keys(FORMATIONS)) for (const f of FORMATIONS[army]) f.army = army;
const LETTERS = {
  ENG: { C: T.C, L: T.LB, M: T.MA, K: T.HK, B: T.BM },
  MON: { C: T.C, S: T.KS, A: T.HA, H: T.HL, I: T.LI },
  JPN: { C: T.C, J: T.JM, R: T.RT, A: T.FA, G: T.GN },
  VIK: { C: T.C, H: T.VH, K: T.VC, A: T.VA, B: T.VB },
};

function deploy(board, side, formation, mirror) {
  formation.rows.forEach((rowStr, back) => {
    const r = side === 0 ? back : 9 - back;
    for (let c = 0; c < 10; c++) {
      const ty = LETTERS[formation.army][rowStr[mirror ? 9 - c : c]] || 0;
      if (ty) board[sq(r, c)] = ty + R.SIDE * side;
    }
  });
}

const ARMY = {
  ENG: { [T.C]: 1, [T.LB]: 6, [T.MA]: 4, [T.HK]: 2, [T.BM]: 6 },
  MON: { [T.C]: 1, [T.KS]: 1, [T.HA]: 6, [T.HL]: 2, [T.LI]: 4 },
  JPN: { [T.C]: 1, [T.JM]: 5, [T.RT]: 4, [T.FA]: 2, [T.GN]: 6 },
  VIK: { [T.C]: 1, [T.VH]: 4, [T.VC]: 2, [T.VA]: 4, [T.VB]: 10 },
};
function checkArmy(board, side, army) {
  const got = {};
  for (let q = 0; q < 100; q++) if (board[q] && R.sideOf(board[q]) === side) { const t = R.typeOf(board[q]); got[t] = (got[t] || 0) + 1; }
  const want = ARMY[army];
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
  return !(kind === TER.MARSH && deployRow(r, side));
}

// One tile for one side, by the test policy (a stand-in for a player's choice). The armies that stand and
// fight on foot or shoot (England, the samurai, the Vikings) want woods or marsh on a flank; the Mongols
// want a hill near the centre.
function terrainPick(t, side, rng, zone = 'mid', army = side === 0 ? 'ENG' : 'MON') {
  if (zone === 'own') return ownPick(t, side, rng, army);
  for (let tries = 0; tries < 50; tries++) {
    const r = 3 + Math.floor(rng() * 4);
    let c, kind;
    if (army !== 'MON') { kind = rng() < 0.5 ? TER.WOODS : TER.MARSH; c = rng() < 0.5 ? Math.floor(rng() * 3) : 7 + Math.floor(rng() * 3); }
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
    if (army !== 'MON') {
      if (rng() < 0.5) { kind = TER.WOODS; r = rel(2 + Math.floor(rng() * 3)); c = rng() < 0.5 ? Math.floor(rng() * 2) : 8 + Math.floor(rng() * 2); }
      else { kind = TER.HILL; r = rel(1 + Math.floor(rng() * 2)); c = Math.floor(rng() * 10); }
    } else { kind = rng() < 0.6 ? TER.HILL : TER.WOODS; const x = Math.floor(rng() * 3); r = side === 1 ? 5 + x : 4 - x; c = 2 + Math.floor(rng() * 6); }
    const q = sq(r, c);
    if (terrainOk(t, q, side, 'own', kind)) { t[q] = kind; return q; }
  }
  return -1;
}
// Each side places 2 tiles in the middle, taking turns, side 0 first; then, if the rules say so, its own
// tiles in its own half, taking turns again.
const TERRAIN_ORDER = [0, 1, 0, 1];
function terrainSteps(rules) {
  const steps = TERRAIN_ORDER.map((side) => ({ side, zone: 'mid' }));
  for (let i = 0; i < ((rules && rules.ownTiles) || 0); i++) steps.push({ side: 0, zone: 'own' }, { side: 1, zone: 'own' });
  return steps;
}
function placeTerrain(t, rng, rules) {
  const armies = (rules && rules.armies) || R.DEFAULT_RULES.armies;
  for (const st of terrainSteps(rules)) terrainPick(t, st.side, rng, st.zone, armies[st.side]);
}

module.exports = { FORMATIONS, deploy, checkArmy, terrainRow, terrainOk, terrainPick, TERRAIN_ORDER, terrainSteps, placeTerrain };

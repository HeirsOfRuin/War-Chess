// Before the battle: each army's formations and the terrain placement. Pure: every draw comes from the rng passed in.
'use strict';
const R = require('./war.js');
const { T, TER, sq } = R;

// Formations, written from each army's own back row (row 0 = rear) to its front row (2).
const FORMATIONS = {
  0: [
    { name: 'Archers on the flanks', note: 'Longbowmen on both wings, billmen across the front, as at Crécy.', rows: ['__K_C__K__', 'LMM____MML', 'LLBBBBBBLL'] },
    { name: 'Archers in the second line', note: 'Longbowmen behind a front of bills and men-at-arms.', rows: ['_K__C___K_', 'MLLL__LLLM', 'BB_BMMB_BB'] },
  ],
  1: [
    { name: 'Horse archers forward', note: 'Horse archers in the front rank, lancers on the wings.', rows: ['____C_____', 'HA__S__AH_', 'II_AAAA_II'] },
    { name: 'Keshig at the Commander', note: 'The guard beside the Commander, horse archers on both wings.', rows: ['___SC_____', 'AH______HA', 'AA_IIII_AA'] },
  ],
};
const LETTERS = {
  0: { C: T.C, L: T.LB, M: T.MA, K: T.HK, B: T.BM },
  1: { C: T.C, S: T.KS, A: T.HA, H: T.HL, I: T.LI },
};

function deploy(board, side, formation, mirror) {
  formation.rows.forEach((rowStr, back) => {
    const r = side === 0 ? back : 9 - back;
    for (let c = 0; c < 10; c++) {
      const ty = LETTERS[side][rowStr[mirror ? 9 - c : c]] || 0;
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

// The squares terrain may go on: the four middle rows, empty of terrain.
const terrainRow = (r) => r >= 3 && r <= 6;

// One tile for one side, by the test policy (a stand-in for a player's choice): England wants woods or marsh
// on a flank; the Mongols want a hill near the centre.
function terrainPick(t, side, rng) {
  for (let tries = 0; tries < 50; tries++) {
    const r = 3 + Math.floor(rng() * 4);
    let c, kind;
    if (side === 0) { kind = rng() < 0.5 ? TER.WOODS : TER.MARSH; c = rng() < 0.5 ? Math.floor(rng() * 3) : 7 + Math.floor(rng() * 3); }
    else { kind = rng() < 0.6 ? TER.HILL : TER.WOODS; c = 3 + Math.floor(rng() * 4); }
    if (!t[sq(r, c)]) { t[sq(r, c)] = kind; return sq(r, c); }
  }
  return -1;
}
// Each side places 2 tiles, taking turns, England first.
const TERRAIN_ORDER = [0, 1, 0, 1];
function placeTerrain(t, rng) { for (const side of TERRAIN_ORDER) terrainPick(t, side, rng); }

module.exports = { FORMATIONS, deploy, checkArmy, terrainRow, terrainPick, TERRAIN_ORDER, placeTerrain };

// What the computer knows about fighting, beyond what a short search can see (docs/FRAME-tactics.md).
// read() looks at a position from one side and counts things a commander would notice; a plan is how much an army cares about each.
// The bot adds (after - before) x plan to a move's searched score, at the first move only: it leans on the choice and never forbids a capture.
'use strict';
const R = require('./war.js');
const { T, TER, SQ, typeOf, sideOf, rowOf, colOf, sq, VALUE } = R;

// Each is counted so that one man doing it is about 1. The words are the question it answers.
const NOTES = ['bare', 'form', 'aim', 'shy', 'wide', 'mass', 'round', 'guard', 'hurt', 'prey', 'close', 'ground', 'bareGo', 'massGo', 'closeGo'];
//  bare   my men standing where the enemy's archers can shoot them
//  form   my foot with foot beside them on the row
//  aim    my archers with somebody in range and no enemy beside them
//  shy    my archers with an enemy who fights hand to hand within two squares
//  wide   my horse on the two outside files of either flank
//  mass   how many of my hand-to-hand men are within two squares of the one enemy who has most of them round him
//  round  my men level with or behind the enemy's Commander's line
//  guard  my men beside my Commander
//  hurt   my wounded men within two squares of an enemy, or under fire
//  prey   enemies out of formation with no friend beside them, within three squares of my horse
//  close  how near my hand-to-hand men are to the nearest enemy (0 to 1 each)
//  ground my men on a hill, or in woods or a house
//  ...Go  the same, once it is time to strike
const N = NOTES.length;
const BOW = new Set([T.LB, T.FA, T.VA, T.SC, T.SL, T.WW, T.XB, T.HA, T.AB]);
const HORSE = R.CAVALRY, BOWMEN = new Set([...BOW, T.JM, T.LG]);
const near = (a, b) => Math.max(Math.abs(rowOf(a) - rowOf(b)), Math.abs(colOf(a) - colOf(b)));

const DIST = new Int8Array(SQ * SQ); for (let a = 0; a < SQ; a++) for (let b = 0; b < SQ; b++) DIST[a * SQ + b] = near(a, b);
const fire = new Uint8Array(SQ), crowd = new Int8Array(SQ), mine = new Int8Array(SQ), foes = new Int8Array(SQ);
const STEPS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
function read(s, side, rules, go) {
  const v = new Float64Array(N), { b, t, w } = s; let cmd = -1, foeCmd = -1, nm = 0, nf = 0, horse = false;
  for (let q = 0; q < SQ; q++) { const p = b[q]; if (!p) continue; const ty = typeOf(p); if (ty === T.RM) continue;
    if (sideOf(p) === side) { if (ty === T.C) cmd = q; else { mine[nm++] = q; if (HORSE.has(ty)) horse = true; } } else if (ty === T.C) foeCmd = q; else foes[nf++] = q; }
  // Every square one of their archers could shoot a man on, stopping at the first man in each line, or going over their own as the rules let them.
  fire.fill(0); crowd.fill(0);
  for (let i = 0; i < nf; i++) { const f = foes[i], n = BOWMEN.has(typeOf(b[f])) ? R.rangeOf(s, f, rules) : 0; if (!n) continue; const r = rowOf(f), c = colOf(f);
    for (const [dr, dc] of STEPS) for (let k = 1; k <= n; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr > 9 || cc < 0 || cc > 9) break; const q = rr * 10 + cc, x = t[q];
      if (x === TER.WOODS || x === TER.WALL || x === TER.ROCK || x === TER.VILLAGE) break; fire[q] = 1; if (b[q] && (sideOf(b[q]) === side || !rules.fireOverFriends)) break; } }
  let bare = 0, close = 0;
  for (let i = 0; i < nm; i++) {
    const q = mine[i], ty = typeOf(b[q]), bow = BOW.has(ty), hot = fire[q], at = q * SQ; let d = 9, press = false;
    for (let j = 0; j < nf; j++) { const f = foes[j], k = DIST[at + f]; if (k < d) d = k; if (k <= 2) { if (!bow) crowd[f]++; else if (!press && !BOW.has(typeOf(b[f]))) press = true; } }
    if (hot) bare++; if (w[q] && (hot || d <= 2)) v[8]++;
    if (R.formed(s, q, rules)) v[1]++;
    if (bow) { if (d > 1) { const n = R.rangeOf(s, q, rules); if (n && d <= n) v[2]++; } if (press) v[3]++; }
    else { close += Math.max(0, 6 - d) / 6; if (cmd >= 0 && DIST[at + cmd] <= 1) v[7]++; }
    const c = q % 10; if ((c <= 1 || c >= 8) && HORSE.has(ty)) v[4]++;
    if (foeCmd >= 0 && (side === 0 ? rowOf(q) >= rowOf(foeCmd) - 1 : rowOf(q) <= rowOf(foeCmd) + 1)) v[6]++;
    if (t[q] === TER.HILL || t[q] === TER.WOODS || t[q] === TER.VILLAGE) v[11]++;
  }
  let mass = 0;
  for (let j = 0; j < nf; j++) { const f = foes[j]; if (crowd[f] > mass) mass = crowd[f]; if (!horse) continue;
    let lone = true; for (let k = 0; k < nf; k++) if (k !== j && DIST[f * SQ + foes[k]] <= 1) { lone = false; break; } if (!lone) continue;
    for (let i = 0; i < nm; i++) if (DIST[mine[i] * SQ + f] <= 3 && HORSE.has(typeOf(b[mine[i]]))) { v[9]++; break; } }
  v[go ? 12 : 0] = bare; v[go ? 13 : 5] = mass; v[go ? 14 : 10] = close;
  return v;
}
// Time to strike: the enemy has lost `lead` points more than we have, or half his way to the rout; or we have lost `behind` more than he has, and waiting is what costs us.
function striking(s, side, lead, behind = 0) {
  const hid = s.hid ? s.hid.reduce((t, [, ty]) => t + R.VALUE[ty], 0) : 0, a = R.armyValue(s.b, side) + hid, b = R.armyValue(s.b, 1 - side), up = (s.start[1 - side] - b) - (s.start[side] - a); return up >= lead || (behind > 0 && up <= -behind) || b < s.start[1 - side] * .6;
}
const weigh = (v, w) => { let t = 0; for (let i = 0; i < N; i++) t += v[i] * w[i]; return t; };

module.exports = { NOTES, read, striking, weigh };

// Rules engine v0.1: England (side 0) vs Mongols (side 1) on a 10x10 board.
// Pure: no DOM, no Math.random. Every draw comes from the rng passed in.
'use strict';

const W = 10, SQ = 100;
const T = { C: 1, LB: 2, MA: 3, HK: 4, BM: 5, KS: 6, HA: 7, HL: 8, LI: 9 };
const NAME = ['', 'Commander', 'Longbowmen', 'Men-at-arms', 'Household knights', 'Billmen', 'Keshig', 'Horse archers', 'Heavy lancers', 'Levied infantry'];
const VALUE = [0, 0, 3, 3, 3, 1, 7, 3.5, 4.5, 1];
const CAVALRY = new Set([T.HK, T.KS, T.HA, T.HL]);
const TER = { NONE: 0, WOODS: 1, MARSH: 2, HILL: 3, PIT: 4 };
const DIR8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const DIR4 = DIR8.slice(0, 4);
const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

const sq = (r, c) => r * W + c;
const rowOf = (s) => (s / W) | 0, colOf = (s) => s % W;
const onBoard = (r, c) => r >= 0 && r < W && c >= 0 && c < W;
// piece code: 0 empty; type + 16*side
const typeOf = (p) => p & 15, sideOf = (p) => p >> 4;

const DEFAULT_RULES = {
  lbRange: 3, haRange: 2, hillBonus: 1,
  haStepAfterShot: true,
  digs: 2,
  tumenEvery: 4,
  routAt: 0.6,
  fireOverFriends: false,
  quiver: 0,        // horse-archer shots before refilling; 0 = unlimited (v0.1)
  refillRows: 2,    // a horse archer refills in its own back rows ...
  // Set bills (under test): enemy cavalry that ends a move beside these English foot is struck down.
  counter: '',          // '' off; 'BM' billmen; 'BMMA' billmen and men-at-arms
  counterOn: 'capture', // 'capture': only a move that took a piece; 'any': any move, and a horse archer's step
  bmMove: 'pawn',
  volley: false,        // a longbowman with another beside it (row or column) shoots 1 further
  ownTiles: 0,          // terrain tiles each side also places in its own half (setup.js)       // billmen move: 'pawn' (1 forward); 'line' (1 square along a row or column)
  maxPlies: 300,
};
// ... or on a square beside its own Commander, by ending a plain move there.

function armyValue(b, side) {
  let v = 0;
  for (let s = 0; s < SQ; s++) if (b[s] && sideOf(b[s]) === side) v += VALUE[typeOf(b[s])];
  return v;
}

function newState(board, terrain, firstSide, rules) {
  const a = new Int8Array(SQ);
  if (rules.quiver > 0) for (let q = 0; q < SQ; q++) if (typeOf(board[q]) === T.HA) a[q] = rules.quiver;
  return {
    a,                              // arrows left, by square, for horse archers (moves with the piece)
    b: board, t: terrain, side: firstSide, ply: 0,
    digs: [rules.digs, 0],
    tumenCd: [0, rules.tumenEvery], // own turns until Tumen is ready (Mongols start with it ready after tumenEvery turns)
    bonus: -1,                      // square of the first piece moved in a Tumen turn; -1 if none
    start: [armyValue(board, 0), armyValue(board, 1)],
    quiet: 0,
    winner: -1, reason: '',
  };
}

function cloneState(s) {
  return { a: s.a.slice(), b: s.b.slice(), t: s.t.slice(), side: s.side, ply: s.ply, digs: s.digs.slice(), tumenCd: s.tumenCd.slice(),
    bonus: s.bonus, start: s.start, struck: 0, quiet: s.quiet, winner: s.winner, reason: s.reason };
}

// Where a horse archer refills: its own back rows, or beside its own Commander.
function refillSquare(s, q, side, rules) {
  const r = rowOf(q);
  if (side === 0 ? r < rules.refillRows : r >= W - rules.refillRows) return true;
  const c = colOf(q);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc;
    if (onBoard(rr, cc) && s.b[sq(rr, cc)] === T.C + 16 * side) return true;
  }
  return false;
}

// Set bills: is enemy foot of the counter types beside square q, for a cavalry piece of `side`?
function billsBeside(s, q, side, rules) {
  const by = rules.counter === 'BMMA' ? [T.BM, T.MA] : [T.BM];
  const r = rowOf(q), c = colOf(q);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
    const p = s.b[sq(rr, cc)];
    if (p && sideOf(p) !== side && by.includes(typeOf(p))) return true;
  }
  return false;
}

// Volley: another longbowman of the same side beside f along a row or column.
function volleyAt(s, f, side) {
  const r = rowOf(f), c = colOf(f);
  for (const [dr, dc] of DIR4) { const rr = r + dr, cc = c + dc; if (onBoard(rr, cc) && s.b[sq(rr, cc)] === T.LB + 16 * side) return true; }
  return false;
}

function cavalryMayEnter(t) { return t !== TER.MARSH && t !== TER.PIT; }

function engaged(s, from, side) {
  const r = rowOf(from), c = colOf(from);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc;
    if (!onBoard(rr, cc)) continue;
    const p = s.b[sq(rr, cc)];
    if (p && sideOf(p) !== side) return true;
  }
  return false;
}

// Squares an archer at `from` can shoot: straight line, clear path, no woods on the path or target.
function shotTargets(s, from, side, range, out, overFriends) {
  const r = rowOf(from), c = colOf(from);
  for (const [dr, dc] of DIR8) {
    for (let k = 1; k <= range; k++) {
      const rr = r + dr * k, cc = c + dc * k;
      if (!onBoard(rr, cc)) break;
      const q = sq(rr, cc);
      if (s.t[q] === TER.WOODS) break;
      const p = s.b[q];
      if (p) { if (sideOf(p) !== side) { out.push(q); break; } if (!overFriends) break; }
    }
  }
}

// Moves: {k:'m'|'s'|'d', f, to, st (step square after shot, -1 none), tu (1 = Tumen turn)}
function genMoves(s, rules) {
  const out = [], side = s.side, b = s.b, fwd = side === 0 ? 1 : -1;
  const isEnemy = (p) => p && sideOf(p) !== side;
  const bonus = s.bonus >= 0;
  const tumenReady = side === 1 && !bonus && s.tumenCd[1] <= 0;
  const add = (m, cav) => {
    out.push(m);
    if (tumenReady && cav) out.push(Object.assign({}, m, { tu: 1 }));
  };
  for (let f = 0; f < SQ; f++) {
    const p = b[f];
    if (!p || sideOf(p) !== side) continue;
    const ty = typeOf(p), cav = CAVALRY.has(ty);
    if (bonus && (!cav || f === s.bonus)) continue;
    const r = rowOf(f), c = colOf(f);
    const canLand = (q) => !cav || cavalryMayEnter(s.t[q]);
    if (ty === T.C || ty === T.MA) {
      for (const [dr, dc] of DIR8) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if (!b[q] || isEnemy(b[q])) add({ k: 'm', f, to: q }, cav);
      }
    } else if (ty === T.LB) {
      for (const [dr, dc] of DIR4) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if (!b[q]) add({ k: 'm', f, to: q }, false);
      }
      if (!engaged(s, f, side)) {
        const tg = []; shotTargets(s, f, side, rules.lbRange + (s.t[f] === TER.HILL ? rules.hillBonus : 0) + (rules.volley && volleyAt(s, f, side) ? 1 : 0), tg, rules.fireOverFriends);
        for (const q of tg) add({ k: 's', f, to: q, st: -1 }, false);
      }
    } else if (ty === T.HK || ty === T.HL) {
      for (const [dr, dc] of KNIGHT) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if ((!b[q] || isEnemy(b[q])) && canLand(q)) add({ k: 'm', f, to: q }, cav);
      }
      if (ty === T.HL) { // charge: straight line up to 4, must capture at the end
        for (const [dr, dc] of DIR8) for (let k = 1; k <= 4; k++) {
          const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
          const q = sq(rr, cc);
          if (!cavalryMayEnter(s.t[q])) break;
          if (b[q]) { if (isEnemy(b[q]) && k > 1) add({ k: 'm', f, to: q }, cav); break; }
          if (s.t[q] === TER.WOODS) break;
        }
      }
    } else if (ty === T.KS || ty === T.HA) {
      const lim = ty === T.KS ? 4 : 3;
      for (const [dr, dc] of DIR8) for (let k = 1; k <= lim; k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc);
        if (!cavalryMayEnter(s.t[q])) break;
        if (b[q]) { if (ty === T.KS && isEnemy(b[q])) add({ k: 'm', f, to: q }, cav); break; }
        add({ k: 'm', f, to: q }, cav);
        if (s.t[q] === TER.WOODS) break; // cavalry stop on entering woods
      }
      if (ty === T.HA && !engaged(s, f, side) && (!(rules.quiver > 0) || s.a[f] > 0)) {
        const tg = []; shotTargets(s, f, side, rules.haRange + (s.t[f] === TER.HILL ? rules.hillBonus : 0), tg, rules.fireOverFriends);
        for (const q of tg) {
          add({ k: 's', f, to: q, st: -1 }, cav);
          if (rules.haStepAfterShot) for (const [dr, dc] of DIR8) {
            const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
            const st = sq(rr, cc);
            if (!b[st] && cavalryMayEnter(s.t[st])) add({ k: 's', f, to: q, st }, cav);
          }
        }
      }
    } else if (ty === T.BM || ty === T.LI) {
      const rr = r + fwd;
      if (ty === T.BM && rules.bmMove === 'line') {
        for (const [dr, dc] of DIR4) { const r2 = r + dr, c2 = c + dc; if (onBoard(r2, c2) && !b[sq(r2, c2)]) add({ k: 'm', f, to: sq(r2, c2) }, false); }
      } else if (onBoard(rr, c) && !b[sq(rr, c)]) add({ k: 'm', f, to: sq(rr, c) }, false);
      for (const dc of [-1, 1]) if (onBoard(rr, c + dc) && isEnemy(b[sq(rr, c + dc)])) add({ k: 'm', f, to: sq(rr, c + dc) }, false);
    }
  }
  // England digs pits next to a longbowman
  if (side === 0 && !bonus && s.digs[0] > 0) {
    const seen = new Set();
    for (let f = 0; f < SQ; f++) {
      if (b[f] !== T.LB) continue;
      const r = rowOf(f), c = colOf(f);
      for (const [dr, dc] of DIR8) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc);
        if (!b[q] && s.t[q] === TER.NONE && !seen.has(q)) { seen.add(q); out.push({ k: 'd', f: -1, to: q }); }
      }
    }
  }
  return out;
}

// Returns a new state. Handles Tumen (same side moves again), captures, rout and game end.
function play(s, m, rules) {
  const n = cloneState(s), side = s.side;
  let captured = 0;
  if (m.k === 'd') { n.t[m.to] = TER.PIT; n.digs[0]--; }
  else if (m.k === 's') {
    captured = n.b[m.to]; n.b[m.to] = 0; n.a[m.to] = 0;
    if (rules.quiver > 0 && typeOf(n.b[m.f]) === T.HA) n.a[m.f]--;
    if (m.st >= 0) { n.b[m.st] = n.b[m.f]; n.b[m.f] = 0; n.a[m.st] = n.a[m.f]; n.a[m.f] = 0; }
  } else {
    captured = n.b[m.to]; n.b[m.to] = n.b[m.f]; n.b[m.f] = 0; n.a[m.to] = n.a[m.f]; n.a[m.f] = 0;
    if (rules.quiver > 0 && typeOf(n.b[m.to]) === T.HA && refillSquare(n, m.to, side, rules)) n.a[m.to] = rules.quiver;
  }
  n.quiet = captured ? 0 : n.quiet + 1;
  if (captured && typeOf(captured) === T.C) { n.winner = side; n.reason = 'commander'; n.side = 1 - side; return n; }
  // Set bills: the mover is struck down where it ends, if that is beside the counter foot.
  let struck = 0;
  if (rules.counter && m.k !== 'd') {
    const end = m.k === 's' ? m.st : m.to;
    const mover = end >= 0 ? n.b[end] : 0;
    if (mover && CAVALRY.has(typeOf(mover)) && (captured ? true : rules.counterOn === 'any') && billsBeside(n, end, side, rules)) {
      struck = mover; n.b[end] = 0; n.a[end] = 0; n.quiet = 0;
    }
  }
  n.struck = struck;
  if (captured) {
    const foe = 1 - side;
    if (armyValue(n.b, foe) <= n.start[foe] * (1 - rules.routAt)) { n.winner = side; n.reason = 'rout'; n.side = 1 - side; return n; }
  }
  if (struck && armyValue(n.b, side) <= n.start[side] * (1 - rules.routAt)) { n.winner = 1 - side; n.reason = 'rout'; n.side = 1 - side; return n; }
  if (m.tu) {
    n.bonus = m.k === 's' && m.st >= 0 ? m.st : (m.k === 's' ? m.f : m.to);
    n.tumenCd[1] = rules.tumenEvery;
    return n; // same side moves again
  }
  if (s.bonus >= 0) n.bonus = -1;
  if (side === 1 && s.bonus < 0 && n.tumenCd[1] > 0) n.tumenCd[1]--;
  n.side = 1 - side;
  n.ply++;
  if (n.ply >= rules.maxPlies || n.quiet >= 100) { n.winner = 2; n.reason = n.quiet >= 100 ? 'quiet' : 'cap'; }
  return n;
}

module.exports = { W, SQ, T, NAME, VALUE, CAVALRY, TER, DEFAULT_RULES, sq, rowOf, colOf, typeOf, sideOf, armyValue, newState, genMoves, play, refillSquare, volleyAt };

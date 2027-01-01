// Rules engine: two armies on a 10x10 board. Side 0 sets up at the bottom (rows 0-2), side 1 at the top.
// Which army each side is: rules.armies, default England (side 0) against the Mongols (side 1).
// Armies: 'ENG' England, 'MON' the Mongols, 'JPN' the Kamakura samurai, 'VIK' the Vikings, 'ROM' Rome, 'CAR' Carthage, 'HUS' the Hussites, 'ASY' Assyria.
// Pure: no DOM, no Math.random. Every draw comes from the rng passed in.
'use strict';

const W = 10, SQ = 100;
const T = { C: 1, LB: 2, MA: 3, HK: 4, BM: 5, KS: 6, HA: 7, HL: 8, LI: 9, JM: 10, RT: 11, FA: 12, GN: 13, VH: 14, VC: 15, VA: 16, VB: 17, LG: 18, AX: 19, EQ: 20, SC: 21, EL: 22, NU: 23, AF: 24, SL: 25, GA: 26, WW: 27, FL: 28, XB: 29, HH: 30, RM: 31,
  SB: 65, AB: 66, CH: 67, HO: 68, AL: 69 }; // Assyria. 32 to 63 can't be used: that bit is the side's
const NAME = ['', 'Commander', 'Longbowmen', 'Men-at-arms', 'Household knights', 'Welsh spearmen', 'Keshig', 'Horse archers', 'Heavy lancers', 'Levied infantry', 'Mounted warriors', 'Retainers', 'Foot archers', 'Followers', 'Hirdmen', 'Champions', 'Bowmen', 'Bondi', 'Legionaries', 'Auxilia', 'Cavalry', 'Scorpions', 'Elephants', 'Numidians', 'African spearmen', 'Slingers', 'Gauls', 'War wagons', 'Flailmen', 'Crossbowmen', 'Hussite horse', 'Ram'];
const VALUE = [0, 0, 3, 3, 3, 1, 7, 3.5, 4.5, 1, 4, 2.5, 3, 1, 3, 4, 3, 1, 2.5, 1, 3, 5, 5, 3, 3, 3, 1, 3, 1, 3, 3, 0]; // the ram is worth nothing to the rout: it is a machine
const CAVALRY = new Set([T.HK, T.KS, T.HA, T.HL, T.JM, T.EQ, T.NU, T.HH, T.CH, T.HO]); // elephants are not cavalry: formed foot does not stop them
[[T.SB, 'Shield-bearers', 2], [T.AB, 'Assyrian archers', 3], [T.CH, 'Heavy chariots', 5], [T.HO, 'Assyrian horse', 3], [T.AL, 'Assyrian levy', 1]].forEach(([ty, name, value]) => { NAME[ty] = name; VALUE[ty] = value; });
for (let i = 0; i < T.SB; i++) { if (NAME[i] === undefined) NAME[i] = ''; if (VALUE[i] === undefined) VALUE[i] = 0; } // no holes: the bot reads this table all day
const TER = { NONE: 0, WOODS: 1, MARSH: 2, HILL: 3, PIT: 4, WALL: 5, RIVER: 6, FORD: 7, DITCH: 8, ROCK: 9, MUD: 10, VILLAGE: 11, CART: 12, RAMPART: 13, TOWER: 14, GATE: 15, LADDER: 16, BRIDGE: 20 }; // 17 to 19 are drawn only (art3d/ground.js)
const DIR8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const DIR4 = DIR8.slice(0, 4);
const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

const sq = (r, c) => r * W + c;
const rowOf = (s) => (s / W) | 0, colOf = (s) => s % W;
const onBoard = (r, c) => r >= 0 && r < W && c >= 0 && c < W;
// piece code: 0 empty; type + 32*side (32 since the Vikings: four armies need more than 15 types). Types past 31 start at 65, so the
// side keeps its bit and every game saved or recorded before them still loads.
const SIDE = 32;
const typeOf = (p) => p & 95, sideOf = (p) => (p >> 5) & 1;

// The rule sets the playtest page and the gate name. DEFAULT_RULES stays v0.1 so recorded games replay.
const V02 = { counter: 'BM', fireOverFriends: true, lbRange: 4 };
const V03 = { fireOverFriends: true, lbRange: 4, wounds: true, shootCommander: false, formedFoot: true, advance: 3, lancer: 'ride', lancerCharge: 3, boltsPierce: true, hillTempo: 3 }; // formed foot replaces set bills
// The standard since 2026-12-24: quivers for all, scorpions' bolts for good, and the round 34 numbers for the samurai and Carthage.
const V04 = { ...V03, quiver: 3, quiverFor: 'all', refillBy: 'cmd', scRefill: false, jmRange: 2, slRange: 4, elCharge: 4, volley: true, vaRange: 3, xbRange: 4, wagonBoards: true, volleyXb: true, bmMove: 'line', testudo: true, hkLine: 2, eqLine: 2, cavCross: true, ksRide: 3, lancerNear: true, flLine: true, gaLine: true, nuRide: 4, elephantPanic: 1, rideWounded: 'HL', levyFront: true, hillStop: 1, levyLine: true }; // volley and the Vikings' longer bow: round 37; the next three are the Hussites': round 38; billmen in line: round 40; knights and Rome's cavalry ride along rows and columns: round 46; two Keshig that ride 3: round 47
const DEFAULT_RULES = {
  lbRange: 3, haRange: 2, hillBonus: 1,
  haStepAfterShot: true,
  digs: 2,
  tumenEvery: 4,
  routAt: 0.6,
  fireOverFriends: false,
  quiver: 0,        // horse-archer shots before refilling; 0 = unlimited (v0.1)
  stock: 0,         // the armoury (the author, 2026-12-28): this many shots for the whole army, a row of beads on the board, in place of a quiver a man. Every shot, bolt and thrown pilum takes one; 0 = quivers
  pilumCost: 1, boltCost: 1, // with `stock`: beads a thrown pilum and a scorpion's bolt take (being measured)
  cartGives: 3,     // with `stock`: beads an archer brings back by ending a move beside a supply cart, never past the start
  scRefill: true,   // false: a scorpion with a quiver never refills it (round 33)
  refillRows: 2,    // a horse archer refills in its own back rows ...
  quiverFor: 'HA',  // who carries a quiver: 'HA' horse archers only; 'bows' every archer; 'all' every archer and the scorpions; 'SC' scorpions only (never pila)
  refillBy: 'rows', // 'rows': the back rows or beside the Commander; 'cmd': only beside the Commander
  // Set bills (under test): enemy cavalry that ends a move beside these English foot is struck down.
  counter: '',          // '' off; 'BM' the one-point foot (billmen until 2027-01-01, hence BM and "set bills"); 'BMMA' they and the men-at-arms
  counterOn: 'capture', // 'capture': only a move that took a piece; 'any': any move, and a horse archer's step
  bmMove: 'pawn',       // English one-point foot move: 'pawn' (1 forward); 'line' (1 square along a row or column)
  ownTiles: 0,          // terrain tiles each side also places in its own half (setup.js)
  armies: ['ENG', 'MON'], // side 0, side 1: 'ENG' England, 'MON' the Mongols, 'JPN' the Kamakura samurai
  jmRange: 3, faRange: 2, // samurai mounted warriors' and foot archers' shooting range
  walls: 2,             // stone walls the samurai may build
  vaRange: 2,           // Viking bowmen's shooting range
  pilumRange: 2,        // Rome: each legionary throws one pilum a game, up to this far
  scRange: 5,           // Rome: scorpions' shooting range
  slRange: 3,           // Carthage: slingers' shooting range
  elCharge: 2,          // Carthage: how far an elephant may charge; past 2 it must take something (tested 4, round 32)
  elephantFear: true,   // Carthage: cavalry can't take an elephant
  elephantPanic: 3,     // Carthage: a shot that wounds an elephant sends it this far straight back toward its own edge, trampling anyone in the way; 0 off
  envelop: true,        // Carthage: an enemy between two Carthaginian pieces on opposite sides of it has no formation and no shield wall
  map: 'open',          // 'open'; 'river' (a river across the middle, two fords two squares wide), 'ford' (the same river, one wide ford in the middle); 'hill' (hold the hill)
  attackBonus: 0,       // 'hill': the attacker gets this much more army value (0.4 = 40%), set up by setup.reinforce
  levyFront: false,     // the one-point foot (Welsh spearmen, levies, followers, bondi, auxilia, Gauls, flailmen) also take the enemy straight in front, not only on the two forward diagonals
  ambush: null,         // men who start hidden: { side, men: [[square, type], ...] } (setup.ambushOf); as a whole turn they all step out where they stand
  reserves: null,       // 'hill' and 'siege': men waiting off the board, [side 0's, side 1's], lists of piece types in the order they come (setup.reserves)
  waveAt: 10,           // a side this many points below its starting army is made up to it again from its reserves
  advance: 0,           // advance the line: up to this many foot side by side step forward together as one move (0 = off)
  holdPlies: 120,       // 'hill': the battle ends after this many plies
  hillWin: 'stand',     // 'hill', at the end: 'stand' the holder wins if it still stands; 'value' the attacker wins with more army value on the hill
  hillTempo: 0,         // 'hill': every this many of its own turns the attacker moves a second, different piece (3 = turns 3, 6, 9 ...); 0 off
  shieldWall: 1,        // Vikings: hirdmen or bondi with this many of either beside them on their row can't be shot; 0 off
  // v0.3, "hand to hand decides" (each a switch; all off is v0.2 and earlier):
  wounds: false,        // a shot wounds; a wounded piece shot again, or taken hand to hand, is removed
  shootCommander: true, // false: the Commander can't be shot, only taken hand to hand
  formedFoot: false,    // foot with friendly foot beside it on its row can't be taken by cavalry
  pair: true,           // Assyria: an archer with a shield-bearer on the next square, in front of him or beside him on his row, can't be shot, as in a shield wall
  pairHolds: true,      // Assyria: while his shield stands, an archer may shoot with an enemy beside him. This is what makes the pair more than the Viking wall (round 71)
  abRange: 4,           // Assyria: archers' shooting range
  chLine: 4,            // Assyria: how far a heavy chariot drives along a row or column, taking at the end
  sbAll: true,          // Assyria: shield-bearers step any way; false: only along rows and columns
  chBreaks: true,       // Assyria: a chariot may take a man in formation, but stops there
  rideOn: true,         // Assyria: a chariot that takes a man may go one square further in the same line, if it is empty
  spearWall: false,     // Vikings (under test): enemy cavalry that takes a piece and ends beside a man in the shield wall is struck down
  wagonRange: 2,        // Hussites: how far a war wagon shoots
  xbRange: 3,           // Hussites: crossbowmen's shooting range
  wagonChain: true,     // Hussites: cavalry can't take a wagon with another wagon beside it on its row or column
  wagonStrike: true,    // Hussites: a flailman next to a wagon may take an enemy next to him without leaving his square
  wagonBoards: false,   // Hussites: arrows, stones and pila don't hurt a wagon; only a scorpion's bolt does (round 38)
  volleyXb: false,      // Hussites: the volley rule for crossbowmen too (needs `volley`; round 38)
  wagonRoll: true,      // Hussites: 2 or 3 wagons side by side on a row roll forward as one move (needs `advance`)
  hkLine: 0,            // household knights ride up to this many squares in a straight line, taking at the end; 0 is a chess knight's move (round 45)
  eqLine: 0,            // the same for Rome's cavalry
  ksRide: 4,            // how far the Keshig rides; 3 since the Mongols have two of them (round 47)
  cavCross: false,      // those two ride along rows and columns only, not diagonals (round 46)
  rideWounded: false,   // Mongol lancers and Keshig may take a wounded man in formation: the bow opens the line for the lance (round 47); 'HL' the lancers alone, 'NU' the Numidians (round 76)
  lancerNear: false,    // Mongol lancers may also take a man right beside them (standard since round 74)
  flLine: false,        // Hussite flailmen move 1 along a row or column, as the Welsh spearmen do (standard since round 74)
  gaLine: false,        // the same for Carthage's Gauls (standard since round 74)
  levyLine: false,      // the same for the last four: the Mongol and Assyrian levies, the samurai's followers and the Vikings' bondi, so that every levy moves alike (rule set 23, KILLGATE round 138)
  nuRide: 3,            // how far the Numidians ride; 4 since round 74
  testudo: false,       // Rome: four legionaries in a square can't be shot, but don't count as formed and can't throw (round 41)
  volley: false,        // England: a longbow shot goes into a shield wall if a second longbowman could shoot the same man (round 37)
  boltsPierce: false,   // Rome: a scorpion's bolt wounds a man in a shield wall; false: the wall stops it too
  lancer: 'leap',       // heavy lancers: 'leap' a knight's move, taking or not; 'ride' up to 2 in a straight line to empty squares, taking only by the charge
  lancerCharge: 4,      // the charge: 2 to this many squares in a straight line, capturing at the end
  maxPlies: 300,
  ladderHeld: 0, climbFresh: 0, // being measured (round 54): a ladder with an attacker's foot at its base can't be pushed off; a climber arrives unwounded
  siegeGun: 0,          // 1 = the attacker has a great gun on file g instead of a tower (under test, for the Hussites)
  hillStop: 0,          // 1 = the slope (standard since rule set 22): whoever goes up onto a hill ends his move there, and a man on it is taken from below only from the next square
  climb: 0,             // the computer storming a town: how much more a move over the wall is worth to it at the last turn (hundredths of a point), growing from 0 at the first
  gunRange: 4,          // how far it shoots, straight ahead
  gunHits: 3,           // shots on one length of wall that bring it down
  gunShots: 6,          // powder for this many
  siegeTower: 0, // 1 = the attacker also has a siege tower, on file g
  gateBlows: 3, ladders: 4, ramHits: 3, stones: 8, // the siege: a first guess, being measured
};
// ... or on a square beside its own Commander, by ending a plain move there.

const armyOf = (rules, side) => (rules.armies || DEFAULT_RULES.armies)[side];
// Doctrine uses per game: England's pits, the samurai's walls.
const doctrineUses = (rules, side) => ({ ENG: rules.digs, JPN: rules.walls }[armyOf(rules, side)] || 0);

function armyValue(b, side) {
  let v = 0;
  for (let s = 0; s < SQ; s++) if (b[s] && sideOf(b[s]) === side) v += VALUE[typeOf(b[s])];
  return v;
}

const worth = (men) => men.reduce((a, [, ty]) => a + VALUE[ty], 0);
// What an army still has: the men on the board and those in hiding.
const strength = (s, sd, rules) => armyValue(s.b, sd) + (s.hid && rules.ambush.side === sd ? worth(s.hid) : 0);
// The state as a side knows it: it is never told of the other's hidden men, only that his army looks smaller.
function seenBy(s, sd, rules) { if (!s.hid || rules.ambush.side === sd) return s; const n = cloneState(s), o = 1 - sd; n.start = s.start.slice(); n.start[o] -= worth(rules.ambush.men); n.hid = null; return n; }

// Veterans (campaigns only): rules.vets { side, men: [type, ...] }, one man of each kind named. His mark is a -1 where a wound is a 1, so it goes where he goes.
// The first hit on him, shot or blow, takes the mark and nothing else; whoever struck the blow stays where he was. The marked man is the foremost of his kind, nearest the middle; one in hiding only if all are.
function markVets(board, w, rules) { const V = rules.vets; let hid = rules.ambush ? rules.ambush.men : null; if (!V) return hid;
  for (const ty of V.men) { let at = -1, best = -99; for (let q = 0; q < SQ; q++) if (board[q] === ty + SIDE * V.side) { const v = 10 * (V.side ? 9 - rowOf(q) : rowOf(q)) - Math.abs(2 * colOf(q) - 9); if (v > best) { best = v; at = q; } }
    if (at >= 0) w[at] = -1; else if (hid && rules.ambush.side === V.side) { const i = hid.findIndex((h) => h[1] === ty); if (i >= 0) hid = hid.map((h, k) => (k === i ? [h[0], ty, 1] : h)); } }
  return hid; }

function newState(board, terrain, firstSide, rules) {
  const w = new Int8Array(SQ), hid = markVets(board, w, rules);
  const a = new Int8Array(SQ);
  if (rules.quiver > 0) for (let q = 0; q < SQ; q++) if (hasQuiver(typeOf(board[q]), rules)) a[q] = rules.quiver;
  for (let q = 0; q < SQ; q++) if (typeOf(board[q]) === T.LG) a[q] = 1; // one pilum each
  // The siege tower is a second machine of the ram's kind (piece numbers stop at 31), told from it by a 1 here. It starts off the gate's file.
  // The great gun is told the same way: 2 loaded, 3 being loaded.
  if (rules.map === 'siege' && (rules.siegeTower || rules.siegeGun)) for (let q = 0; q < SQ; q++) if (typeOf(board[q]) === T.RM && colOf(q) !== 4) a[q] = rules.siegeGun ? 2 : 1;
  return {
    a,                              // arrows left (horse archers) or pilum left (legionaries), by square; moves with the piece
    sup: rules.stock ? [stockOf(rules, 0), stockOf(rules, 1)] : null, // the armoury: shots left, by side; never written to, only replaced
    w,                              // 1 where the piece is wounded, -1 where it is a veteran (moves with the piece)
    b: board, t: terrain, side: firstSide, ply: 0,
    digs: [doctrineUses(rules, 0), doctrineUses(rules, 1)], // pits or walls left, by side
    tumenCd: [0, 1].map((sd) => (armyOf(rules, sd) === 'MON' ? rules.tumenEvery : 0)), // own turns until Tumen is ready
    bonus: -1,                      // square of the first piece moved in a Tumen or double turn; -1 if none
    bonusN: 1, any: 0,              // men moved from that square along the row (a line); any 1 = a double turn: the second piece may be of any kind
    tempo: rules.map === 'hill' || rules.map === 'siege' ? rules.hillTempo || 0 : 0, // the hill attacker's turns until its double turn (1 = this one)
    hid, // the hidden men; never written to, only replaced
    start: [0, 1].map((sd) => armyValue(board, sd) + (rules.ambush && rules.ambush.side === sd ? worth(rules.ambush.men) : 0)),
    quiet: 0,
    gate: rules.map === 'siege' ? rules.gateBlows : 0, ladders: rules.map === 'siege' ? rules.ladders : 0, stones: rules.map === 'siege' ? rules.stones : 0, // blows the gate still stands, ladders not yet raised, stones not yet dropped
    powder: rules.map === 'siege' && rules.siegeGun ? rules.gunShots : 0, crack: null, // the great gun's shots left; [square, hits] of the wall it is working on
    res: rules.reserves || null, // men still to come, by side; never written to, only replaced
    winner: -1, reason: '',
  };
}

function cloneState(s) {
  return { sup: s.sup, a: s.a.slice(), w: s.w ? s.w.slice() : new Int8Array(SQ), b: s.b.slice(), t: s.t.slice(), side: s.side, ply: s.ply, digs: s.digs.slice(), tumenCd: s.tumenCd.slice(),
    bonus: s.bonus, bonusN: s.bonusN, any: s.any, tempo: s.tempo, gate: s.gate, ladders: s.ladders, stones: s.stones, powder: s.powder, crack: s.crack, res: s.res, came: null, hid: s.hid, start: s.start, struck: 0, wounded: 0, saved: -1, panic: null, quiet: s.quiet, still: Math.max(s.still || 0, s.quiet), winner: s.winner, reason: s.reason }; // still: the longest quiet spell so far
}

// Reinforcements, at the start of a side's turn: down `waveAt` points or more, it is made up to its starting army, never past
// it, from the men still to come. They enter on its two back ranks, the rear one first, from the centre outward. If there is no
// room the rest wait. Changes n; n.came is the squares they came in on.
function reinforceTurn(n, rules) {
  const sd = n.side, wait = n.res && n.res[sd]; if (!wait || !wait.length || n.winner >= 0) return n;
  let v = strength(n, sd, rules); /* men in hiding are not lost */ if (v > n.start[sd] - rules.waveAt) return n;
  const rows = sd === 0 ? [0, 1] : [9, 8], cols = [4, 5, 3, 6, 2, 7, 1, 8, 0, 9], came = []; let k = 0;
  for (const r of rows) for (const c of cols) { const q = sq(r, c), ty = wait[k];
    if (k >= wait.length || v + VALUE[ty] > n.start[sd]) break;
    if (n.b[q] || !passable(n.t[q], CAVALRY.has(ty) || ty === T.EL || ty === T.WW)) continue;
    n.b[q] = ty + SIDE * sd; n.w[q] = 0; n.a[q] = ty === T.LG ? 1 : hasQuiver(ty, rules) ? rules.quiver : 0; v += VALUE[ty]; came.push(q); k++; }
  if (k) { n.res = n.res.map((l, i) => (i === sd ? l.slice(k) : l)); n.came = came; n.quiet = 0; }
  return n;
}
const waiting = (s, sd) => (s.res ? s.res[sd].reduce((a, ty) => a + VALUE[ty], 0) : 0); // value still to come

// Quivers: which pieces carry one under these rules.
const BOWS = new Set([T.LB, T.FA, T.VA, T.JM, T.HA, T.SL, T.WW, T.XB, T.AB]);
const hasQuiver = (ty, rules) => { if (!(rules.quiver > 0)) return false; const by = rules.quiverFor; return ty === T.SC ? by === 'all' || by === 'SC' : by !== 'SC' && (ty === T.HA || ((by === 'bows' || by === 'all') && BOWS.has(ty))); };
// What one shot of his takes from the armoury, and the shots he has to call on: his army's, or his own quiver or pilum.
const beads = (ty, rules) => ty === T.LG ? rules.pilumCost : ty === T.SC ? rules.boltCost : 1;
const loaded = (s, q, rules) => rules.stock ? Math.floor(s.sup[sideOf(s.b[q])] / beads(typeOf(s.b[q]), rules)) : s.a[q];
const stockOf = (rules, side) => Array.isArray(rules.stock) ? rules.stock[side] : rules.stock; // one number for both, or one a side
const spend = (n, side, k, rules) => { n.sup = n.sup.map((x, i) => i === side ? Math.max(0, Math.min(stockOf(rules, side), x + k)) : x); };
// Army value standing on the hill, by side. The Commander is worth nothing here, as everywhere.
function hillValue(s) {
  const v = [0, 0];
  for (let q = 0; q < SQ; q++) if (s.t[q] === TER.HILL && s.b[q]) v[sideOf(s.b[q])] += VALUE[typeOf(s.b[q])];
  return v;
}
// Where an archer refills: beside its own Commander, or (refillBy 'rows') its own back rows too.
function refillSquare(s, q, side, rules) {
  if (!rules.stock && rules.scRefill === false && typeOf(s.b[q]) === T.SC) return false; // its bolts are all it has
  const r = rowOf(q);
  if (DIR8.some(([dr, dc]) => onBoard(r + dr, colOf(q) + dc) && s.t[sq(r + dr, colOf(q) + dc)] === TER.CART)) return true; // a supply cart serves either side
  if (rules.stock) return false; // nobody refills from the Commander: the armoury is all there is
  if (rules.refillBy === 'cmd') { /* the Commander only */ } else if (side === 0 ? r < rules.refillRows : r >= W - rules.refillRows) return true;
  const c = colOf(q);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc;
    if (onBoard(rr, cc) && s.b[sq(rr, cc)] === T.C + SIDE * side) return true;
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


function cavalryMayEnter(t) { return t !== TER.MARSH && t !== TER.PIT && t !== TER.WALL && t !== TER.RIVER && t !== TER.DITCH && t !== TER.ROCK && t !== TER.VILLAGE && t !== TER.CART && t < TER.RAMPART; }
// Nobody enters a wall or a river (only its fords); cavalry also keep out of marsh, pits and the ditch.
function passable(t, cav) { return t !== TER.WALL && t !== TER.RIVER && t !== TER.ROCK && t !== TER.CART && (!cav || cavalryMayEnter(t)); }

// Nor does a chariot go into woods or mud, where a rider may.
const chariotMayEnter = (t) => t !== TER.WOODS && t !== TER.MUD && passable(t, true);
// A war wagon keeps to flat ground.
// No shot passes these. A man in woods can't be shot at all; a man in a village only by a scorpion.
const blocksShot = (t) => t === TER.WOODS || t === TER.WALL || t === TER.ROCK || t === TER.VILLAGE || t === TER.BRIDGE;
// Horses and elephants stop on entering these.
const halts = (t) => t === TER.WOODS || t === TER.MUD;
const wagonMayEnter = (t) => t === TER.NONE || t === TER.FORD;

// ---------- the siege (docs/FRAME-siege.md, step 1) ----------
// Side 0 holds the town: a wall along row 4 (index 3) with two towers and a gate. LADDER is a length of wall with a ladder on it.
const onWall = (t) => t === TER.RAMPART || t === TER.TOWER || t === TER.LADDER;
const outside = (q) => rowOf(q) >= 4;
// Two squares side by side that the wall parts: one on top of it, the other at its foot outside, and no ladder between.
// Nor a siege tower: BRIDGE is the square of one that has let its bridge down, level with the top.
const cut = (s, up, out) => onWall(s.t[up]) && s.t[up] !== TER.LADDER && outside(out) && s.t[out] !== TER.BRIDGE;
const parted = (s, a, b) => cut(s, a, b) || cut(s, b, a);
// Can this piece go from one square to the next, as far as the wall and the gate are concerned?
function wallStep(s, from, to, p) {
  const t = s.t[to];
  if (t === TER.BRIDGE) return !!isFoot(p) && typeOf(p) !== T.SC; // up through the tower, or out onto its bridge from the wall
  if (onWall(t)) return !!isFoot(p) && (typeOf(p) !== T.SC || t === TER.TOWER) && (!outside(from) || t === TER.LADDER || s.t[from] === TER.BRIDGE);
  if (t === TER.GATE) return sideOf(p) === 0 || !outside(from) || !!s.b[to]; // shut to the attacker, unless a man stands in it or he comes from inside
  return !(onWall(s.t[from]) && outside(to)); // nobody jumps down in front
}
// Battlements: a man on the wall is hit from outside only if a second archer could shoot him too.
function secondArcher(s, from, q, side, rules) {
  for (const [dr, dc] of DIR8) for (let k = 1; k < W; k++) {
    const rr = rowOf(q) + dr * k, cc = colOf(q) + dc * k; if (!onBoard(rr, cc)) break;
    const e = sq(rr, cc), p = s.b[e];
    if (p) { if (sideOf(p) !== side) break; if (e !== from && k <= rangeOf(s, e, rules) && !engaged(s, e, side)) return true; if (!rules.fireOverFriends) break; }
    if (blocksShot(s.t[e]) || s.t[e] === TER.GATE || (onWall(s.t[e]) && dr !== 0)) break;
  }
  return false;
}
// The ram has a crew while one of its own foot stands beside it outside the wall; the tower needs two.
const isGun = (s, q) => typeOf(s.b[q]) === T.RM && s.a[q] >= 2;
const isTower = (s, q) => typeOf(s.b[q]) === T.RM && s.a[q] === 1;
const crewed = (s, q) => DIR8.filter(([dr, dc]) => { const r = rowOf(q) + dr, c = colOf(q) + dc; return onBoard(r, c) && r >= 4 && isFoot(s.b[sq(r, c)]) && sideOf(s.b[sq(r, c)]) === sideOf(s.b[q]); }).length >= (isTower(s, q) ? 2 : 1);
function insideValue(s) { const v = [0, 0]; for (let q = 0; q < 40; q++) if (s.b[q]) v[sideOf(s.b[q])] += VALUE[typeOf(s.b[q])]; return v; }

function engaged(s, from, side) {
  const r = rowOf(from), c = colOf(from);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc;
    if (!onBoard(rr, cc)) continue;
    const p = s.b[sq(rr, cc)];
    if (p && sideOf(p) !== side && !parted(s, from, sq(rr, cc))) return true;
  }
  return false;
}

// Envelopment: is the piece at q between two Carthaginian enemies, on opposite sides of it (row, column or diagonal)?
const CAR_TYPES = new Set([T.EL, T.NU, T.AF, T.SL, T.GA, T.C]);
function surrounded(s, q, rules) {
  const p = s.b[q]; if (!rules.envelop || !p || armyOf(rules, 1 - sideOf(p)) !== 'CAR') return false;
  const r = rowOf(q), c = colOf(q), foe = (rr, cc) => { if (!onBoard(rr, cc)) return false; const o = s.b[sq(rr, cc)]; return o && sideOf(o) !== sideOf(p) && CAR_TYPES.has(typeOf(o)); };
  return [[0, 1], [1, 0], [1, 1], [1, -1]].some(([dr, dc]) => foe(r + dr, c + dc) && foe(r - dr, c - dc));
}
// The pair: an Assyrian archer with a shield-bearer in front of him or beside him on his row. Mud and envelopment part them.
function paired(s, q, rules) {
  if (!rules.pair || s.t[q] === TER.MUD || surrounded(s, q, rules)) return false;
  const sd = sideOf(s.b[q]), r = rowOf(q), c = colOf(q);
  return [[sd === 0 ? 1 : -1, 0], [0, 1], [0, -1]].some(([dr, dc]) => { const rr = r + dr, cc = c + dc; return onBoard(rr, cc) && s.b[sq(rr, cc)] === T.SB + SIDE * sd && s.t[sq(rr, cc)] !== TER.MUD; });
}
// Shield wall: a Viking hirdman or bondi with `rules.shieldWall` of either beside it on its row.
const WALLMEN = new Set([T.VH, T.VB]);
function shielded(s, q, rules) {
  const p = s.b[q];
  if (p && typeOf(p) === T.AB) return paired(s, q, rules);
  if (!rules.shieldWall || !p || !WALLMEN.has(typeOf(p)) || armyOf(rules, sideOf(p)) !== 'VIK' || s.t[q] === TER.MUD || surrounded(s, q, rules)) return false;
  const r = rowOf(q), c = colOf(q); let n = 0;
  for (const dc of [-1, 1]) { const cc = c + dc; if (cc >= 0 && cc < W) { const o = s.b[sq(r, cc)]; if (o && sideOf(o) === sideOf(p) && WALLMEN.has(typeOf(o)) && s.t[sq(r, cc)] !== TER.MUD) n++; } }
  return n >= rules.shieldWall;
}
// Testudo: a legionary in a square of four legionaries. The shields close overhead too, so no bow, sling or pilum reaches
// him, not even a volley; a scorpion's bolt does. Packed so tight he throws nothing, and cavalry can ride him down.
function testudo(s, q, rules) {
  const p = s.b[q]; if (!rules.testudo || !p || typeOf(p) !== T.LG || surrounded(s, q, rules)) return false;
  const r = rowOf(q), c = colOf(q), at = (rr, cc) => onBoard(rr, cc) && s.b[sq(rr, cc)] === p && s.t[sq(rr, cc)] !== TER.MUD;
  if (!at(r, c)) return false;
  for (const dr of [-1, 1]) if (at(r + dr, c)) for (const dc of [-1, 1]) if (at(r, c + dc) && at(r + dr, c + dc)) return true;
  return false;
}
// Volley: could a longbowman of `side`, other than the one at `from`, also shoot the man at q (in range, in line, an arrow
// left, no enemy beside him)? Two archers dropping arrows on one man get past the shields.
// Returns his square, or -1. With `volleyXb` crossbowmen count too.
const volleys = (p, rules) => typeOf(p) === T.LB || (rules.volleyXb && typeOf(p) === T.XB);
function volleyOn(s, from, q, side, rules) {
  const r = rowOf(q), c = colOf(q);
  for (const [dr, dc] of DIR8) for (let k = 1; k <= Math.max(rules.lbRange, rules.volleyXb ? rules.xbRange : 0) + rules.hillBonus; k++) {
    const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
    const e = sq(rr, cc), p = s.b[e];
    if (p) { if (sideOf(p) !== side) break; if (e !== from && volleys(p, rules) && k <= rangeOf(s, e, rules) && !engaged(s, e, side)) return e; if (!rules.fireOverFriends) break; }
    if (blocksShot(s.t[e])) break; // he may shoot out of woods, never through them
  }
  return -1;
}
// For the screen: is the man at q in a shield wall that two longbowmen can already shoot into?
function covered(s, q, rules) {
  if (!rules.volley || !shielded(s, q, rules) || blocksShot(s.t[q])) return false;
  const side = 1 - sideOf(s.b[q]), a = volleyOn(s, -1, q, side, rules); return a >= 0 && volleyOn(s, a, q, side, rules) >= 0;
}
// Behind boards: a war wagon. Only a scorpion's bolt gets through.
const boarded = (s, q, rules) => (!!rules.wagonBoards && typeOf(s.b[q]) === T.WW) || typeOf(s.b[q]) === T.RM; // or the ram's roof
// Squares an archer at `from` can shoot: straight line, clear path, no woods or wall on the path or
// target, not a man in a shield wall (unless `boltsPierce` and the shooter is a scorpion, or a `volley`). With `field`, every square the line reaches goes in `out`.
function shotTargets(s, from, side, range, out, rules, field) {
  const r = rowOf(from), c = colOf(from), bolt = rules.boltsPierce && typeOf(s.b[from]) === T.SC, bow = rules.volley && volleys(s.b[from], rules);
  for (const [dr, dc] of DIR8) {
    for (let k = 1; k <= range; k++) {
      const rr = r + dr * k, cc = c + dc * k;
      if (!onBoard(rr, cc)) break;
      const q = sq(rr, cc);
      const p = s.b[q];
      if (s.t[q] >= TER.RAMPART) { // the wall and the shut gate stop the shot here; along the wall it goes on
        const shot = p && sideOf(p) !== side && (bolt || (!boarded(s, q, rules) && !testudo(s, q, rules) && !shielded(s, q, rules))) && (rules.shootCommander !== false || typeOf(p) !== T.C);
        if (shot && (!onWall(s.t[q]) || !outside(from) || secondArcher(s, from, q, side, rules))) out.push(q); else if (!p && field) out.push(q);
        if (dr === 0 && onWall(s.t[from]) && onWall(s.t[q]) && !p) continue;
        break;
      }
      if (blocksShot(s.t[q])) { if (s.t[q] === TER.VILLAGE && bolt && p && sideOf(p) !== side && (rules.shootCommander !== false || typeOf(p) !== T.C)) out.push(q); break; }
      if (p) { if (sideOf(p) !== side) { if ((bolt || (!boarded(s, q, rules) && !testudo(s, q, rules))) && (bolt || !shielded(s, q, rules) || (bow && volleyOn(s, from, q, side, rules) >= 0)) && (rules.shootCommander !== false || typeOf(p) !== T.C)) out.push(q); break; } if (!rules.fireOverFriends) break; }
      else if (field) out.push(q);
    }
  }
}
// How far the piece at f shoots (0 if it doesn't), counting a hill under it.
function rangeOf(s, f, rules) {
  const ty = typeOf(s.b[f]);
  if (rules.quiverFor !== 'HA' && hasQuiver(ty, rules) && loaded(s, f, rules) <= 0) return 0; // an empty quiver
  const base = { [T.LB]: rules.lbRange, [T.FA]: rules.faRange, [T.VA]: rules.vaRange, [T.JM]: rules.jmRange, [T.HA]: rules.haRange, [T.SC]: rules.scRange, [T.SL]: rules.slRange, [T.WW]: rules.wagonRange, [T.XB]: rules.xbRange, [T.AB]: rules.abRange,
    [T.LG]: loaded(s, f, rules) > 0 && !testudo(s, f, rules) ? rules.pilumRange : 0 }[ty] || 0;
  // The hill adds range to bows and pila, not to the scorpion: a bolt-thrower's reach is the machine's.
  return base ? base + ((s.t[f] === TER.HILL || (onWall(s.t[f]) && ty !== T.LG)) && ty !== T.SC ? rules.hillBonus : 0) : 0;
}
// For the screen: the squares the piece at f can shoot into, empty or not.
function fieldOfFire(s, f, rules) { const out = []; const n = rangeOf(s, f, rules); if (n) shotTargets(s, f, sideOf(s.b[f]), n, out, rules, true); return out; }

// Formed foot: a foot piece (not cavalry, not the Commander) with a friendly foot piece beside it on its row.
const isFoot = (p) => p && !CAVALRY.has(typeOf(p)) && typeOf(p) !== T.C && typeOf(p) !== T.EL && typeOf(p) !== T.WW && typeOf(p) !== T.RM;
function formed(s, q, rules) {
  const p = s.b[q]; if (!isFoot(p) || s.t[q] === TER.MUD || surrounded(s, q, rules) || testudo(s, q, rules)) return false;
  const r = rowOf(q), c = colOf(q);
  for (const dc of [-1, 1]) { const cc = c + dc; if (cc >= 0 && cc < W) { const o = s.b[sq(r, cc)]; if (isFoot(o) && sideOf(o) === sideOf(p) && s.t[sq(r, cc)] !== TER.MUD) return true; } }
  return false;
}

// Chained wagons: a war wagon with another of its side beside it on its row or column.
function chained(s, q, rules) {
  const p = s.b[q]; if (!rules.wagonChain || !p || typeOf(p) !== T.WW || surrounded(s, q, rules)) return false;
  const r = rowOf(q), c = colOf(q); return DIR4.some(([dr, dc]) => onBoard(r + dr, c + dc) && s.b[sq(r + dr, c + dc)] === p);
}
// Is there a war wagon of `side` on any of the 8 squares round q?
function byWagon(s, q, side) {
  const r = rowOf(q), c = colOf(q); return DIR8.some(([dr, dc]) => onBoard(r + dr, c + dc) && s.b[sq(r + dr, c + dc)] === T.WW + SIDE * side);
}

// Spear wall: is a Viking hirdman or bondi standing in the shield wall beside square q, for a cavalry piece of `side`?
function spearsBeside(s, q, side, rules) {
  const r = rowOf(q), c = colOf(q);
  for (const [dr, dc] of DIR8) {
    const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
    const e = sq(rr, cc), p = s.b[e];
    if (p && sideOf(p) !== side && shielded(s, e, rules)) return true;
  }
  return false;
}

// Can the man at q take part in advancing the line? Any foot but the scorpion crew; the square ahead must be free.
function canAdvance(s, q, side, rules) {
  const p = s.b[q], cart = p && typeOf(p) === T.WW; if (cart ? !rules.wagonRoll || sideOf(p) !== side : !isFoot(p) || sideOf(p) !== side || typeOf(p) === T.SC) return false;
  const r = rowOf(q) + (side === 0 ? 1 : -1); if (!onBoard(r, colOf(q))) return false;
  const e = sq(r, colOf(q)); if (rules.map === 'siege' && (!wallStep(s, q, e, p) || (side === 1 && s.t[e] === TER.LADDER))) return false; // ladders are climbed one man at a time
  return !s.b[e] && (cart ? wagonMayEnter(s.t[e]) || s.t[e] === TER.GATE : passable(s.t[e], false));
}
// Is this the hill attacker's double turn (rules.hillTempo), its first move still to come?
const doubleTurn = (s) => s.side === 1 && s.tempo === 1 && s.bonus < 0;
// A chariot that rides on takes at `to` and ends at `on`.
// Moves: {k:'m'|'s'|'d'|'x'|'l'|'h', f, to, st (step square after shot, -1 none), tu (1 = Tumen turn)}
// 'l' (advance the line): n men from f, the lowest file, each step one square forward; to is the square ahead of f.
function genMoves(s, rules) {
  const out = [], side = s.side, b = s.b, fwd = side === 0 ? 1 : -1;
  const isEnemy = (p) => p && sideOf(p) !== side;
  const siege = rules.map === 'siege';
  const pas = (q, cav) => s.t[q] === TER.GATE ? side === 0 || !!isEnemy(b[q]) : passable(s.t[q], cav);
  const bonus = s.bonus >= 0;
  const army = armyOf(rules, side);
  const second = bonus && s.any; // the second half of a double turn
  const moved = (q) => q >= s.bonus && q < s.bonus + s.bonusN;
  const tumenReady = army === 'MON' && !bonus && s.tumenCd[side] <= 0 && !doubleTurn(s); // never three moves in a turn
  const add = (m, cav) => {
    if (rules.hillStop && m.k === 'm') { // walk the line he takes: the first square of hill is as far as he goes
      const end = m.on >= 0 ? m.on : m.to, a = rowOf(end) - rowOf(m.f), e = colOf(end) - colOf(m.f), len = Math.max(Math.abs(a), Math.abs(e));
      if (len > 1) for (let k = 1, was = s.t[m.f]; k <= len; k++) { const t = s.t[sq(rowOf(m.f) + a / len * k, colOf(m.f) + e / len * k)]; if (t === TER.HILL && was !== TER.HILL && (k < len || b[end])) return; was = t; }
    }
    if (cav && rules.formedFoot && m.k === 'm' && b[m.to] && formed(s, m.to, rules) && !(rules.chBreaks && typeOf(b[m.f]) === T.CH && !(m.on >= 0)) && !(rules.rideWounded && s.w && s.w[m.to] > 0 && (rules.rideWounded === true ? typeOf(b[m.f]) === T.HL || typeOf(b[m.f]) === T.KS : typeOf(b[m.f]) === T[rules.rideWounded]))) return; // formed foot: cavalry can't take it
    if (cav && rules.elephantFear && m.k === 'm' && typeOf(b[m.to]) === T.EL) return; // horses won't close with an elephant
    if (cav && m.k === 'm' && b[m.to] && chained(s, m.to, rules)) return; // nor break a chain of wagons
    out.push(m);
    if (tumenReady && cav) out.push(Object.assign({}, m, { tu: 1 }));
  };
  for (let f = 0; f < SQ; f++) {
    const p = b[f];
    if (!p || sideOf(p) !== side) continue;
    const ty = typeOf(p), cav = CAVALRY.has(ty);
    if (second ? moved(f) : bonus && (!cav || f === s.bonus)) continue;
    const r = rowOf(f), c = colOf(f);
    const canLand = (q, from = f) => (!siege || wallStep(s, from, q, p)) && (ty === T.WW ? wagonMayEnter(s.t[q]) || s.t[q] === TER.GATE : pas(q, cav) && !(ty === T.C && s.t[q] === TER.VILLAGE)); // a Commander shut in a village could sit out a battle against horsemen
    if (ty === T.C || ty === T.MA || ty === T.RT || ty === T.VH || ty === T.LG || ty === T.AF) {
      for (const [dr, dc] of DIR8) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if ((!b[q] || isEnemy(b[q])) && canLand(q)) add({ k: 'm', f, to: q }, cav);
      }
      if (ty === T.LG) {
        // The pilum: thrown once a game, up to 2, even with an enemy beside it (it was thrown just before contact).
        if (loaded(s, f, rules) > 0) { const tg = []; shotTargets(s, f, side, rangeOf(s, f, rules), tg, rules); for (const q of tg) add({ k: 's', f, to: q, st: -1 }, false); }
        // Line relief: change places with a legionary or auxiliary beside it on a row or column.
        for (const [dr, dc] of DIR4) { const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
          const q = sq(rr, cc), o = b[q]; if (o && sideOf(o) === side && (typeOf(o) === T.LG || typeOf(o) === T.AX) && !(second && moved(q))) add({ k: 'x', f, to: q }, false); }
      }
    } else if (ty === T.LB || ty === T.FA || ty === T.VA || ty === T.SC || ty === T.SL || ty === T.WW || ty === T.XB || ty === T.AB) {
      for (const [dr, dc] of DIR4) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if (!b[q] && canLand(q)) add({ k: 'm', f, to: q }, false);
      }
      if (!engaged(s, f, side) || (rules.pairHolds && ty === T.AB && shielded(s, f, rules))) {
        const tg = []; shotTargets(s, f, side, rangeOf(s, f, rules), tg, rules);
        for (const q of tg) add({ k: 's', f, to: q, st: -1 }, false);
      }
    } else if ((ty === T.HL) || (ty === T.HK && !rules.hkLine) || (ty === T.EQ && !rules.eqLine)) {
      if (ty === T.HL && rules.lancer === 'ride') {
        for (const [dr, dc] of DIR8) for (let k = 1; k <= 2; k++) {
          const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
          const q = sq(rr, cc); if (b[q] || !pas(q, true)) break;
          add({ k: 'm', f, to: q }, cav);
          if (halts(s.t[q])) break;
        }
      } else for (const [dr, dc] of KNIGHT) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc); if ((!b[q] || isEnemy(b[q])) && canLand(q)) add({ k: 'm', f, to: q }, cav);
      }
      if (ty === T.HL) { // charge: straight line, must capture at the end
        for (const [dr, dc] of DIR8) for (let k = 1; k <= rules.lancerCharge; k++) {
          const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
          const q = sq(rr, cc);
          if (!pas(q, true)) break;
          if (b[q]) { if (isEnemy(b[q]) && (k > 1 || rules.lancerNear)) add({ k: 'm', f, to: q }, cav); break; }
          if (halts(s.t[q])) break;
        }
      }
    } else if (ty === T.KS || ty === T.HA || ty === T.JM || ty === T.HK || ty === T.EQ) {
      const lim = ty === T.HK ? rules.hkLine : ty === T.EQ ? rules.eqLine : ty === T.KS ? rules.ksRide : ty === T.JM ? 2 : 3;
      for (const [dr, dc] of rules.cavCross && (ty === T.HK || ty === T.EQ) ? DIR4 : DIR8) for (let k = 1; k <= lim; k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc);
        if (!pas(q, true)) break;
        if (b[q]) { if (ty !== T.HA && isEnemy(b[q])) add({ k: 'm', f, to: q }, cav); break; }
        add({ k: 'm', f, to: q }, cav);
        if (halts(s.t[q])) break; // cavalry stop on entering woods
      }
      if (ty === T.JM && !engaged(s, f, side)) { // the long yumi: shoot, no step
        const tg = []; shotTargets(s, f, side, rangeOf(s, f, rules), tg, rules);
        for (const q of tg) add({ k: 's', f, to: q, st: -1 }, cav);
      }
      if (ty === T.HA && !engaged(s, f, side) && (!hasQuiver(ty, rules) || loaded(s, f, rules) > 0)) {
        const tg = []; shotTargets(s, f, side, rangeOf(s, f, rules), tg, rules);
        for (const q of tg) {
          add({ k: 's', f, to: q, st: -1 }, cav);
          if (rules.haStepAfterShot) for (const [dr, dc] of DIR8) {
            const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
            const st = sq(rr, cc);
            if (!b[st] && pas(st, true)) add({ k: 's', f, to: q, st }, cav);
          }
        }
      }
    } else if (ty === T.EL) { // elephants: 1 or 2 along a row or column, taking at the end; no marsh, pit or ditch; they stop in woods
      for (const [dr, dc] of DIR4) for (let k = 1; k <= Math.max(2, rules.elCharge || 2); k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc); if (!pas(q, true)) break;
        if (b[q]) { if (isEnemy(b[q])) add({ k: 'm', f, to: q }, false); break; }
        if (k <= 2) add({ k: 'm', f, to: q }, false);
        if (halts(s.t[q])) break;
      }
    } else if (ty === T.NU || ty === T.HH) { // Numidians, Hussite horse: ride up to 3 in a straight line to empty squares, or take a piece right beside them
      for (const [dr, dc] of DIR8) for (let k = 1; k <= (ty === T.NU ? rules.nuRide : 3); k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc); if (!pas(q, true)) break;
        if (b[q]) { if (k === 1 && isEnemy(b[q])) add({ k: 'm', f, to: q }, cav); break; }
        add({ k: 'm', f, to: q }, cav);
        if (halts(s.t[q])) break;
      }
    } else if (ty === T.SB) { // shield-bearers: 1 any way, taking or not
      for (const [dr, dc] of rules.sbAll ? DIR8 : DIR4) { const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue; const q = sq(rr, cc); if ((!b[q] || isEnemy(b[q])) && canLand(q)) add({ k: 'm', f, to: q }, false); }
    } else if (ty === T.HO || ty === T.CH) { // Assyrian horse and chariots: along a row or column, taking at the end; the chariot may ride on
      const may = (q) => pas(q, true) && (ty === T.HO || s.t[q] === TER.GATE || chariotMayEnter(s.t[q]));
      for (const [dr, dc] of DIR4) for (let k = 1; k <= (ty === T.CH ? rules.chLine : 2); k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc); if (!may(q)) break;
        if (b[q]) { if (!isEnemy(b[q])) break;
          add({ k: 'm', f, to: q }, cav);
          const r2 = rr + dr, c2 = cc + dc; if (ty === T.CH && rules.rideOn && onBoard(r2, c2) && !b[sq(r2, c2)] && may(sq(r2, c2))) add({ k: 'm', f, to: q, on: sq(r2, c2) }, cav);
          break; }
        add({ k: 'm', f, to: q }, cav);
        if (halts(s.t[q])) break;
      }
    } else if (ty === T.VC) { // champions: up to 2 in a straight line on foot, taking at the end
      for (const [dr, dc] of DIR8) for (let k = 1; k <= 2; k++) {
        const rr = r + dr * k, cc = c + dc * k; if (!onBoard(rr, cc)) break;
        const q = sq(rr, cc); if (!canLand(q, sq(rr - dr, cc - dc))) break;
        if (b[q]) { if (isEnemy(b[q])) add({ k: 'm', f, to: q }, false); break; }
        add({ k: 'm', f, to: q }, false);
        if (s.t[q] >= TER.RAMPART) break; // onto the wall is far enough
      }
    } else if (ty === T.RM) { // the ram: with a man beside it, 1 forward or sideways, or a blow at the gate
      if (crewed(s, f)) {
        for (const [dr, dc] of isTower(s, f) ? [[fwd, 0]] : [[fwd, 0], [0, 1], [0, -1]]) { const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc) || rr < 4) continue; const q = sq(rr, cc); if (!b[q] && s.t[q] !== TER.BRIDGE && passable(s.t[q], false)) add({ k: 'm', f, to: q }, false); }
        if (isGun(s, f)) { // the great gun: straight ahead at the wall, nobody in between; not the gate, nor a wall tower
          if (s.a[f] === 2 && s.powder > 0) for (let k = 1; k <= rules.gunRange && r - k >= 3; k++) { const q = sq(r - k, c); if (r - k === 3) { if (s.t[q] === TER.RAMPART || s.t[q] === TER.LADDER) add({ k: 'w', act: 'fire', f, to: q }, false); } else if (b[q] || s.t[q] === TER.BRIDGE) break; }
        } else if (isTower(s, f)) { if (r === 4 && onWall(s.t[sq(3, c)])) add({ k: 'w', act: 'land', f, to: sq(3, c) }, false); }
        else if (r === 4 && s.t[sq(3, c)] === TER.GATE) add({ k: 'w', act: 'blow', f, to: sq(3, c) }, false);
      }
    } else if (ty === T.BM || ty === T.LI || ty === T.GN || ty === T.VB || ty === T.AX || ty === T.GA || ty === T.FL || ty === T.AL) {
      const rr = r + fwd;
      if ((ty === T.BM && rules.bmMove === 'line') || ty === T.AX || (ty === T.FL && rules.flLine) || (ty === T.GA && rules.gaLine) || (rules.levyLine && (ty === T.LI || ty === T.GN || ty === T.VB || ty === T.AL))) {
        for (const [dr, dc] of DIR4) { const r2 = r + dr, c2 = c + dc; if (onBoard(r2, c2) && !b[sq(r2, c2)] && canLand(sq(r2, c2))) add({ k: 'm', f, to: sq(r2, c2) }, false); }
      } else if (onBoard(rr, c) && !b[sq(rr, c)] && canLand(sq(rr, c))) add({ k: 'm', f, to: sq(rr, c) }, false);
      for (const dc of rules.levyFront ? [-1, 0, 1] : [-1, 1]) if (onBoard(rr, c + dc) && isEnemy(b[sq(rr, c + dc)]) && (!siege || canLand(sq(rr, c + dc)))) add({ k: 'm', f, to: sq(rr, c + dc) }, false);
      // The strike from the wagons: he takes an enemy next to him and stays where he is.
      if (ty === T.FL && rules.wagonStrike && byWagon(s, f, side)) for (const [dr, dc] of DIR8) if (onBoard(r + dr, c + dc) && isEnemy(b[sq(r + dr, c + dc)]) && !(siege && parted(s, f, sq(r + dr, c + dc)))) add({ k: 'h', f, to: sq(r + dr, c + dc) }, false);
    }
  }
  // The siege's own turns: raise a ladder from the foot of the wall, push one off, drop stones on whoever stands below.
  if (siege && (!bonus || second)) for (let c = 0; c < W; c++) {
    const up = sq(3, c), at = sq(4, c), foot = (q) => b[q] && sideOf(b[q]) === side && isFoot(b[q]) && typeOf(b[q]) !== T.SC && !(second && moved(q));
    if (side === 1) { if (s.ladders > 0 && s.t[up] === TER.RAMPART && s.t[at] !== TER.BRIDGE && foot(at)) out.push({ k: 'w', act: 'raise', f: at, to: up }); continue; }
    if (!onWall(s.t[up]) || !foot(up)) continue;
    if (s.t[up] === TER.LADDER && !(rules.ladderHeld && b[at] && sideOf(b[at]) === 1 && isFoot(b[at]))) out.push({ k: 'w', act: 'push', f: up, to: up });
    if (s.stones > 0 && isEnemy(b[at]) && typeOf(b[at]) !== T.C && s.t[at] !== TER.BRIDGE) out.push({ k: 's', drop: 1, f: up, to: at, st: -1 });
  }
  if (rules.advance >= 2 && (!bonus || second)) for (let f = 0; f < SQ; f++) {
    for (let n = 1; n <= rules.advance && colOf(f) + n <= W && canAdvance(s, f + n - 1, side, rules) && (typeOf(b[f]) === T.WW) === (typeOf(b[f + n - 1]) === T.WW) && !(second && moved(f + n - 1)); n++) {
      if (n >= 2) out.push({ k: 'l', f, to: sq(rowOf(f) + fwd, colOf(f)), n });
    }
  }
  if (s.hid && rules.ambush.side === side && !bonus) out.push({ k: 'w', act: 'spring', f: -1, to: s.hid[0][0] });
  // England digs pits next to a longbowman; the samurai build a wall in their own half next to their foot.
  if ((army === 'ENG' || army === 'JPN') && (!bonus || second) && s.digs[side] > 0) {
    const seen = new Set(), by = army === 'ENG' ? [T.LB] : [T.RT, T.FA, T.GN];
    const ownHalf = (r) => siege && side === 0 ? r <= 2 : (side === 0 ? r <= 4 : r >= 5);
    for (let f = 0; f < SQ; f++) {
      if (!b[f] || sideOf(b[f]) !== side || !by.includes(typeOf(b[f]))) continue;
      const r = rowOf(f), c = colOf(f);
      for (const [dr, dc] of DIR8) {
        const rr = r + dr, cc = c + dc; if (!onBoard(rr, cc)) continue;
        const q = sq(rr, cc);
        if (army === 'JPN' && !ownHalf(rr)) continue;
        if (!b[q] && s.t[q] === TER.NONE && !seen.has(q) && !(siege && rr === 3)) { seen.add(q); out.push({ k: 'd', f: -1, to: q }); }
      }
    }
  }
  return out;
}

// A blow from below at an unhurt man on a hill.
// Returns a new state. Handles Tumen (same side moves again), captures, rout and game end.
function play(s, m, rules) {
  const n = cloneState(s), side = s.side;
  let captured = 0, held = false;
  const spared = (q) => { if (n.w[q] >= 0) return false; n.w[q] = 0; n.saved = q; return true; }; // a veteran's mark goes in his place
  if (m.k === 'x') { // line relief: two pieces change places, each with its own marks
    const f = m.f, q = m.to;
    [n.b[f], n.b[q]] = [n.b[q], n.b[f]]; [n.a[f], n.a[q]] = [n.a[q], n.a[f]]; [n.w[f], n.w[q]] = [n.w[q], n.w[f]];
  } else if (m.k === 'l') {
    for (let i = 0; i < m.n; i++) { const f = m.f + i, q = m.to + i; n.b[q] = n.b[f]; n.b[f] = 0; n.a[q] = n.a[f]; n.a[f] = 0; n.w[q] = n.w[f]; n.w[f] = 0; }
    for (let i = 0; i < m.n; i++) { const q = m.to + i; if (hasQuiver(typeOf(n.b[q]), rules) && refillSquare(n, q, side, rules)) { if (!rules.stock) n.a[q] = rules.quiver; else if (!i) spend(n, side, rules.cartGives, rules); } }
  } else if (m.k === 'd') { n.t[m.to] = armyOf(rules, side) === 'JPN' ? TER.WALL : TER.PIT; n.digs[side]--; }
  else if (m.k === 'w') {
    if (m.act === 'spring') { // out they come; where someone stands on a man's square, he comes out beside it, or waits if there is no room
      const left = [], came = []; n.quiet = 0;
      for (const [q0, ty, vet] of s.hid) { const near = [q0].concat(DIR8.filter(([dr, dc]) => onBoard(rowOf(q0) + dr, colOf(q0) + dc)).map(([dr, dc]) => sq(rowOf(q0) + dr, colOf(q0) + dc)));
        const q = near.find((x) => !n.b[x] && passable(n.t[x], CAVALRY.has(ty)) && !s.hid.some(([h]) => h === x && x !== q0)); if (q === undefined) { left.push([q0, ty, vet]); continue; }
        n.b[q] = ty + SIDE * side; n.w[q] = vet ? -1 : 0; n.a[q] = ty === T.LG ? 1 : hasQuiver(ty, rules) ? rules.quiver : 0; came.push(q); }
      n.hid = left.length ? left : null; n.came = came.length ? came : null;
    } else if (m.act === 'raise') { n.t[m.to] = TER.LADDER; n.ladders--; } else if (m.act === 'push') n.t[m.to] = TER.RAMPART;
    else if (m.act === 'land') { n.t[m.f] = TER.BRIDGE; n.b[m.f] = 0; n.w[m.f] = 0; n.a[m.f] = 0; } // the tower stays where it stands; foot go up through it
    else if (m.act === 'fire') { // another move has to come between two shots; the wall comes down at the last hit, and a man on it is hurt in the fall
      const hits = (s.crack && s.crack[0] === m.to ? s.crack[1] : 0) + 1; n.powder--; n.a[m.f] = 3; n.crack = hits < rules.gunHits ? [m.to, hits] : null;
      if (hits >= rules.gunHits) { n.t[m.to] = TER.NONE; if (n.b[m.to] && !spared(m.to)) n.w[m.to] = 1; }
    } else if (--n.gate <= 0) { n.t[m.to] = TER.NONE; n.b[m.f] = 0; n.w[m.f] = 0; } // the gate falls, and the ram has done its work: off the board, out of the gateway
  }
  else if (m.k === 'h') { if (!spared(m.to)) { captured = n.b[m.to]; n.b[m.to] = 0; n.a[m.to] = 0; n.w[m.to] = 0; } }
  else if (m.k === 's') {
    if (spared(m.to)) ;
    else if (typeOf(n.b[m.to]) === T.RM && n.w[m.to] < rules.ramHits - 1) { n.w[m.to]++; n.wounded = 1; }
    else if (rules.wounds && !n.w[m.to]) { n.w[m.to] = 1; n.wounded = 1; } // a first shot wounds
    else { captured = n.b[m.to]; n.b[m.to] = 0; n.a[m.to] = 0; n.w[m.to] = 0; }
    if (m.drop) n.stones--;
    if (!m.drop && (hasQuiver(typeOf(n.b[m.f]), rules) || typeOf(n.b[m.f]) === T.LG)) { if (rules.stock) spend(n, side, -beads(typeOf(n.b[m.f]), rules), rules); else n.a[m.f]--; }
    if (m.st >= 0) { n.b[m.st] = n.b[m.f]; n.b[m.f] = 0; n.a[m.st] = n.a[m.f]; n.a[m.f] = 0; n.w[m.st] = n.w[m.f]; n.w[m.f] = 0; }
  } else if (n.b[m.to] && spared(m.to)) ; // the blow is turned, and the attacker goes back to where he came from
  else {
    captured = n.b[m.to]; n.b[m.to] = n.b[m.f]; n.b[m.f] = 0; n.a[m.to] = n.a[m.f]; n.a[m.f] = 0; n.w[m.to] = n.w[m.f]; n.w[m.f] = 0;
    if (hasQuiver(typeOf(n.b[m.to]), rules) && refillSquare(n, m.to, side, rules)) { if (rules.stock) spend(n, side, rules.cartGives, rules); else n.a[m.to] = rules.quiver; }
    if (m.on >= 0) { n.b[m.on] = n.b[m.to]; n.b[m.to] = 0; n.a[m.on] = n.a[m.to]; n.a[m.to] = 0; n.w[m.on] = n.w[m.to]; n.w[m.to] = 0; } // the chariot rides on
    if (side === 1 && rules.map === 'siege') { if (n.t[m.to] === TER.LADDER && outside(m.f) && n.t[m.f] !== TER.BRIDGE) { if (!rules.climbFresh && !spared(m.to)) n.w[m.to] = 1; } else if (n.t[m.to] === TER.GATE) { n.t[m.to] = TER.NONE; n.gate = 0; } } // up a ladder he arrives wounded; in the gateway he throws it open
  }
  if (side === 1 && s.powder > 0 && m.act !== 'fire') for (let q = 40; q < SQ; q++) if (n.a[q] === 3 && typeOf(n.b[q]) === T.RM) n.a[q] = 2;
  const parried = held || n.saved >= 0 && m.k !== 's' && n.saved === m.to && n.b[m.f] !== 0;
  n.quiet = captured || n.wounded || n.saved >= 0 || m.k === 'w' ? 0 : n.quiet + 1;
  if (captured && typeOf(captured) === T.C) { n.winner = side; n.reason = 'commander'; n.side = 1 - side; return n; }
  // Set bills: the mover is struck down where it ends, if that is beside the counter foot.
  let struck = 0;
  if ((rules.counter || rules.spearWall) && m.k !== 'd') {
    const end = parried ? -1 : m.k === 's' ? m.st : m.on >= 0 ? m.on : m.to;
    const mover = end >= 0 ? n.b[end] : 0;
    const bills = rules.counter && (captured ? true : rules.counterOn === 'any') && billsBeside(n, end, side, rules);
    const spears = rules.spearWall && captured && spearsBeside(n, end, side, rules);
    if (mover && CAVALRY.has(typeOf(mover)) && (bills || spears) && !spared(end)) {
      struck = mover; n.b[end] = 0; n.a[end] = 0; n.w[end] = 0; n.quiet = 0;
    }
  }
  n.struck = struck;
  // A wounded elephant panics: straight back toward its own edge, trampling anyone it meets. It stops short of a
  // Commander, another elephant, the edge and ground it can't enter.
  if (n.wounded && rules.elephantPanic && typeOf(n.b[m.to]) === T.EL) {
    const own = sideOf(n.b[m.to]), step = own === 0 ? -1 : 1, c = colOf(m.to); let at = m.to; const trampled = [];
    for (let k = 0; k < rules.elephantPanic; k++) {
      const rr = rowOf(at) + step; if (!onBoard(rr, c)) break;
      const q = sq(rr, c), o = n.b[q];
      if (!passable(n.t[q], true) || (o && (typeOf(o) === T.C || typeOf(o) === T.EL)) || (o && spared(q))) break;
      if (o) trampled.push(o);
      n.b[q] = n.b[at]; n.b[at] = 0; n.a[q] = 0; n.w[q] = 1; n.w[at] = 0; at = q;
    }
    if (at !== m.to) n.panic = { f: m.to, to: at, trampled };
    if (trampled.length) for (const sd of [own, 1 - own]) if (strength(n, sd, rules) <= n.start[sd] * (1 - rules.routAt)) { n.winner = 1 - sd; n.reason = 'rout'; n.side = 1 - side; return n; }
  }
  if (captured) {
    const foe = 1 - side;
    if (strength(n, foe, rules) <= n.start[foe] * (1 - rules.routAt)) { n.winner = side; n.reason = 'rout'; n.side = 1 - side; return n; }
  }
  if (struck && strength(n, side, rules) <= n.start[side] * (1 - rules.routAt)) { n.winner = 1 - side; n.reason = 'rout'; n.side = 1 - side; return n; }
  const ended = parried ? m.f : m.k === 's' && m.st >= 0 ? m.st : (m.k === 's' || m.k === 'h' || m.k === 'w' ? m.f : m.on >= 0 ? m.on : m.to);
  if (side === 1 && s.tempo > 0 && s.bonus < 0) {
    const twice = doubleTurn(s);
    n.tempo = twice ? rules.hillTempo : s.tempo - 1;
    if (twice) {
      n.bonus = ended; n.bonusN = m.k === 'l' ? m.n : 1; n.any = 1;
      if (armyOf(rules, side) === 'MON' && n.tumenCd[side] > 0) n.tumenCd[side]--;
      return n; // same side moves again
    }
  }
  if (m.tu) {
    n.bonus = ended; n.bonusN = 1; n.any = 0;
    n.tumenCd[side] = rules.tumenEvery;
    return n; // same side moves again
  }
  if (s.bonus >= 0) n.bonus = -1;
  if (armyOf(rules, side) === 'MON' && s.bonus < 0 && n.tumenCd[side] > 0) n.tumenCd[side]--;
  n.side = 1 - side;
  n.ply++;
  if (rules.map === 'siege' && (n.ply >= rules.holdPlies || n.quiet >= 100)) { // relief comes: who has more inside?
    const v = insideValue(n); if (v[1] > v[0]) { n.winner = 1; n.reason = 'taken'; } else { n.winner = 0; n.reason = 'held'; }
  }
  else if (rules.map === 'hill' && (n.ply >= rules.holdPlies || n.quiet >= 100)) {
    const hv = hillValue(n); // time is up: who has the hill? Level (or empty) goes to the holder
    if (rules.hillWin === 'value' && hv[1] > hv[0]) { n.winner = 1; n.reason = 'taken'; } else { n.winner = 0; n.reason = 'held'; }
  }
  else if (n.ply >= rules.maxPlies || n.quiet >= 100) { n.winner = 2; n.reason = n.quiet >= 100 ? 'quiet' : 'cap'; }
  return reinforceTurn(n, rules);
}

module.exports = { markVets, passable, loaded, strength, seenBy, V02, V03, V04, W, SQ, T, NAME, VALUE, CAVALRY, TER, DEFAULT_RULES, sq, rowOf, colOf, typeOf, sideOf, armyValue, reinforceTurn, waiting, newState, genMoves, play, refillSquare, hasQuiver, hillValue, doubleTurn, armyOf, SIDE, shielded, testudo, covered, rangeOf, fieldOfFire, chained, onWall, outside, insideValue, crewed, isTower, isGun, byWagon, boarded, formed, surrounded };

// Alpha-beta bot for both armies. Same search for both sides, so a win-rate gap is the rules, not the bot.
'use strict';
const R = require('../src/war.js');
const MIND = require('../src/mind.js');
const ORDERS = require('../src/orders.js');
const { T, VALUE, typeOf, sideOf, rowOf, colOf, SQ } = R;

function mulberry32(a) {
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function pass(s) {
  const n = Object.assign({}, s, { a: s.a.slice(), w: s.w ? s.w.slice() : s.w, b: s.b.slice(), t: s.t.slice(), digs: s.digs.slice(), tumenCd: s.tumenCd.slice() });
  n.bonus = -1; n.side = 1 - s.side; n.ply++; n.came = null;
  return n;
}
function moves(s, rules) {
  const ms = R.genMoves(s, rules);
  return ms;
}

// Who looks twice at his Commander's life (round 141): whoever holds a hill, and both sides in the open. Not measured for the men climbing a hill, nor in a siege.
const GUARD = (s, rules) => rules.map === 'hill' ? s.side === 0 : rules.map !== 'siege';
const WIN = 100000, UPHILL = 60;
// Evaluation from England's side, in hundredths of a point of army value.
function evaluate(s, rules) {
  let e = 0;
  const cmd = [-1, -1];
  for (let q = 0; q < SQ; q++) { const p = s.b[q]; if (p && typeOf(p) === T.C) cmd[sideOf(p)] = q; }
  let v0 = 0, v1 = 0;
  for (let q = 0; q < SQ; q++) {
    const p = s.b[q]; if (!p) continue;
    const ty = typeOf(p), sd = sideOf(p), sign = sd === 0 ? 1 : -1;
    const val = VALUE[ty] * 100;
    if (sd === 0) v0 += val; else v1 += val;
    let pos = 0;
    const r = rowOf(q), c = colOf(q), adv = sd === 0 ? r : 9 - r;
    if (ty === T.BM || ty === T.LI || ty === T.GN || ty === T.VB || ty === T.AX || ty === T.GA || ty === T.FL || ty === T.WW || ty === T.AL) pos += adv * 4;
    if (ty !== T.C) pos += (4.5 - Math.abs(4.5 - c)) * 2; // mild pull to the centre files
    // pressure on the enemy commander
    const ec = cmd[1 - sd];
    if (ec >= 0 && ty !== T.C) { const d = Math.max(Math.abs(rowOf(ec) - r), Math.abs(colOf(ec) - c)); pos += Math.max(0, 6 - d) * 3; }
    e += sign * pos;
  }
  if (s.hid) { const v = 100 * (R.strength(s, rules.ambush.side, rules) - R.armyValue(s.b, rules.ambush.side)); if (rules.ambush.side) v1 += v; else v0 += v; }
  if (s.res) { v0 += 100 * R.waiting(s, 0); v1 += 100 * R.waiting(s, 1); } // men still to come count, or a capture that brings them on would look like a loss
  // value relative to the rout line: losing value hurts more as you approach the break point
  const left0 = v0 / (s.start[0] * 100), left1 = v1 / (s.start[1] * 100);
  e += (v0 - v1) + 300 * (left0 - left1);
  e += 15 * (s.digs[0] - s.digs[1]); // pits or walls still to use
  // Wounds: a wounded piece dies to the next shot, so it is worth less (40% off its value).
  if (rules.wounds && s.w) for (let q = 0; q < SQ; q++) if (s.w[q] && s.b[q]) e -= (sideOf(s.b[q]) === 0 ? 1 : -1) * VALUE[typeOf(s.b[q])] * (s.w[q] > 0 ? 40 : -40); // and a veteran's mark is a wound the other way
  // Shield wall: a Viking hirdman or bondi that can't be shot is worth keeping in line.
  if ((rules.armies || []).includes('VIK') && rules.shieldWall) for (let q = 0; q < SQ; q++) if (R.shielded(s, q, rules)) e += (sideOf(s.b[q]) === 0 ? 1 : -1) * (rules.wallBot === undefined ? 40 : rules.wallBot);
  if (rules.pair && (rules.armies || []).includes('ASY')) for (let q = 0; q < SQ; q++) if (typeOf(s.b[q]) === T.AB && R.shielded(s, q, rules)) e += (sideOf(s.b[q]) === 0 ? 1 : -1) * 40; // and so is a pair
  // The testudo: four legionaries in a square, worth keeping while the enemy has archers, and three times as much going up a hill (round 136).
  if (rules.testudo && ((rules.armies || []).includes('ROM') || rules.mixed)) for (let q = 0; q < SQ; q++) if (R.testudo(s, q, rules)) e += (sideOf(s.b[q]) === 0 ? 1 : -1) * (rules.testudoBot !== undefined ? rules.testudoBot : rules.map === 'hill' && sideOf(s.b[q]) === 1 ? UPHILL : 20);
  // The wagon fort: wagons are worth keeping chained, and flailmen beside them.
  if ((rules.armies || []).includes('HUS')) for (let q = 0; q < SQ; q++) {
    const p = s.b[q]; if (!p) continue; const ty = typeOf(p), sg = sideOf(p) === 0 ? 1 : -1;
    if (ty === T.WW && R.chained(s, q, rules)) e += sg * (rules.fortBot === undefined ? 40 : rules.fortBot);
    else if (ty === T.FL && rules.wagonStrike && R.byWagon(s, q, sideOf(p))) e += sg * (rules.fortBot === undefined ? 40 : rules.fortBot) * .5;
  }
  // Houses: a man in one can't be shot or ridden down, and an archer there commands the ground round it.
  const carts = [];
  if (rules.map === 'village') for (let q = 0; q < SQ; q++) { if (s.t[q] === R.TER.CART) carts.push(q); else if (s.t[q] === R.TER.VILLAGE && s.b[q]) e += (sideOf(s.b[q]) === 0 ? 1 : -1) * (R.rangeOf(s, q, rules) > 0 ? 50 : 30); }
  // Quivers: an empty archer is worth less, and wants to ride back toward its Commander, or a supply cart, to refill.
  // The armoury: each bead is worth the same, the last few more; with none left every shooter is only a man who can't fight.
  if (rules.stock) {
    const men = [0, 0]; for (let q = 0; q < R.SQ; q++) if (s.b[q] && R.hasQuiver(typeOf(s.b[q]), rules)) men[sideOf(s.b[q])]++;
    for (const sd of [0, 1]) { const n = s.sup[sd]; e += (sd === 0 ? 1 : -1) * ((men[sd] ? 12 * n + 8 * Math.min(4, n) : 3 * n) - (n ? 0 : 60 * men[sd])); }
  } else if (rules.quiver > 0) for (let q = 0; q < R.SQ; q++) {
    const p = s.b[q]; if (!p || !R.hasQuiver(typeOf(p), rules)) continue;
    const sd = sideOf(p), sign = sd === 0 ? 1 : -1;
    e += sign * 12 * s.a[q];
    if (typeOf(p) === T.SC && rules.scRefill === false) { e -= sign * (3 - Math.min(3, s.a[q])) * 45; continue; } // each bolt gone for good: an empty scorpion is worth little
    if (s.a[q] === 0 && cmd[sd] >= 0) { const far = (x) => Math.max(Math.abs(rowOf(q) - rowOf(x)), Math.abs(colOf(q) - colOf(x))); let d = far(cmd[sd]); for (const x of carts) d = Math.min(d, far(x)); e -= sign * (60 + 10 * d); }
  }
  // Hunt the Commander: the side ahead pushes the enemy Commander to the edge and closes in with every piece.
  for (const sd of [0, 1]) {
    const mine = sd === 0 ? v0 : v1, theirs = sd === 0 ? v1 : v0, ec = cmd[1 - sd];
    if (ec < 0 || mine < theirs + 300) continue;
    const er = rowOf(ec), ecc = colOf(ec);
    const edge = Math.max(Math.abs(4.5 - er), Math.abs(4.5 - ecc));   // 0.5 centre .. 4.5 edge
    let close = 0, ring = 0;
    for (let q = 0; q < SQ; q++) {
      const p = s.b[q]; if (!p || sideOf(p) !== sd || typeOf(p) === T.C) continue;
      const d = Math.max(Math.abs(rowOf(q) - er), Math.abs(colOf(q) - ecc));
      close += 10 - d; if (d <= 2) ring++;
    }
    const lead = Math.min(3, (mine - theirs) / 300);
    e += (sd === 0 ? 1 : -1) * lead * (25 * edge + 4 * close + 30 * ring);
  }
  // Hold the hill: side 1 must attack before the clock runs out. Its pieces are pulled toward the
  // hill, harder as the plies pass, and each loss the holder takes counts double toward the rout.
  if (rules.map === 'hill' && rules.hillCommit === 0) { // the old pull, kept only to compare against
    const u = Math.min(1, s.ply / (rules.holdPlies || 120));
    for (let q = 0; q < SQ; q++) {
      const p = s.b[q]; if (!p || sideOf(p) !== 1 || typeOf(p) === T.C) continue;
      const r = rowOf(q), c = colOf(q);
      const d = Math.max(Math.max(0, r - 2), c < 2 ? 2 - c : c > 7 ? c - 7 : 0); // squares from the hill (rows 1-2 on the board, files c-h)
      e -= (9 - d) * (10 + 20 * u);
    }
    e -= 300 * (1 - left0);
  } else if (rules.map === 'hill') e -= 300 * (1 - left0);
  // The hill counts at the end (hillWin 'value'): army value on it is worth more as the clock runs.
  if (rules.map === 'hill' && rules.hillWin === 'value') {
    const hv = R.hillValue(s), u = Math.min(1, s.ply / rules.holdPlies);
    e += Math.max(-8, Math.min(8, hv[0] - hv[1])) * (8 + 40 * u * u); // a stronger pull made the holder lose more (round 44)
  }
  if (rules.map === 'siege') e += siegeEval(s, rules, left0);
  return e;
}

// ---------- the siege ----------
const GATE_SQ = 34;
// From the town's side. The works count for what they are worth to whoever has them; men inside count more as relief draws near.
function siegeEval(s, rules, left0) {
  let e = 60 * s.gate - 15 * s.ladders + 8 * s.stones - 300 * (1 - left0);
  for (let c = 0; c < 10; c++) { const q = 30 + c, p = s.b[q];
    if (s.t[q] === R.TER.LADDER) e -= p && sideOf(p) === 0 ? 15 : 50;
    if (R.onWall(s.t[q]) && p && sideOf(p) === 0) e += R.rangeOf(s, q, rules) > 0 ? 45 : 25; }
  for (let q = 40; q < SQ; q++) if (s.b[q] === T.RM + 32) e -= 50 * (rules.ramHits - s.w[q]); else if (s.t[q] === R.TER.BRIDGE) e -= s.b[q] && sideOf(s.b[q]) === 0 ? 100 : 170;
  if (rules.siegeGun) { if (s.crack) e -= 60 * s.crack[1]; for (let c = 0; c < 10; c++) if (c !== 4 && s.t[30 + c] === R.TER.NONE) e -= 180; } // a breach is worth what the broken gate is
  const v = R.insideValue(s), u = Math.min(1, s.ply / rules.holdPlies);
  return e - Math.min(12, v[1]) * (15 + 40 * u * u) + Math.max(-8, Math.min(8, v[0] - v[1])) * 30 * u * u;
}
// How far a man outside has to go: to the nearest ladder or the broken gate, or to the foot of the wall if there is neither.
function siegeDist(s, q, horse) {
  const r = rowOf(q), c = colOf(q); if (r <= 3) return 0;
  let d = 99; for (let k = 0; k < 10; k++) if ((!horse && s.t[30 + k] === R.TER.LADDER) || s.t[30 + k] === R.TER.NONE) d = Math.min(d, Math.max(r - 3, Math.abs(c - k)));
  if (!horse) for (let k = 0; k < 10; k++) if (s.t[40 + k] === R.TER.BRIDGE) d = Math.min(d, 1 + Math.max(r - 4, Math.abs(c - k)));
  return d < 99 ? d : horse ? 0 : r - 3;
}
// A great gun with no powder, or whose own stretch of wall is down, needs nobody beside it.
const spent = (s, q) => R.isGun(s, q) && (s.powder <= 0 || s.t[30 + colOf(q)] === R.TER.NONE);
function siegeGain(s, m) {
  if (m.k === 'w') return m.act === 'blow' || m.act === 'land' || m.act === 'fire' ? 3 : 2;
  if (m.k === 'l') { let g = 0; for (let i = 0; i < m.n; i++) g += siegeDist(s, m.f + i) - siegeDist(s, m.to + i); return g; }
  const to = m.k === 'm' ? m.to : m.k === 's' ? m.st : -1; if (to < 0) return 0;
  const p = s.b[m.f];
  if (R.isGun(s, m.f)) return 0;
  if (R.isTower(s, m.f)) return 3 * (rowOf(m.f) - rowOf(to));
  if (typeOf(p) === T.RM) { const d = (q) => Math.abs(colOf(q) - 4) + rowOf(q) - 4; return 2 * (d(m.f) - d(to)); }
  const horse = R.CAVALRY.has(typeOf(p)) || typeOf(p) === T.EL || typeOf(p) === T.WW;
  let g = siegeDist(s, m.f, horse) - siegeDist(s, to, horse);
  if (!horse) for (let ram = 40; ram < SQ; ram++) if (s.b[ram] === T.RM + 32 && !spent(s, ram)) { // somebody has to work the ram, and two men the tower
    const need = R.isTower(s, ram) ? 2 : 1;
    const by = (q) => Math.max(Math.abs(rowOf(q) - rowOf(ram)), Math.abs(colOf(q) - colOf(ram))) <= 1; let n = 0;
    for (const dr of [-1, 0, 1]) for (const dc of [-1, 0, 1]) { const r = rowOf(ram) + dr, c = colOf(ram) + dc; if (r < 4 || r > 9 || c < 0 || c > 9) continue; const o = s.b[r * 10 + c]; if (o && sideOf(o) === 1 && r * 10 + c !== ram && !R.CAVALRY.has(typeOf(o)) && ![T.C, T.EL, T.WW].includes(typeOf(o))) n++; }
    if (by(m.f) && !by(to) && n <= need) g -= 2.5; else if (!by(m.f) && by(to) && n < need) g += 2;
  }
  return g;
}
// Storming: take, shoot, work the engines, or come closer. Horsemen and the Commander's own safety are left to the search.
function storms(s, m, climb, ride) {
  if (m.k === 's' || m.k === 'h' || m.k === 'w') return true;
  if (m.k === 'd') return false;
  if (m.k === 'x' && climb) return s.w[m.f] !== s.w[m.to]; // only to bring a fresh man up for a wounded one: playtest 27's Romans changed places nine times and never climbed
  if (m.k === 'm' && s.b[m.to]) return true;
  const ty = typeOf(s.b[m.f]); if (ty === T.C) return false;
  if (ride && m.k === 'm' && R.CAVALRY.has(ty) && rowOf(m.f) > 3) return siegeGain(s, m) > 0; // late, with a way in: the horse ride for it (playtest 35's chariots went round and round outside an open gate)
  if (R.CAVALRY.has(ty) || ty === T.EL || ty === T.WW || rowOf(m.f) <= 4) return true;
  return siegeGain(s, m) > 0;
}

// Manners in a siege (KILLGATE round 123). None of them wins more; they stop what looked foolish in playtests 34 and 35.
//  stay  the town's men don't walk out past the wall.  swap  nor change places, but to bring a fresh man up for a wounded one.
//  ride  from this share of the clock on, with a way in open, the besieger's horse make for it and don't circle.
// Filling the broken gate and turning the line to meet climbers were tried too: the town held 41 to 52 in 100 for 57.
const SIEGE_WAYS = { stay: 80, swap: 60, ride: .6 };
function wards(s, W) {
  const out = (f, t) => (rowOf(f) <= 3 && rowOf(t) > 3 ? -W.stay : 0);
  return (m) => m.k === 'x' ? (s.w[m.f] !== s.w[m.to] ? 0 : -W.swap) : m.k === 'm' ? out(m.f, m.to) : m.k === 'l' ? m.n * out(m.f, m.to) : m.k === 's' && m.st >= 0 ? out(m.f, m.st) : 0;
}

// Hold the hill, the attacker's side: squares from the hill (rows 1-2 on the board, files c-h).
function hillDist(q) { const r = rowOf(q), c = colOf(q); return Math.max(Math.max(0, r - 2), c < 2 ? 2 - c : c > 7 ? c - 7 : 0); }
// How many squares nearer the hill a move brings the attacker's men, all together.
function hillGain(m) {
  if (m.k === 'l') { let g = 0; for (let i = 0; i < m.n; i++) g += hillDist(m.f + i) - hillDist(m.to + i); return g; }
  if (m.k === 'm') return hillDist(m.f) - hillDist(m.to);
  if (m.k === 's' && m.st >= 0) return hillDist(m.f) - hillDist(m.st);
  return 0;
}
// The attacker commits: it shoots, takes or closes. It doesn't step back or sideways unless it is already
// at the hill's edge. The gain is scored on the move, not on the piece, because scoring it on the
// piece made a man near the hill dearer to lose than his value, and the attack hung back.
// But a bowman on foot has done his part once the hill is in reach (KILLGATE round 135). Sent on with the rest he climbed into the bills: England, half of
// whose army is longbows, took the hill 41 times in 100, and 66 when they stopped to shoot. rules.standOff 0 sends them on, to compare against.
// Scorpions stop too, at five squares: hauled up the slope Rome's were lost for nothing (round 136).
const BOWSHOT = 3, ENGINE = 5, BOWS = new Set([T.LB, T.FA, T.VA, T.SL, T.XB, T.AB]);
const reach = (rules) => (rules.map !== 'hill' ? 0 : rules.standOff === undefined ? BOWSHOT : rules.standOff);
const stops = (ty, off) => (!off ? 0 : ty === T.SC ? ENGINE : BOWS.has(ty) ? off : 0);
function climbGain(s, m, off) {
  if (m.k === 'l' || m.k === 'd' || !(off = stops(typeOf(s.b[m.f]), off))) return hillGain(m);
  const to = m.k === 'm' ? m.to : m.st >= 0 ? m.st : m.f; return Math.max(0, hillDist(m.f) - off) - Math.max(0, hillDist(to) - off);
}
function commits(s, m, cavFree, off) {
  off = stops(typeOf(s.b[m.f]), off); if (off && m.k === 'm' && hillDist(m.f) <= off) return !!s.b[m.to] || hillDist(m.to) <= off;
  if (m.k === 's' || m.k === 'h') return true;
  if (m.k === 'm' && s.b[m.to]) return true;
  if (m.k === 'd') return false;
  if (typeOf(s.b[m.f]) === T.C) return false;
  if (cavFree && R.CAVALRY.has(typeOf(s.b[m.f]))) return true; // riders may wheel and draw off; foot may not
  return hillGain(m) > 0 || (m.k === 'm' && hillDist(m.f) <= 1);
}

// Coming on together (playtest 22: the attacker walked into the longbows two or three at a time). Until enough of its men are up, those under
// the holder's bows or within two squares of it, or the clock is running on, nobody steps into bowshot on his own.
// Returns the squares under fire while the attacker is still gathering, or null when it is time to go.
function gathering(s, rules) {
  const G = rules.hillGather; if (!G || s.ply >= G.late * rules.holdPlies) return null;
  const fire = new Set(); for (let q = 0; q < SQ; q++) if (s.b[q] && sideOf(s.b[q]) === 0 && R.rangeOf(s, q, rules) > 0) for (const x of R.fieldOfFire(s, q, rules)) fire.add(x);
  if (!fire.size) return null;
  let men = 0, up = 0; for (let q = 0; q < SQ; q++) { const p = s.b[q]; if (!p || sideOf(p) !== 1 || typeOf(p) === T.C) continue; men++;
    let near = false; for (let dr = -2; dr <= 2 && !near; dr++) for (let dc = -2; dc <= 2; dc++) { const r = rowOf(q) + dr, c = colOf(q) + dc; if (r >= 0 && r < 10 && c >= 0 && c < 10 && fire.has(r * 10 + c)) { near = true; break; } } if (near) up++; }
  return up >= G.share * men ? null : fire;
}
// How many men a quiet move walks into bowshot, less those it takes out of it.
function exposes(s, m, fire) {
  if (m.k === 'l') { let n = 0; for (let i = 0; i < m.n; i++) n += fire.has(m.to + i) - fire.has(m.f + i); return n; }
  if (m.k === 'm' && !s.b[m.to]) return fire.has(m.to) - fire.has(m.f);
  if (m.k === 's' && m.st >= 0) return fire.has(m.st) - fire.has(m.f);
  return 0;
}

// ---------- no walking back ----------
// When nothing can be won, every quiet move scores about the same, and the bot used to let a random number choose
// (up to 15 either way, when a good quiet step is worth 4 to 12): its men walked to and fro (playtest 13). So the random
// number is small now (NOISE), and going back where he just came from costs BACK. Pulling the bot toward the enemy as well
// was tried five ways and made it weaker each time (KILLGATE round 39). The Commander pays it too since playtest 25, where he
// walked c8 to c9 and back for forty turns: he was let off at first, in case he had to dodge, but a real threat outweighs 50 anyway.
const NOISE = 8, BACK = 50;
// Where the man at q has stood lately, from his side's last moves (newest last). A shot or a blow ends the trail: he had a reason.
function trail(past, q) {
  const out = []; let at = q;
  for (let i = past.length - 1; i >= 0; i--) { const m = past[i]; if (!m || m === 'pass' || m.k === 'd' || m.k === 'w') continue;
    if (m.k === 's' || m.k === 'h') { if ((m.st >= 0 ? m.st : m.f) === at) break; continue; }
    if (m.k === 'l') { if (at >= m.to && at < m.to + m.n) { at = m.f + at - m.to; out.push(at); } } else if ((m.on >= 0 ? m.on : m.to) === at) { at = m.f; out.push(at); } }
  return out;
}
// Pila (KILLGATE round 120). The plan weighs how a move rearranges its own men; a throw moves nobody, so it was outbid by shuffling, and the author's
// Trasimene and Cannae saw one pilum in 29 chances. The plan no longer marks a throw down, and beads kept past turn 30 are worth throwing, the more so the more are left.
// A bonus for every throw was tried and is wrong: the first one only wounds, and Rome lost by it. opts.pila false: as it was before.
const PILA = { at: 60, late: 100 };
function makeSearch(rules, opts) {
  const past = (opts.past || []).slice(-10), backCost = opts.back === undefined ? BACK : opts.back; // past: this side's own last moves
  const rng = mulberry32(opts.seed || 1);
  let nodes = 0, back = 0, fire = null, lurking = false; // lurking: the ambush isn't sprung. Only standing orders read it, for what they do afterwards
  // fire: squares under the holder's bows while the attacker gathers
  const noise = opts.noise === undefined ? NOISE : opts.noise;
  // Taken off a line advance for each man past the first. The evaluation pays every man for his step forward,
  // so a line of 3 was paid three times and walked off good ground: England won 21% v the Mongols, 38% with this.
  const lineCost = rules.lineCost === undefined ? 7 : rules.lineCost;
  let root = 0; const SOONER = opts.sooner === false ? 0 : 1000; // a win now beats the same win later, and a loss put off beats one now
  const ways = opts.ward === false ? null : SIEGE_WAYS;
  const plan = opts.plan || null; // { w: how much each of mind.js's notes counts, lead: how far ahead before it strikes, patience: plies without a blow before it goes in anyway, by: the ply after which it goes in whatever the score }; null fights without one
  const cav = rules.hillCav === undefined ? 20 : rules.hillCav; // null: riders must commit too, kept only to compare against
  function score(s) { // from side-to-move view
    if (s.winner === 2) return 0;
    if (s.winner >= 0) { const v = WIN - SOONER * (s.ply - root); return s.winner === s.side ? v : -v; }
    const e = evaluate(s, rules);
    return s.side === 0 ? e : -e;
  }
  function isCapture(s, m) { return m.k !== 'd' && m.k !== 'w' && s.b[m.to] && sideOf(s.b[m.to]) !== s.side; }
  function order(s, ms) {
    return ms.map(m => [m, isCapture(s, m) ? 1000 + VALUE[typeOf(s.b[m.to])] * 10 + (typeOf(s.b[m.to]) === T.C ? 5000 : 0) : (m.tu ? 1 : 0)])
      .sort((a, b) => b[1] - a[1]).map(x => x[0]);
  }
  function child(s, m) { return R.play(s, m, rules); }
  function qs(s, alpha, beta, d) {
    nodes++;
    if (s.winner >= 0) return score(s);
    const stand = score(s);
    if (d <= 0 || stand >= beta) return stand;
    if (stand > alpha) alpha = stand;
    const caps = order(s, moves(s, rules).filter(m => isCapture(s, m)));
    for (const m of caps) {
      const c = child(s, m);
      const v = c.side === s.side && c.winner < 0 ? qs(c, alpha, beta, d - 1) : -qs(c, -beta, -alpha, d - 1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }
  function search(s, depth, alpha, beta) {
    nodes++;
    if (s.winner >= 0) return score(s);
    if (depth <= 0) return qs(s, alpha, beta, 4);
    let ms = moves(s, rules);
    if (!ms.length) { const c = pass(s); return s.bonus >= 0 ? -search(c, depth - 1, -beta, -alpha) : 0; }
    ms = order(s, ms);
    let best = -Infinity;
    for (const m of ms) {
      const c = child(s, m);
      const v = c.side === s.side && c.winner < 0 ? search(c, depth - 1, alpha, beta) : -search(c, depth - 1, -beta, -alpha);
      if (v > best) best = v;
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return best;
  }
  function choose(s0) { const s = R.seenBy(s0, s0.side, rules); lurking = !!(s0.hid && s0.hid.length); const p = think(s); if (p) past.push(p.move); if (past.length > 10) past.shift(); return p; }
  // The guard on the Commander: having chosen, look again at that one move, two enemy turns deep, only at his life. If it lets them force him, choose among the rest.
  function think(s) {
    nodes = 0; root = s.ply;
    const ms = moves(s, rules); if (!ms.length) return null;
    const p = settle(s, ms); if (!p || !(opts.guard === undefined ? GUARD(s, rules) : opts.guard) || p.score < -WIN / 2 || p.score > WIN / 2) return p;
    let left = ms, at = p; for (let k = 0; k < 6; k++) { const c = child(s, at.move); if (c.side === s.side || !dooms(c, 2)) return at; left = left.filter((m) => !same(m, at.move)); if (!left.length) break; at = settle(s, left); if (!at || at.score < -WIN / 2) break; }
    return p;
  }
  const same = (a, b) => a.k === b.k && a.f === b.f && a.to === b.to && a.st === b.st && a.on === b.on && a.n === b.n && a.act === b.act;
  // Can the side to move take the other's Commander within n of its turns, whatever he does? Gives up, and says no, when it has looked at enough.
  function dooms(s, n) { let left = 2500; const me = s.side;
    const takes = (x) => { left--; const ms = moves(x, rules); for (const m of ms) if (m.k !== 'd' && m.k !== 'w' && x.b[m.to] && typeOf(x.b[m.to]) === T.C && sideOf(x.b[m.to]) !== me) return true; if (R.doubleTurn(x)) for (const m of ms) { if (left <= 0) return false; const c = child(x, m); if (c.winner === me || (c.side === me && c.winner < 0 && takes(c))) return true; } return false; };
    const escapes = (x, k) => { for (const m of moves(x, rules)) { if (left <= 0) return true; const c = child(x, m); if (c.winner >= 0 && c.winner !== me) return true; if (c.side !== me) { if (escapes(c, k)) return true; } else if (!force(c, k)) return true; } return false; };
    const force = (x, k) => { if (takes(x)) return true; if (k <= 1) return false;
      for (const m of moves(x, rules)) { if (left <= 0) return false; let c = child(x, m); if (c.winner >= 0) { if (c.winner === me) return true; continue; }
        if (c.side === me) { for (const m2 of moves(c, rules)) { if (left <= 0) return false; const d = child(c, m2); if (d.winner < 0 && d.side !== me && takes(pass(d)) && !escapes(d, k - 1)) return true; } continue; }
        if (takes(pass(c)) && !escapes(c, k - 1)) return true; } return false; };
    return force(s, n); }
  function settle(s, ms) {
    ms = order(s, ms);
    const rate = rules.hillCommit === undefined ? 60 : rules.hillCommit;
    const siege = rules.map === 'siege', attack = (siege || rules.map === 'hill') && s.side === 1 && rate > 0;
    // The holder goes back to the hill as the clock runs, while its lead on it is thin.
    if (rules.map === 'hill' && rules.hillWin === 'value' && s.side === 0) { const hv = R.hillValue(s); back = hv[0] - hv[1] < 4 ? 40 * Math.min(1, s.ply / rules.holdPlies) : 0; } else back = 0;
    const riding = attack && siege && ways && s.ply >= ways.ride * rules.holdPlies && [30, 31, 32, 33, 34, 35, 36, 37, 38, 39].some((q) => s.t[q] === R.TER.NONE);
    if (attack) { fire = siege ? null : gathering(s, rules); const go = ms.filter((m) => siege ? storms(s, m, rules.climb, riding) : commits(s, m, cav !== null, reach(rules)) && !(fire && exposes(s, m, fire) > 0) || (fire && m.k === 'm' && exposes(s, m, fire) < 0)); if (go.length) { const r = pick(s, go, rate); if (r.score > -WIN / 2) return Object.assign(r, { nodes }); } }
    return Object.assign(pick(s, ms, 0), { nodes });
  }
  function pick(s, ms, rate) {
    const siege = rules.map === 'siege';
    let bestM = ms[0], best = -Infinity; const go = plan && (MIND.striking(s, s.side, plan.lead, plan.behind) || (plan.keep ? Math.max(s.still || 0, s.quiet) : s.quiet) >= (plan.patience || 999) || s.ply >= (plan.by || 999)), was = plan ? MIND.weigh(MIND.read(s, s.side, rules, go), plan.w) : 0;
    const engines = s.b.some((p) => p && R.sideOf(p) === s.side && typeOf(p) === R.T.SC); // a pilum costs two beads, and a scorpion makes better use of them
    const orders = opts.orders ? ORDERS.brief(s, s.side, opts.orders, lurking) : null; // a campaign battle's enemy knows what it came to do
    const ward = ways && siege && s.side === 0 ? wards(s, ways) : null;
    for (const m of ms) {
      const c = child(s, m);
      // What is added to the searched score. A move whose score can't beat the best even with it is cut off early:
      // the same moves are chosen, in less time.
      let add = (rng() - 0.5) * noise;
      if (rate) add += (cav !== null && m.k !== 'l' && m.k !== 'd' && R.CAVALRY.has(typeOf(s.b[m.f])) ? cav : rate) * (rules.map === 'siege' ? siegeGain(s, m) : climbGain(s, m, reach(rules)));
      // Over the wall: a short search sees the first man up a ladder cut down and never sends him. The later it is, the more it is worth to go in.
      if (rate && siege && rules.climb && m.k === 'm' && rowOf(m.to) <= 3 && rowOf(m.to) < rowOf(m.f)) add += rules.climb * Math.min(1, s.ply / rules.holdPlies);
      if (rate && fire) add -= (rules.hillGather.cost || 60) * Math.min(0, exposes(s, m, fire));
      const pilum = m.k === 's' && typeOf(s.b[m.f]) === R.T.LG && opts.pila !== false;
      if (plan && c.winner < 0) { const p = MIND.weigh(MIND.read(c, s.side, rules, go), plan.w) - was; add += pilum ? Math.max(0, p) : p; }
      if (pilum && !engines && s.sup && s.ply >= PILA.at) add += PILA.late * Math.min(1, s.sup[s.side] / 6);
      if (orders && !pilum) add += orders(m);
      if (ward) add += ward(m);
      if (m.k === 'l') add -= lineCost * (m.n - 1);
      if (backCost && m.k === 'm' && !s.b[m.to] && trail(past, m.f).includes(m.to) && !(!rules.stock && R.hasQuiver(typeOf(s.b[m.f]), rules) && s.a[m.f] === 0)) add -= backCost; // an empty archer may go back for arrows
      if (back && m.k !== 'd' && typeOf(s.b[m.f]) !== T.C) add += back * hillGain(m);
      const floor = best - add - 1e-6;
      // The first half of a double turn (the tumen, the hill's attacker) is always looked at with its second half: at depth 1 it used to be made blind, and the Mongols won 2%.
      const v = add + (c.side === s.side && c.winner < 0 ? search(c, Math.max(1, opts.depth - 1), floor, Infinity) : -search(c, opts.depth - 1, -Infinity, -floor));
      if (v > best) { best = v; bestM = m; }
    }
    return { move: bestM, score: best };
  }
  return { choose, rng };
}

module.exports = { makeSearch, evaluate, mulberry32, pass, trail, NOISE };

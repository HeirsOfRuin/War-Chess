// The siege's rules, one at a time, then random play looking for anything impossible. usage: node sim/check-siege.js [games]
'use strict';
const assert = require('assert'), R = require('../src/war.js'), S = require('../src/setup.js'), { mulberry32 } = require('./bot.js');
const { T, TER } = R, at = (n) => 'abcdefghij'.indexOf(n[0]) + 10 * (+n.slice(1) - 1);
const rules = (a = ['ENG', 'VIK'], o = {}) => ({ ...R.DEFAULT_RULES, ...R.V04, map: 'siege', holdPlies: 160, armies: a, ...o });
// a position from {square: type}; capitals first list the town's men, then the attacker's
function pos(town, storm, side, rl = rules()) {
  const b = new Int8Array(100); for (const k in town) b[at(k)] = town[k]; for (const k in storm) b[at(k)] = storm[k] + 32;
  if (!town.a1) b[at('a1')] = T.C; if (!storm.j10) b[at('j10')] = T.C + 32;
  return R.newState(b, S.mapTerrain(rl), side, rl);
}
const gen = (s, f, rl = rules()) => R.genMoves(s, rl).filter((m) => m.f === at(f));
const goes = (s, f, to, rl) => gen(s, f, rl).some((m) => m.k === 'm' && m.to === at(to));
const hits = (s, f, to, rl) => gen(s, f, rl).some((m) => m.k === 's' && !m.drop && m.to === at(to));
const act = (s, a, rl = rules()) => R.genMoves(s, rl).find((m) => m.act === a);
let n = 0; const ok = (name, v) => { assert(v, name); n++; };

let s = pos({ d3: T.MA, g3: T.HK, i3: T.SC, h3: T.SC, e3: T.HK, b4: T.MA }, { d5: T.VH, e5: T.VH }, 0);
ok('foot step onto the wall', goes(s, 'd3', 'd4')); ok('horse do not', !goes(s, 'g3', 'g4'));
ok('a scorpion stands on a tower', goes(s, 'h3', 'h4')); ok('and nowhere else on the wall', !goes(s, 'i3', 'i4'));
ok('horse go into the gateway', goes(s, 'e3', 'e4')); ok('nobody jumps down', !goes(s, 'b4', 'b5')); ok('but he goes back inside', goes(s, 'b4', 'b3')); ok('and along the wall', goes(s, 'b4', 'c4'));
s = pos({ e3: T.HK }, {}, 0); ok('a knight rides out through the gate', goes(s, 'e3', 'e5'));
s = pos({ d4: T.MA, e3: T.BM }, { d5: T.VH, e5: T.VH }, 1);
ok('no climbing without a ladder', !goes(s, 'd5', 'c4')); ok('nor taking a man on the wall', !goes(s, 'd5', 'd4')); ok('the gate is shut', !goes(s, 'e5', 'e4'));
s = pos({ d4: T.MA }, { c5: T.VB, e5: T.VB }, 1); ok('nor may a bondi strike up at him', !goes(s, 'c5', 'd4') && !goes(s, 'e5', 'd4'));
s = pos({ d4: T.MA }, { d5: T.VH }, 0); ok('nor is a man at the foot taken from the wall', !goes(s, 'd4', 'd5'));
s = pos({ e4: T.BM }, { e5: T.VH }, 1); ok('a man in the gateway can be taken', goes(s, 'e5', 'e4'));
let m = gen(s, 'e5').find((x) => x.to === at('e4')), z = R.play(s, m, rules()); ok('and that opens the gate', z.t[at('e4')] === TER.NONE && z.gate === 0);
// ladders
s = pos({}, { d5: T.VH, c5: T.VH, e5: T.VC }, 1); m = R.genMoves(s, rules()).filter((x) => x.act === 'raise');
ok('ladders go on plain wall only, not on a tower or the gate', m.length === 1 && m[0].to === at('d4'));
s = R.play(s, m[0], rules()); ok('one ladder fewer', s.ladders === 3 && s.t[at('d4')] === TER.LADDER);
s.side = 1; ok('up it goes foot, from any side', goes(s, 'd5', 'd4') && goes(s, 'c5', 'd4')); ok('a champion stops on the wall', goes(s, 'e5', 'd4') && !goes(s, 'e5', 'c3'));
z = R.play(s, gen(s, 'd5').find((x) => x.to === at('d4')), rules()); ok('he arrives wounded', z.w[at('d4')] === 1);
s = pos({ d4: T.MA }, { d5: T.VH }, 0); s.t[at('d4')] = TER.LADDER; m = act(s, 'push'); ok('the man there can push it off', !!m); ok('and it is gone', R.play(s, m, rules()).t[at('d4')] === TER.RAMPART);
s = pos({ d4: T.MA }, { d5: T.VH }, 0); s.t[at('d4')] = TER.LADDER; ok('a held ladder stays up', !act(s, 'push', rules(undefined, { ladderHeld: 1 })));
s = pos({}, { d5: T.VH }, 1); s.t[at('d4')] = TER.LADDER; ok('a fresh climber is unhurt', R.play(s, gen(s, 'd5').find((x) => x.to === at('d4')), rules(undefined, { climbFresh: 1 })).w[at('d4')] === 0);
s = pos({}, { a5: T.EQ }, 1, rules(['ENG', 'ROM'])); s.t[at('a4')] = TER.LADDER; ok('horse climb no ladder', !goes(s, 'a5', 'a4', rules(['ENG', 'ROM'])));
// ram
s = pos({}, { e6: T.RM, d6: T.VB }, 1); ok('the ram moves with a man beside it', goes(s, 'e6', 'e5')); s = pos({}, { e6: T.RM, a6: T.VB }, 1); ok('and not without', !gen(s, 'e6').length);
s = pos({}, { e5: T.RM, d5: T.VB }, 1); for (let i = 0; i < 3; i++) { m = act(s, 'blow'); ok('blow ' + (i + 1), !!m); s = R.play(s, m, rules()); s.side = 1; }
ok('three blows open the gate and the ram is gone', s.t[at('e4')] === TER.NONE && !s.b[at('e5')]); 
s = pos({ e3: T.BM, e4: T.BM }, { e5: T.RM, d5: T.VB }, 0);
for (let i = 0; i < 3; i++) { m = R.genMoves(s, rules()).find((x) => x.drop && x.to === at('e5')); if (!m) break; s = R.play(s, m, rules()); s.side = 0; if (i < 2) ok('the ram stands stone ' + (i + 1), s.b[at('e5')]); }
// the frame puts the man above the gate; a man IN the gateway drops nothing, so the stones come from beside it
ok('no stones from the gateway', !!s.b[at('e5')]);
s = pos({ d4: T.MA }, { d5: T.VH }, 0); m = R.genMoves(s, rules()).find((x) => x.drop); ok('stones fall straight down', m.to === at('d5')); s = R.play(s, m, rules()); ok('and wound', s.w[at('d5')] === 1); s.side = 0; ok('then kill', !R.play(s, m, rules()).b[at('d5')]);
// shooting
const lb = rules(['VIK', 'ENG']);
s = pos({ d4: T.VH }, { d7: T.LB }, 1, lb); ok('one archer cannot hit a man on the wall', !hits(s, 'd7', 'd4', lb)); s = pos({ d4: T.VH }, { d7: T.LB, g7: T.LB }, 1, lb); ok('two can', hits(s, 'd7', 'd4', lb));
s = pos({ d3: T.VH }, { d6: T.LB, g6: T.LB }, 1, lb); ok('the wall hides the men behind it', !hits(s, 'd6', 'd3', lb));
s = pos({ d4: T.LB }, { d9: T.VC, d5: T.VH }, 0); ok('an enemy at the foot does not stop him shooting', hits(s, 'd4', 'd5')); s = pos({ d4: T.LB }, { d9: T.VC }, 0); ok('he shoots 1 further from the wall', hits(s, 'd4', 'd9'));
s = pos({ d3: T.LB }, { d6: T.VC }, 0); ok('nobody shoots through the wall from the ground', !hits(s, 'd3', 'd6'));
s = pos({ f4: T.LB }, { h4: T.VC }, 0); ok('but along the top he does', hits(s, 'f4', 'h4'));
s = pos({ e3: T.LB }, { e6: T.VC }, 0); ok('nor through a shut gate', !hits(s, 'e3', 'e6')); s.t[at('e4')] = TER.NONE; ok('through a broken one, yes', hits(s, 'e3', 'e6'));
s = pos({ d4: T.LG }, { d7: T.LB, g7: T.LB }, 0, rules(['ROM', 'ENG'])); ok('a pilum goes no further from the wall', R.rangeOf(s, at('d4'), rules()) === 2);
s = pos({ d4: T.MA }, { d5: T.VH }, 0); s.stones = 1; s = R.play(s, R.genMoves(s, rules()).find((x) => x.drop), rules()); s.side = 0; ok('the stones run out', !R.genMoves(s, rules()).some((x) => x.drop));
// siege tower
const tw = rules(['ENG', 'VIK'], { siegeTower: 1 });
s = pos({}, { g7: T.RM, e7: T.RM, f8: T.VB }, 1, tw); ok('the tower is told from the ram', R.isTower(s, at('g7')) && !R.isTower(s, at('e7'))); ok('one man cannot push it', !gen(s, 'g7', tw).length); ok('one man works the ram', gen(s, 'e7', tw).length > 0);
s = pos({}, { g7: T.RM, f8: T.VB, h7: T.VB }, 1, tw); ok('two can, straight ahead only', gen(s, 'g7', tw).length === 1 && goes(s, 'g7', 'g6', tw));
s = R.play(s, gen(s, 'g7', tw)[0], tw); ok('it is still a tower when it has moved', R.isTower(s, at('g6')));
s = pos({ d2: T.HK }, { g5: T.RM, f5: T.VH, h5: T.VC }, 1, tw); m = act(s, 'land', tw); ok('at the wall it lets the bridge down', m && m.to === at('g4')); ok('a tower strikes no gate', gen(s, 'g5', tw).length === 1);
s = R.play(s, m, tw); ok('the machine becomes a way up', s.t[at('g5')] === TER.BRIDGE && !s.b[at('g5')] && !s.a[at('g5')]); s.side = 1;
ok('foot go in', goes(s, 'f5', 'g5', tw) && goes(s, 'h5', 'g5', tw)); ok('but not straight onto the wall', !goes(s, 'f5', 'g4', tw)); s = R.play(s, gen(s, 'f5', tw).find((x) => x.k === 'm' && x.to === at('g5')), tw); s.side = 1;
ok('and out onto any of three squares', ['f4', 'g4', 'h4'].every((q) => goes(s, 'g5', q, tw))); z = R.play(s, gen(s, 'g5', tw).find((x) => x.to === at('g4')), tw); ok('unwounded', z.w[at('g4')] === 0);
s = pos({ g4: T.MA, f4: T.MA }, { g5: T.VH }, 0, tw); s.t[at('g5')] = TER.BRIDGE; ok('men on the wall can take him there', goes(s, 'g4', 'g5', tw) && goes(s, 'f4', 'g5', tw)); ok('but drop no stones on him', !R.genMoves(s, tw).some((x) => x.drop));
s = pos({}, { g5: T.RM, f5: T.VH, g6: T.EQ, h6: T.SC }, 1, tw); s.b[at('g5')] = 0; s.a[at('g5')] = 0; s.t[at('g5')] = TER.BRIDGE; ok('no horse or scorpion in the tower', !goes(s, 'g6', 'g5', tw) && !goes(s, 'h6', 'g5', tw));
s = pos({ g4: T.BM }, { g5: T.RM, f5: T.VH, h5: T.VH }, 0, tw); for (let i = 0; i < 3; i++) { ok('the tower stands ' + i + ' stones', !!s.b[at('g5')]); s = R.play(s, R.genMoves(s, tw).find((x) => x.drop && x.to === at('g5')), tw); s.side = 0; } ok('three bring it down', !s.b[at('g5')]);
// the great gun
const gn = rules(['ENG', 'HUS'], { siegeGun: 1, hillTempo: 0 }), fire = (s) => R.genMoves(s, gn).find((x) => x.act === 'fire'), quietly = (s) => { s.side = 1; const m = R.genMoves(s, gn).find((x) => x.k === 'm' && x.f % 10 === 0 && x.f > 50); const n = R.play(s, m, gn); n.side = 1; return n; };
s = pos({ g4: T.MA }, { g7: T.RM, e7: T.RM }, 1, gn); ok('the gun is neither ram nor tower', R.isGun(s, at('g7')) && !R.isTower(s, at('g7')) && !R.isGun(s, at('e7'))); ok('it needs a man beside it', !fire(s));
s = pos({ g4: T.MA }, { g7: T.RM, f8: T.FL, a10: T.HH }, 1, gn); m = fire(s); ok('it shoots at the wall ahead', m && m.to === at('g4')); z = R.play(s, m, gn); z.side = 1; ok('not twice running', !fire(z)); z = quietly(z); ok('loaded again after another move', !!fire(z));
z = quietly(R.play(z, fire(z), gn)); ok('two hits and it stands', z.t[at('g4')] === TER.RAMPART && z.crack[1] === 2); z = R.play(z, fire(z), gn); ok('three and it is down', z.t[at('g4')] === TER.NONE && z.powder === 3 && !z.crack); ok('the man on it is hurt', z.b[at('g4')] && z.w[at('g4')] === 1);
s = pos({}, { g7: T.RM, f8: T.FL, g5: T.FL }, 1, gn); ok('not through its own men', !fire(s)); s = pos({}, { g8: T.RM, f8: T.FL }, 1, gn); ok('nor past its range', !fire(s) === (7 - gn.gunRange > 3)); s = pos({}, { h7: T.RM, g8: T.FL }, 1, gn); ok('nor at a wall tower', !fire(s));
s = pos({}, { g7: T.RM, f8: T.FL, g5: T.WW, f5: T.HH }, 1, gn); s.t[at('g4')] = TER.NONE; ok('wagons and horse go in at the breach', goes(s, 'g5', 'g4', gn) && goes(s, 'f5', 'g4', gn)); s = pos({}, { g7: T.RM, f8: T.FL }, 1, gn); s.powder = 0; ok('no powder, no shot', !fire(s));
const pv = rules(['ENG', 'HUS'], { pavise: 1 }); s = pos({ d4: T.LB, a4: T.SC }, { d6: T.XB, f6: T.FL }, 0, pv); s.t[at('a4')] = TER.TOWER; ok('no arrow hurts a man behind a pavise', !hits(s, 'd4', 'd6', pv) && hits(s, 'd4', 'f6', pv)); ok('it hurts him without one', hits(s, 'd4', 'd6', rules(['ENG', 'HUS'])));
s = pos({ c4: T.SC }, { c6: T.XB }, 0, pv); ok('a bolt does', hits(s, 'c4', 'c6', pv));
// relief
s = pos({ b2: T.MA }, { c2: T.VC, j9: T.VH }, 1); s.ply = 159; z = R.play(s, gen(s, 'j9').find((x) => x.to === at('i9')), rules()); ok('more inside when relief comes takes the town', z.winner === 1 && z.reason === 'taken');
s = pos({ b2: T.VC }, { c2: T.VC, j9: T.VH }, 1); s.ply = 159; z = R.play(s, gen(s, 'j9').find((x) => x.to === at('i9')), rules()); ok('level goes to the town', z.winner === 0 && z.reason === 'held');
console.log(n + ' rule checks passed');

// Random play: no horse on the wall, no shut gate with an attacker in it, nobody inside without a way in, counts that add up.
const A = Object.keys(S.FORMATIONS); let plies = 0, ends = {};
for (let g = 0; g < (+process.argv[2] || 200); g++) {
  const rng = mulberry32(g + 1), pair = [A[Math.floor(rng() * 7)], A[Math.floor(rng() * 7)]], rl = rules(pair, { hillTempo: 3, siegeTower: g % 3 === 1 ? 1 : 0, siegeGun: g % 3 === 2 ? 1 : 0 }), b = new Int8Array(100);
  S.deploy(b, 0, S.FORMATIONS[pair[0]][0], false); S.deploy(b, 1, S.FORMATIONS[pair[1]][1], true); S.placeRam(b, rl.siegeTower || rl.siegeGun); S.reinforce(b, 1, pair[1], .4);
  let s = R.newState(b, S.mapTerrain(rl), g % 2, rl), ways = false;
  while (s.winner < 0) {
    const ms = R.genMoves(s, rl); if (!ms.length) break;
    const go = ms.filter((m) => m.k === 'w' || m.drop || (m.k === 'm' && s.side === 1 && m.to < m.f)); const list = go.length && rng() < .6 ? go : ms, m = list[Math.floor(rng() * list.length)];
    const w = R.play(s, m, rl); plies++;
    if (w.ladders < 4 || w.t[34] !== TER.GATE || w.t.includes(TER.BRIDGE)) ways = true;
    for (let q = 0; q < 100; q++) { const p = w.b[q]; if (!p) continue; const ty = R.typeOf(p);
      if (R.onWall(w.t[q])) assert(!R.CAVALRY.has(ty) && ![T.C, T.EL, T.WW, T.RM].includes(ty) && (ty !== T.SC || w.t[q] === TER.TOWER), R.NAME[ty] + ' on the wall');
      if (q < 40 && R.sideOf(p) === 1) assert(ways, 'inside without a way in: ' + pair + ' ' + JSON.stringify(m) + R.NAME[ty] + q); if (w.t[q] === TER.GATE) assert(R.sideOf(p) === 0, 'attacker in a shut gate'); if (ty === T.RM) assert(!R.outside(q) === false, 'ram inside'); }
    assert(w.gate >= 0 && w.ladders >= 0 && (w.gate === 0) === (w.t[34] !== TER.GATE), 'gate and board disagree');
    s = w;
  }
  ends[s.reason || 'none'] = (ends[s.reason || 'none'] || 0) + 1;
}
console.log('random games', JSON.stringify(ends), plies + ' plies, nothing impossible');

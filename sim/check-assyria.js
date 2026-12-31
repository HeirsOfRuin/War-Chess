// node sim/check-assyria.js [random games]: Assyria's two rules, square by square, then random games against every army for anything impossible.
'use strict';
const R = require('../src/war.js'), S = require('../src/setup.js'), { mulberry32, pass } = require('./bot.js'); const { T, TER, SIDE, typeOf, sideOf } = R;
let n = 0; const ok = (m, c) => { n++; if (!c) { console.log('FAILED:', m); process.exitCode = 1; } };
const at = (k) => (+k.slice(1) - 1) * 10 + k.charCodeAt(0) - 97;
const rules = (over) => ({ ...R.DEFAULT_RULES, ...R.V04, armies: ['ASY', 'ENG'], ...over });
// mine: side 0 (Assyria); his: side 1; ground: { square: kind }
const pos = (mine, his, side = 0, ground = {}, rl = rules()) => { const b = new Int8Array(100), t = new Int8Array(100); b[at('a1')] = T.C; b[at('j10')] = T.C + SIDE;
  for (const k in mine) b[at(k)] = mine[k]; for (const k in his) b[at(k)] = his[k] + SIDE; for (const k in ground) t[at(k)] = ground[k]; const s = R.newState(b, t, side, rl); s.start = [42, 42]; return s; };
const gen = (s, f, rl = rules()) => R.genMoves(s, rl).filter((m) => m.f === at(f)), goes = (s, f, to, rl) => gen(s, f, rl).find((m) => m.k === 'm' && m.to === at(to) && m.on === undefined), rides = (s, f, to, rl) => gen(s, f, rl).find((m) => m.to === at(to) && m.on >= 0), shoots = (s, f, to, rl) => gen(s, f, rl).some((m) => m.k === 's' && m.to === at(to));
for (const ty of [T.SB, T.AB, T.CH, T.HO, T.AL]) for (const sd of [0, 1]) ok('piece code of ' + R.NAME[ty], typeOf(ty + SIDE * sd) === ty && sideOf(ty + SIDE * sd) === sd && new Int8Array([ty + SIDE * sd])[0] === ty + SIDE * sd);
for (const f of S.FORMATIONS.ASY) for (const sd of [0, 1]) { const b = new Int8Array(100); S.deploy(b, sd, f, false); S.checkArmy(b, sd, 'ASY'); ok(f.name + ' is worth 42', R.armyValue(b, sd) === 42); }
// The pair, shot at by one longbowman at e8 (in range of e4)
const e5 = { e8: T.LB };
ok('a bare archer is shot', shoots(pos({ e4: T.AB }, e5, 1), 'e8', 'e4'));
ok('not with the shield beside him', !shoots(pos({ e4: T.AB, d4: T.SB }, e5, 1), 'e8', 'e4') && !shoots(pos({ e4: T.AB, f4: T.SB }, e5, 1), 'e8', 'e4'));
ok('nor with it in front', !shoots(pos({ e4: T.AB, e5: T.SB }, { h7: T.LB }, 1), 'h7', 'e4') && R.shielded(pos({ e4: T.AB, e5: T.SB }, {}), at('e4'), rules()));
ok('behind him it is no use, nor cornerwise', shoots(pos({ e4: T.AB, e3: T.SB }, e5, 1), 'e8', 'e4') && shoots(pos({ e4: T.AB, d5: T.SB }, e5, 1), 'e8', 'e4'));
ok('the shield-bearer himself is shot', shoots(pos({ e4: T.SB, d4: T.AB }, e5, 1), 'e8', 'e4'));
ok('two longbowmen get through', shoots(pos({ e4: T.AB, d4: T.SB }, { e8: T.LB, h7: T.LB }, 1), 'e8', 'e4'));
ok('so does a bolt', shoots(pos({ e4: T.AB, d4: T.SB }, { e8: T.SC }, 1), 'e8', 'e4'));
ok('mud parts them', shoots(pos({ e4: T.AB, d4: T.SB }, e5, 1, { d4: TER.MUD }), 'e8', 'e4'));
ok('the rule off, he is shot', shoots(pos({ e4: T.AB, d4: T.SB }, e5, 1), 'e8', 'e4', rules({ pair: false })));
ok('he shoots over his own shield', shoots(pos({ e4: T.AB, e5: T.SB }, { e7: T.BM }), 'e4', 'e7') && !shoots(pos({ e4: T.AB }, { e9: T.BM }), 'e4', 'e9'));
const bare = rules({ pairHolds: false }), beset = { d4: T.BM }; // an enemy right beside him
ok('beset, he can\'t shoot', !shoots(pos({ e4: T.AB }, beset), 'e4', 'd4'));
ok('with his shield up he can, while the rule is on', shoots(pos({ e4: T.AB, e5: T.SB }, beset), 'e4', 'd4') && !shoots(pos({ e4: T.AB, e5: T.SB }, beset), 'e4', 'd4', bare));
// Movement
let s = pos({ e4: T.SB, b2: T.HO, h2: T.AL, c5: T.CH }, { e5: T.BM, i3: T.BM, h3: T.BM });
ok('shield-bearer: 1 any way, taking', goes(s, 'e4', 'e5') && goes(s, 'e4', 'd4') && goes(s, 'e4', 'd5') && !goes(s, 'e4', 'e6'));
ok('levy: takes straight in front and on the forward diagonals, nowhere else', goes(s, 'h2', 'i3') && goes(s, 'h2', 'h3') && !goes(s, 'h2', 'g3'));
ok('levy: steps sideways and back since set 23, but strikes neither way', ['g2', 'i2', 'h1'].every((k) => goes(pos({ h2: T.AL }, {}), 'h2', k) && !goes(pos({ h2: T.AL }, { [k]: T.BM }), 'h2', k)));
ok('before set 23 he only went forward', ['g2', 'i2', 'h1'].every((k) => !goes(pos({ h2: T.AL }, {}, 0, {}, rules({ levyLine: false })), 'h2', k, rules({ levyLine: false }))) && goes(pos({ h2: T.AL }, {}), 'h2', 'h3'));
ok('before set 14 he was stopped by a man in front', !goes(pos({ h2: T.AL }, { h3: T.BM }), 'h2', 'h3', rules({ levyFront: false })));
ok('horse: 2 along rows and columns', goes(s, 'b2', 'b4') && !goes(s, 'b2', 'b5') && !goes(s, 'b2', 'c3'));
ok('chariot: 4 along rows and columns', goes(s, 'c5', 'c9') && !goes(s, 'c5', 'c10') && !goes(s, 'c5', 'd6'));
for (const k of ['WOODS', 'MARSH', 'ROCK', 'MUD', 'DITCH', 'PIT', 'VILLAGE', 'WALL', 'RIVER']) ok('no chariot on ' + k, !goes(pos({ c5: T.CH }, {}, 0, { c6: TER[k] }), 'c5', 'c6') && !goes(pos({ c5: T.CH }, {}, 0, { c6: TER[k] }), 'c5', 'c7'));
ok('but on a hill, where it stops (rule set 22), and over a ford', goes(pos({ c5: T.CH }, {}, 0, { c6: TER.HILL }), 'c5', 'c6') && !goes(pos({ c5: T.CH }, {}, 0, { c6: TER.HILL }), 'c5', 'c7') && goes(pos({ c5: T.CH }, {}, 0, { c6: TER.FORD }), 'c5', 'c7'));
// Riding on
s = pos({ c5: T.CH }, { c7: T.BM }); ok('it may take and stop', goes(s, 'c5', 'c7')); let m = rides(s, 'c5', 'c7'); ok('or take and ride on', m && m.on === at('c8'));
s.w[at('c5')] = 1; let z = R.play(s, m, rules()); ok('it ends past him, wound and all', !z.b[at('c5')] && !z.b[at('c7')] && z.b[at('c8')] === T.CH && z.w[at('c8')] === 1 && !z.w[at('c7')] && z.side === 1);
ok('not onto a man, a wood or off the board', !rides(pos({ c5: T.CH }, { c7: T.BM, c8: T.LB }), 'c5', 'c7') && !rides(pos({ c5: T.CH }, { c7: T.BM }, 0, { c8: TER.WOODS }), 'c5', 'c7') && !rides(pos({ c7: T.CH }, { c10: T.BM }), 'c7', 'c10'));
ok('formed foot are taken but stop it dead', goes(pos({ c5: T.CH }, { c7: T.BM, d7: T.BM }), 'c5', 'c7') && !rides(pos({ c5: T.CH }, { c7: T.BM, d7: T.BM }), 'c5', 'c7'));
ok('and it leaves them alone with that off', !goes(pos({ c5: T.CH }, { c7: T.BM, d7: T.BM }), 'c5', 'c7', rules({ chBreaks: false })));
ok('the rule off, it stops where it takes', !rides(pos({ c5: T.CH }, { c7: T.BM }), 'c5', 'c7', rules({ rideOn: false })));
s = pos({ c8: T.CH }, { c9: T.BM }); m = rides(s, 'c8', 'c9'); ok('on to the last row', m && m.on === at('c10'));
// Random games
const G = +process.argv[2] || 30, FOES = ['ENG', 'MON', 'JPN', 'VIK', 'ROM', 'CAR', 'HUS', 'ASY'], MAPS = ['open', 'ford', 'village', 'hill']; let plies = 0, on = 0; const ends = {};
for (let g = 0; g < G; g++) { const rng = mulberry32(g * 31 + 5), armies = g % 2 ? ['ASY', FOES[(g >> 1) % 8]] : [FOES[(g >> 1) % 8], 'ASY'], rl = rules({ armies, map: MAPS[g % 4], hillWin: 'value', ownTiles: 2, tiles: 'mix', maxPlies: 200 });
  const b = new Int8Array(100), t = new Int8Array(100); S.placeTerrain(t, rng, rl); for (const sd of [0, 1]) S.deploy(b, sd, S.FORMATIONS[armies[sd]][rng() < .5 ? 0 : 1], rng() < .5);
  let x = R.newState(b, t, g % 2, rl);
  while (x.winner < 0) { const ms = R.genMoves(x, rl); if (!ms.length) { x = pass(x); if (x.ply > 300) break; continue; } const taking = ms.filter((q) => q.k === 'm' && x.b[q.to]), l = taking.length && rng() < .5 ? taking : ms, mv = l[Math.floor(rng() * l.length)], men = x.b.filter(Boolean).length, was = x; x = R.play(x, mv, rl); plies++;
    if (mv.on >= 0) { on++; if (typeOf(x.b[mv.on]) !== T.CH || x.b[mv.to] || x.b.filter(Boolean).length !== men - 1) ok('a clean ride through', false); }
    if (men - x.b.filter(Boolean).length > 1 && !x.panic) ok('one man at most lost a move', false);
    for (let q = 0; q < 100; q++) if (typeOf(x.b[q]) === T.CH && was.b[q] !== x.b[q] && [TER.WOODS, TER.MUD, TER.MARSH, TER.ROCK, TER.PIT, TER.DITCH, TER.RIVER].includes(x.t[q])) ok('chariot on bad ground', false); }
  ends[x.reason] = (ends[x.reason] || 0) + 1; }
console.log(`${n} rule checks${process.exitCode ? ', some FAILED' : ' passed'} | ${G} random games ${JSON.stringify(ends)} ${plies} plies, ${on} chariots rode on`);

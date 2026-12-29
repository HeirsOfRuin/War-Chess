// Checks the slope (rules.hillStop): on every hill, for everybody. usage: node sim/check-hill.js [games]
'use strict';
const R = require('../src/war.js'), S = require('../src/setup.js'); const { T, TER } = R, E = R.SIDE;
let ok = 0, bad = 0; const c = (x, what) => { if (x) ok++; else { bad++; console.log('FAILED: ' + what); } };
const at = (n) => (+n.slice(1) - 1) * 10 + n.charCodeAt(0) - 97;
const rl = (army, more) => ({ ...R.DEFAULT_RULES, ...R.V04, advance: 3, armies: [army, 'ENG'], map: 'open', ...more });
const pos = (men, hills, r) => { const b = new Int8Array(100), t = new Int8Array(100); b[at('a1')] = T.C; b[at('j10')] = T.C + E; for (const k in men) b[at(k)] = men[k]; for (const h of hills) t[at(h)] = TER.HILL; return R.newState(b, t, 0, r); };
const goes = (s, r, f, to) => R.genMoves(s, r).some((m) => m.k === 'm' && m.f === at(f) && m.to === at(to));
const try1 = (army, ty, f, to, hills, foe, more) => { const r = rl(army, more); return goes(pos({ [f]: ty, ...(foe ? { [to]: T.MA + E } : {}) }, hills, r), r, f, to); };
// a rider who would cover several squares
c(try1('CAR', T.NU, 'e3', 'e5', ['e5']), 'he may go up and stop at the edge');
c(!try1('CAR', T.NU, 'e3', 'e6', ['e5', 'e6']), 'but no further onto it');
c(!try1('CAR', T.NU, 'e3', 'e6', ['e5']), 'nor over it and down');
c(try1('CAR', T.NU, 'e3', 'e6', ['e5'], false, { hillStop: 0 }), 'without the rule he could');
c(try1('CAR', T.NU, 'e3', 'e5', ['e3', 'e4', 'e5']), 'along the top he rides as ever');
c(try1('CAR', T.NU, 'e3', 'e6', ['e3', 'e4']), 'and down off it');
c(!try1('ENG', T.HK, 'e3', 'e5', ['e5'], true), 'a knight does not charge a man on a hill from two squares off');
c(try1('ENG', T.HK, 'e4', 'e5', ['e5'], true), 'he takes him from the next square');
c(try1('ENG', T.HK, 'e3', 'e5', [], true), 'and on the flat from two');
c(try1('ENG', T.HK, 'e3', 'e5', ['e3', 'e4', 'e5'], true), 'and along the top from two');
c(try1('ENG', T.BM, 'e4', 'e5', ['e5']), 'a man on foot walks up one square');
const D = (r) => [...S.mapTerrain({ map: 'hill', ...r })].filter((x) => x === TER.DITCH).length;
c(D({ hillStop: 1 }) === 0 && D({}) === 2, 'no ditch with the slope; an older battle keeps its own');
// random games on the real hill: nobody is ever found to have gone up and on in one move
let plies = 0, ups = 0; for (let g = 0; g < +(process.argv[2] || 24); g++) { let seed = 77 + g; const rng = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff), A = Object.keys(S.FORMATIONS), a = A[g % 8], d = A[(g * 3 + 1) % 8], r = { ...R.DEFAULT_RULES, ...R.V04, advance: 3, stock: 10, pilumCost: 2, armies: [a, a === d ? A[(g + 3) % 8] : d], map: 'hill', hillWin: 'value', hillTempo: 2, holdPlies: 120 };
  const b = new Int8Array(100); r.armies.forEach((x, sd) => S.deploy(b, sd, S.FORMATIONS[x][g % 2], false)); let s = R.newState(b, S.mapTerrain(r), 0, r);
  while (s.winner < 0 && s.ply < 120) { const ms = R.genMoves(s, r); if (!ms.length) break; const m = ms[Math.floor(rng() * ms.length)];
    if (m.k === 'm' && s.t[m.f] !== TER.HILL) { const end = m.on >= 0 ? m.on : m.to; if (s.t[end] === TER.HILL) { ups++; const dr = Math.sign(R.rowOf(end) - R.rowOf(m.f)), dc = Math.sign(R.colOf(end) - R.colOf(m.f)), was = end - dr * 10 - dc; if (was !== m.f && s.t[was] === TER.HILL) c(false, 'went up and on: ' + JSON.stringify(m)); } }
    s = R.play(s, m, r); plies++; } }
c(ups > 20, 'the random games did climb it');
console.log(`${ok} passed ${bad} failed | ${plies} plies, ${ups} climbs`); process.exit(bad ? 1 : 0);

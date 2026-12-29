// node sim/check-road.js: one army through a campaign (src/road.js)
const R = require('../src/war.js'), S = require('../src/setup.js'), SHOP = require('../src/shop.js'), Q = require('../src/road.js'), { STORY } = require('../src/story.js'), { CAMPAIGNS, ambushOf, battleOf } = require('../src/campaign.js'), { T } = R;
let ok = 0, bad = 0; const c = (x, m) => { if (x) ok++; else { bad++; console.log('FAIL', m); } };
const sum = (o) => Object.values(o).reduce((a, n) => a + n, 0);
const a = Q.start('hannibal'), J = JSON.stringify(a); c(Q.worth(a.men) === 42 && a.purse === 0, 'sets out with the usual army');
for (const id in CAMPAIGNS) for (const b of CAMPAIGNS[id].battles) for (const k of ['before', 'won', 'lost']) c(STORY[id].pages[b.id][k].length > 40, 'a page for ' + b.id + ' ' + k);
const left = { ...a.men, [T.EL]: 1, [T.GA]: 9 }, w = Q.settle(a, true, left, 50);
c(JSON.stringify(a) === J, 'the old state is left alone'); c(w.men[T.EL] === 1 && w.fallen[T.EL] === 1, 'an elephant fell'); c(w.men[T.GA] === 5, 'men who came late go home'); c(w.purse === w.log[0].pay && w.purse >= Q.TUNE.pay && w.purse <= Q.TUNE.pay + Q.TUNE.clean, 'the win is paid');
c(Q.price(w, T.EL) < SHOP.price(T.EL) && Q.price(w, T.GA) === SHOP.price(T.GA), 'the fallen come cheaper');
const h = Q.hire(w, T.EL); c(h.men[T.EL] === 2 && !h.fallen[T.EL] && h.purse === w.purse - Q.price(w, T.EL), 'replaced'); const d = Q.dismiss(h, T.EL); c(d.men[T.EL] === 1 && d.fallen[T.EL] === 1 && d.purse === w.purse, 'and sent back at the same price'); c(Q.dismiss(w, T.GA) === w, 'nobody who came with you can be sold');
const l = Q.settle(a, false, { [T.GA]: 2 }, 40); c(l.purse === 0 && Q.why(l, T.GA) === 'not enough points', 'a loss pays nothing'); const g = Q.again(l); c(JSON.stringify(g.men) === JSON.stringify(a.men) && g.log.length === 0 && g.phase === 'before' && g.at === 0, 'fought again as it was');
const m = Q.march(l); c(m.at === 1 && Q.worth(m.men) >= Q.TUNE.floor && sum(m.men) >= SHOP.FEWEST && sum(m.joined) > 0, 'the beaten are joined by others'); c(!sum(Q.march(Q.settle(a, true, a.men, 9)).joined), 'nobody joins a whole army');
// a thousand roads at random: the ranks always hold, and never pass their limits
let x = 7; const rnd = () => (x = (x * 48271) % 2147483647) / 2147483647; let deepest = 0;
for (const id in CAMPAIGNS) for (let i = 0; i < 1000; i++) { let r = Q.start(id); const A = Q.army(r) ; for (;;) { const b = Q.battleAt(r), f = SHOP.muster(A, r.men, i % 2); const am = Q.hiding(r, ambushOf(battleOf(b.id))), sd = am ? am.side : 0, board = new Int8Array(100); S.deploy(board, sd, f, false); const on = {}; for (const p of board) if (p && R.typeOf(p) !== T.C) on[R.typeOf(p)] = (on[R.typeOf(p)] || 0) + 1;
    if (!Object.keys(r.men).every((t) => (on[t] || 0) === r.men[t])) { c(false, 'everybody stands on the board'); break; } if (am) { S.hide(board, am); deepest++; }
    r = Q.settle(r, rnd() < .5, Object.fromEntries(Object.entries(r.men).map(([t, n]) => [t, Math.floor(rnd() * (n + 1))])), 50); if (r.phase === 'end') break;
    for (let k = 0; k < 40; k++) { const t = SHOP.kinds(A)[Math.floor(rnd() * SHOP.kinds(A).length)]; r = rnd() < .8 ? Q.hire(r, t) : Q.dismiss(r, t); if (r.purse < 0 || sum(r.men) > SHOP.MOST || SHOP.cost(r.men) > Math.max(Q.TUNE.cap, 42)) { c(false, 'within the limits'); break; } } r = Q.march(r); } }
c(deepest > 1000, 'the hidden men were found'); console.log(ok, 'passed', bad, 'failed'); if (bad) process.exit(1);

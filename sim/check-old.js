// Rules that can no longer be chosen (v0.2, unlimited arrows, the lancers' leap): a battle begun under them is played out by them, and nothing new is. node sim/check-old.js (after node play/build.mjs). Needs Playwright.
const { chromium } = require('playwright'), path = require('path');
const FILE = 'file://' + path.join(__dirname, '../dist/campus-martius-offline.html');
let ok = 0, bad = 0; const is = (x, what) => { if (x) ok++; else { bad++; console.log('FAILED', what); } };
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(), errs = []; p.on('pageerror', (e) => errs.push(String(e))); p.setDefaultTimeout(20000);
  await p.goto(FILE); const ready = () => p.waitForFunction(() => window.__wc && window.CM_STORE), K = 'war-chess-play-v3'; await ready(); await p.evaluate(() => CM_STORE.setItem('war-chess-board', 'flat'));
  const put = async (f) => { await p.evaluate(async ([K, f]) => { const g = JSON.parse(CM_STORE.getItem(K) || JSON.stringify(__wc.g)); CM_STORE.setItem(K, JSON.stringify(Object.assign(g, f))); await CM_STORE.settled(); }, [K, f]); await p.reload(); await ready(); };
  const now = () => p.evaluate(() => ({ phase: __wc.g.phase, ver: __wc.g.ver, quiver: __wc.g.quiver, lan: __wc.g.lan, dv: __wc.g.dv, n: __wc.g.moves.length, rec: __wc.g.phase === 'play' ? __wc.record() : '' })), std = (x) => x.ver === 'v03' && x.quiver === 3 && x.lan === 'ride';
  const OLD = { ver: 'v02', quiver: 0, lan: 'leap', dv: 1 };
  // a battle in progress
  await p.locator('[data-go="battles"]').tap(); await p.locator('#quick').tap(); await p.waitForFunction(() => __wc.g.phase === 'play' && __wc.s && __wc.s.side === __wc.g.player);
  await put({ ...OLD, moves: [] }); let x = await now(); is(x.phase === 'play' && x.ver === 'v02' && x.quiver === 0 && x.lan === 'leap', 'an old battle keeps its rules'); is(/Rules: v0\.2/.test(x.rec), 'and its record says so');
  await p.waitForFunction(() => __wc.s.side === __wc.g.player); await p.evaluate(() => __wc.apply(__wc.legal()[0])); await p.waitForFunction(() => __wc.s.side === __wc.g.player && __wc.g.moves.length >= 2); const rec = (await now()).rec; await p.waitForTimeout(400); await p.reload(); await ready(); is((await now()).rec === rec, 'it is played on, saved and opened again the same');
  // the next one, from that battle's menu
  await p.locator('[data-open="menu"]').tap(); await p.locator('#new').first().tap(); await p.waitForTimeout(400); const sure = p.locator('#new'); if ((await now()).phase !== 'muster' && await sure.count()) await sure.first().tap(); await p.waitForTimeout(300); x = await now(); is(x.phase === 'muster' && std(x) && x.dv === 23, 'the next battle has today\'s: ' + JSON.stringify([x.phase, x.ver, x.quiver, x.lan, x.dv]));
  // a set-up page left with old choices on it
  await put({ ...OLD, dv: 23 }); x = await now(); is(x.phase === 'muster' && std(x), 'old choices left on the set-up page are cleared');
  await p.locator('[data-go="settings"]').first().tap(); await p.locator('[data-go="settings/rules"]').tap(); is(await p.locator('.opts select').count() === 11, 'eleven choices for testing are left: ' + await p.locator('.opts select').count());
  const names = await p.evaluate(async () => { const src = document.documentElement.innerHTML; return ['ver', 'quiver', 'qsc', 'lan', 'counter'].filter((n) => src.includes(`name="${n}"`)); }); is(!names.length, 'and none is offered: ' + names);
  // rule set 23: every levy steps alike, and a hirdman became a bondi. A battle begun under 22 keeps its army and its step, and a layout of the player's own is mended for the next
  await p.goto(FILE); await ready(); const viking = async (dv) => { await put({ dv, phase: 'array', mine: 'VIK', foe: 'ENG', map: 'open', player: 0, first: 'me', form: 0, eform: 0, mirror: false, emirror: false, men: null, battle: null, more: 'std' }); await p.locator('#begin').tap(); await p.waitForFunction(() => __wc.g.phase === 'play');
    return p.evaluate(() => { const { R, g, rules } = __wc, rl = rules(), n = (t) => g.b0.filter((x) => x === t).length, b = new Int8Array(100); b[44] = R.T.VB; b[0] = R.T.C; b[99] = R.T.C + 32; return [g.dv, n(R.T.VH), n(R.T.VB), R.genMoves(R.newState(b, new Int8Array(100), 0, rl), rl).filter((m) => m.f === 44).length].join(); }); };
  const v22 = await viking(22), v23 = await viking(23);
  is(v22 === '22,4,10,1', 'a battle begun under 22: ' + v22); is(v23 === '23,3,11,4', 'and one under 23: ' + v23);
  is(!errs.length, 'no errors: ' + errs[0]); await b.close(); console.log('old rules', ok, 'passed', bad, 'failed'); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('old rules check broke:', e.message.split('\n').slice(0, 5).join(' | ')); process.exit(1); });

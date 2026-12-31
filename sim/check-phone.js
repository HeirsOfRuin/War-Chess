// Phone manners: the Back button, sound when the phone is put away, the icon. node sim/check-phone.js (after node play/build.mjs). Needs Playwright.
// Plays the offline game from its file. Playwright's "back" is not a thumb on a real phone: Chrome also skips history entries made without a tap, which only a phone shows.
const { chromium } = require('playwright'), path = require('path');
const FILE = 'file://' + path.join(__dirname, '../dist/campus-martius-offline.html');
let ok = 0, bad = 0; const is = (x, what) => { if (x) ok++; else { bad++; console.log('FAILED', what); } };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }), p = await c.newPage(), errs = []; p.setDefaultTimeout(20000);
  p.on('pageerror', (e) => errs.push(String(e))); await p.addInitScript(() => { try { localStorage.setItem('war-chess-board', 'flat'); } catch (e) {} });
  await p.goto('about:blank'); await p.goto(FILE, { waitUntil: 'load' }); await p.waitForFunction(() => window.__wc); const wait = (n = 250) => p.waitForTimeout(n);
  const head = () => p.evaluate(() => document.querySelector('.pagehead h2')?.textContent || 'HOME'), here = () => p.evaluate(() => typeof __wc === 'object'), held = () => p.evaluate(() => history.state && history.state.cm || 0);
  const back = async () => { await p.evaluate(() => history.back()).catch(() => {}); await wait(); }, tap = async (s) => { await p.locator(s).first().tap(); await wait(); };
  is(await p.evaluate(() => !document.getElementById('opening') && !!document.querySelector('link[rel=icon]').href), 'the opening picture has gone and there is an icon');

  // the menu
  await tap('[data-go="campaigns"]'); await tap('[data-go="campaigns/harald"]'); const deep = await head(); is(await held() === 2, 'two pages deep, two steps back');
  await back(); is(await head() !== deep && await head() !== 'HOME', 'Back climbs one page'); await back(); is(await head() === 'HOME' && await here(), 'and again to the front page');
  await tap('[data-go="scenarios"]'); await tap('[data-go="scenarios/hannibal"]'); await tap('[data-go="scenarios/hannibal/cannae"]'); await tap('#up'); await wait(300); is(await held() === 2, 'the page\'s own Back takes its step away too: ' + await held());
  await back(); await back(); is(await head() === 'HOME', 'so none is left over');

  // laying the ground, then a battle
  const S = () => p.evaluate(() => ({ phase: __wc.g.phase, n: __wc.g.moves ? __wc.g.moves.length : 0, drawer: !document.getElementById('drawer').hidden, leave: !document.getElementById('leave').hidden }));
  await tap('[data-go="battles"]'); await tap('#go'); let s = await S(); const first = s.phase;
  { is(first === 'ground', 'the ground is being laid'); await back(); s = await S(); is(s.phase === 'muster' && await head() === 'Battles', 'Back from laying the ground is the page you came from'); }
  await tap('#quick'); await p.waitForFunction(() => __wc.s && __wc.s.side === __wc.g.player && __wc.g.phase === 'play');
  await p.evaluate(() => __wc.apply(__wc.legal()[0])); await p.waitForFunction(() => __wc.s.side === __wc.g.player && __wc.g.moves.length >= 2); const rec = await p.evaluate(() => __wc.record());
  await tap('[data-open="menu"]'); is((await S()).drawer, 'the battle\'s menu is open'); await back(); s = await S(); is(!s.drawer && s.phase === 'play' && !s.leave, 'Back closes it and stays in the battle');
  await back(); s = await S(); is(s.phase === 'play' && s.leave && s.n >= 2, 'Back again says how to leave, and leaves nothing'); if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
  await p.locator('#top').tap({ position: { x: 5, y: 5 } }); await wait(); is(!(await S()).leave && await held() === 1, 'a tap means you stayed'); await back(); is((await S()).leave, 'and it asks again next time');
  await back(); is(!(await here()), 'pressed twice, it leaves'); await p.goto(FILE); await wait(500); is(await p.evaluate(() => __wc.record()) === rec, 'and the battle is there on coming back');
  await tap('[data-open="menu"]'); await p.reload(); await wait(500); is(await p.evaluate(() => __wc.record()) === rec, 'or on loading the page again'); await tap('[data-open="menu"]'); await tap('#close'); await wait(300); is(await held() === 1, 'with its steps back in order: ' + await held());

  // put away and taken out
  const sound = (h) => p.evaluate(async (h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); await new Promise((r) => setTimeout(r, 400)); return window.ctxs.map((x) => x.state).join(); }, h);
  await p.addInitScript(() => { window.ctxs = []; const A = window.AudioContext; window.AudioContext = class extends A { constructor(...a) { super(...a); window.ctxs.push(this); } }; }); await p.reload(); await wait(500);
  is(await sound(true) === 'suspended', 'put away before anything is touched, it is silent'); await sound(false); await tap('[data-open="menu"]'); is(await sound(false) === 'running', 'sound is on'); is(await sound(true) === 'suspended', 'put away, it stops'); is(await sound(false) === 'running', 'taken out, it is back');
  await tap('#close'); const q = p.locator('#sound'); await q.tap(); await sound(true); is(await p.evaluate(() => { let n = 0; const o = window.ctxs[0].resume; window.ctxs[0].resume = function () { n++; return o.call(this); }; Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); return n; }) === 0, 'turned off, it stays off');
  // the phone's own bars, which lie over an app's page: nothing of the menu may end up under them (the author's phone, 2026-12-31: Settings lay under Android's buttons)
  { const q = await (await b.newContext({ viewport: { width: 360, height: 808 }, hasTouch: true, isMobile: true })).newPage(), cdp = await q.context().newCDPSession(q); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 52, topMax: 52, bottom: 48, bottomMax: 48 } });
    await q.addInitScript(() => { try { localStorage.setItem('war-chess-board', 'flat'); } catch (e) {} }); await q.goto(FILE); await q.waitForFunction(() => window.__wc);
    const low = () => q.evaluate(() => { scrollTo(0, 1e6); return innerHeight - Math.max(...[...document.querySelectorAll('#muster button')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect().bottom)); }), seen = [];
    seen.push(['home', await low()]); for (const go of ['campaigns', 'scenarios', 'battles', 'settings']) { await q.evaluate(() => scrollTo(0, 0)); await q.locator(`[data-go="${go}"]`).first().tap(); await q.waitForTimeout(250); seen.push([go, await low()]); await q.locator('#up').tap(); await q.waitForTimeout(250); }
    is(seen.every((x) => x[1] >= 48), 'every page of the menu ends above the phone\'s buttons: ' + JSON.stringify(seen)); await q.close(); }
  { const q = await (await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true })).newPage(); await q.addInitScript(() => { try { localStorage.setItem('war-chess-board', 'flat'); } catch (e) {} }); await q.goto(FILE); await q.waitForFunction(() => window.__wc);
    is(await q.evaluate(() => document.documentElement.scrollHeight <= innerHeight), 'the front page fits a small phone whole'); await q.locator('[data-go="campaigns"]').tap(); const [all, seen] = await q.evaluate(() => [document.querySelectorAll('[data-go^="campaigns/"]').length, document.querySelectorAll('.plate.scene').length]); is(all > 0 && all === seen, `every campaign has its picture (node play/scenes.mjs <id>): ${seen} of ${all}`);
    await q.locator('[data-go^="campaigns/"]').first().tap(); await q.locator('#up').tap(); await q.locator('#up').tap(); is(await q.evaluate(() => !!document.querySelector('.plate.lead') && document.documentElement.scrollHeight <= innerHeight), 'and still does with a campaign under way'); }
  // The marks of the hill, on the smallest phone: one row, none cut, and the same in words when tapped.
  { const q = await (await b.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true })).newPage(); q.on('pageerror', (e) => errs.push(String(e))); await q.addInitScript(() => { try { localStorage.setItem('war-chess-board', 'flat'); } catch (e) {} }); await q.goto(FILE); await q.waitForFunction(() => window.__wc);
    await q.locator('[data-go="scenarios"]').tap(); await q.locator('[data-go="scenarios/hill"]').tap(); await q.locator('#quick').tap(); await q.waitForFunction(() => __wc.g.phase === 'play' && __wc.s.side === __wc.g.player);
    const m = await q.evaluate(() => { const r = document.querySelector('.marks'), b = r.getBoundingClientRect(), k = [...r.children].map((x) => x.getBoundingClientRect()); return { n: k.length, row: k.every((x) => x.top === k[0].top), fits: k.every((x) => x.left >= b.left && x.right <= b.right) && [...r.children].every((x) => x.scrollWidth <= x.clientWidth), tall: b.height, said: r.getAttribute('aria-label') }; });
    is(m.n >= 3 && m.row && m.fits && m.tall >= 44, 'the hill\'s marks fit one row: ' + JSON.stringify(m)); await q.locator('.marks').tap(); const t = await q.locator('#drawerBody').textContent(); is(/On the hill:/.test(t) && /turns each left/.test(t) && m.said.split('. ').every((x) => t.includes(x.replace(/\.$/, ''))), 'and a tap says them in words'); await q.locator('#close').tap(); }
  // What a piece is worth, for either side's, on tapping it.
  { const q = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); q.on('pageerror', (e) => errs.push(String(e))); await q.addInitScript(() => { try { localStorage.setItem('war-chess-board', 'flat'); } catch (e) {} }); await q.goto(FILE); await q.waitForFunction(() => window.__wc);
    await q.locator('[data-go="battles"]').tap(); await q.locator('#quick').tap(); await q.waitForFunction(() => __wc.g.phase === 'play' && __wc.s.side === __wc.g.player);
    const wrong = await q.evaluate(() => { const { s, R, g } = __wc, out = [], seen = new Set(); for (let i = 0; i < 100; i++) { const p = s.b[i]; if (!p || seen.has(p)) continue; seen.add(p); __wc.tap(i); const el = document.querySelector('#unit em'), v = R.VALUE[R.typeOf(p)], want = R.typeOf(p) === R.T.C ? 'worth the battle' : `${v} point${v === 1 ? '' : 's'}`; if (!el || el.textContent !== want) out.push(`${R.NAME[R.typeOf(p)]}: ${el && el.textContent}, not ${want}`); } return seen.size > 8 ? out : ['only ' + seen.size]; });
    is(!wrong.length, 'every piece, theirs too, says what it is worth: ' + wrong[0]); await q.locator('#unitMore').tap(); is(/Moves:/.test(await q.locator('#drawerBody').textContent()), 'and More opens for an enemy'); }
  is(!errs.length, 'no errors: ' + errs[0]); await b.close(); console.log('phone', ok, 'passed', bad, 'failed'); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('phone check broke:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });

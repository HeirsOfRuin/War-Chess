// The offline game, opened from a file with the network off: node sim/check-offline.js (after node play/build.mjs). Needs Playwright.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), os = require('os');
const FILE = 'file://' + path.join(__dirname, '../dist/campus-martius-offline.html');
let ok = 0, bad = 0; const is = (x, what) => { if (x) ok++; else { bad++; console.log('FAILED', what); } };
(async () => {
  const home = () => fs.mkdtempSync(path.join(os.tmpdir(), 'cm-')), dirs = [], open = async (dir) => { const c = await chromium.launchPersistentContext(dir, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await c.setOffline(true); const p = c.pages()[0] || await c.newPage(); p.errs = []; p.net = [];
    p.on('pageerror', (e) => p.errs.push(String(e))); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GL Driver|GPU stall|WebGL|AudioContext was not allowed/.test(m.text())) p.errs.push(m.text()); }); p.on('request', (r) => { if (!/^(file|blob|data):/.test(r.url())) p.net.push(r.url()); }); await p.goto(FILE); return [c, p]; };
  const ready = (p) => p.waitForFunction(() => __wc.T3, null, { timeout: 60000 }).then(() => true, () => false), go = async (p, to) => { for (const x of to) { await p.locator(`[data-go="${x}"]`).first().click(); } };
  const A = home(), B = home(); dirs.push(A, B);
  let [c, p] = await open(A);
  is(await ready(p), 'the 3D board starts');
  is((await p.evaluate(async () => { const f = ['400 17px Alegreya', '700 17px Alegreya', 'italic 400 17px Alegreya', '500 17px "Alegreya SC"', '700 19px Cinzel']; await Promise.all(f.map((x) => document.fonts.load(x, 'Žižka'))); return f.every((x) => document.fonts.check(x, 'Žižka')) && [...document.fonts].filter((x) => x.status === 'loaded').length; })) >= 8, 'the fonts are inside');
  await go(p, ['campaigns', 'campaigns/harald']); await p.click('#quick');
  await p.waitForFunction(() => __wc.s && __wc.s.side === __wc.g.player && __wc.g.phase === 'play', null, { timeout: 60000 });
  await p.evaluate(() => __wc.apply(__wc.legal()[0])); await p.waitForFunction(() => __wc.s.side === __wc.g.player && __wc.g.moves.length >= 2, null, { timeout: 60000 });
  is(true, 'the enemy answers'); await p.waitForTimeout(3000);
  is(await p.evaluate(() => { const b = __wc.T3.blocks; return !b || Object.values(b).every((x) => !x || Object.keys(x).length); }), 'no carved figure is missing');
  const was = await p.evaluate(() => __wc.record()); is(!p.net.length, 'nothing is asked of the network: ' + p.net[0]); is(!p.errs.length, 'no errors: ' + p.errs[0]); if (process.argv[2]) await p.screenshot({ path: process.argv[2] });
  await c.close(); [c, p] = await open(A); await p.waitForTimeout(500);
  is(await p.evaluate(() => __wc.record()) === was, 'closed and opened again, the battle is where it was');
  // carried to a second device
  await p.evaluate(() => { navigator.clipboard.writeText = async (t) => { window.held = t; }; });
  await p.click('[data-open="menu"]'); await p.click('#new'); await p.click('#new'); is(await p.evaluate(() => __wc.g.phase) === 'muster', 'back to the menu');
  while (!(await p.locator('[data-go="settings"]').count())) await p.locator('#up, [data-up], .pagehead button').first().click();
  await go(p, ['settings', 'settings/saves']); await p.click('#savesCopy'); await p.waitForFunction(() => window.held); const text = await p.evaluate(() => window.held); await c.close();
  [c, p] = await open(B); await go(p, ['settings', 'settings/saves']);
  const tell = async (t) => { await p.fill('#savesText', t); await p.click('#savesLoad'); await p.waitForTimeout(200); return p.locator('#savesTold').textContent().catch(() => ''); }, kept = () => p.evaluate(() => localStorage.getItem('campus-martius-roads'));
  is(/not a copy/.test(await tell('hello')), 'nonsense is turned away'); is(/missing/.test(await tell(text.slice(0, 200))), 'half a copy is turned away');
  is(/damaged/.test(await tell(text.replace('"id":"harald"', '"id":"nobody"'))), 'damaged saves are turned away'); is(!(await kept() || '').includes('harald'), 'and nothing was written');
  if (process.argv[3]) await p.screenshot({ path: process.argv[3] });
  await p.fill('#savesText', 'pasted from a message: ' + text + '\n'); await Promise.all([p.waitForNavigation(), p.click('#savesLoad')]); is((await kept() || '').includes('"harald"'), 'whole ones are taken in');
  is(await p.locator('text=Go on with Harald').count() === 1, 'and the campaign is offered'); is(!p.errs.length, 'no errors on the second device: ' + p.errs[0]); await c.close();
  for (const d of dirs) fs.rmSync(d, { recursive: true, force: true }); console.log('offline', ok, 'passed', bad, 'failed'); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('offline check broke:', e.message.split('\n').slice(0, 6).join(' | ')); process.exit(1); });

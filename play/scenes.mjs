// A picture for each campaign on the menu: its leader and his men, with the country they fought in behind them. Taken from the game's own figures and ground.
// usage: node play/build.mjs && node play/scenes.mjs [id,id]   ->  play/scenes/<id>.webp, then node play/build.mjs again to put them in the page.
// Needs Playwright. A new campaign gets a picture by itself; MOOD only chooses its weather and who stands where. The pictures are committed, so an ordinary build needs none of this.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), root = join(dirname(fileURLToPath(import.meta.url)), '..'), { CAMPAIGNS } = require('../src/campaign.js'), { TROOPS } = await import('../art3d/troops.js');
// sky: top and foot. ridge: the hills from far to near. sun: colour and strength. ground: what lies behind the men, far row first (., woods w, hill h, water r, wall W T, village v).
// men: which kinds stand by him, nearest first; any the army hasn't got are left out.
const ANY = { sky: ['#7d9cb8', '#f0dcb4'], ridge: ['#a9b0ac', '#8a9682', '#66764f'], sun: ['#ffe2b0', 3], ground: ['wwhhhhwwww', '..........'] };
const MOOD = {
  hannibal: { sky: ['#5f8cb8', '#f3e3c8'], ridge: ['#e9edf0', '#a7b4c0', '#6f7f62'], peaks: 1, ground: ['.wwww.www.', '..........'], men: ['EL', 'NU', 'AF', 'GA', 'SL'] },
  zizka: { sky: ['#8a7a70', '#f2c27a'], ridge: ['#c09a72', '#94784e', '#6a6038'], sun: ['#ffc583', 3.4], ground: ['wwwwwwwwww', '..........'], men: ['WW'] },
  edward: { sky: ['#50606e', '#e8d3a8'], ridge: ['#93a09c', '#71845f', '#526b3c'], ground: ['wwwhhhhhww', '....hhhh..'], men: ['LB', 'HK', 'BL'] },
  yoshitsune: { sky: ['#6e7ba0', '#f6c3a0'], ridge: ['#a99bb0', '#7f86a0', '#5f7a7c'], sun: ['#ffd0a8', 3], ground: ['wwrrrrrrrr', '.rrrrrrrrr'], men: ['JM'] },
  subutai: { sky: ['#8fb0c4', '#f0dfae'], ridge: ['#cdbf94', '#b7a66e', '#9b9350'], low: 1, sun: ['#ffe8c4', 3.2], ground: ['hhhh...hhh', '..........'], men: ['HA', 'HL', 'KS'] },
  trajan: { sky: ['#6b8798', '#dfe0cc'], ridge: ['#9fb0b0', '#64806c', '#3f5e40'], peaks: 1, sun: ['#fff0d4', 2.7], ground: ['wwwwwwwwww', 'www....www'], men: ['LG', 'EQ', 'SC'] },
  sennacherib: { sky: ['#b89a6a', '#f8dfa4'], ridge: ['#d9b880', '#c49c60', '#a68448'], low: 1, sun: ['#ffd898', 3.6], ground: ['WWWTWWWTWW', '..........'], men: ['CH'] },
  harald: { sky: ['#5c6e80', '#cfd8d6'], ridge: ['#a4b2ba', '#6d8288', '#41584e'], peaks: 1, sun: ['#eef2f4', 2.6], ground: ['wwwwrrrrww', 'ww.....www'], men: ['VH', 'VC'] },
};
const W = 860, H = 300, only = (process.argv[2] || '').split(',').filter(Boolean), out = process.env.OUT || join(root, 'play/scenes'); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const [id, c] of Object.entries(CAMPAIGNS)) { if (only.length && !only.includes(id)) continue;
  const p = await (await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 })).newPage(); p.setDefaultTimeout(60000); p.on('pageerror', (e) => console.log(id, String(e).slice(0, 200)));
  await p.goto('file://' + join(root, 'dist/campus-martius-offline.html')); await p.waitForFunction(() => window.__wc && __wc.T3);
  const url = await p.evaluate(async ({ army, kinds, mood, W, H }) => {
    const { THREE } = await import(CM_FILE('kit.js')), T = __wc.T3, el = T.el; T.onView = null; document.body.innerHTML = ''; document.body.append(el); el.style.cssText = `position:fixed;inset:0;width:${W}px;height:${H}px;display:block`; T.still = true; T.fit(); T.frame = () => {}; T.follow = () => false;
    // the country
    const K = { '.': 0, w: 1, h: 3, r: 6, W: 13, T: 14, v: 11 }, t = Array(100).fill(0); mood.ground.forEach((l, i) => [...l].forEach((ch, x) => { t[(9 - i) * 10 + x] = K[ch] ?? 0; }));
    // the men: him in front to the right of the middle, the rest by turns on either side of him and behind; the left is where the name goes
    const first = (mood.men || []).filter((k) => kinds.includes(k)), men = first.concat(kinds.filter((k) => !first.includes(k)));
    const at = [35, 37, 46, 44, 48, 55, 57, 53, 47, 45, 58, 54, 56], pieces = [{ q: 26, key: 'C' }, ...at.map((q, i) => ({ q, key: men[i < 2 ? i % men.length : Math.floor(i / 1.7) % men.length] }))].map((x, i) => ({ ...x, army, side: 1, max: 0, w: false, man: i * 3 + 2 }));
    T.update({ t, pieces, map: 'open' }); T.v = 'look'; T.close = true; let n = 0; while (!T.fine && n++ < 400) T.finer(); T.place(); n = 0; while (T.want?.size && n++ < 60) T.others(); T.place();
    const keep = new Set([T.field, T.figures, T.tokens, T.sun, T.sky, T.sun.target]); for (const o of T.scene.children) if (!keep.has(o)) o.visible = false;
    const haze = new THREE.Color(mood.sky[1]).lerp(new THREE.Color(mood.ridge[2]), .35), foot = '#' + haze.getHexString();
    // the sky, and hills that fade as they go back
    const cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; const g = cv.getContext('2d'), sky = g.createLinearGradient(0, 0, 0, H * 1.15); sky.addColorStop(0, mood.sky[0]); sky.addColorStop(1, mood.sky[1]); g.fillStyle = sky; g.fillRect(0, 0, W * 2, H * 2);
    let s = army.charCodeAt(0) * 7 + army.charCodeAt(1); const rnd = () => (s = (s * 16807 + 11) % 2147483647) / 2147483647; for (let i = 0; i < 20; i++) rnd();
    for (let i = 0; i < 26; i++) { const x = rnd() * W * 2, y = 30 + rnd() * H * .7, w = 90 + rnd() * 260, q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(255,246,226,.3)'); q.addColorStop(1, 'rgba(255,246,226,0)'); g.save(); g.translate(x, y); g.scale(w, 9 + rnd() * 20); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); }
    mood.ridge.forEach((ink, i) => { const base = H * (.86 + i * .1), high = (mood.low ? 26 : mood.peaks && i < 2 ? 150 - i * 50 : 70) , pts = []; let a = 0; const f = [rnd() * 9, rnd() * 9, rnd() * 9]; for (let x = 0; x <= W * 2; x += 6) { const u = x / 190 + i * 3, y = (Math.sin(u + f[0]) * .5 + Math.sin(u * 2.3 + f[1]) * .27 + (mood.peaks && i < 2 ? Math.abs(Math.sin(u * 1.4 + f[2])) * .5 : Math.sin(u * 4.7 + f[2]) * .1)) * high * .6 + rnd() * (mood.peaks ? 5 : 2); pts.push([x, base - y]); }
      const top = Math.min(...pts.map((q) => q[1])), fill = g.createLinearGradient(0, top, 0, base + 90); fill.addColorStop(0, ink); fill.addColorStop(.9, foot); fill.addColorStop(1, foot); g.fillStyle = fill; g.beginPath(); g.moveTo(0, H * 2); for (const q of pts) g.lineTo(...q); g.lineTo(W * 2, H * 2); g.fill(); });
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = 'srgb'; T.scene.background = tex; T.scene.backgroundIntensity = 1; T.gl.toneMappingExposure = 1.12;
    T.scene.fog.color = haze; T.scene.fog.near = 6.5; T.scene.fog.far = 19;
    T.sun.color.set(mood.sun[0]); T.sun.intensity = mood.sun[1]; T.sun.position.set(-8, 7.5, 6.5); T.sky.color.set(mood.sky[1]);
    const far = new THREE.Mesh(new THREE.PlaneGeometry(90, 60).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#8d8a4e', roughness: 1 })); far.position.y = -.12; T.scene.add(far);
    const cam = T.cam; cam.fov = 21; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.position.set(.55, 1.02, 6.9); cam.lookAt(.05, .69, 0); await new Promise((f) => setTimeout(f, 1500)); T.place(); // the badges on the bases are pictures, and come late
    T.gl.shadowMap.needsUpdate = true; T.gl.render(T.scene, cam); const small = document.createElement('canvas'); small.width = 1000; small.height = Math.round(1000 * H / W); const k = small.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(el, 0, 0, small.width, small.height); return small.toDataURL('image/webp', .74);
  }, { army: c.army, kinds: Object.keys(TROOPS[c.army]).filter((k) => k !== 'C'), mood: { ...ANY, ...MOOD[id] }, W, H });
  const buf = Buffer.from(url.split(',')[1], 'base64'); writeFileSync(join(out, id + '.webp'), buf); console.log(id, (buf.length / 1024).toFixed(0) + ' KB'); await p.close(); }
await b.close();

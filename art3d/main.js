import { THREE } from './kit.js';
import { buildTroop } from './troops.js';
import { makeGround, makeFrame, X, Z } from './ground.js';
import { SCENES, DEFS, BADGES } from './data.js';
const $ = (s) => document.querySelector(s), ARMY = ['ROM', 'CAR'], ANAME = ['Rome', 'Carthage'], ENAMEL = ['#5a2a55', '#1b6763'], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = $('#wait');
let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('#view'), antialias: true }); } catch (e) { wait.textContent = 'This browser can\'t show 3D here.'; throw e; }
renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .98;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#cdbd9d'); scene.fog = new THREE.Fog('#cdbd9d', 60, 140);
const cam = new THREE.PerspectiveCamera(32, 1, .1, 160);

// Light: a low warm sun from the left, sky and table bounce, and a small painted room for the metal to reflect.
scene.add(new THREE.HemisphereLight('#fff3dc', '#8a7350', .95));
const sun = new THREE.DirectionalLight('#ffe2b0', 3.1); sun.position.set(-7, 11, 5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -7.6, right: 7.6, top: 7.6, bottom: -7.6, near: 2, far: 26 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .018; scene.add(sun);
{ const room = new THREE.Scene(), wall = (c, p, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), new THREE.MeshBasicMaterial({ color: c })); m.position.set(...p); room.add(m); };
  room.background = new THREE.Color('#a58d66'); wall('#fff4d8', [0, 9, 0], [9, .1, 9]); wall('#fffaf0', [-9, 3, 3], [.1, 6, 7]); wall('#4a3320', [0, -5, 0], [20, .1, 20]); wall('#6d86a0', [9, 3, -2], [.1, 5, 8]);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(room, .04).texture; scene.environmentIntensity = .95; }

const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .74, side: THREE.DoubleSide }), metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, metalness: .55, side: THREE.DoubleSide });
const land = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95 }), waterMat = new THREE.MeshStandardMaterial({ color: '#4f8793', roughness: .12, metalness: .1, transparent: true, opacity: .8 }), bog = new THREE.MeshStandardMaterial({ color: '#4d5a3c', roughness: .15, transparent: true, opacity: .78 });
const gold = new THREE.MeshStandardMaterial({ color: '#dba93c', roughness: .3, metalness: .9 }), hurt = new THREE.MeshStandardMaterial({ color: '#c2281c', roughness: .4, emissive: '#7a120a', emissiveIntensity: .5 });
const enamel = ENAMEL.map((color) => new THREE.MeshStandardMaterial({ color, roughness: .28, metalness: .15 }));
const meshes = (m) => ['paint', 'metal'].map((k) => [m.geometry(k), k === 'paint' ? paint : metal]).filter((x) => x[0]);
for (const [g, mat] of meshes(makeFrame())) { const o = new THREE.Mesh(g, mat); o.receiveShadow = true; scene.add(o); }
{ const cloth = new THREE.Mesh(new THREE.CircleGeometry(46, 48), new THREE.MeshStandardMaterial({ color: '#b3a083', roughness: 1 })); cloth.rotation.x = -Math.PI / 2; cloth.position.y = -.56; cloth.receiveShadow = true; scene.add(cloth); }

// Files and ranks, painted in brass on the rails.
function label(txt, x, z) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e9cf82'; g.font = '700 46px "Alegreya SC", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 32, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const o = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshBasicMaterial({ map: t, transparent: true })); o.rotation.x = -Math.PI / 2; o.position.set(x, .068, z); scene.add(o); }
Promise.race([document.fonts.load('700 46px "Alegreya SC"'), new Promise((r) => setTimeout(r, 1500))]).catch(() => {}).then(() => { for (let i = 0; i < 10; i++) { label('abcdefghij'[i], X(i), 5.29); label(String(i + 1), -5.29, Z(i)); } dirty = true; });

// The badge printed on each base: what the plan view shows.
const badgeMat = {};
for (const [k, svg] of Object.entries(BADGES)) { const mat = badgeMat[k] = new THREE.MeshStandardMaterial({ color: ENAMEL[k.startsWith('ROM') ? 0 : 1], roughness: .4 }), im = new Image();
  im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mat.map = t; mat.color.set('#fff'); mat.needsUpdate = true; dirty = true; };
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="2 2 96 96" width="256" height="256">${DEFS}${svg}</svg>`); }

const BASE = .1, baseGeo = new THREE.CylinderGeometry(.385, .41, BASE * .8, 36), rimGeo = new THREE.TorusGeometry(.392, .02, 8, 44).rotateX(Math.PI / 2), topGeo = new THREE.CircleGeometry(.374, 36).rotateX(-Math.PI / 2), lowRim = new THREE.TorusGeometry(.412, .014, 6, 44).rotateX(Math.PI / 2);
const troopGeo = {}; const troop = (a, k) => troopGeo[a + k] ||= meshes(buildTroop(a, k));

let field = null, S, H, figures, dirty = true, sel = null, map = 'river', view = 'table';
const marks = new THREE.Group(); scene.add(marks);
function lay(name) {
  if (field) { scene.remove(field); field.traverse((o) => { if (o.userData.own) o.geometry.dispose(); }); }
  field = new THREE.Group(); figures = new THREE.Group(); S = SCENES[name]; const G = makeGround(S.t); H = G.height;
  const add = (g, mat, cast, to = field) => { const o = new THREE.Mesh(g, mat); o.castShadow = cast; o.receiveShadow = true; to.add(o); return o; };
  add(G.geometry, land, true).userData.own = 1; for (const [g, mat] of meshes(G.props)) add(g, mat, true).userData.own = 1;
  for (const [x, z, h, y, marsh] of G.water) { const o = add((marsh ? new THREE.CircleGeometry(h, 11) : new THREE.PlaneGeometry(h * 2, h * 2)).rotateX(-Math.PI / 2), marsh ? bog : waterMat, false); o.position.set(x, y, z); o.userData.own = 1; }
  const groups = {}; for (const p of S.pieces) (groups[ARMY[p.side] + p.key] ||= []).push(p);
  const inst = (g, mat, list, turn, to, cast = true, dy = 0) => { const o = new THREE.InstancedMesh(g, mat, list.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
    list.forEach((p, i) => { const r = Math.floor(p.q / 10), c = p.q % 10; q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn(p)); o.setMatrixAt(i, m.compose(new THREE.Vector3(X(c), H(r, c) + dy, Z(r)), q, one)); }); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; to.add(o); };
  // Your own men stand three-quarters on, so their shields can be seen from behind.
  const face = (p) => (p.side ? .28 : Math.PI - .85) + (/EQ|NU/.test(p.key) ? (p.side ? .75 : -.5) : 0) + ((p.q * 37) % 10 - 5) * .012;
  for (const [k, list] of Object.entries(groups)) { for (const [g, mat] of troop(k.slice(0, 3), k.slice(3))) inst(g, mat, list, face, figures, true, BASE); inst(topGeo, badgeMat[k], list, () => 0, field, false, BASE * .905); }
  for (const sd of [0, 1]) { const list = S.pieces.filter((p) => p.side === sd); inst(baseGeo, enamel[sd], list, () => 0, field, true, BASE * .45); }
  const ok = S.pieces.filter((p) => !p.w), bad = S.pieces.filter((p) => p.w); inst(rimGeo, gold, ok, () => 0, field, true, BASE * .84); inst(lowRim, gold, ok, () => 0, field, true, .018); if (bad.length) { inst(rimGeo, hurt, bad, () => 0, field, true, BASE * .84); inst(lowRim, hurt, bad, () => 0, field, true, .018); }
  field.add(figures); scene.add(field); figures.visible = view !== 'plan'; pick(null); dirty = true;
}
const disc = new THREE.CircleGeometry(.17, 28).rotateX(-Math.PI / 2), ring = new THREE.RingGeometry(.4, .47, 44).rotateX(-Math.PI / 2), glow = (c, o) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }), MV = glow('#fff6d2', .82), TK = glow('#d0301f', .9), PK = glow('#ffd45e', 1);
function pick(p) {
  sel = p; marks.clear(); const card = $('#card'); card.hidden = !p; dirty = true; if (!p) return;
  const mark = (q, g, m) => { const r = Math.floor(q / 10), c = q % 10, o = new THREE.Mesh(g, m); o.position.set(X(c), H(r, c) + .035, Z(r)); marks.add(o); };
  mark(p.q, ring, PK); for (const [to, k] of p.moves) mark(to, k ? ring : disc, k ? TK : MV);
  const n = p.moves.filter((m) => !m[1]).length, a = p.moves.length - n; card.textContent = ''; const b = document.createElement('b'); b.textContent = p.name;
  card.append(b, `${ANAME[p.side]}${p.w ? ', wounded' : ''}. ${n} move${n === 1 ? '' : 's'}${a ? `, ${a} target${a === 1 ? '' : 's'}` : ''}.`);
}

// The camera: a point on the table, an angle, a tilt and a distance.
const c0 = { x: 0, z: .2, y: 0, a: 0, t: .86, d: 1 }, c1 = { ...c0 }; // d is in table-widths
const VIEWS = { table: { x: 0, z: .3, y: 0, a: 0, t: .82, d: .92 }, low: { x: 0, z: .4, y: .2, a: .5, t: 1.27, d: .62 }, plan: { x: 0, z: .3, y: 0, a: 0, t: .001, d: 1.1 } };
function fit() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; }
const far = () => { const k = Math.tan(cam.fov * Math.PI / 360); return Math.max(6.1 / (k * cam.aspect), 6.6 / k) * (cam.aspect < 1 ? 1.08 : .96); };
function setView(v, keep) { view = v; if (!keep) { Object.assign(c1, VIEWS[v]); if (v === 'table' && innerWidth < innerHeight) Object.assign(c1, { t: .5, z: .5 }); tour = -1; pick(null); } figures.visible = v !== 'plan'; for (const b of document.querySelectorAll('[data-view]')) b.setAttribute('aria-pressed', b.dataset.view === v); dirty = true; }
let tour = -1; const order = [];
function show(step) { const best = {}; order.length = 0; for (const p of S.pieces) { // of each kind, the one with most room around it
    const near = S.pieces.reduce((n, o) => n + Math.max(0, 2.6 - Math.hypot((o.q % 10) - p.q % 10, Math.floor(o.q / 10) - Math.floor(p.q / 10) - (p.side ? -.7 : .7))), 0) + (S.t[p.q] === 1 ? 3 : 0), k = p.side + p.key; if (!best[k] || near < best[k][0]) best[k] = [near, p]; }
  order.push(...Object.values(best).map((x) => x[1]));
  order.sort((a, b) => a.side - b.side || (a.key < b.key ? -1 : 1)); tour = (tour + step + order.length) % order.length; if (tour < 0) tour = 0; const p = order[tour]; if (view === 'plan') setView('table', true); pick(p);
  const r = Math.floor(p.q / 10), c = p.q % 10; Object.assign(c1, { x: X(c), z: Z(r), y: H(r, c) + .46, a: p.side ? .35 : Math.PI - .95, t: 1.1, d: innerWidth < 700 ? .13 : .2 }); dirty = true; }
document.querySelectorAll('[data-view]').forEach((b) => b.onclick = () => setView(b.dataset.view));
document.querySelectorAll('[data-map]').forEach((b) => b.onclick = () => { lay(b.dataset.map); tour = -1; document.querySelectorAll('[data-map]').forEach((o) => o.setAttribute('aria-pressed', o === b)); });
$('#next').onclick = () => show(1); $('#prev').onclick = () => show(tour < 0 ? 0 : -1);

const el = renderer.domElement, ptr = new Map(); let moved = 0, gap = 0;
el.onpointerdown = (e) => { el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; gap = 0; };
el.onpointermove = (e) => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (gap) zoom(gap / g); gap = g; return; }
  if (view === 'plan' || moved < 5) return; c1.a -= dx * .006; c1.t = Math.min(1.42, Math.max(.15, c1.t - dy * .005)); Object.assign(c0, { a: c1.a, t: c1.t }); dirty = true; };
el.onpointerup = el.onpointercancel = (e) => { const one = ptr.size === 1; ptr.delete(e.pointerId); if (one && moved < 6 && e.type === 'pointerup') tap(e.clientX, e.clientY); };
const zoom = (f) => { c1.d = Math.min(1.25, Math.max(.13, c1.d * f)); dirty = true; };
el.addEventListener('wheel', (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * .001)); }, { passive: false });
const ray = new THREE.Raycaster(), hit = new THREE.Vector3();
function tap(x, y) { // the nearest piece whose column the ray passes through
  ray.setFromCamera(new THREE.Vector2(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2), cam); let best = null, bd = 1e9;
  for (const p of S.pieces) { const r = Math.floor(p.q / 10), c = p.q % 10, y0 = H(r, c), box = new THREE.Box3(new THREE.Vector3(X(c) - .36, y0, Z(r) - .36), new THREE.Vector3(X(c) + .36, y0 + (view === 'plan' ? .1 : .85), Z(r) + .36)); if (ray.ray.intersectBox(box, hit)) { const d = hit.distanceTo(cam.position); if (d < bd) { bd = d; best = p; } } }
  pick(best);
}
function frame() {
  requestAnimationFrame(frame); let mv = false;
  for (const k in c0) { const d = c1[k] - c0[k]; if (Math.abs(d) > .0004) { c0[k] += still ? d : d * .11; mv = true; } }
  if (!mv && !dirty) return; dirty = false;
  const D = far() * c0.d, s = Math.sin(c0.t); cam.position.set(c0.x + D * s * Math.sin(c0.a), c0.y + D * Math.cos(c0.t), c0.z + D * s * Math.cos(c0.a)); cam.up.set(0, 1, 0); cam.lookAt(c0.x, c0.y, c0.z); scene.fog.near = D + 14; scene.fog.far = D + 40; renderer.render(scene, cam);
}
addEventListener('resize', fit); fit(); lay(map); setView('table'); Object.assign(c0, c1); wait.remove(); frame();
window.__a3 = { info: renderer.info, show, c0, c1, get sel() { return sel; }, get S() { return S; } };

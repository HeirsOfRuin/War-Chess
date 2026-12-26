// The table: the 3D board both the game and the look sample use. It knows no rules. It is told what stands where and
// what to mark, draws it, and says which square was tapped.
import { THREE } from './kit.js';
import { buildTroop, TROOPS } from './troops.js';
import { makeGround, makeFrame, X, Z } from './ground.js';
import { BLOCKS, carved, carveAttribute, unpackBlock } from './carve.js';
export const ARMIES = Object.keys(TROOPS); // the armies that have figures
const ENAMEL = { ENG: '#962a1f', MON: '#24508c', JPN: '#2a231e', VIK: '#2f4d3c', ROM: '#5a2a55', CAR: '#1b6763', HUS: '#a06a18' }, BG = '#cdbd9d', BASE = .1, MAX = 72, ease = (t) => t * t * (3 - 2 * t);
const row = (q) => Math.floor(q / 10), col = (q) => q % 10;
const VIEWS = { table: { x: 0, z: .3, y: 0, a: 0, t: .82, d: .92 }, low: { x: 0, z: .4, y: .2, a: .5, t: 1.27, d: .62 }, plan: { x: 0, z: 0, y: 0, a: 0, t: .001, d: 1 } };

const DIM = new THREE.Color(.3, .3, .34), LIT = new THREE.Color(1, 1, 1); // while a man is picked up, those not concerned go dark

export class Table {
  // o: badges { 'ROMLG': svg }, defs (the svg gradients they use), embed (inside a page that scrolls), full (that page doesn't scroll: the board has every finger and the wheel)
  constructor(canvas, o) {
    this.el = canvas; this.o = o; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.onTap = null; this.onView = null;
    const r = this.gl = new THREE.WebGLRenderer({ canvas, antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .98;
    const sc = this.scene = new THREE.Scene(); sc.background = new THREE.Color(BG); sc.fog = new THREE.Fog(BG, 60, 140); this.cam = new THREE.PerspectiveCamera(32, 1, .1, 160);
    // Light: a low warm sun from the left, sky and table bounce, and a small painted room for the metal to reflect.
    sc.add(new THREE.HemisphereLight('#fff3dc', '#8a7350', .95)); const sun = this.sun = new THREE.DirectionalLight('#ffe2b0', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -7.6, right: 7.6, top: 7.6, bottom: -7.6, near: 2, far: 26 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .018; sun.position.set(-7, 11, 5); sc.add(sun);
    { const room = new THREE.Scene(), wall = (c, p, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), new THREE.MeshBasicMaterial({ color: c })); m.position.set(...p); room.add(m); };
      room.background = new THREE.Color('#a58d66'); wall('#fff4d8', [0, 9, 0], [9, .1, 9]); wall('#fffaf0', [-9, 3, 3], [.1, 6, 7]); wall('#4a3320', [0, -5, 0], [20, .1, 20]); wall('#6d86a0', [9, 3, -2], [.1, 5, 8]);
      sc.environment = new THREE.PMREMGenerator(r).fromScene(room, .04).texture; sc.environmentIntensity = .95; }
    const std = (p) => new THREE.MeshStandardMaterial(p), glow = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    this.mat = { paint: std({ vertexColors: true, roughness: .74, side: THREE.DoubleSide }), metal: std({ vertexColors: true, roughness: .34, metalness: .55, side: THREE.DoubleSide }), land: std({ vertexColors: true, roughness: .95 }),
      water: std({ color: '#4f8793', roughness: .12, metalness: .1, transparent: true, opacity: .8 }), bog: std({ color: '#4d5a3c', roughness: .15, transparent: true, opacity: .78 }),
      gold: std({ color: '#dba93c', roughness: .3, metalness: .9 }), hurt: std({ color: '#c2281c', roughness: .4, emissive: '#7a120a', emissiveIntensity: .5 }), full: std({ color: '#e0402c', roughness: .4 }), empty: std({ color: '#d9cba8', roughness: .8 }) };
    const flat = (g) => g.rotateX(-Math.PI / 2), frame = new THREE.Shape([[-.44, -.44], [.44, -.44], [.44, .44], [-.44, .44]].map((p) => new THREE.Vector2(...p))); frame.holes.push(new THREE.Path([[-.36, -.36], [-.36, .36], [.36, .36], [.36, -.36]].map((p) => new THREE.Vector2(...p))));
    const disc = flat(new THREE.CircleGeometry(.16, 28)), dot = flat(new THREE.CircleGeometry(.09, 20)), big = flat(new THREE.CircleGeometry(.49, 40)), ring = flat(new THREE.RingGeometry(.415, .485, 44)), square = flat(new THREE.PlaneGeometry(.96, .96)), sqr = flat(new THREE.ShapeGeometry(frame));
    this.marksKit = { sel: [ring, glow('#ffd45e', 1)], move: [disc, glow('#fff6d2', .85)], take: [ring, glow('#d0301f', .95)], shot: [ring, glow('#ff5a35', .95)], step: [disc, glow('#3d6fb0', .9)], end: [ring, glow('#4f8f3a', 1)], dig: [sqr, glow('#5b3d20', .8)], place: [dot, glow('#4a3820', .55)], covered: [square, glow('#e2401f', .6)], testudo: [square, glow('#1f5fe8', .95)],
      last: [square, glow('#ffd45e', .3)], field: [square, glow('#d0301f', .2)], danger: [big, glow('#d0301f', .5)] };
    this.lineMat = { shot: glow('#d0301f', .8), last: glow('#c2482b', .5), panic: glow('#ffd45e', .55) };
    const T = THREE; this.geo = { base: new T.CylinderGeometry(.385, .41, BASE * .8, 36), rim: new T.TorusGeometry(.392, .02, 8, 44).rotateX(Math.PI / 2), low: new T.TorusGeometry(.412, .014, 6, 44).rotateX(Math.PI / 2), top: flat(new T.CircleGeometry(.374, 36)), pip: new T.SphereGeometry(.036, 12, 8), bolt: new T.CylinderGeometry(.02, .02, .34, 8).rotateX(Math.PI / 2) };
    this.style = 'painted'; this.rail = this.parts(makeFrame()).map(([k, g]) => { const m = new THREE.Mesh(g, this.mat[k]); m.userData.k = k; m.receiveShadow = true; sc.add(m); return m; });
    { const cloth = new THREE.Mesh(new THREE.CircleGeometry(46, 48), std({ color: '#b3a083', roughness: 1 })); cloth.rotation.x = -Math.PI / 2; cloth.position.y = -.56; cloth.receiveShadow = true; sc.add(cloth); }
    this.field = new THREE.Group(); this.figures = new THREE.Group(); this.tokens = new THREE.Group(); this.marks = new THREE.Group(); sc.add(this.field, this.figures, this.tokens, this.marks);
    this.veil = new THREE.Mesh(new THREE.BoxGeometry(10, .5, 3), glow('#2a160e', .42)); this.veil.visible = false; sc.add(this.veil);
    this.bolt = new THREE.Mesh(this.geo.bolt, this.mat.paint.clone()); this.bolt.material.vertexColors = false; this.bolt.material.color.set('#f3ead6'); this.bolt.visible = false; sc.add(this.bolt);
    this.rails = [new THREE.Group(), new THREE.Group()]; sc.add(...this.rails); this.inst = {}; this.badge = {}; this.pieces = []; this.t = null; this.c0 = { ...VIEWS.table }; this.c1 = { ...VIEWS.table }; this.v = 'table'; this.flip = false; this.anim = null; this.moveId = null;
    Promise.race([document.fonts.load('700 46px "Alegreya SC"'), new Promise((f) => setTimeout(f, 1500))]).catch(() => {}).then(() => { for (let i = 0; i < 10; i++) for (const k of [1, -1]) { this.label('abcdefghij'[i], X(i), 5.29 * k, k); this.label(String(i + 1), -5.29 * k, Z(i), k); } this.rails.forEach((g, i) => { g.visible = this.flip === !!i; }); this.dirty = true; });
    this.input(); new ResizeObserver(() => this.fit()).observe(canvas); this.fit(); this.view('table', true); this.up = true; const loop = () => { this.frame(); requestAnimationFrame(loop); }; loop();
  }
  parts(model) { return ['paint', 'metal'].map((k) => [k, model.geometry(k)]).filter((x) => x[1]).map(([k, g]) => [k, carveAttribute(g)]); }
  // ---------- the finish: painted, or carved from maple or marble ----------
  // look(kind, side) is the one place a surface is chosen. Kinds: paint and metal (figures, props, rails), land, gold,
  // hurt, full, empty (rims and pips), base (the enamel, given its army).
  surface(kind, side = 0, army = '') {
    const st = this.style, B = BLOCKS[st], id = [st, kind, side, army].join(), c = this.cut ||= {};
    if (!B) { if (kind === 'base') return c[id] ||= new THREE.MeshStandardMaterial({ color: ENAMEL[army], roughness: .28, metalness: .15 }); return this.mat[{ prop: 'paint', propmetal: 'metal', rail: 'paint', railmetal: 'metal' }[kind] || kind]; }
    if (c[id]) return c[id]; const pair = B.sides[side];
    if (kind === 'hurt' || kind === 'full') return this.mat[kind];
    if (kind === 'land') return c[id] = carved(st, B.land, { land: true });
    if (kind === 'prop' || kind === 'propmetal') return c[id] = carved(st, B.land, { facets: true });
    if (kind === 'rail') return c[id] = carved(st, B.frame, { paint: '#ffffff', coat: 0, scale: B.wood ? .5 : .6 });
    if (kind === 'railmetal') return this.mat.metal;
    if (kind === 'gold') return c[id] = carved(st, pair, { paint: '#ffffff', coat: 0 }); // the rim is the bare block, so its colour says whose piece it is
    if (kind === 'empty') return c[id] = carved(st, pair, { paint: '#ffffff', coat: 0 });
    if (kind === 'base') return c[id] = carved(st, pair, { paint: ENAMEL[army], coat: .85 });
    if (kind === 'block') return c[id] = carved(st, pair, { block: true, wash: B.wood ? '.78' : '.68', rough: B.wood ? .42 : .26 });
    return c[id] = carved(st, pair, { facets: true });
  }
  // The carved boards use whole blocks (block.mjs), fetched an army at a time when first needed. If they can't be had,
  // the assembled figures stand in, in the same wood or stone.
  block(army, key) { const all = this.blocks ||= {}, k = army + key; if (!(army in all)) { all[army] = null; import(`./blocks/${army}.js`).then((m) => { all[army] = m.default; }, () => { all[army] = {}; }).then(() => { this.place(); this.dirty = true; }); } const b = all[army]; if (!b) return null; return b[key] ? (this.cutGeo ||= {})[k] ||= unpackBlock(b[key]) : false; }
  setStyle(st) { this.style = st; const B = BLOCKS[st];
    for (const m of this.rail) m.material = this.surface(m.userData.k === 'metal' ? 'railmetal' : 'rail'); for (const o of this.field.children) if (o.userData.k) o.material = this.surface(o.userData.k);
    for (const [k, painted, cut] of [['move', '#fff6d2', '#1f6f49'], ['sel', '#ffd45e', '#e07c00']]) this.marksKit[k][1].color.set(B ? cut : painted); // cream dots vanish on pale wood and stone
    this.mat.water.color.set(B ? (B.wood ? '#5f8d92' : '#86a9b4') : '#4f8793'); this.mat.water.opacity = B ? .72 : .8; this.place(); this.dirty = true; }
  label(txt, x, z, k) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e9cf82'; g.font = '700 46px "Alegreya SC", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 32, 34);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const o = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshBasicMaterial({ map: t, transparent: true })); o.rotation.set(-Math.PI / 2, 0, k < 0 ? Math.PI : 0); o.position.set(x, .068, z); this.rails[k < 0 ? 1 : 0].add(o); }
  // The badge printed on a base: what the plan view shows.
  badgeMat(k, side = 0) { const B = BLOCKS[this.style], id = k + this.style + (B ? side : ''); if (this.badge[id]) return this.badge[id]; const mat = this.badge[id] = B ? carved(this.style, B.sides[side], { paint: ENAMEL[k.slice(0, 3)], coat: .85 }) : new THREE.MeshStandardMaterial({ color: ENAMEL[k.slice(0, 3)], roughness: .4 }), svg = this.o.badges[k], im = new Image(); if (!svg) return mat;
    im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (B) { this.badge[id] = carved(this.style, B.sides[side], { map: t, coat: .92 }); this.place(); } else { mat.map = t; mat.color.set('#fff'); mat.needsUpdate = true; } this.dirty = true; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="2 2 96 96" width="256" height="256">${this.o.defs}${svg}</svg>`); return mat; }
  ground(t) {
    const key = Array.from(t).join(''); if (key === this.t) return; this.t = key; for (const o of [...this.field.children]) { o.geometry.dispose(); this.field.remove(o); }
    const G = makeGround(t); this.H = (q) => G.height(row(q), col(q)); const add = (g, m, k) => { const o = new THREE.Mesh(g, k ? this.surface(k) : m); o.userData.k = k; o.receiveShadow = true; this.field.add(o); return o; };
    add(carveAttribute(G.geometry), null, 'land').castShadow = true; for (const [k, g] of this.parts(G.props)) add(g, null, k === 'metal' ? 'propmetal' : 'prop').castShadow = true;
    for (const [x, z, h, y, marsh] of G.water) add((marsh ? new THREE.CircleGeometry(h, 11) : new THREE.PlaneGeometry(h * 2, h * 2)).rotateX(-Math.PI / 2), marsh ? this.mat.bog : this.mat.water).position.set(x, y, z);
  }
  // s: t (terrain), pieces [{ q, side, army, key, w (wounded), ammo, max }], flip (seen from side 1), marks [[q, kind]], lines [[from, to, kind]],
  // veil (the far three rows hidden), move { id, slides [[from, to]], shot [from, to], late [[from, to]] } played once
  update(s) {
    this.ground(s.t); if (!!s.flip !== this.flip) { this.flip = !!s.flip; this.rails.forEach((g, i) => { g.visible = this.flip === !!i; }); this.sun.position.set(this.flip ? 7 : -7, 11, this.flip ? -5 : 5); this.view(this.v, true); }
    this.pieces = s.pieces; this.veil.visible = !!s.veil; this.veil.position.set(0, .3, this.flip ? 3.5 : -3.5);
    if (s.move && s.move.id !== this.moveId) { const first = this.moveId === null; this.moveId = s.move.id; this.anim = this.still || first ? null : Object.assign({ at: performance.now() }, s.move); } else if (!s.move) { this.moveId = -1; this.anim = null; }
    this.focus = s.focus || null; this.mine = s.mine === undefined ? -1 : s.mine; this.place(); this.mark(s.marks || [], s.lines || []); this.tagAll(this.focus ? s.marks : []); this.dirty = true;
  }
  mark(list, lines) { this.marks.clear(); const lift = { last: .012, field: .016, danger: .02, covered: .02, testudo: .018 };
    for (const [q, k] of list) { const [g, m] = this.marksKit[k], o = new THREE.Mesh(g, m); o.position.set(X(col(q)), this.H(q) + (lift[k] || .035), Z(row(q))); o.renderOrder = lift[k] ? 1 : 2; this.marks.add(o); }
    for (const [a, b, k] of lines) { const A = new THREE.Vector3(X(col(a)), this.H(a) + .2, Z(row(a))), B = new THREE.Vector3(X(col(b)), this.H(b) + .2, Z(row(b))), n = Math.max(3, Math.round(A.distanceTo(B) * 4)); if (k === 'panic') A.y = B.y = .06;
      for (let i = 1; i < n; i++) { const o = new THREE.Mesh(this.geo.pip, this.lineMat[k]); o.position.lerpVectors(A, B, i / n); o.scale.setScalar(k === 'panic' ? 2 : .8); this.marks.add(o); } } }
  // Who can be attacked: his badge, ringed in red, floats over his head. A tap on the badge is a tap on him.
  tag(k) { const c = (this.tagMats ||= {}); if (c[k]) return c[k]; const mat = c[k] = new THREE.SpriteMaterial({ color: '#d0301f', depthTest: false, transparent: true, toneMapped: false }), im = new Image();
    im.onload = () => { const e = document.createElement('canvas'); e.width = e.height = 160; const g = e.getContext('2d'); g.fillStyle = '#e2301c'; g.beginPath(); g.arc(80, 80, 79, 0, 7); g.fill(); g.drawImage(im, 11, 11, 138, 138); const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.color.set('#fff'); mat.needsUpdate = true; this.dirty = true; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="2 2 96 96" width="160" height="160">${this.o.defs}${this.o.badges[k] || ''}</svg>`); return mat; }
  tagAll(list) { if (!this.tags) this.scene.add(this.tags = new THREE.Group()); this.tags.clear(); const seen = new Set();
    for (const [q, k] of list) { if ((k !== 'take' && k !== 'shot') || seen.has(q)) continue; seen.add(q); const p = this.pieces.find((p) => p.q === q); if (!p) continue; const o = new THREE.Sprite(this.tag((p.army + p.key).replace(/x$/, ''))); o.position.set(X(col(q)), this.H(q) + (p.key === 'C' || p.key === 'EL' ? 1.42 : 1.28) * this.grow(p.key), Z(row(q))); o.renderOrder = 5; o.userData.q = q; this.tags.add(o); } }
  // The square the finger or the mouse is on: a bright ring, so you see who you would pick before you do.
  aim(q) { if (this.aimed === q) return; this.aimed = q; if (!this.aimRing) { this.aimRing = new THREE.Mesh(new THREE.RingGeometry(.44, .5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .95, depthTest: false })); this.aimRing.renderOrder = 4; this.scene.add(this.aimRing); } this.aimRing.visible = q >= 0; if (q >= 0) this.aimRing.position.set(X(col(q)), this.H(q) + .05, Z(row(q))); this.dirty = true; }
  // On an upright phone a square is about 35 pixels wide, so the men stand larger than their bases. Elephants and wagons
  // fill a square already, and a carved block has its base in it, so they grow less.
  grow(key, block) { return !this.big || this.v === 'plan' ? 1 : /^(EL|WW)/.test(key) ? 1.1 : block ? 1.18 : /^(EQ|NU|HK|KS|HA|HL|JM|HH)/.test(key) ? 1.42 : 1.55; }
  put(key, geo, mat, list, turn, dy, group, cast = true, size = 1) {
    let o = this.inst[key]; if (!o) { o = this.inst[key] = new THREE.InstancedMesh(geo, mat, MAX); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; group.add(o); } o.material = mat;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(size, size, size), n = Math.min(MAX, list.length);
    for (let i = 0; i < n; i++) { const p = list[i]; q.setFromAxisAngle(up, turn ? turn(p) : 0); o.setMatrixAt(i, m.compose(new THREE.Vector3(p.x + (p.ox || 0), p.y + dy, p.z + (p.oz || 0)), q, one)); o.setColorAt(i, p.dim ? DIM : LIT); } if (o.instanceColor) o.instanceColor.needsUpdate = true; o.count = n; o.visible = n > 0; o.instanceMatrix.needsUpdate = true; }
  // Stand every piece where it is now, part way along its move while one is being played.
  place() {
    const a = this.anim, now = a ? performance.now() - a.at : 0, T1 = 380, lateAt = a && a.shot ? 300 : 0; let busy = false;
    const spot = (q) => [X(col(q)), this.H(q), Z(row(q))], L = this.pieces.map((p) => { let [x, y, z] = spot(p.q);
      if (a) for (const [set, from] of [[a.slides || [], 0], [a.late || [], lateAt]]) { const sl = set.find((v) => v[1] === p.q); if (!sl) continue; const k = Math.min(1, Math.max(0, (now - from) / T1)); if (k < 1) { busy = true; const b = spot(sl[0]), e = ease(k); x = b[0] + (x - b[0]) * e; z = b[2] + (z - b[2]) * e; y = b[1] + (y - b[1]) * e + Math.sin(e * Math.PI) * .22; } }
      const f = this.focus; return Object.assign({}, p, { x, y: y + (f && f.sel === p.q ? .13 : 0), z, dim: !!f && f.sel !== p.q && !f.near.has(p.q) }); });
    if (a && a.shot) { const k = Math.min(1, now / 300); this.bolt.visible = k < 1 && this.v !== 'plan'; if (k < 1) { busy = true; const A = new THREE.Vector3(...spot(a.shot[0])), B = new THREE.Vector3(...spot(a.shot[1])); A.y += .55; B.y += .4; this.bolt.position.lerpVectors(A, B, k); this.bolt.position.y += Math.sin(k * Math.PI) * .25; this.bolt.lookAt(B); } } else this.bolt.visible = false;
    if (a && !busy) this.anim = null;
    // Your own men stand three-quarters on, so their shields can be seen from behind; riders a little more, to show the horse.
    const face = (p) => { if (p.key === 'WW') return ((this.flip ? p.side === 1 : p.side === 0) ? Math.PI : 0) + (this.flip ? Math.PI : 0) + ((p.q * 37) % 10 - 5) * .006; /* broadside on, so two side by side make a wall */ const own = this.flip ? p.side === 1 : p.side === 0, ride = /^(EQ|NU|HK|KS|HA|HL|JM)/.test(p.key); return (own ? Math.PI - .85 - (ride ? .5 : 0) : .28 + (ride ? .75 : 0)) + (this.flip ? Math.PI : 0) + ((p.q * 37) % 10 - 5) * .012; };
    const kinds = {}; for (const p of L) (kinds[p.army + p.key] ||= []).push(p);
    for (const k of new Set([...Object.keys(kinds), ...Object.keys(this.built ||= {})])) { this.built[k] ||= this.parts(buildTroop(k.slice(0, 3), k.slice(3))); const list = kinds[k] || [], one = list.length && BLOCKS[this.style] ? this.block(k.slice(0, 3), k.slice(3)) : false; for (const p of list) p.whole = one !== false; if (one) this.put(k + 'block', one, this.surface('block', list[0].side), list, face, 0, this.figures, true, this.grow(k.slice(3), true)); else if (this.inst[k + 'block']) this.inst[k + 'block'].visible = false;
      const plain = one === false ? list : []; for (const [m, g] of this.built[k]) this.put(k + m, g, this.surface(m, list[0]?.side), plain, face, BASE, this.figures, true, this.grow(k.slice(3))); this.put(k + 'badge', this.geo.top, this.badgeMat(k.replace(/x$/, ''), list[0]?.side), this.v === 'plan' ? list : plain, this.flip ? () => Math.PI : null, BASE * .905, this.tokens, false); }
    const disc = (p) => !p.whole || this.v === 'plan'; // a block has its own base; seen from straight above, every piece shows its badge
    for (const ar of ARMIES) { const list = L.filter((p) => p.army === ar && disc(p)); this.put('base' + ar, this.geo.base, this.surface('base', list[0]?.side, ar), list, null, BASE * .45, this.tokens); }
    // Whose man is it? Two armies can have bases of nearly one colour (Carthage's teal, the Vikings' green), so a flat band says: blue yours, red theirs.
    if (this.mine >= 0) { this.team ||= { geo: new THREE.RingGeometry(.4, .5, 40).rotateX(-Math.PI / 2), own: new THREE.MeshBasicMaterial({ color: '#2f86f0', toneMapped: false }), foe: new THREE.MeshBasicMaterial({ color: '#d3321f', toneMapped: false }) };
      for (const k of ['own', 'foe']) this.put('team' + k, this.team.geo, this.team[k], L.filter((p) => (p.side === this.mine) === (k === 'own')), null, .028, this.tokens, false); }
    for (const sd of [0, 1]) for (const n of ['gold', 'hurt']) { const l = L.filter((p) => p.side === sd && !!p.w === (n === 'hurt') && (disc(p) || n === 'hurt')); this.put('rim' + n + sd, this.geo.rim, this.surface(n, sd), l.filter(disc), null, BASE * .84, this.tokens); this.put('low' + n + sd, this.geo.low, this.surface(n, sd), l, null, .018, this.tokens); }
    const pips = { full: [], empty: [] }, s = this.flip ? -1 : 1; for (const p of L) for (let i = 0; i < (p.max || 0); i++) { const an = (i - (p.max - 1) / 2) * .24; const R = disc(p) ? .36 : .41; pips[i < p.ammo ? 'full' : 'empty'].push(Object.assign({}, p, { ox: Math.sin(an) * R * s, oz: Math.cos(an) * R * s, y: p.y + (disc(p) ? 0 : -.035) })); }
    for (const k of ['full', 'empty']) this.put('pip' + k, this.geo.pip, this.surface(k), pips[k], null, BASE + .015, this.tokens, false);
    this.figures.visible = this.v !== 'plan';
  }
  // ---------- the camera: a point on the table, an angle, a tilt and a distance ----------
  view(v, jump) { this.v = v; this.moved = false; Object.assign(this.c1, VIEWS[v]); if (v === 'table' && this.o.embed) Object.assign(this.c1, this.fitTable()); else if (v === 'table' && this.cam.aspect < .8) Object.assign(this.c1, { t: .5, z: .5 }); else if (v === 'table' && this.cam.aspect < 1.2) Object.assign(this.c1, { t: .7, z: .25, d: .97 }); if (this.flip) { this.c1.a += Math.PI; this.c1.z *= -1; } if (jump) Object.assign(this.c0, this.c1); this.figures.visible = v !== 'plan'; if (this.pieces.length) this.place(); this.dirty = true; if (this.onView) this.onView(v); }
  // the page's board: the nearest the camera can stand with the whole table, and the men at the back, in the picture
  fitTable() { const A = this.cam.aspect, t = this.big ? .55 : A < 1.2 && this.el.clientWidth < 520 ? .62 : .74, K = Math.tan(this.cam.fov * Math.PI / 360), s = Math.sin(t), c = Math.cos(t), e = this.big ? 5.25 : 5.6, pts = [[e, -.4, 5.6], [e, 0, -5.6], [4.6, .95, -4.5]]; // a phone gives the frame's edge to the squares
    const at = (D, z0) => { let w = 0, lo = 9, hi = -9; for (const [x, y, z] of pts) { const dz = z - z0, d = D - y * c - dz * s, v = (y * s - dz * c) / d / K; w = Math.max(w, x / d / K / A); lo = Math.min(lo, v); hi = Math.max(hi, v); } return [w, lo, hi]; };
    let D = 40, z = 0; for (let i = 0; i < 60; i++) { const [w, lo, hi] = at(D, z); z -= (hi + lo) / 2 * D * K / c * .6; D *= 1 + (Math.max(w, (hi - lo) / 2) - .94) * .5; } return { t, z, d: D / this.unit() }; }
  unit() { const k = Math.tan(this.cam.fov * Math.PI / 360), a = this.cam.aspect; return Math.max(6.1 / (k * a), 6.6 / k) * (a < 1.2 ? 1.08 : .96); }
  look(q, side) { if (this.v === 'plan') this.view('table'); Object.assign(this.c1, { x: X(col(q)), z: Z(row(q)), y: this.H(q) + .46, a: side ? .35 : Math.PI - .95, t: 1.1, d: this.cam.aspect < 1 ? .13 : .2 }); this.dirty = true; }
  zoom(f) { this.c1.d = Math.min(1.25, Math.max(.13, this.c1.d * f)); this.moved = true; this.grip(); this.dirty = true; }
  turn(a) { this.c1.a += a; this.moved = true; this.dirty = true; }
  // On a phone the page has to scroll when the whole board is in view; once zoomed in, a finger moves the board instead.
  grip() { if (this.o.embed) this.el.style.touchAction = this.o.full || this.c1.d < .8 * (this.fitTable().d) ? 'none' : 'pan-y'; }
  // where a point of the screen meets the table
  table(cx, cy) { const b = this.el.getBoundingClientRect(), ray = new THREE.Raycaster(); this.cam.updateMatrixWorld(); ray.setFromCamera(new THREE.Vector2((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), this.cam); const { origin: o, direction: d } = ray.ray; if (d.y > -.06) return null; const k = -o.y / d.y; return [o.x + d.x * k, o.z + d.z * k]; }
  // slide the board so the spot under the finger stays under it
  pan(x0, y0, x1, y1) { const A = this.table(x0, y0), B = this.table(x1, y1); if (!A || !B) return; const lim = (v) => Math.min(5.2, Math.max(-5.2, v)), cap = (v) => Math.min(1.5, Math.max(-1.5, v)); this.c1.x = lim(this.c1.x + cap(A[0] - B[0])); this.c1.z = lim(this.c1.z + cap(A[1] - B[1])); Object.assign(this.c0, { x: this.c1.x, z: this.c1.z }); this.moved = this.dirty = true; this.stand(); }
  stand() { const c = this.c0, D = this.unit() * c.d, s = Math.sin(c.t); this.cam.position.set(c.x + D * s * Math.sin(c.a), c.y + D * Math.cos(c.t), c.z + D * s * Math.cos(c.a)); this.cam.lookAt(c.x, c.y, c.z); return D; }
  fit() { const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.dirty = true; const big = !!this.o.full && this.cam.aspect < .85; if (big !== !!this.big) { this.big = big; this.cam.fov = big ? 15 : 32; this.cam.updateProjectionMatrix(); /* seen from further off, the far ranks are nearly as large as the near ones */ if (this.pieces.length) this.place(); } if (this.o.embed && this.v === 'table' && !this.moved) this.view('table', true); this.grip(); if (this.up) this.frame(); /* resizing empties the canvas: draw now, or it blinks */ }
  frame() {
    if (!this.el.clientWidth) return; let mv = false; if (this.anim) { this.place(); this.dirty = true; }
    for (const k in this.c0) { const d = this.c1[k] - this.c0[k]; if (Math.abs(d) > .0004) { this.c0[k] += this.still ? d : d * .11; mv = true; } }
    if (!mv && !this.dirty) return; this.dirty = false; const D = this.stand();
    if (this.tags) { this.tags.visible = this.v !== 'plan'; const px = 2 * D * Math.tan(this.cam.fov * Math.PI / 360) / this.el.clientHeight; for (const o of this.tags.children) o.scale.setScalar(Math.min(.95, Math.max(.62, 32 * px))); } this.scene.fog.near = D + 14; this.scene.fog.far = D + 40; this.gl.render(this.scene, this.cam); }
  // One finger or the mouse moves the board. The right button, or Shift, turns it; two fingers move, turn and zoom together.
  input() { const el = this.el, ptr = new Map(); let moved = 0, turning = false;
    const hover = (e) => { if (this.onHover) this.onHover(...(e ? this.hit(e.clientX, e.clientY) : [-1, -1, false])); };
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) { moved = 0; turning = e.button === 2 || e.shiftKey; hover(e); } else { moved = 99; hover(null); } });
    el.addEventListener('pointermove', (e) => { const p = ptr.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') hover(e); return; } const [x0, y0] = p, x = e.clientX, y = e.clientY, dx = x - x0, dy = y - y0;
      if (ptr.size === 2) { const o = [...ptr].find(([id]) => id !== e.pointerId)[1], u = [x0 - o[0], y0 - o[1]], w = [x - o[0], y - o[1]], g0 = Math.hypot(...u), g1 = Math.hypot(...w); this.pan((x0 + o[0]) / 2, (y0 + o[1]) / 2, (x + o[0]) / 2, (y + o[1]) / 2);
        if (g0 > 20 && g1 > 20) { this.zoom(g0 / g1); let a = Math.atan2(w[1], w[0]) - Math.atan2(u[1], u[0]); if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; this.c1.a += a; Object.assign(this.c0, { a: this.c1.a, d: this.c1.d }); } ptr.set(e.pointerId, [x, y]); return; }
      if (moved < 7) { moved += Math.abs(dx) + Math.abs(dy); if (moved < 7) { ptr.set(e.pointerId, [x, y]); return; } hover(null); } ptr.set(e.pointerId, [x, y]);
      if (turning && this.v !== 'plan') { this.c1.a -= dx * .006; this.c1.t = Math.min(1.42, Math.max(.15, this.c1.t - dy * .005)); Object.assign(this.c0, { a: this.c1.a, t: this.c1.t }); this.moved = this.dirty = true; } else this.pan(x0, y0, x, y); });
    const up = (e) => { const one = ptr.size === 1; if (ptr.delete(e.pointerId) && one && moved < 7 && e.type === 'pointerup' && e.button !== 2) this.tap(e.clientX, e.clientY); if (e.pointerType !== 'mouse') hover(null); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('pointerleave', () => { if (!ptr.size) hover(null); });
    el.addEventListener('wheel', (e) => { if (this.o.embed && !this.o.full && !e.ctrlKey) return; e.preventDefault(); const A = this.table(e.clientX, e.clientY); const f = Math.exp(e.deltaY * (e.ctrlKey ? .008 : .001)), d = this.c1.d; this.zoom(f); if (A) { const k = 1 - this.c1.d / d; this.c1.x += (A[0] - this.c1.x) * k; this.c1.z += (A[1] - this.c1.z) * k; } }, { passive: false }); }
  // A tap can mean the figure under the finger or the ground behind it. Both are reported, and
  // whether the tap only touched the top of the figure; the caller knows which makes sense.
  hit(cx, cy) { const b = this.el.getBoundingClientRect(), ray = new THREE.Raycaster(), h = new THREE.Vector3(); ray.setFromCamera(new THREE.Vector2((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), this.cam); let fig = -1, top = false, bd = 1e9, gnd = -1, gd = 1e9;
    if (this.tags && this.tags.visible) { let near = null; for (const o of this.tags.children) { const v = o.position.clone().project(this.cam), r = Math.hypot(b.left + (v.x + 1) / 2 * b.width - cx, b.top + (1 - v.y) / 2 * b.height - cy), R = o.scale.x / 2 / (2 * this.cam.position.distanceTo(o.position) * Math.tan(this.cam.fov * Math.PI / 360) / b.height) + 2; if (r < R && (!near || r < near[0])) near = [r, o.userData.q]; } if (near) return [near[1], near[1], false]; }
    for (const p of this.pieces) { const x = X(col(p.q)), z = Z(row(p.q)), y = this.H(p.q), s = this.grow(p.key), w = this.v === 'plan' ? .4 : Math.min(.4, .27 * s); if (ray.ray.intersectBox(new THREE.Box3(new THREE.Vector3(x - w, y, z - w), new THREE.Vector3(x + w, y + (this.v === 'plan' ? .1 : .82 * s), z + w)), h)) { const d = h.distanceTo(this.cam.position); if (d < bd) { bd = d; fig = p.q; top = this.v !== 'plan' && h.y - y > .8 * s; } } }
    for (let q = 0; q < 100; q++) { const x = X(col(q)), z = Z(row(q)), y = this.H(q); if (ray.ray.intersectBox(new THREE.Box3(new THREE.Vector3(x - .5, y - .3, z - .5), new THREE.Vector3(x + .5, y, z + .5)), h)) { const d = h.distanceTo(this.cam.position); if (d < gd) { gd = d; gnd = q; } } }
    return [fig, gnd, top]; }
  tap(x, y) { const h = this.hit(x, y); if (this.onTap) this.onTap(...h); }
  // where a square's middle is on the screen (for tests)
  screen(q, up = 0) { const v = new THREE.Vector3(X(col(q)), this.H(q) + up, Z(row(q))).project(this.cam), b = this.el.getBoundingClientRect(); return [b.left + (v.x + 1) / 2 * b.width, b.top + (1 - v.y) / 2 * b.height]; }
}

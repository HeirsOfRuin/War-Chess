// The table: the 3D board both the game and the look sample use. It knows no rules. It is told what stands where and
// what to mark, draws it, and says which square was tapped.
import { makeRig, pose, stand } from './rig.js';
import { THREE, dyer, weld } from './kit.js';
import { buildTroop, TROOPS, RAM_CLOTH } from './troops.js';
import { makeGround, makeFrame, X, Z } from './ground.js';
import { grassMaterial, landMaterial, waterMaterial, tableTop, smoke, LIGHT, LIVERY, EDGE } from './scene.js';
import { BLOCKS, carved, carveAttribute, unpackBlock } from './carve.js';
import { painted, shadeModel, groundStuff, WIND } from './paint.js';
import { Blows, cut, cutFlag, flyOf, flies, pennons } from './blows.js';
import { dress, looksOf } from './looks.js';
const ENGINE = /^(RM|TW|GG)$/; // the siege's machines
export const ARMIES = Object.keys(TROOPS); // the armies that have figures
const LENT = {}; // a campaign army's figures: army + key -> the army each is borrowed from
// A campaign army (src/mixes.js): men of the armies above in other colours. from: key -> the army he is drawn as.
export function enlist(code, mix, from) { if (TROOPS[code]) return; TROOPS[code] = {}; ARMIES.push(code); LIVERY[code] = mix.livery; ENAMEL[code] = mix.base; RAM_CLOTH[code] = mix.base;
  for (const [key, army] of Object.entries(from)) for (const k of key === 'LG' ? ['LG', 'LGx'] : [key]) { LENT[code + k] = army; TROOPS[code][k] = (m, drawn) => { const was = m.dye; if (!m.carving) dress(m, army, k, m.look || 0); m.dye = dyer(mix.paint); TROOPS[army][k](m, drawn); m.dye = was; }; } }
const ENAMEL = { ENG: '#962a1f', MON: '#24508c', JPN: '#2a231e', VIK: '#2f4d3c', ROM: '#5a2a55', CAR: '#1b6763', HUS: '#a06a18', ASY: '#c2aa7c' }, BG = '#24150c', BASE = .1, MAX = 72, ease = (t) => t * t * (3 - 2 * t);
const MOUNTED = /^(EQ|NU|HK|KS|HA|HL|JM|HH|EL|HO|CH)/;
// Drawing sharpness, from the best down: [canvas pixels to a screen pixel at most, shadow map's side]. A phone that can't keep up steps down (pace).
const SHARP = [[2, 2048], [1.5, 1536], [1.15, 1024]], SLOW = 30, QUICK = 20, NEAR = [95, 110]; // SLOW, QUICK: ms a frame, to step down and to step back up. NEAR: pixels to a square, under which the men are built with fewer faces, and over which with all
const row = (q) => Math.floor(q / 10), col = (q) => q % 10;
const VIEWS = { table: { x: 0, z: .3, y: 0, a: 0, t: .82, d: .92, k: 1 }, low: { x: 0, z: .4, y: .2, a: .5, t: 1.27, d: .62 }, plan: { x: 0, z: 0, y: 0, a: 0, t: .001, d: 1 }, hero: { x: -.4, z: 1.7, y: .4, a: .5, t: 1.14, d: .36 }, foe: { x: 0, z: -2.6, y: .4, a: -.45, t: 1.1, d: .4 }, field: { x: 0, z: .1, y: 0, a: .42, t: .8, d: .74 } }; // hero, foe and field are the setup screen's: your army, the enemy's, the ground

const DIM = new THREE.Color(.3, .3, .34), LIT = new THREE.Color(1, 1, 1), HUE = new THREE.Color(); // while a man is picked up, those not concerned go dark

// Whose man is it, when the rings are not the armies' own colours: [yours, theirs, the man picked up].
const RINGS = { blue: ['#2f86f0', '#d3321f', '#ffd45e'], brass: ['#ffcf52', '#120d0a', '#ffffff'] };

const dashes = (g) => { g.setIndex([...g.index.array].filter((_, i) => (Math.floor(i / 24) & 1) === 0)); return g; }; // every other eighth of a ring

// The soft dark a base leaves on the ground it stands on, whatever the sun does.
const flatPlane = () => new THREE.PlaneGeometry(1.42, 1.42).rotateX(-Math.PI / 2);
function contactMat() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), f = g.createRadialGradient(32, 32, 14, 32, 32, 32); f.addColorStop(0, 'rgba(22,16,6,.8)'); f.addColorStop(.42, 'rgba(22,16,6,.5)'); f.addColorStop(1, 'rgba(22,16,6,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64); return new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }); }

export class Table {
  // o: badges { 'ROMLG': svg }, defs (the svg gradients they use), embed (inside a page that scrolls), full (that page doesn't scroll: the board has every finger and the wheel)
  constructor(canvas, o) {
    this.el = canvas; this.o = o; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.onTap = null; this.onView = null;
    const r = this.gl = new THREE.WebGLRenderer({ canvas, antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio)); r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false; /* only when a man or the ground has changed (shade), not when the camera moves */ this.level = 0; this.fine = false; this.shade = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .98;
    const sc = this.scene = new THREE.Scene(); sc.background = new THREE.Color(BG); sc.fog = new THREE.Fog(BG, 60, 140); this.cam = new THREE.PerspectiveCamera(32, 1, .1, 160);
    // Light: a low warm sun from the left, sky and table bounce, and a small painted room for the metal to reflect.
    sc.add(this.sky = new THREE.HemisphereLight('#fff3dc', '#8a7350', .95)); const sun = this.sun = new THREE.DirectionalLight('#ffe2b0', 3.1); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 7.6, bottom: -7.6, near: 2, far: 28 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .018; sun.position.set(-7, 11, 5); sc.add(sun);
    { const room = new THREE.Scene(), wall = (c, p, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...s), new THREE.MeshBasicMaterial({ color: c })); m.position.set(...p); room.add(m); };
      room.background = new THREE.Color('#a58d66'); wall('#fff4d8', [0, 9, 0], [9, .1, 9]); wall('#fffaf0', [-9, 3, 3], [.1, 6, 7]); wall('#4a3320', [0, -5, 0], [20, .1, 20]); wall('#8f979c', [9, 3, -2], [.1, 5, 8]);
      sc.environment = new THREE.PMREMGenerator(r).fromScene(room, .04).texture; sc.environmentIntensity = .95; }
    const std = (p) => new THREE.MeshStandardMaterial(p), glow = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
    this.mat = { coat: painted(std({ vertexColors: true, roughness: .78, side: THREE.DoubleSide })), iron: painted(std({ vertexColors: true, roughness: .36, metalness: .72, side: THREE.DoubleSide })), paint: std({ vertexColors: true, roughness: .74, side: THREE.DoubleSide }), metal: std({ vertexColors: true, roughness: .34, metalness: .55, side: THREE.DoubleSide }), land: landMaterial(),
      water: waterMaterial({ color: '#5f97a3', opacity: .84 }, 1), bog: waterMaterial({ color: '#5d6440', opacity: .84, roughness: .2 }, .12),
      stone: painted(std({ vertexColors: true, roughness: .86, side: THREE.DoubleSide })),
      gold: std({ color: '#dba93c', roughness: .3, metalness: .9 }), hurt: std({ color: '#c2281c', roughness: .4, emissive: '#7a120a', emissiveIntensity: .5 }), full: std({ color: '#e0402c', roughness: .4 }), empty: std({ color: '#d9cba8', roughness: .8 }) };
    const flat = (g) => g.rotateX(-Math.PI / 2), frame = new THREE.Shape([[-.44, -.44], [.44, -.44], [.44, .44], [-.44, .44]].map((p) => new THREE.Vector2(...p))); frame.holes.push(new THREE.Path([[-.36, -.36], [-.36, .36], [.36, .36], [.36, -.36]].map((p) => new THREE.Vector2(...p))));
    const disc = flat(new THREE.CircleGeometry(.16, 28)), dot = flat(new THREE.CircleGeometry(.09, 20)), big = flat(new THREE.CircleGeometry(.49, 40)), ring = flat(new THREE.RingGeometry(.415, .485, 44)), square = flat(new THREE.PlaneGeometry(.96, .96)), sqr = flat(new THREE.ShapeGeometry(frame));
    this.marksKit = { sel: [ring, glow('#ffd45e', 1)], move: [disc, glow('#fff6d2', .85)], take: [ring, glow('#d0301f', .95)], shot: [ring, glow('#ff5a35', .95)], step: [disc, glow('#3d6fb0', .9)], end: [ring, glow('#4f8f3a', 1)], dig: [sqr, glow('#5b3d20', .8)], work: [ring, Object.assign(glow('#ffd45e', 1), { depthTest: false })],  place: [dot, glow('#4a3820', .55)], covered: [square, glow('#e2401f', .6)], testudo: [square, glow('#1f5fe8', .95)],
      last: [square, glow('#ffd45e', .3)], field: [square, glow('#d0301f', .2)], danger: [big, glow('#d0301f', .5)] };
    this.lineMat = { shot: glow('#d0301f', .8), last: glow('#c2482b', .5), panic: glow('#ffd45e', .55) };
    const T = THREE; this.geo = { base: new T.CylinderGeometry(.385, .41, BASE * .8, 36), rim: new T.TorusGeometry(.392, .02, 8, 44).rotateX(Math.PI / 2), low: new T.TorusGeometry(.412, .014, 6, 44).rotateX(Math.PI / 2), vet: new T.TorusGeometry(.43, .036, 10, 44).rotateX(Math.PI / 2), top: flat(new T.CircleGeometry(.374, 36)), pip: new T.SphereGeometry(.036, 12, 8), bolt: new T.CylinderGeometry(.02, .02, .34, 8).rotateX(Math.PI / 2) };
    this.style = 'painted'; this.rail = this.parts(makeFrame()).map(([k, g]) => { const m = new THREE.Mesh(g, this.mat[k]); m.userData.k = k; m.receiveShadow = true; sc.add(m); return m; });
    { sc.add(tableTop()); }
    this.field = new THREE.Group(); this.figures = new THREE.Group(); this.tokens = new THREE.Group(); this.marks = new THREE.Group(); sc.add(this.field, this.figures, this.tokens, this.marks);
    this.veil = new THREE.Mesh(new THREE.BoxGeometry(10, .5, 3), glow('#2a160e', .42)); this.veil.visible = false; sc.add(this.veil);
    this.bolt = new THREE.Mesh(this.geo.bolt, this.mat.paint.clone()); this.bolt.material.vertexColors = false; this.bolt.material.color.set('#f3ead6'); this.bolt.visible = false; sc.add(this.bolt);
    this.rails = [new THREE.Group(), new THREE.Group()]; sc.add(...this.rails); this.inst = {}; this.badge = {}; this.pieces = []; this.t = null; this.c0 = { ...VIEWS.table }; this.c1 = { ...VIEWS.table }; this.v = 'table'; this.flip = false; this.anim = null; this.moveId = null;
    Promise.race([document.fonts.load('700 46px "Alegreya SC"'), new Promise((f) => setTimeout(f, 1500))]).catch(() => {}).then(() => { for (let i = 0; i < 10; i++) for (const k of [1, -1]) { this.label('abcdefghij'[i], X(i), 5.29 * k, k); this.label(String(i + 1), -5.29 * k, Z(i), k); } this.rails.forEach((g, i) => { g.visible = this.flip === !!i; }); this.dirty = true; });
    this.input(); new ResizeObserver(() => this.fit()).observe(canvas); this.fit(); this.view('table', true); this.up = true; const loop = () => { this.frame(); requestAnimationFrame(loop); }; loop();
  }
  parts(model) { return ['paint', 'metal'].map((k) => [k, model.geometry(k)]).filter((x) => x[1]).map(([k, g]) => [k, carveAttribute(weld(g))]); }
  // ---------- the finish: painted, or carved from maple or marble ----------
  // look(kind, side) is the one place a surface is chosen. Kinds: paint and metal (figures, props, rails), land, gold,
  // hurt, full, empty (rims and pips), base (the enamel, given its army).
  surface(kind, side = 0, army = '') {
    const st = this.style, B = BLOCKS[st], id = [st, kind, side, army].join(), c = this.cut ||= {};
    if (!B) { if (kind === 'paint' || kind === 'metal') return this.mat[kind === 'paint' ? 'coat' : 'iron']; if (kind === 'base') return c[id] ||= new THREE.MeshStandardMaterial({ color: ENAMEL[army], roughness: .28, metalness: .15 }); return this.mat[{ prop: 'stone', propmetal: 'iron', rail: 'paint', railmetal: 'metal' }[kind] || kind]; }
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
  block(army, key) { army = LENT[army + key] || army; const all = this.blocks ||= {}, k = army + key; if (!(army in all)) { all[army] = null; import(`./blocks/${army}.js`).then((m) => { all[army] = m.default; }, () => { all[army] = {}; }).then(() => { this.place(); this.dirty = true; }); } const b = all[army]; if (!b) return null; return b[key] ? (this.cutGeo ||= {})[k] ||= unpackBlock(b[key]) : false; }
  setStyle(st) { this.style = st; const B = BLOCKS[st]; this.lots = (this.shelf ||= {})[!!B] ||= {}; // a carved board's stand-ins have no painted faces
    for (const o of this.wild || []) o.visible = !B;
    for (const m of this.rail) m.material = this.surface(m.userData.k === 'metal' ? 'railmetal' : 'rail'); for (const o of this.field.children) if (o.userData.k) o.material = this.surface(o.userData.k);
    for (const [k, painted, cut] of [['move', '#fff6d2', '#1f6f49'], ['sel', '#ffd45e', '#e07c00']]) this.marksKit[k][1].color.set(B ? cut : painted); // cream dots vanish on pale wood and stone
    this.mat.water.color.set(B ? (B.wood ? '#73a4aa' : '#9cc0cc') : '#5f97a3'); this.mat.water.opacity = B ? .72 : .84; this.place(); this.dirty = true; }
  label(txt, x, z, k) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#e9cf82'; g.font = '700 46px "Alegreya SC", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 32, 34);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const o = new THREE.Mesh(new THREE.PlaneGeometry(.34, .34), new THREE.MeshBasicMaterial({ map: t, transparent: true })); o.rotation.set(-Math.PI / 2, 0, k < 0 ? Math.PI : 0); o.position.set(x, .068, z); this.rails[k < 0 ? 1 : 0].add(o); }
  // The badge printed on a base: what the plan view shows.
  badgeMat(k, side = 0) { const B = BLOCKS[this.style], id = k + this.style + (B ? side : ''); if (this.badge[id]) return this.badge[id]; const mat = this.badge[id] = B ? carved(this.style, B.sides[side], { paint: ENAMEL[k.slice(0, 3)], coat: .85 }) : new THREE.MeshStandardMaterial({ color: ENAMEL[k.slice(0, 3)], roughness: .4 }), svg = this.o.badges[k], im = new Image(); if (!svg) return mat;
    im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 256; c.getContext('2d').drawImage(im, 0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (B) { this.badge[id] = carved(this.style, B.sides[side], { map: t, coat: .92 }); this.place(); } else { mat.map = t; mat.color.set('#fff'); mat.needsUpdate = true; } this.dirty = true; };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="2 2 96 96" width="256" height="256">${this.o.defs}${svg}</svg>`); return mat; }
  ground(t) {
    const key = Array.from(t).join(''); if (key === this.t) return; this.t = key; this.on = t; for (const o of [...this.field.children]) { o.geometry?.dispose(); this.field.remove(o); }
    const G = makeGround(t), up = G.props.flown && pennons(G.props.flown); cut(G.props, up); this.H = (q) => G.height(row(q), col(q)); const add = (g, m, k) => { const o = new THREE.Mesh(g, k ? this.surface(k) : m); o.userData.k = k; o.receiveShadow = true; this.field.add(o); return o; };
    add(carveAttribute(G.geometry), null, 'land').castShadow = true; for (const [k, g] of shadeModel(this.parts(G.props), groundStuff, .034, flies(up))) add(g, null, k === 'metal' ? 'propmetal' : 'prop').castShadow = true;
    this.wild = [add(G.grass, this.mat.grass ||= grassMaterial()), ...this.parts(G.loose).map(([, g]) => add(g, this.mat.paint))]; for (const o of this.wild) o.visible = !BLOCKS[this.style]; // a board carved from one block has nothing loose on it
    for (const [g, bog] of G.water) add(g, bog ? this.mat.bog : this.mat.water);
    for (let q = 0; q < 100; q++) if (t[q] === 11) { const o = smoke(X(col(q)) + .12, .62, Z(row(q)), q); o.userData.smoke = true; this.field.add(o); }
  }
  // The light of the battlefield being fought on.
  light(map) { const L = LIGHT[map] || LIGHT.open, f = this.flip ? -1 : 1, [c, n, [x, y, z]] = L.sun; this.sun.color.set(c); this.sun.intensity = n; this.sun.position.set(x * f, y, z * f); this.sky.color.set(L.sky[0]); this.sky.groundColor.set(L.sky[1]); this.sky.intensity = L.sky[2]; }
  // s: t (terrain), pieces [{ q, side, army, key, w (wounded), ammo, max }], flip (seen from side 1), marks [[q, kind]], lines [[from, to, kind]],
  // veil (the far three rows hidden), move { id, slides [[from, to]], shot [from, to], late [[from, to]] } played once
  // No two men are quite alike: each keeps a number of his own, wherever he goes, and from it comes his cloth's shade, his height and how he stands.
  know(before) { const free = new Set(before.filter((p) => p.man)), same = (o, p) => o.side === p.side && o.army === p.army && o.key.slice(0, 2) === p.key.slice(0, 2);
    for (const p of this.pieces) for (const o of free) if (o.q === p.q && same(o, p)) { p.man = o.man; free.delete(o); break; }
    for (const p of this.pieces) if (!p.man) { let best = null, far = 1e9; for (const o of free) if (same(o, p)) { const d = Math.hypot(col(o.q) - col(p.q), row(o.q) - row(p.q)); if (d < far) { far = d; best = o; } } if (best) { p.man = best.man; free.delete(best); } else p.man = (this.men = (this.men || 0) + 1); } }
  own(p, k) { const x = Math.sin((p.man || 0) * (12.9898 + k * 41.3) + k * 7.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; } // from -1 to 1
  update(s) {
    this.shade = true; this.ground(s.t); if (!!s.flip !== this.flip) { this.flip = !!s.flip; this.rails.forEach((g, i) => { g.visible = this.flip === !!i; }); this.view(this.v, true); } this.light(s.map);
    const before = this.pieces; this.pieces = s.pieces; this.know(before); this.veil.visible = !!s.veil; this.veil.position.set(0, .3, this.flip ? 3.5 : -3.5);
    if (s.move && s.move.id !== this.moveId) { const was = this.moveId, n = (id) => +String(id).split(':')[1], next = was === -1 || (was !== null && n(s.move.id) === n(was) + 1); this.moveId = s.move.id; this.anim = null; this.settle(); if (next) this.start(s.move, before); } else if (!s.move) { this.moveId = -1; this.anim = null; } // only the next move is played: taking one back or reloading shows the board as it stands
    this.beads(s.stock || null);
    this.fled = s.fled === undefined ? -1 : s.fled; this.focus = s.focus || null; this.mine = s.mine === undefined ? -1 : s.mine; this.place(); this.mark(s.marks || [], s.lines || []); this.tagAll(this.focus || s.tags ? s.marks : []); this.dirty = true;
  }
  // The armoury: a brass rod along each army's edge with a bead for every shot. A spent bead slides to the far end. a: { n: [left, left], max, army: [code, code] }
  beads(a) {
    const id = a ? a.max + a.army.join() : ''; if (id !== this.beadId) { this.beadId = id; if (this.rack) this.scene.remove(this.rack); this.rack = null; this.bead = null; if (!a) return;
      const rack = this.rack = new THREE.Group(), g = new THREE.SphereGeometry(.105, 18, 12).scale(.78, 1, 1), rod = new THREE.CylinderGeometry(.022, .022, 9.7, 10).rotateZ(Math.PI / 2), post = new THREE.CylinderGeometry(.045, .06, .2, 12), knob = new THREE.SphereGeometry(.06, 14, 10); this.bead = [[], []];
      for (const sd of [0, 1]) { const z = sd ? -5.6 : 5.6, add = (geo, m, x, y) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; rack.add(o); return o; }, m = new THREE.MeshStandardMaterial({ color: ENAMEL[a.army[sd]], roughness: .25, metalness: .1 });
        add(rod, this.mat.gold, 0, .19); for (const x of [-4.86, 4.86]) { add(post, this.mat.gold, x, .15); add(knob, this.mat.gold, x, .27); } for (let i = 0; i < a.max; i++) this.bead[sd].push(add(g, m, 0, .19)); }
      this.scene.add(rack); this.beadAt = null; }
    if (!a) return; const was = this.beadAt, n = a.max, gap = Math.min(.22, 4.5 / n), A = this.anim, now = performance.now(); this.beadAt = [...a.n];
    for (const sd of [0, 1]) { const own = sd ? -1 : 1, from = was ? was[sd] : a.n[sd], to = a.n[sd]; if (was && from === to) continue; // a side whose count stands leaves its beads alone, even on their way
      this.bead[sd].forEach((o, i) => { const x = own * (i < to ? -4.66 + i * gap : 4.66 - (n - 1 - i) * gap), k = i < Math.max(from, to) && i >= Math.min(from, to) ? (from > to ? from - 1 - i : i - from) : -1;
        if (!was || k < 0 || this.still) { o.userData.go = null; o.position.x = x; o.position.y = .19; o.scale.setScalar(1); return; }
        o.userData.go = { a: o.position.x, z: x, at: now + (A ? (A.shot ? A.loose : A.arrive) * A.slow : 0) + k * 230, ms: 520 }; }); } // the page's own rail keeps the same time (BEAD in play/page.html)
  }
  // Moves the beads that are on their way: off with a push, against the others with a knock, and a hair back. True while any is.
  slide(now) {
    let on = false; for (const all of this.bead) for (const o of all) { const m = o.userData.go; if (!m) continue; on = true; const p = Math.min(1, (now - m.at) / m.ms); if (p <= 0) continue;
      const k = Math.min(1, p / .72), e = k * k * (3 - 2 * k), kick = p > .72 ? Math.sin(Math.PI * (p - .72) / .28) * .07 : 0, up = Math.sin(Math.PI * k); o.position.x = m.a + (m.z - m.a) * e - Math.sign(m.z - m.a) * kick; o.position.y = .19 + .1 * up; o.scale.setScalar(1 + .5 * up); if (p === 1) { o.userData.go = null; } }
    return on; }
  setRings(k) { this.rings = k; if (this.pieces.length) this.place(); this.dirty = true; }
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
  grow(key, block) { return !this.big || this.v === 'plan' ? 1 : key === 'CH' ? 1.2 : /^(EL|WW|RM|TW|GG)/.test(key) ? 1.1 : block ? 1.18 : /^(EQ|NU|HK|KS|HA|HL|JM|HH|HO)/.test(key) ? 1.42 : 1.55; }
  put(key, geo, mat, list, turn, dy, group, cast = true, size = 1) {
    let o = this.inst[key]; if (!o) { o = this.inst[key] = new THREE.InstancedMesh(geo, mat, MAX); o.castShadow = cast; o.receiveShadow = true; o.frustumCulled = false; group.add(o); } o.material = mat; o.geometry = geo;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(), ax = new THREE.Vector3(), lean = new THREE.Quaternion(), n = Math.min(MAX, list.length);
    for (let i = 0; i < n; i++) { const p = list[i]; q.setFromAxisAngle(up, turn ? turn(p) : 0); const an = group === this.figures ? Math.hypot(p.tx || 0, p.tz || 0) : 0; if (an > .0005) q.premultiply(lean.setFromAxisAngle(ax.set(p.tz / an, 0, -p.tx / an), an)); one.setScalar(Math.max(.001, size * (p.sc === undefined ? 1 : p.sc))); const man = group === this.figures && !BLOCKS[this.style]; if (man) one.y *= 1 + this.own(p, 1) * .028; o.setMatrixAt(i, m.compose(new THREE.Vector3(p.x + (p.ox || 0), p.y + dy, p.z + (p.oz || 0)), q, one)); o.setColorAt(i, man ? HUE.setRGB(1 + this.own(p, 2) * .1 + this.own(p, 3) * .035, 1 + this.own(p, 2) * .1, 1 + this.own(p, 2) * .1 - this.own(p, 3) * .05).multiply(p.dim ? DIM : LIT) : p.dim ? DIM : LIT); } if (o.instanceColor) o.instanceColor.needsUpdate = true; o.count = n; o.visible = n > 0; o.instanceMatrix.needsUpdate = true; }
  // Draw the men who are moving their limbs, each from a jointed copy of his model (rig.js).
  actors(list, face) {
    const pool = this.acting ||= {}; for (const k in pool) for (const g of pool[k]) g.visible = false;
    const n = {}, up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), l = new THREE.Quaternion(), ax = new THREE.Vector3();
    for (const p of list) { const k = p.drawn ? p.fig.replace(/#|$/, 'x$&') : p.fig, id = k + (this.fine ? '' : '~') + (BLOCKS[this.style] ? '|' : ''), rig = (this.rigs ||= {})[id] ||= this.rigOf(k), i = n[k] = (n[k] || 0) + 1; let g = (pool[id] ||= [])[i - 1];
      if (!g) { g = new THREE.Group(); for (const x of rig.meshes) { const o = new THREE.Mesh(x.geometry); o.matrixAutoUpdate = false; o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.userData = { bone: x.bone, kind: x.kind }; g.add(o); } this.figures.add(g); pool[id].push(g); }
      g.visible = true; for (const o of g.children) o.material = this.surface(o.userData.kind, p.side);
      q.setFromAxisAngle(up, face(p)); const an = Math.hypot(p.tx || 0, p.tz || 0); if (an > .0005) q.premultiply(l.setFromAxisAngle(ax.set(p.tz / an, 0, -p.tx / an), an));
      stand(g, rig, new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y + BASE, p.z), q, new THREE.Vector3(1, 1 + this.own(p, 1) * .028, 1).multiplyScalar(this.grow(p.key) * (p.sc === undefined ? 1 : p.sc))), pose(rig, p.pose)); }
  }
  // A figure is named army, kind and look: ROMLG is a legionary as first drawn, ROMLG#2 another man of the kind (looks.js).
  lookOf(p) { const n = this.v === 'plan' || BLOCKS[this.style] ? 1 : looksOf(p.key.replace(/x$/, '')); return n < 2 ? '' : ((l) => l ? '#' + l : '')(Math.min(n - 1, Math.floor((this.own(p, 5) + 1) / 2 * n))); }
  figure(k, light) { const [id, look] = k.split('#'); return cutFlag(buildTroop(id.slice(0, 3), id.slice(3), false, light, +look || 0, !!BLOCKS[this.style]), id.replace(/x$/, '')); }
  lot(k, fine) { return shadeModel(this.parts(this.figure(k, !fine)), undefined, undefined, flyOf(k.split('#')[0].replace(/x$/, ''))); }
  // The other looks are built one a frame once the board is up, so that it doesn't open late; till then each man stands as the first of his kind.
  others() { const k = this.want.values().next().value; this.want.delete(k); this.lots[this.fine][k] ||= this.lot(k, this.fine); if (!this.want.size) { this.place(); this.dirty = true; } }
  // Coming close, the men with all their faces are built one kind a frame, so the zoom doesn't catch; the plainer ones stand in until the last is done.
  finer() { const all = (this.lots ||= {}).true ||= {}, of = (p) => [p.army + p.key, p.army + p.key + this.lookOf(p)], k = this.pieces.flatMap(of).find((k) => !all[k]); if (k) { all[k] = this.lot(k, true); return; } this.fine = this.dirty = true; if (this.pieces.length) this.place(); }
  rigOf(k) { const r = makeRig(this.figure(k, !this.fine), k.split('#')[0].slice(3)); for (const x of r.meshes) x.geometry = carveAttribute(weld(x.geometry)); shadeModel(r.meshes.map((x) => [x.kind, x.geometry]), undefined, undefined, flyOf(k.split('#')[0].replace(/x$/, ''))); return r; }
  // ---------- a move, played out ----------
  // The camera goes first if it has to; then the man walks up, strikes, the loser goes down and the winner steps in. All times in ms.
  start(m, before) {
    const far = ([a, b]) => Math.max(Math.abs(col(a) - col(b)), Math.abs(row(a) - row(b))), slides = m.slides || [], late = m.late || [], now = new Map(this.pieces.map((p) => [p.q, p])), old = new Map(before.map((p) => [p.q, p])), from = new Set(slides.concat(late).map((v) => v[0]));
    const same = (p, o) => o && o.side === p.side && o.key.replace(/x$/, '') === p.key.replace(/x$/, ''), ghosts = before.filter((p) => !from.has(p.q) && !same(p, now.get(p.q))).map((p) => ({ ...p, max: 0 }));
    const seen = this.followOn === false ? 0 : this.follow([...slides.flat(), ...(m.shot || []), ...(m.hit || []), ...late.flat(), ...(m.came || [])]); if (this.still) return;
    const A = { ghosts, old, slides, late, shot: m.shot, hit: m.hit, back: m.back && far(m.hit) > 1 ? m.hit : null, drop: !!m.drop, ball: !!m.ball, lead: seen ? 480 : 0 }, D = Math.max(0, ...slides.map(far), A.back ? far(A.back) : 0), ridden = slides.concat(A.back ? [[0, A.back[0]]] : []).some((v) => MOUNTED.test((now.get(v[1]) || {}).key)), walk = D ? 260 + (ridden ? 230 : 330) * D : 0; // a man on foot takes two steps to a square, and they have to be seen
    if (m.shot) { A.loose = A.lead + 260; A.struck = A.loose + 150 + 65 * far(m.shot); A.go = A.struck + 180; A.arrive = A.go + walk; }
    else if (m.through >= 0) { A.go = A.lead; A.arrive = A.go + walk; let k = 0; while (ease(k) * D < far([slides[0][0], m.through]) - .55) k += .02; A.struck = A.go + walk * k; } // a chariot goes straight over him: he falls when the horses reach him
    else { A.go = A.lead; A.arrive = A.go + walk; A.take = m.hit || (slides.length === 1 && ghosts.some((p) => p.q === slides[0][1]) ? slides[0] : null); A.struck = A.arrive + (A.take ? 380 : 0); }
    A.run = (m.shot ? A.struck + 220 : A.arrive); A.end = Math.max(A.arrive, A.struck + (A.take ? 640 : 260), late.length ? A.run + 320 + 170 * Math.max(...late.map(far)) : 0, ghosts.length ? A.struck + 640 : 0, A.back ? A.struck + 380 + walk : 0); A.at = performance.now();
    for (const p of ghosts) { p.falls = A.struck; for (const [a, b] of late) if (p.q !== (m.shot || [])[1]) p.falls = A.run + (A.end - A.run) * Math.min(1, far([a, p.q]) / (far([a, b]) || 1)) * .8; A.end = Math.max(A.end, p.falls + 640); }
    if (m.came) { A.came = new Set(m.came); A.enter = A.end + 80; A.end = A.enter + 1250; } // reinforcements walk in over the edge of the board, last of all
    // The last blow is played slower and closer. Then the beaten army runs, or its men are held where they stand, and the winners raise their weapons.
    A.slow = 1; if (m.over) { A.slow = 1.45; A.win = m.over.win; A.routs = m.over.flee ? 1 - m.over.win : -1; A.broke = A.end + 200; A.end = A.broke + 1500;
      const at = (m.shot || A.take || slides[0] || [])[1]; if (at !== undefined && this.followOn !== false && this.v !== 'plan' && !this.back) { const c = this.c1, x = X(col(at)), z = Z(row(at)); this.back = [c.d * .74, c.d, c.x, c.z]; Object.assign(c, { d: c.d * .74, x: c.x + (x - c.x) * .55, z: c.z + (z - c.z) * .55 }); this.near = [c.x, c.z]; this.dirty = true; } }
    A.now = now; this.anim = A; (this.air ||= []).push(A); // what it throws up hangs a moment after the men have stopped
  }
  // Dust, spray, sparks and smoke of the moves just played (blows.js). Not on the carved boards, nor in the plan view.
  dust(now) {
    if (!this.air?.length) return false; this.air = this.air.filter((a) => now - a.at < (a.end + 900) * a.slow && (a === this.anim || now - a.at > a.end * a.slow - 60));
    if (!this.blows) { this.blows = new Blows(); this.scene.add(this.blows.mesh); this.around = { ease, H: (q) => this.H(q), kind: (q) => this.on[q], mounted: (k) => MOUNTED.test(k), heavy: (k) => ENGINE.test(k) || k === 'EL' || k === 'WW', gun: (k) => k === 'WW' }; }
    this.blows.set(BLOCKS[this.style] || this.v === 'plan' ? [] : this.air.map((a) => ({ a, t: (now - a.at) / a.slow })), this.around); return true;
  }
  // how long until the board is at rest
  rest() { return this.anim ? Math.max(0, this.anim.end * this.anim.slow - (performance.now() - this.anim.at)) : 0; }
  setFollow(on) { this.followOn = on; }
  // Zoomed in, the camera slides just far enough to show the whole of a move, and stands back only if it can't be shown at this height. With the whole table in view it stays still.
  follow(qs) {
    const home = this.v === 'table' && this.o.embed ? this.fitTable().d : 1; if (!qs.length || this.c1.d > .9 * home) return false;
    const keep = this.c0, shows = (c) => { this.c0 = c; this.stand(); this.cam.updateMatrixWorld(); this.cam.updateProjectionMatrix(); const ok = qs.every((q) => [0, .75].every((up) => { const v = new THREE.Vector3(X(col(q)), this.H(q) + up, Z(row(q))).project(this.cam); return Math.abs(v.x) < .8 && Math.abs(v.y) < .8; })); this.c0 = keep; return ok; };
    let c = { ...this.c1 }; if (shows(c)) { this.stand(); return false; }
    const mx = qs.reduce((t, q) => t + X(col(q)), 0) / qs.length, mz = qs.reduce((t, q) => t + Z(row(q)), 0) / qs.length, x0 = c.x, z0 = c.z, d0 = c.d;
    for (let i = 1; i <= 12; i++) { c.x = x0 + (mx - x0) * i / 12; c.z = z0 + (mz - z0) * i / 12; if (shows(c)) break; }
    while (!shows(c) && c.d < home) c.d = Math.min(home, c.d * 1.06);
    this.c1 = c; if (c.d > d0) this.back = [c.d, d0]; this.stand(); this.dirty = true; return true;
  }
  // after a move the camera stood back for, return to the height the player chose, unless they have moved it since
  settle() { if (this.back && this.c1.d === this.back[0]) { this.c1.d = this.back[1]; if (this.back.length > 2 && this.c1.x === this.near[0] && this.c1.z === this.near[1]) Object.assign(this.c1, { x: this.back[2], z: this.back[3] }); this.dirty = true; } this.back = null; }
  // Stand every piece where it is now, part way along its move while one is being played.
  place() { this.shade = true;
    const a = this.anim, t = a ? (performance.now() - a.at) / a.slow : 0, part = (from, to) => Math.min(1, Math.max(0, (t - from) / (to - from || 1))), hump = (from, to) => Math.sin(Math.PI * part(from, to)), carved = !!BLOCKS[this.style];
    const spot = (q) => [X(col(q)), this.H(q), Z(row(q))], dir = (q0, q1) => { const x = X(col(q1)) - X(col(q0)), z = Z(row(q1)) - Z(row(q0)), l = Math.hypot(x, z) || 1; return [x / l, z / l, l]; };
    const lean = (o, x, z, an) => { o.tx = (o.tx || 0) + x * an; o.tz = (o.tz || 0) + z * an; }, turnTo = (o, x, z, w) => { o.yaw = Math.atan2(x, z); o.turned = w; };
    // a blow: draw back, throw the weight forward, recover. Only a man on foot bends with it: a horse rears and comes down, an elephant leans its weight in, and what stands on wheels or a frame lurches and stays level
    const blow = (o, dx, dz, t0) => { const back = hump(t0, t0 + 200), on = hump(t0 + 150, t0 + 400);
      if (!carved && /^(WW|SC|CH)/.test(o.key)) { const k = (o.key === 'CH' ? .24 : .13) * on - .05 * back; o.x += dx * k; o.z += dz * k; if (o.key === 'CH') { const go = part(t0, t0 + 400); o.pose ||= {}; o.pose.go = (o.pose.go || 0) + go * .8; o.pose.amt = Math.max(o.pose.amt || 0, Math.sin(Math.PI * go)); } return; }
      if (!carved && MOUNTED.test(o.key)) { const big = o.key === 'EL', k = .2 * on; lean(o, dx, dz, big ? .1 * on - .04 * back : .05 * on - .2 * back); o.x += dx * k; o.z += dz * k; return; }
      lean(o, dx, dz, -.2 * back + .42 * on); const k = .16 * on; o.x += dx * k; o.z += dz * k; };
    const strike = (o, [up, down] = o.key === 'FL' ? [520, 220] : [380, 120]) => { if (!carved && /^(LB|VA|FA|JM|HA|AB)$/.test(o.key)) o.drawn = true; /* a bowman goes in with his sidearm, not his bow */ if (!carved) (o.pose ||= {}).hit = t < a.struck ? (t < a.struck - down ? part(a.struck - up, a.struck - down) : 1 + part(a.struck - down, a.struck)) : 2 + part(a.struck + 90, a.struck + 400); };
    if (a && a.broke && t > a.broke - 150) this.settle();
    const stood = (p) => ENGINE.test(p.key); // engines are left behind
    const L = this.pieces.filter((p) => a || p.side !== this.fled || stood(p)).map((p) => { const [x, y, z] = spot(p.q), f = this.focus, o = Object.assign({}, p, { x, y: y + (f && f.sel === p.q ? .13 : 0), z, dim: !!f && f.sel !== p.q && !f.near.has(p.q) }); if (!a) return o;
      if (a.broke && t > a.broke && !stood(p)) { const late = (p.q * 37) % 10, own = p.side === 0 ? 1 : -1;
        if (p.side === a.routs) { const t0 = a.broke + late * 32, k = part(t0, t0 + 1150), gone = Math.max(0, (k - .7) / .3); if (carved) { lean(o, 0, own, 1.42 * k * k); o.sc = 1 - gone; } else { o.z += own * 3 * k * (.5 + .5 * k); o.sc = 1 - gone; o.pose = { go: 4 * k, amt: Math.min(1, 6 * k) }; turnTo(o, 0, own, part(t0 - 40, t0 + 160)); } if (k >= 1) o.sc = .001; return o; }
        if (p.side === a.win) { const k = part(a.broke + late * 25, a.end - 200); if (carved) o.y += .12 * Math.abs(Math.sin(k * 2 * Math.PI)); else if (k > 0 && k < 1) o.pose = { hit: .5 - .5 * Math.cos(k * 4 * Math.PI) }; } }
      const hurt = a.shot && t < a.struck && (p.q === a.shot[1] || a.late.some((v) => v[1] === p.q && v[0] === a.shot[1])); if (hurt) o.w = !!(a.old.get(a.shot[1]) || p).w; if (t < a.struck && !a.slides.some((v) => v[1] === p.q)) o.vet = !!(a.old.get(p.q) || p).vet; // the wound shows when the shot lands
      if (a.came && a.came.has(p.q)) { const k = part(a.enter, a.enter + 1100), out = p.side === 0 ? 1 : -1; o.z += out * 2 * (1 - k); o.sc = t < a.enter ? .001 : Math.min(1, .3 + k * 4); if (!carved) { o.pose = { go: 2 * k, amt: k > 0 && k < 1 ? Math.min(1, 5 * k, 5 * (1 - k)) : 0 }; turnTo(o, 0, -out, 1 - part(a.end - 180, a.end)); } return o; }
      const sl = a.slides.find((v) => v[1] === p.q), run = !sl && a.late.find((v) => v[1] === p.q);
      if (sl || run) { const v = sl || run, [dx, dz, len] = dir(...v), b = spot(v[0]), t0 = sl ? a.go : a.run, t1 = sl ? a.arrive : a.end, k = part(t0, t1), stop = a.take && sl ? Math.max(0, 1 - .78 / len) : 1; let e = ease(k) * stop; if (stop < 1) e += (1 - stop) * ease(part(a.struck + 330, a.struck + 620));
        o.x = b[0] + (x - b[0]) * e; o.z = b[2] + (z - b[2]) * e; o.y = b[1] + (y - b[1]) * e;
        const steps = Math.max(1, Math.round(len)), ride = MOUNTED.test(p.key), leap = Math.abs(Math.abs(dx) - Math.abs(dz)) > .01 && Math.abs(dx * dz) > .01, going = k > 0 && k < 1;
        if (carved) o.y += Math.sin(Math.PI * Math.min(1, e)) * .24; // a carved piece is lifted and set down, as a hand would
        else { o.pose = { go: e * len, amt: Math.min(1, 5 * k, 5 * (1 - k)) * (going ? 1 : 0), back: p.key === 'WW' && dx < 0 }; if (going && p.key !== 'WW') lean(o, dx, dz, ride ? .03 : .07); if (stop < 1 && t > a.struck + 330) { const m = part(a.struck + 330, a.struck + 620); o.pose.amt = Math.sin(Math.PI * m); } if (leap) o.y += hump(t0, t1) * .4; }
        if (!carved) turnTo(o, dx, dz, Math.min(part(t0 - 140, t0 + 60), 1 - part(a.end - 180, a.end)));
        if (a.slides.length === 2 && a.slides[0][0] === a.slides[1][1]) { o.x -= dz * .24 * hump(t0, t1); o.z += dx * .24 * hump(t0, t1); } // two men changing places pass by the right
        if (sl && a.take) { blow(o, dx, dz, a.struck - 230); strike(o); } }
      if (a.hit && p.q === a.hit[0]) { const [dx, dz, len] = dir(...a.hit);
        if (a.back) { const out = part(a.go, a.arrive), home = part(a.struck + 380, a.end), e = (ease(out) - ease(home)) * (len - .78), k = out < 1 ? out : home; o.x += dx * e; o.z += dz * e; if (carved) o.y += Math.sin(Math.PI * k) * .24; else o.pose = { go: e, amt: k > 0 && k < 1 ? Math.min(1, 5 * k, 5 * (1 - k)) : 0 }; } /* he rides in, strikes, and goes back */ blow(o, dx, dz, a.struck - 230); strike(o); if (ENGINE.test(p.key)) { o.tx = o.tz = 0; const k = hump(a.struck - 330, a.struck + 160); o.x += dx * .16 * k; o.z += dz * .16 * k; } turnTo(o, dx, dz, Math.min(part(a.go, a.go + 120), 1 - part(a.end - 180, a.end))); }
      const bow = a.shot && (a.slides.length ? sl && sl[0] === a.shot[0] : p.q === a.shot[0]);
      if (bow && !carved && t < a.go) { o.pose ||= {}; o.pose.aim = part(a.lead, a.lead + 230); o.pose.kick = part(a.loose, a.loose + 260);
        if (a.drop || /^(LG|NU|SL)/.test(p.key)) o.pose.hit = t < a.loose ? (t < a.loose - 90 ? part(a.lead, a.loose - 90) : 1 + part(a.loose - 90, a.loose)) : 2 + part(a.loose + 40, a.loose + 300);
        if (/^LGx?$/.test(p.key)) { o.key = t < a.loose ? 'LG' : 'LGx'; o.pose.cast = t < a.loose; if (!o.pose.cast) o.pose.hit = 0; } } // thrown, not loosed: the pilum is in his hand until it flies, and then it is not
      if (bow && ENGINE.test(p.key)) { const [dx, dz] = dir(...a.shot), k = hump(a.loose, a.loose + 420); o.x -= dx * .1 * k; o.z -= dz * .1 * k; } // the gun kicks
      else if (bow && t < a.go) { const [dx, dz] = dir(...a.shot); turnTo(o, dx, dz, part(a.lead, a.lead + 160)); if (carved || !/^(WW|SC|CH)/.test(p.key)) lean(o, dx, dz, -.13 * hump(a.lead + 60, a.loose + 60)); } else if (bow && !a.slides.length) turnTo(o, ...dir(...a.shot).slice(0, 2), 1 - part(a.end - 180, a.end));
      if (a.shot && p.q === a.shot[1]) { const [dx, dz] = dir(...a.shot); lean(o, dx, dz, .24 * hump(a.struck, a.struck + 260)); }
      return o; });
    if (a) for (const p of a.ghosts) { const k = part(p.falls, p.falls + 640); if (k >= 1) continue; const [x, y, z] = spot(p.q), o = Object.assign({}, p, { x, y, z }), v = a.take || a.shot, w = v && v[1] === p.q ? v : a.late.length ? [a.late[0][0], p.q] : v || a.slides[0]; const [dx, dz] = w && w[0] !== p.q ? dir(w[0], p.q) : [0, 1], fall = Math.min(1, k / .6); if (ENGINE.test(p.key)) o.y -= .25 * fall; else lean(o, dx, dz, 1.42 * fall * fall); o.x += dx * .12 * fall; o.z += dz * .12 * fall; o.sc = 1 - ease(Math.max(0, (k - .6) / .4)); L.push(o); }
    if (a && a.shot) { const k = part(a.loose, a.struck); this.bolt.visible = k > 0 && k < 1 && this.v !== 'plan'; if (this.bolt.visible) { const A = new THREE.Vector3(...spot(a.shot[0])), B = new THREE.Vector3(...spot(a.shot[1])); A.y += .55; B.y += .4; this.bolt.position.lerpVectors(A, B, k); this.bolt.position.y += Math.sin(k * Math.PI) * .25; this.bolt.lookAt(B); if (a.drop || a.ball) this.bolt.scale.set(3, 3, .3); else this.bolt.scale.set(1, 1, 1); } } else this.bolt.visible = false;
    if (a && t >= a.end) { this.anim = null; this.settle(); return this.place(); }
    // Your own men stand three-quarters on, so their shields can be seen from behind; riders a little more, to show the horse.
    const face = (p) => { if (ENGINE.test(p.key)) return 0; /* the ram points at the gate */ const y0 = stance(p); if (!p.turned || p.key === 'WW') return y0; let d = (p.yaw - y0) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return y0 + d * ease(p.turned); };
    const stance = (p) => { if (p.key === 'WW') return ((this.flip ? p.side === 1 : p.side === 0) ? Math.PI : 0) + (this.flip ? Math.PI : 0) + ((p.q * 37) % 10 - 5) * .006; /* broadside on, so two side by side make a wall */ const own = this.flip ? p.side === 1 : p.side === 0, ride = /^(EQ|NU|HK|KS|HA|HL|JM|HH|HO)/.test(p.key); return (own ? Math.PI - .85 - (ride ? .5 : 0) : .28 + (ride ? .75 : 0)) + (this.flip ? Math.PI : 0) + (BLOCKS[this.style] ? ((p.q * 37) % 10 - 5) * .012 : this.own(p, 4) * .1); };
    const built = (this.lots ||= {})[this.fine] ||= {}, kinds = {}, badged = {}; this.built ||= {}; this.want = new Set();
    for (const p of L) { const k = p.army + p.key, l = this.lookOf(p); p.fig = k + l; if (l && !built[k + l]) { this.want.add(k + l); p.fig = k; } (kinds[p.fig] ||= []).push(p); }
    for (const k of new Set([...Object.keys(kinds), ...Object.keys(this.built)])) { const [id] = k.split('#'), key = id.slice(3); this.built[k] = kinds[k] || !this.built[k] ? built[k] ||= this.lot(k, this.fine) : this.built[k]; const list = kinds[k] || [], one = list.length && BLOCKS[this.style] ? this.block(k.slice(0, 3), key) : false; for (const p of list) p.whole = one !== false; if (one) this.put(k + 'block', one, this.surface('block', list[0].side), list, face, 0, this.figures, true, this.grow(key, true)); else if (this.inst[k + 'block']) this.inst[k + 'block'].visible = false;
      const all = one === false ? list : [], plain = this.v === 'plan' ? all : all.filter((p) => !p.pose); for (const [m, g] of this.built[k]) this.put(k + m, g, this.surface(m, list[0]?.side), plain, face, BASE, this.figures, true, this.grow(key)); (badged[id] ||= []).push(...(this.v === 'plan' ? list : all)); }
    for (const k in badged) this.put(k + 'badge', this.geo.top, this.badgeMat(k.replace(/x$/, ''), badged[k][0]?.side), badged[k], this.flip ? () => Math.PI : null, BASE * .905, this.tokens, false);
    this.actors(this.v === 'plan' || carved ? [] : L.filter((p) => p.pose && p.whole === false), face);
    const disc = (p) => !p.whole || this.v === 'plan'; // a block has its own base; seen from straight above, every piece shows its badge
    for (const ar of ARMIES) { const list = L.filter((p) => p.army === ar && disc(p)); this.put('base' + ar, this.geo.base, this.surface('base', list[0]?.side, ar), list, null, BASE * .45, this.tokens); }
    // Two armies can have bases of nearly one colour (Carthage's teal, the Vikings' green), so a flat band says whose man it is.
    if (this.mine < 0) for (const k of ['own', 'foe']) if (this.inst['team' + k]) this.inst['team' + k].visible = false; // no side is yours on the setup screen: the last battle's rings must go
    if (this.mine < 0) for (const k in this.inst) if (/^(ring|wound)/.test(k)) this.inst[k].visible = false;
    if (this.mine >= 0) { const T = this.team ||= { band: new THREE.RingGeometry(.4, .478, 40).rotateX(-Math.PI / 2), edge: new THREE.RingGeometry(.474, .508, 40).rotateX(-Math.PI / 2), geo: new THREE.RingGeometry(.4, .5, 40).rotateX(-Math.PI / 2), mats: {}, cut: dashes(new THREE.RingGeometry(.4, .478, 64).rotateX(-Math.PI / 2)) }, flat = (c) => T.mats[c] ||= new THREE.MeshBasicMaterial({ color: c, toneMapped: false }), two = RINGS[this.rings]; this.marksKit.sel[1].color.set(two ? two[2] : '#ffd45e');
      for (const ar of ARMIES) this.put('ring' + ar, T.band, flat(LIVERY[ar]), two ? [] : L.filter((p) => p.army === ar && !p.w), null, .028, this.tokens, false);
      const hurt = two ? [] : L.filter((p) => p.w); this.put('woundpale', T.band, flat('#fff6df'), hurt, null, .028, this.tokens, false); this.put('woundred', T.cut, flat('#d3160a'), hurt, null, .031, this.tokens, false); // a wound looks the same on every army: red dashes on ivory
      ['own', 'foe'].forEach((k, i) => { this.put('team' + k, T.edge, flat(two ? two[i] : EDGE[i]), L.filter((p) => (p.side === this.mine) === !i), null, .029, this.tokens, false); this.inst['team' + k].geometry = two ? T.geo : T.edge; }); }
    for (const sd of [0, 1]) for (const n of ['gold', 'hurt']) { const l = L.filter((p) => p.side === sd && !!p.w === (n === 'hurt') && (disc(p) || n === 'hurt')); this.put('rim' + n + sd, this.geo.rim, this.surface(n, sd), l.filter(disc), null, BASE * .84, this.tokens); this.put('low' + n + sd, this.geo.low, this.surface(n, sd), l, null, .018, this.tokens); }
    { const f = this.contact ||= [flatPlane(), contactMat()]; this.put('contact', f[0], f[1], L, null, .008, this.tokens, false); }
    this.put('vet', this.geo.vet, this.vetMat ||= new THREE.MeshBasicMaterial({ color: '#ffcf4a', toneMapped: false }), L.filter((p) => p.vet), null, .05, this.tokens); // a veteran's gold ring: it comes off whole
    const pips = { full: [], empty: [] }, s = this.flip ? -1 : 1; for (const p of L) for (let i = 0; i < (p.max || 0); i++) { const an = (i - (p.max - 1) / 2) * .24; const R = disc(p) ? .36 : .41; pips[i < p.ammo ? 'full' : 'empty'].push(Object.assign({}, p, { ox: Math.sin(an) * R * s, oz: Math.cos(an) * R * s, y: p.y + (disc(p) ? 0 : -.035) })); }
    for (const k of ['full', 'empty']) this.put('pip' + k, this.geo.pip, this.surface(k), pips[k], null, BASE + .015, this.tokens, false);
    this.figures.visible = this.v !== 'plan';
  }
  // ---------- the camera: a point on the table, an angle, a tilt and a distance ----------
  view(v, jump) { this.v = v; this.moved = false; Object.assign(this.c1, { k: 1 }, VIEWS[v]); if (v === 'table' && this.o.embed) Object.assign(this.c1, this.fitTable()); else if (v === 'table' && this.cam.aspect < .8) Object.assign(this.c1, { t: .5, z: .5 }); else if (v === 'table' && this.cam.aspect < 1.2) Object.assign(this.c1, { t: .7, z: .25, d: .97 }); if (this.flip) { this.c1.a += Math.PI; this.c1.z *= -1; } if (jump) Object.assign(this.c0, this.c1); this.figures.visible = v !== 'plan'; this.shade = true; if (this.pieces.length) this.place(); this.dirty = true; if (this.onView) this.onView(v); }
  // The page's board: the nearest the camera can stand with the whole table, and the men at the back, in the picture. On an upright phone the
  // width is what runs out, so the picture is drawn taller than it is (k), as an old campaign print is: the ranks stand further apart and the men taller.
  fitTable() { const A = this.cam.aspect, t = this.big ? .58 : A < 1.2 && this.el.clientWidth < 520 ? .62 : .74, k = this.big ? Math.min(1.25, Math.max(1, .92 / A)) : 1, K = Math.tan(this.cam.fov * Math.PI / 360), s = Math.sin(t), c = Math.cos(t), e = this.big ? 5.4 : 5.6, full = this.big ? .985 : .94, pts = [[e, -.4, 5.6], [e, 0, -5.6], [4.6, this.big ? 1.45 : .95, -4.5]]; // a phone gives the frame's edge to the squares
    const at = (D, z0) => { let w = 0, lo = 9, hi = -9; for (const [x, y, z] of pts) { const dz = z - z0, d = D - y * c - dz * s, v = (y * s - dz * c) / d / K * k; w = Math.max(w, x / d / K / A); lo = Math.min(lo, v); hi = Math.max(hi, v); } return [w, lo, hi]; };
    let D = 40, z = 0; for (let i = 0; i < 60; i++) { const [w, lo, hi] = at(D, z); z -= (hi + lo) / 2 * D * K / k / c * .6; D *= 1 + (Math.max(w, (hi - lo) / 2) - full) * .5; } return { t, z, k, d: D / this.unit() }; }
  unit() { const k = Math.tan(this.cam.fov * Math.PI / 360), a = this.cam.aspect; return Math.max(6.1 / (k * a), 6.6 / k) * (a < 1.2 ? 1.08 : .96); }
  look(q, side) { if (this.v === 'plan') this.view('table'); Object.assign(this.c1, { x: X(col(q)), z: Z(row(q)), y: this.H(q) + .46, a: side ? .35 : Math.PI - .95, t: 1.1, k: 1, d: this.cam.aspect < 1 ? .13 : .2 }); this.dirty = true; }
  zoom(f) { this.c1.d = Math.min(1.25, Math.max(.13, this.c1.d * f)); this.moved = true; this.grip(); this.dirty = true; }
  turn(a) { this.c1.a += a; this.moved = true; this.dirty = true; }
  // On a phone the page has to scroll when the whole board is in view; once zoomed in, a finger moves the board instead.
  grip() { if (this.o.embed) this.el.style.touchAction = this.o.full || this.c1.d < .8 * (this.fitTable().d) ? 'none' : 'pan-y'; }
  // where a point of the screen meets the table
  table(cx, cy) { const b = this.el.getBoundingClientRect(), ray = new THREE.Raycaster(); this.cam.updateMatrixWorld(); ray.setFromCamera(new THREE.Vector2((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), this.cam); const { origin: o, direction: d } = ray.ray; if (d.y > -.06) return null; const k = -o.y / d.y; return [o.x + d.x * k, o.z + d.z * k]; }
  // slide the board so the spot under the finger stays under it
  pan(x0, y0, x1, y1) { const A = this.table(x0, y0), B = this.table(x1, y1); if (!A || !B) return; const lim = (v) => Math.min(5.2, Math.max(-5.2, v)), cap = (v) => Math.min(1.5, Math.max(-1.5, v)); this.c1.x = lim(this.c1.x + cap(A[0] - B[0])); this.c1.z = lim(this.c1.z + cap(A[1] - B[1])); Object.assign(this.c0, { x: this.c1.x, z: this.c1.z }); this.moved = this.dirty = true; this.stand(); }
  stand() { const c = this.c0, D = this.unit() * c.d, s = Math.sin(c.t); this.cam.position.set(c.x + D * s * Math.sin(c.a), c.y + D * Math.cos(c.t), c.z + D * s * Math.cos(c.a)); this.cam.lookAt(c.x, c.y, c.z); if (c.k !== this.tall) { this.tall = c.k; this.cam.updateProjectionMatrix(); this.cam.projectionMatrix.elements[5] *= c.k; this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(); } return D; }
  fit() { const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; this.gl.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.tall = 0; this.dirty = true; const big = !!this.o.full && this.cam.aspect < .85; if (big !== !!this.big) { this.big = big; this.cam.fov = big ? 15 : 32; this.cam.updateProjectionMatrix(); /* seen from further off, the far ranks are nearly as large as the near ones */ if (this.pieces.length) this.place(); } if (this.o.embed && this.v === 'table' && !this.moved) this.view('table', true); this.grip(); if (this.up) this.frame(); /* resizing empties the canvas: draw now, or it blinks */ }
  frame() {
    if (!this.el.clientWidth) return; let mv = false; if (this.close && !this.fine) this.finer(); else if (!this.anim && this.want?.size) this.others(); const tick = performance.now(), pull = 1 - Math.exp(-7 * Math.min(.05, (tick - (this.tick || 0)) / 1000)); this.tick = tick; if (this.anim) { this.place(); this.dirty = true; }
    for (const k in this.c0) { const d = this.c1[k] - this.c0[k]; if (Math.abs(d) > .0004) { this.c0[k] += this.still ? d : d * pull; mv = true; } }
    if (this.dust(performance.now())) mv = true; if (this.bead && this.beadAt && this.slide(tick)) mv = this.shade = true;
    if (!mv && !this.dirty) { this.drawn = 0; return; } this.dirty = false; const D = this.stand(); if (!this.still) WIND.value = (WIND.value + Math.min(.05, (tick - (this.blew || 0)) / 1000)) % 628.3185; this.blew = tick; this.pace(tick);
    { const px = this.el.clientHeight * this.gl.getPixelRatio() / (2 * D * Math.tan(this.cam.fov * Math.PI / 360)), near = px > NEAR[this.fine ? 0 : 1]; this.close = near; if (!near && this.fine) { this.fine = false; if (this.pieces.length) this.place(); } } if (this.shade) { this.gl.shadowMap.needsUpdate = true; this.shade = false; } for (const o of this.field.children) if (o.userData.smoke) o.visible = this.v !== 'plan';
    if (this.tags) { this.tags.visible = this.v !== 'plan'; const px = 2 * D * Math.tan(this.cam.fov * Math.PI / 360) / this.el.clientHeight; for (const o of this.tags.children) { const n = Math.min(.95, Math.max(.62, 32 * px)); o.scale.set(n, n / this.c0.k, 1); } } this.scene.fog.near = D + 14; this.scene.fog.far = D + 40; this.gl.render(this.scene, this.cam); }
  // How fast the board is keeping up while it moves: over 24 frames running, if they come slower than SLOW, draw it less sharply from here on.
  pace(now) { const d = now - this.drawn; if (this.drawn && d < 500) { this.took = (this.took || 0) + d; this.ran = (this.ran || 0) + 1; } this.drawn = now; if (!(this.ran >= 24)) return;
    const ms = this.took / this.ran; this.took = this.ran = 0; this.fps = Math.round(1000 / ms); this.tries = this.tries || [0, 0, 0]; this.easy = ms < QUICK ? (this.easy || 0) + 1 : 0;
    if (ms > SLOW && this.level < SHARP.length - 1) { this.tries[this.level]++; this.easy = 0; this.sharp(this.level + 1); }
    else if (this.level && this.easy >= 3 && this.tries[this.level - 1] < 3) { this.easy = 0; this.sharp(this.level - 1); } } // back up once it is quick again: a stutter while a battle loads is not a slow phone. A sharpness that failed three times is left alone
  sharp(n) { this.level = n; const [most, side] = SHARP[n], sh = this.sun.shadow; this.gl.setPixelRatio(Math.min(most, devicePixelRatio)); sh.mapSize.set(side, side); if (sh.map) { sh.map.dispose(); sh.map = null; } this.shade = this.dirty = true; }
  // One finger or the mouse moves the board. The right button, or Shift, turns it; two fingers move, turn and zoom together.
  input() { const el = this.el, ptr = new Map(); let moved = 0, turning = false;
    const hover = (e) => { if (this.onHover) this.onHover(...(e ? this.hit(e.clientX, e.clientY) : [-1, -1, false])); };
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) { moved = 0; turning = (e.button === 2 || e.shiftKey) !== !!this.orbit; /* on the setup screen one finger turns the board */ hover(e); } else { moved = 99; hover(null); } });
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

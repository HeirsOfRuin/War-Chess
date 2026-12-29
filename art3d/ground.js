// The board: one carved surface. Every kind of ground is a shape in the same land, so a river cuts it, a hill
// rises from it and squares read by a shallow groove. Props (trees, reeds, stones, stakes) are models on top.
import { THREE, Model } from './kit.js';
import { works, towerModel, cottage, supplyCart, WALK, TOWER_WALK } from './works.js';
export const TER = { NONE: 0, WOODS: 1, MARSH: 2, HILL: 3, PIT: 4, WALL: 5, RIVER: 6, FORD: 7, DITCH: 8, ROCK: 9, MUD: 10, VILLAGE: 11, CART: 12, RAMPART: 13, TOWER: 14, GATE: 15, LADDER: 16, GATE1: 17, GATE2: 18, BREACH: 19, BRIDGE: 20, GAP: 21 }; // 17 to 19 are only drawn: a gate struck once, twice, and broken
const N = 16, W = 10;
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const X = (c) => c - 4.5, Z = (r) => 4.5 - r;

export function makeGround(t) {
  const at = (r, c) => (r < 0 || c < 0 || r >= W || c >= W ? -1 : t[r * 10 + c]);
  // How deep inside a patch of the given kinds the point (u, v) is: 0 at its edge. Kinds run on past the board's rim.
  function inside(u, v, kinds) {
    const c = Math.min(9, Math.max(0, Math.floor(u))), r = Math.min(9, Math.max(0, Math.floor(v)));
    if (!kinds.includes(at(r, c))) return 0; let d = 1;
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const k = at(r + dr, c + dc); if (k === -1 || kinds.includes(k)) continue;
      const dx = Math.max(c + dc - u, 0, u - (c + dc + 1)), dy = Math.max(r + dr - v, 0, v - (r + dr + 1)); d = Math.min(d, Math.hypot(dx, dy)); }
    return d;
  }
  function height(u, v) {
    let h = (noise(u * 3, v * 3) - .5) * .02;
    const wob = (noise(u * 2.3 + 9, v * 2.3) - .5) * .05;
    const hill = inside(u, v, [TER.HILL]); if (hill) h += .17 * smooth(0, .09, hill) + .13 * smooth(.09, .17, hill);
    const river = inside(u, v, [TER.RIVER, TER.FORD]); if (river) h -= .24 * smooth(.02, .24, river + wob);
    const ford = inside(u, v, [TER.FORD]); if (ford) h += .185 * smooth(0, .2, ford);
    const ditch = inside(u, v, [TER.DITCH]); if (ditch) h -= .24 * smooth(.01, .13, ditch + wob * .3);
    const marsh = inside(u, v, [TER.MARSH]); if (marsh) h -= (.05 + .05 * noise(u * 5, v * 5)) * smooth(0, .2, marsh);
    const mud = inside(u, v, [TER.MUD]); if (mud) h -= (.045 + .05 * (noise(u * 6, v * 9) - .3)) * smooth(0, .12, mud);
    const rock = inside(u, v, [TER.ROCK]); if (rock) h += .07 * smooth(0, .2, rock);
    const pit = inside(u, v, [TER.PIT]); if (pit) { const d = Math.hypot((u % 1) - .5, (v % 1) - .5) + wob * .4; h -= .36 * (1 - smooth(.27, .37, d)); h += .05 * smooth(.3, .38, d) * (1 - smooth(.4, .48, d)); }
    return h;
  }
  const n = N * W, pos = [], col = [], idx = [], soil = [], bareGround = new Set([TER.RIVER, TER.FORD, TER.DITCH, TER.MUD, TER.ROCK, TER.PIT, TER.VILLAGE, TER.CART, TER.WALL]), A = new THREE.Color('#aca763'), B = new THREE.Color('#6f8044'), C = new THREE.Color(), D = new THREE.Color();
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const u = i / N, v = j / N, h = height(Math.min(u, 9.9999), Math.min(v, 9.9999)), c = Math.min(9, Math.floor(u)), r = Math.min(9, Math.floor(v)), k = at(r, c), edge = i % N === 0 || j % N === 0;
    const water = k === TER.RIVER, groove = edge && !water && k !== TER.DITCH;
    pos.push(u - 5, h - (groove ? .01 : 0), 5 - v);
    const nn = noise(u * 7, v * 7), patch = noise(u * 1.4 + 5, v * 1.4);
    C.copy((r + c) % 2 ? A : B).lerp(D.set('#b99f5c'), patch * .32).offsetHSL(0, 0, (nn - .5) * .07);
    if (k === TER.HILL) { C.lerp(D.set((r + c) % 2 ? '#d3a95c' : '#a87f3e'), .82); const e = inside(u, v, [TER.HILL]); if (e < .16) C.lerp(D.set('#8a7450'), .75 - e); }
    if (water || k === TER.FORD) C.lerp(D.set(k === TER.FORD ? '#d8c48c' : '#7c7352'), smooth(0, .16, inside(u, v, [TER.RIVER, TER.FORD])));
    if (k === TER.DITCH) C.lerp(D.set('#5b432b'), smooth(0, .07, inside(u, v, [TER.DITCH])) * .9);
    if (k === TER.MARSH) C.lerp(D.set('#4a5433'), .9 * smooth(0, .15, inside(u, v, [TER.MARSH])));
    if (k === TER.MUD) C.lerp(D.set(nn > .5 ? '#6b4d30' : '#543a22'), .95 * smooth(0, .1, inside(u, v, [TER.MUD]) + (nn - .5) * .06));
    if (k === TER.ROCK) C.lerp(D.set('#857d6c'), .7 * smooth(0, .2, inside(u, v, [TER.ROCK])));
    if (k === TER.WOODS) C.lerp(D.set('#5f6b36'), .55 * smooth(0, .25, inside(u, v, [TER.WOODS])));
    if (k === TER.PIT) C.lerp(D.set('#5b432b'), 1 - smooth(.34, .47, Math.hypot(u % 1 - .5, v % 1 - .5)));
    if (k === TER.WALL) C.lerp(D.set('#a4946c'), .4);
    if (k === TER.VILLAGE || k === TER.CART) C.lerp(D.set('#a08a5e'), .75 * smooth(0, .3, inside(u, v, [k]))); // trodden earth
    if (k >= TER.RAMPART) C.lerp(D.set('#8f8573'), .8);
    if (groove) C.multiplyScalar(.66);
    soil.push(k >= TER.RAMPART ? 1 : bareGround.has(k) ? smooth(0, .16, inside(u, v, [k]) + (nn - .5) * .1) : 0);
    col.push(C.r, C.g, C.b);
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; idx.push(a, b, d, a, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('soil', new THREE.Float32BufferAttribute(soil, 1)); g.setIndex(idx); g.computeVertexNormals();

  const m = new Model(true), water = [];
  const rnd = (r, c, i) => hash(r * 13.7 + i * 3.1, c * 9.3 + i * 7.7);
  const town = works(m, rnd);
  const tree = (x, y, z, s, k) => m.at([x, y, z], [0, k * 6, 0], s, () => {
    if (k < .35) { m.rod([0, 0, 0], [0, .2, 0], .03, '#5b3d24'); for (let i = 0; i < 4; i++) m.cone([0, .25 + i * .135, 0], .2 - i * .042, .2, i % 2 ? '#3d5a35' : '#476a3b', [0, i, 0], false, 8); return; }
    m.rod([0, 0, 0], [.015, .27, 0], .042, '#6b4a2c', .026).rod([.01, .2, 0], [.1, .33, .03], .018, '#6b4a2c');
    for (const [a, b, c, q, e] of [[0, .43, 0, .17, 0], [.12, .37, .05, .12, 1], [-.12, .38, .03, .125, 2], [.02, .37, -.12, .12, 1], [-.02, .55, .01, .115, 3]]) m.ball([a, b, c], [q, q * .85, q], ['#5e7d38', '#4f6d31', '#6b8b3f', '#7c9b48'][e]); });
  const stone = (x, y, z, s, k) => m.at([x, y, z], [k, k * 5, k * 2], 1, () => m.ball([0, 0, 0], [s, s * .65, s * .85], ['#a79f8d', '#8f887a', '#bab19b'][Math.floor(k * 3)], false, 0));
  const stake = (x, y, z, lean, turn, h = .2) => m.at([x, y, z], [lean, turn, 0], 1, () => m.rod([0, 0, 0], [0, h, 0], .017, '#8d6a42').cone([0, h + .03, 0], .017, .06, '#d8bd8a', [0, 0, 0], false, 6));
  for (let r = 0; r < W; r++) for (let c = 0; c < W; c++) {
    const k = at(r, c), x = X(c), z = Z(r), H = (dx, dz) => height(c + .5 + dx, r + .5 - dz), put = (i, R) => { const a = i * 2.4 + rnd(r, c, 1) * 6; return [Math.cos(a) * R, Math.sin(a) * R]; };
    if (k === TER.WOODS) for (let i = 0; i < 5; i++) { const [a, b] = i < 4 ? [[-.28, -.27], [.28, -.24], [-.27, .27], [.29, .28]][i] : [0, -.03]; const dx = a + (rnd(r, c, i) - .5) * .1, dz = b + (rnd(r, c, i + 9) - .5) * .1; tree(x + dx, H(dx, dz) - .01, z + dz, .78 + rnd(r, c, i + 3) * .35, rnd(r, c, i + 5)); }
    if (k === TER.HILL) { for (let i = 0; i < 3; i++) { const [a, b] = [[-.44, .36], [.43, -.4], [.4, .43]][i]; stone(x + a, H(a, b), z + b, .035 + rnd(r, c, i) * .035, rnd(r, c, i + 2)); }
      // a stony lip wherever the hill ends: the slope is a rule (whoever comes up stops there), so its edge is to be seen from above as well as from below
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (at(r + dr, c + dc) !== TER.HILL && at(r + dr, c + dc) !== -1) for (let i = 0; i < 7; i++) { const e = -.43 + i * .143 + (rnd(r + dr, c + dc, i) - .5) * .05, o = .4 + (rnd(c, r, i) - .5) * .035, a = dc ? dc * o : e, b = dr ? -dr * o : e; stone(x + a, H(a, b) + .012, z + b, .042 + rnd(r + dc, c + dr, i + 5) * .045, rnd(r, c, i + dr * 3 + dc * 5 + 11)); } }
    if (k === TER.MARSH) { water.push([x, z, .44, -.035, 1]); for (let i = 0; i < 9; i++) { const [a, b] = put(i, .2 + rnd(r, c, i) * .23); for (let j = 0; j < 5; j++) { const s = .14 + rnd(r, c, i + j) * .17, l = (rnd(r, c, i * 5 + j) - .5) * .1; m.rod([x + a + l * .3, -.09, z + b], [x + a + l + j * .008, s, z + b + l], .009, j % 2 ? '#6f8240' : '#93984e', .003, false, 4); if (j === 2 && i % 2) m.cyl([x + a + l, s, z + b + l], .015, .015, .07, '#6b4326', [0, 0, 0], false, 6); } }
      for (let i = 0; i < 4; i++) { const [a, b] = put(i + 11, .14 + i * .06); m.cyl([x + a, -.024, z + b], .045, .045, .008, '#5f8a4a', [0, 0, 0], false, 8); } }
    if (k === TER.MUD) { for (const [a, b, s] of [[-.2, -.17, .13], [.22, .12, .15], [-.17, .27, .09]]) water.push([x + a, z + b, s, H(a, b) + .012, 1]);
      for (let i = 0; i < 5; i++) { const [a, b] = put(i, .3 + rnd(r, c, i) * .12); m.ball([x + a, H(a, b), z + b], [.05, .022, .035], '#7d5c3a', false, 0); } }
    if (k === TER.ROCK) { const crag = (a, b, w, h, k2, col) => m.at([x + a, H(a, b) - .03, z + b], [0, k2 * 6, 0], 1, () => { m.ball([0, h * .42, 0], [w, h * .6, w * .85], col, false, 0).ball([w * .32, h * .22, w * .3], [w * .62, h * .36, w * .6], '#8f887a', false, 0); });
      const q = rnd(r, c, 1); crag(-.05, -.14, .3, .62, q, '#a29a88'); crag(.24, .17, .2, .36, q + .3, '#968e7d'); crag(-.27, .2, .18, .3, q + .6, '#aba392');
      for (let i = 0; i < 6; i++) { const [a, b] = put(i, .41); stone(x + a, H(a, b), z + b, .035 + rnd(r, c, i) * .035, rnd(r, c, i + 6)); } }
    if (k === TER.PIT) { for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const R = i ? .16 : 0; stake(x + Math.cos(a) * R, -.36, z + Math.sin(a) * R, .12 * Math.sin(a), .5, .24 + (i % 3) * .04); } }
    if (k === TER.WALL) { for (let y = 0; y < 5; y++) { let a = -.49 + (y % 2) * .05; while (a < .47) { const w = Math.min(.1 + rnd(y, a * 9, c) * .1, .5 - a), d = .3 - y * .026; if (w > .03) m.box([x + a + w / 2, .055 + y * .098, z + (rnd(y, c, a * 7) - .5) * .02], [w - .012, .09, d], ['#a79f8d', '#958d7c', '#b8ae97', '#898273'][Math.floor(rnd(y, a * 11, r) * 4)], [0, (rnd(a * 3, y, 2) - .5) * .06, 0]); a += w; } }
      for (let i = 0; i < 6; i++) m.box([x - .41 + i * .164, .53, z], [.15, .05, .27], i % 2 ? '#beb49c' : '#a9a08c', [0, (rnd(i, c, 3) - .5) * .1, 0]); }
    if (k === TER.RAMPART || k === TER.LADDER) town.rampart(x, z, (r + c) % 2); if (k === TER.LADDER) town.ladder(x, z); if (k === TER.TOWER) town.tower(x, z, (r + c) % 2);
    if (k === TER.GATE || (k >= TER.GATE1 && k <= TER.BREACH)) town.gate(x, z, k === TER.GATE ? 0 : k - TER.LADDER);
    if (k === TER.GAP) town.gap(x, z);
    if (k === TER.RIVER) { for (let i = 0; i < 2; i++) if (rnd(r, c, i) > .45) { const [a, b] = put(i, .38); stone(x + a, H(a, b), z + b, .035 + rnd(r, c, i + 4) * .04, rnd(r, c, i + 7)); } }
    if (k === TER.VILLAGE) cottage(m, x, z, rnd); if (k === TER.CART) supplyCart(m, x, z);
    if (k === TER.BRIDGE) m.at([x, 0, z], [0, 0, 0], 1, () => towerModel(m, '#b03022', true)); // a siege tower at the wall
    if (k === TER.FORD) for (let i = 0; i < 12; i++) { const [a, b] = put(i, .12 + (i % 4) * .1); stone(x + a, H(a, b) + .016, z + b, .04 + rnd(r, c, i) * .04, rnd(r, c, i + 6)); }
    if (k === TER.DITCH) for (let i = 0; i < 5; i++) stake(x - .4 + i * .2, H(-.4 + i * .2, -.42) - .04, z - .4, .7, 0, .2);
    if (k === TER.NONE) for (let i = 0; i < 3; i++) if (rnd(r, c, i) > .3) { const a = (rnd(r, c, i + 2) - .5) * .86, b = (rnd(r, c, i + 4) - .5) * .86; if (Math.hypot(a, b) < .36) continue; for (let j = 0; j < 6; j++) { const e = j * 1.05, w = .3 + (j % 3) * .14; m.cone([x + a + Math.cos(e) * .022, H(a, b) + .045, z + b + Math.sin(e) * .022], .012, .1 + (j % 3) * .025, ['#5f7434', '#8b9548', '#74863d'][j % 3], [Math.sin(e) * w, 0, -Math.cos(e) * w], false, 3); } }
  }
  if (t.some((k) => k === TER.RIVER)) for (let r = 0; r < W; r++) for (let c = 0; c < W; c++) if ([TER.RIVER, TER.FORD].includes(at(r, c))) water.push([X(c), Z(r), .5, -.085]);
  return { geometry: g, props: m, water, height: (r, c) => ({ [TER.VILLAGE]: .024, [TER.HILL]: .3, [TER.FORD]: -.07, [TER.MARSH]: -.02, [TER.DITCH]: -.225, [TER.MUD]: -.035, [TER.PIT]: .05, [TER.RAMPART]: WALK + .006, [TER.LADDER]: WALK + .006, [TER.TOWER]: TOWER_WALK + .006, [TER.BRIDGE]: WALK + .006, [TER.GATE]: .022, [TER.GATE1]: .022, [TER.GATE2]: .022, [TER.BREACH]: .022, [TER.GAP]: .022 }[at(r, c)] ?? .006), };
}

// The table edge: walnut rails with a brass line, brass corners, files and ranks cut in.
export function makeFrame() {
  const m = new Model(), w = .62, y = -.12;
  for (let i = 0; i < 4; i++) m.at([0, 0, 0], [0, i * Math.PI / 2, 0], 1, () => {
    m.box([0, y, 5 + w / 2], [10, .36, w], '#5a3820').box([0, y - .24, 5 + w / 2 + .06], [10 + w * 2 + .24, .16, w + .12], '#43280f');
    m.box([0, y + .183, 5.045], [10.1, .02, .035], '#dba93c', [0, 0, 0], true).box([0, y + .183, 5.53], [10.9, .016, .022], '#dba93c', [0, 0, 0], true);
    m.box([5 + w / 2, y, 5 + w / 2], [w, .4, w], '#6a4426').box([5 + w / 2, y + .205, 5 + w / 2], [w * .8, .02, w * .8], '#c08a45', [0, 0, 0], true).cyl([5 + w / 2, y + .23, 5 + w / 2], .13, .17, .05, '#dba93c', [0, 0, 0], true, 20).ball([5 + w / 2, y + .26, 5 + w / 2], [.075, .05, .075], '#e9cf82', true, 2);
  });
  m.box([0, -.5, 0], [10, .1, 10], '#43280f');
  return m;
}

// The modelling kit: small painted shapes merged into one model. A model has two parts, paint and metal,
// so a whole army draws in a handful of calls. One unit is one board square. Figures face +z.
import * as THREE from './vendor/three.module.min.js';
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
// Colours that are always metal, so plate or mail can be asked for by colour alone, as a sleeve or a leg.
export const PLATE = '#b3bbc1', MAIL = '#767d83', METALS = new Set([PLATE, MAIL]);
const UP = new THREE.Vector3(0, 1, 0);

// Repainting: old colour -> new. A lighter or darker shade of an old colour becomes the same shade of the new one.
export function dyer(paint) { const L = Object.entries(paint).map(([a, b]) => [new THREE.Color(a), new THREE.Color(b)]), done = {};
  return (c) => done[c] ??= (() => { const x = new THREE.Color(c); for (const [a, b] of L) { const k = (x.r + x.g + x.b) / (a.r + a.g + a.b || 1); if (k > .3 && k < 1.7 && Math.abs(x.r - a.r * k) + Math.abs(x.g - a.g * k) + Math.abs(x.b - a.b * k) < .012) return '#' + b.clone().multiplyScalar(k).getHexString(); } return c; })(); }
// The skins, so that a man may be fairer or more burnt than the next (looks.js), with the shades of them a face is drawn in.
export const SKINS = new Set(); export const skinned = (...c) => { for (const x of c) for (const k of [1, .86, .62]) SKINS.add('#' + new THREE.Color(x).multiplyScalar(k).getHexString()); };
// Which way a shape is longest once it stands in place: the way its grain runs.
const longest = (geo, m) => { geo.computeBoundingBox(); const s = geo.boundingBox.getSize(new THREE.Vector3()), v = ['x', 'y', 'z'].map((k, i) => { const w = new THREE.Vector3(); w[k] = s[k]; return w.applyMatrix4(new THREE.Matrix4().extractRotation(m)).multiplyScalar(Math.hypot(...m.elements.slice(i * 4, i * 4 + 3))); }).sort((a, b) => b.length() - a.length())[0]; return v.normalize().toArray(); };
// The second and third corner of every face change places.
export const turned = (a) => { for (let i = 0; i < a.length; i += 9) for (let c = 3; c < 6; c++) { const v = a[i + c]; a[i + c] = a[i + c + 3]; a[i + c + 3] = v; } return a; };
export class Model {
  // flat: facets, for trees and stones. Otherwise each shape keeps its own smooth normals, so joints blend.
  constructor(flat = false) { this.flat = flat; this.parts = { paint: [], metal: [] }; this.stack = [new THREE.Matrix4()]; this.bone = null; this.joints = {}; this.hands = {}; }
  // Everything added inside fn belongs to one bone, which turns about p on its own left-right axis. up: the bone it hangs from.
  as(bone, p, fn, up) { const was = this.bone; if (p) { const m = this.stack.at(-1); this.joints[bone] = { p: V(p).applyMatrix4(m).toArray(), x: new THREE.Vector3(Math.sign(m.determinant()), 0, 0).transformDirection(m).toArray(), up }; } this.bone = bone; fn(); this.bone = was; return this; }
  hand(bone, p) { this.hands[bone] = V(p).applyMatrix4(this.stack.at(-1)).toArray(); }
  // Everything added inside fn is moved, turned (radians, xyz) and scaled together.
  at(pos, rot, scale, fn) {
    const s = Array.isArray(scale) ? scale : [scale, scale, scale];
    const m = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(s));
    this.stack.push(this.stack.at(-1).clone().multiply(m)); fn(); this.stack.pop(); return this;
  }
  // Drawn inside a mirror (flip, below), a shape's faces come out inside out: turn them back.
  add(geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1, metal = false) {
    const plate = METALS.has(color), skin = this.tan && SKINS.has(color); if (this.dye) color = this.dye(color); if (skin) { const c = new THREE.Color(color), [r, g, b] = this.tan; color = c.setRGB(Math.min(1, c.r * r), c.g * g, c.b * b); }
    this.at(pos, rot, scale, () => {
      const run = this.flat ? longest(geo, this.stack.at(-1)) : null, g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(this.stack.at(-1));
      if (this.stack.at(-1).determinant() < 0) for (const k of ['position', 'normal']) turned(g.attributes[k].array);
      this.parts[metal || plate ? 'metal' : 'paint'].push([g.attributes.position.array, new THREE.Color(color), g.attributes.normal.array, this.bone, run]);
    });
    return this;
  }
  // Leaves: n of them set all over a ball, each a small folded blade lit as the ball is, so a crown reads as one soft mass with a ragged edge.
  leaves([x, y, z], r, n, size, colors, flat = .85) {
    const p = [], q = [], c = [], u = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), K = colors.map((v) => new THREE.Color(v)), h = (i) => { const s = Math.sin(i * 91.7 + x * 57 + z * 113 + y * 31) * 43758.5; return s - Math.floor(s); };
    for (let i = 0; i < n; i++) { const e = 1 - 2 * (i + .5) / n, t = i * 2.39996 + h(i) * .8, R = Math.sqrt(1 - e * e); u.set(Math.cos(t) * R, e, Math.sin(t) * R); a.set(h(i + 50) - .5, h(i + 90) - .8, h(i + 130) - .5).cross(u).normalize(); b.crossVectors(u, a);
      const k = r * (.93 + h(i + 7) * .16), s = size * (.7 + h(i + 3) * .6), O = [x + u.x * k, y + u.y * k * flat, z + u.z * k], at = (f, w, up) => [0, 1, 2].map((j) => O[j] + a.getComponent(j) * f * s + b.getComponent(j) * w * s + u.getComponent(j) * up * s), P = [at(-1, 0, -.2), at(0, .55, .25), at(1, 0, .1), at(0, -.55, .25)], ink = K[Math.floor(h(i + 11) * K.length)], lit = .82 + (e + 1) * .16;
      for (const j of [0, 2, 1, 0, 3, 2]) { p.push(...P[j]); q.push(u.x, u.y, u.z); c.push(ink.r * lit, ink.g * lit, ink.b * lit); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q, 3));
    this.add(g, colors[0]); const it = this.parts.paint.at(-1); it[1] = new Float32Array(c); it[6] = true; return this; // keeps its own normals
  }
  // Everything drawn inside fn is small on the board: rounder shapes get about half the faces. For many men or horses on one base.
  small(fn) { const was = this.coarse; this.coarse = true; fn(); this.coarse = was; return this; }
  // light: the whole model for a board seen small, on a phone or from far off. The same shapes with fewer faces, and small ones with fewest.
  // a tapered rod between two points
  rod(a, b, r1, color, r2 = r1, metal = false, seg = this.flat ? 7 : this.light ? (Math.max(r1, r2) < .02 ? 4 : this.coarse ? 5 : 6) : this.coarse ? 6 : 9) {
    const A = V(a), B = V(b), d = B.clone().sub(A), len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), e = new THREE.Euler().setFromQuaternion(q), mid = A.add(B).multiplyScalar(.5);
    return this.add(new THREE.CylinderGeometry(r2, r1, len, seg), color, mid.toArray(), [e.x, e.y, e.z], 1, metal);
  }
  // a limb is a tapered capsule: the round ends have the rod's own radius, so two limbs that share a point make one joint
  limb(a, b, r, color, r2 = r) { return this.rod(a, b, r, color, r2).ball(a, r, color).ball(b, r2, color); }
  // a turned shape: [radius, height] from the bottom up, squashed front to back by z
  turn(pts, color, z = 1, p = [0, 0, 0], metal = false, seg = 18) { return this.add(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(pts.length * (this.light || this.coarse ? 2 : 3)), this.light || this.coarse ? 12 : seg), color, p, [0, 0, 0], [1, 1, z], metal); }
  ball(p, r, color, metal = false, d = this.flat ? 1 : 2) { const s = Array.isArray(r) ? r : [r, r, r]; return this.add(this.flat ? new THREE.IcosahedronGeometry(1, d) : this.light ? new THREE.SphereGeometry(1, ...(Math.max(...s) > .06 ? (this.coarse ? [7, 5] : [10, 6]) : Math.max(...s) > .025 ? [6, 4] : [5, 3])) : new THREE.SphereGeometry(1, this.coarse ? 8 : Math.max(...s) > .06 ? 16 : 9, this.coarse ? 5 : Math.max(...s) > .06 ? 10 : 6), color, p, [0, 0, 0], s, metal); }
  box(p, s, color, rot = [0, 0, 0], metal = false) { return this.add(new THREE.BoxGeometry(...s), color, p, rot, 1, metal); }
  cone(p, r, h, color, rot = [0, 0, 0], metal = false, seg = 8) { return this.add(new THREE.ConeGeometry(r, h, seg), color, p, rot, 1, metal); }
  cyl(p, r1, r2, h, color, rot = [0, 0, 0], metal = false, seg = 12) { return this.add(new THREE.CylinderGeometry(r1, r2, h, this.light || this.coarse ? Math.min(seg, 12) : seg), color, p, rot, 1, metal); }
  ring(p, R, r, color, rot = [0, 0, 0], metal = true, arc = Math.PI * 2, seg = 20) { return this.add(new THREE.TorusGeometry(R, r, this.light ? 3 : 6, this.light ? Math.ceil(seg * .6) : seg, arc), color, p, rot, 1, metal); }
  // a band round a limb from a to b, a share t of the way along
  wrap(a, b, t, R, r, color, metal = false) { const A = V(a), B = V(b), e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), B.clone().sub(A).normalize())); return this.add(new THREE.TorusGeometry(R, r, this.light || this.coarse ? 3 : 5, this.light ? 7 : this.coarse ? 9 : 14), color, A.lerp(B, t).toArray(), [e.x, e.y, e.z], 1, metal); }
  // a band round the body at height y, squashed front to back like the body
  band(y, R, r, color, z = .76, metal = false, seg = 22, tube = 5) { return this.at([0, y, 0], [0, 0, 0], [1, 1, z], () => this.add(new THREE.TorusGeometry(R, r, this.light || this.coarse ? 3 : tube, this.light ? 12 : this.coarse ? 14 : seg), color, [0, 0, 0], [Math.PI / 2, 0, 0], 1, metal)); }
  // a sheet of cloth: f(u, v) gives the point, u and v from 0 to 1; the last share of v can be a border
  sheet(f, nu, nv, color, border = null, share = .1) { if (this.light) { nu = Math.ceil(nu * .6); nv = Math.ceil(nv * .6); }
    const part = (v0, v1, n, c) => { const p = [], ix = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, v0 + (v1 - v0) * j / n)); const w = nu + 1; for (let j = 0; j < n; j++) for (let i = 0; i < nu; i++) { const q = j * w + i; ix.push(q, q + w, q + 1, q + 1, q + w, q + w + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); this.add(g, c); };
    part(0, border ? 1 - share : 1, nv, color); if (border) part(1 - share, 1, 1, border); return this; }
  // the skirt of a tunic: folds that deepen toward the hem
  skirt(y0, y1, r0, r1, color, border = null, folds = 11, depth = .011, z = .86) { return this.sheet((u, v) => { const a = u * Math.PI * 2, r = r0 + (r1 - r0) * Math.pow(v, .8) + Math.sin(a * folds + Math.sin(a * 3) * .7) * depth * v; return [Math.sin(a) * r, y0 + (y1 - y0) * v, Math.cos(a) * r * z]; }, folds * 5, 4, color, border, .14); }
  // a flat outline with thickness, from [x, y] points
  slab(pts, depth, color, p = [0, 0, 0], rot = [0, 0, 0], scale = 1, metal = false) {
    const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    return this.add(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }), color, p, rot, scale, metal);
  }
  geometry(kind) {
    const list = this.parts[kind]; if (!list.length) return null;
    const n = list.reduce((a, [p]) => a + p.length, 0), pos = new Float32Array(n), col = new Float32Array(n), nor = new Float32Array(n);
    let o = 0; for (const [p, c, q] of list) { pos.set(p, o); nor.set(q, o); if (c.length) col.set(c, o); else for (let i = 0; i < p.length; i += 3) { col[o + i] = c.r; col[o + i + 1] = c.g; col[o + i + 2] = c.b; } o += p.length; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); if (this.flat) { g.computeVertexNormals(); const run = new Float32Array(n), out = g.attributes.normal.array; let i = 0; for (const it of list) { if (it[6]) out.set(it[2], i); for (const end = i + it[0].length; i < end; i += 3) run.set(it[4], i); } g.setAttribute('run', new THREE.BufferAttribute(run, 3)); } else g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    return g;
  }
}
// Points that are the same in place, facing and paint become one, so the phone works each out once and not up to six times. Nothing looks different.
export function weld(g) {
  const names = Object.keys(g.attributes), from = names.map((k) => g.attributes[k].array), n = g.attributes.position.count, w = from.length * 3, q = new Int32Array(n * w), ix = new Uint32Array(n), keep = new Uint32Array(n); let size = 1, many = 0; while (size < n * 2) size *= 2;
  const table = new Int32Array(size).fill(-1); // where each point was first seen, found by a hash of its rounded numbers
  for (let i = 0; i < n; i++) { let h = 0; for (let a = 0, o = i * w; a < from.length; a++) for (let c = 0; c < 3; c++, o++) { const v = q[o] = Math.round(from[a][i * 3 + c] * 4096); h = Math.imul(h ^ v, 0x9e3779b1); h ^= h >>> 15; }
    for (let at = h & (size - 1); ; at = (at + 1) & (size - 1)) { const v = table[at]; if (v < 0) { table[at] = many; keep[many] = i; ix[i] = many++; break; } let same = true; for (let c = 0, x = keep[v] * w, y = i * w; c < w; c++) if (q[x + c] !== q[y + c]) { same = false; break; } if (same) { ix[i] = v; break; } } }
  const o = new THREE.BufferGeometry(); names.forEach((k, j) => { const a = new Float32Array(many * 3); for (let i = 0; i < many; i++) for (let c = 0; c < 3; c++) a[i * 3 + c] = from[j][keep[i] * 3 + c]; o.setAttribute(k, new THREE.BufferAttribute(a, 3)); });
  o.setIndex(new THREE.BufferAttribute(many < 65536 ? Uint16Array.from(ix) : ix, 1)); return o; }
export { THREE };

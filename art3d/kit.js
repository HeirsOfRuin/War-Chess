// The modelling kit: small painted shapes merged into one model. A model has two parts, paint and metal,
// so a whole army draws in a handful of calls. One unit is one board square. Figures face +z.
import * as THREE from './vendor/three.module.min.js';
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const UP = new THREE.Vector3(0, 1, 0);

export class Model {
  constructor() { this.parts = { paint: [], metal: [] }; this.stack = [new THREE.Matrix4()]; }
  // Everything added inside fn is moved, turned (radians, xyz) and scaled together.
  at(pos, rot, scale, fn) {
    const s = Array.isArray(scale) ? scale : [scale, scale, scale];
    const m = new THREE.Matrix4().compose(V(pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), V(s));
    this.stack.push(this.stack.at(-1).clone().multiply(m)); fn(); this.stack.pop(); return this;
  }
  add(geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = 1, metal = false) {
    this.at(pos, rot, scale, () => {
      const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(this.stack.at(-1));
      this.parts[metal ? 'metal' : 'paint'].push([g.attributes.position.array, new THREE.Color(color)]);
    });
    return this;
  }
  // a tapered rod between two points
  rod(a, b, r1, color, r2 = r1, metal = false, seg = 7) {
    const A = V(a), B = V(b), d = B.clone().sub(A), len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), e = new THREE.Euler().setFromQuaternion(q), mid = A.add(B).multiplyScalar(.5);
    return this.add(new THREE.CylinderGeometry(r2, r1, len, seg), color, mid.toArray(), [e.x, e.y, e.z], 1, metal);
  }
  limb(a, b, r, color, r2 = r) { this.rod(a, b, r, color, r2); this.ball(b, r2 * 1.04, color); return this; }
  ball(p, r, color, metal = false, d = 1) { const s = Array.isArray(r) ? r : [r, r, r]; return this.add(new THREE.IcosahedronGeometry(1, d), color, p, [0, 0, 0], s, metal); }
  box(p, s, color, rot = [0, 0, 0], metal = false) { return this.add(new THREE.BoxGeometry(...s), color, p, rot, 1, metal); }
  cone(p, r, h, color, rot = [0, 0, 0], metal = false, seg = 8) { return this.add(new THREE.ConeGeometry(r, h, seg), color, p, rot, 1, metal); }
  cyl(p, r1, r2, h, color, rot = [0, 0, 0], metal = false, seg = 12) { return this.add(new THREE.CylinderGeometry(r1, r2, h, seg), color, p, rot, 1, metal); }
  ring(p, R, r, color, rot = [0, 0, 0], metal = true, arc = Math.PI * 2, seg = 20) { return this.add(new THREE.TorusGeometry(R, r, 6, seg, arc), color, p, rot, 1, metal); }
  // a flat outline with thickness, from [x, y] points
  slab(pts, depth, color, p = [0, 0, 0], rot = [0, 0, 0], scale = 1, metal = false) {
    const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    return this.add(new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }), color, p, rot, scale, metal);
  }
  geometry(kind) {
    const list = this.parts[kind]; if (!list.length) return null;
    const n = list.reduce((a, [p]) => a + p.length, 0), pos = new Float32Array(n), col = new Float32Array(n);
    let o = 0; for (const [p, c] of list) { pos.set(p, o); for (let i = 0; i < p.length; i += 3) { col[o + i] = c.r; col[o + i + 1] = c.g; col[o + i + 2] = c.b; } o += p.length; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    return g;
  }
}
export { THREE };

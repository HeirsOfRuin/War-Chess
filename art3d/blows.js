// What a move throws up: dust from feet and hooves, water at the ford, a flash where steel meets, smoke from a gun, and flags that fly while anything on
// the board is moving. All of it is worked out from the clock of the move being played (a, in table.js), so nothing has to be remembered from one picture
// to the next, and none of it is drawn when the board is at rest. It shows only what has happened: nothing here may hint at what a move is worth.
import { THREE } from './kit.js';
import { NOISE } from './carve.js';
import { TER } from './ground.js';

// ---------- flags ----------
// Where each Commander's flag hangs. in(x, y, z) picks its points out of the figure; at() says how far a point is from what holds it, 0 to 1.
const side = (x0, len, y0) => ({ in: (x, y, z) => x < x0 + .01 && x > x0 - len - .03 && y > y0 && Math.abs(z - .06) < .03, at: (x) => (x0 - x) / len });
const hung = (x0, x1, y0, y1, z0, z1) => ({ in: (x, y, z) => x > x0 && x < x1 && y > y1 && y < y0 + .012 && z > z0 && z < z1, at: (x, y) => (y0 - y) / (y0 - y1) });
export const FLAGS = { ENGC: side(.265, .26, .86), VIKC: side(.262, .27, .885), HUSC: side(.265, .33, .885), JPNC: hung(.133, .268, 1.19, .81, -.03, .075), CARC: hung(.12, .43, .96, .74, .02, .1), MONC: hung(.18, .36, 1.06, .775, -.04, .16) };
// A flag drawn as a flat board has points only at its corners. Cut its faces small enough to bend.
export const cutFlag = (model, id) => cut(model, FLAGS[id]);
export function cut(model, f) {
  if (!f) return model;
  for (const kind of ['paint', 'metal']) for (const it of model.parts[kind]) { const p = it[0], r = it[2]; let all = true; for (let i = 0; i < p.length && all; i += 3) all = f.in(p[i], p[i + 1], p[i + 2]); if (!all) continue;
    const P = [], R = [], tri = (v) => { const e = [0, 1, 2].map((i) => Math.hypot(...[0, 1, 2].map((c) => v[i][c] - v[(i + 1) % 3][c]))), k = e.indexOf(Math.max(...e)); if (e[k] < .062) { for (const q of v) { P.push(q[0], q[1], q[2]); R.push(q[3], q[4], q[5]); } return; } const a = v[k], b = v[(k + 1) % 3], c = v[(k + 2) % 3], m = a.map((x, i) => (x + b[i]) / 2); tri([a, m, c]); tri([m, b, c]); };
    for (let i = 0; i < p.length; i += 9) tri([0, 3, 6].map((o) => [p[i + o], p[i + o + 1], p[i + o + 2], r[i + o], r[i + o + 1], r[i + o + 2]])); it[0] = new Float32Array(P); it[2] = new Float32Array(R); }
  return model;
}
export const flyOf = (id) => flies(FLAGS[id]), flies = (f) => { return f && ((x, y, z) => f.in(x, y, z) ? Math.min(1, Math.max(0, f.at(x, y, z))) : 0); };

// The pennons over a gate: at, the foot of each pole's flag.
export const pennons = (at) => { const of = (x, y, z) => y > .965 && at.find(([a, b, c]) => Math.abs(z - c) < .02 && x > a - .001 && x < a + .29 && y > b - .001 && y < b + .2 && !(x < a + .02 && y > b + .175)); return { in: (x, y, z) => !!of(x, y, z), at: (x, y, z) => (x - of(x, y, z)[0]) / .27 }; };

// ---------- dust, spray, sparks and smoke ----------
const MAX = 220, PUFF = 0, DROP = 1, STAR = 2, LIT = 1.2, C = (s) => new THREE.Color(s), frac = (x) => x - Math.floor(x), h = (a, b) => frac(Math.sin(a * 127.1 + b * 311.7 + 9.1) * 43758.5453);
const EARTH = C('#e2bd7c').multiplyScalar(1.7), CLOD = C('#5d4a2e'), STRAW = C('#ecc878').multiplyScalar(1.7), MIRE = C('#6a5638'), SPRAY = C('#eef6f5').multiplyScalar(1.4), STONE = C('#d9d0bc').multiplyScalar(1.4), SPARK = C('#ffe2a0'), WHITE = C('#fff6dc'), SMOKE = C('#d8d4ca'), CHIP = C('#7a5a38');
// What the foot comes down on: [its dust, how much, what flies up]
const UNDER = (k) => [TER.RIVER, TER.FORD].includes(k) ? [SPRAY, .62, SPRAY, 1] : [TER.MARSH, TER.MUD].includes(k) ? [MIRE, .3, MIRE, 1] : k === TER.HILL ? [STRAW, 1, CLOD, 0] : [TER.ROCK, TER.WALL, TER.RAMPART, TER.TOWER, TER.GATE, TER.VILLAGE, TER.BRIDGE, TER.LADDER, TER.GATE1, TER.GATE2].includes(k) ? [STONE, .35, null, 0] : [EARTH, .85, CLOD, 0];
export class Blows {
  constructor() {
    const g = this.g = new THREE.InstancedBufferGeometry(), at = (n, k) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * k), k); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = at('spot', 4); this.b = at('look', 4); this.c = at('ink', 3); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 spot, look; attribute vec3 ink; varying vec2 vP; varying vec4 vL; varying vec3 vI;
void main() { vP = position.xy; vL = look; vI = ink; float c = cos(look.y), s = sin(look.y); vec4 at = viewMatrix * vec4(spot.xyz, 1.); if (look.z > 1.1) at.xyz *= 1. - .55 / length(at.xyz); // a flash is seen past the man who makes it
  at.xy += mat2(c, s, -s, c) * position.xy * spot.w; gl_Position = projectionMatrix * at; }`,
      fragmentShader: `varying vec2 vP; varying vec4 vL; varying vec3 vI; ${NOISE}
void main() { float r = length(vP), a; vec3 ink = vI;
  if (vL.z < .5) { float n = cn(vec3(vP * 2.1, vL.w)) * .65 + cn(vec3(vP * 5., vL.w + 4.)) * .35; a = smoothstep(1., .3, r + (n - .5) * .8) * (.7 + n * .5); ink *= .82 + .3 * n + .12 * vP.y; }
  else if (vL.z < 1.5) a = 1. - smoothstep(.6, 1., r);
  else { vec2 q = abs(vP); float ray = max(0., 1. - q.x * 1.05) * smoothstep(.13, 0., q.y / (1.1 - q.x)) + max(0., 1. - q.y * 1.05) * smoothstep(.13, 0., q.x / (1.1 - q.y)); a = clamp(ray + smoothstep(.42, 0., r), 0., 1.); }
  gl_FragColor = vec4(ink, min(1., a * vL.x)); if (gl_FragColor.a < .004) discard;
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.visible = false;
  }
  one(kind, x, y, z, size, alpha, ink, spin = 0, seed = 0) { const i = this.n; if (i >= MAX || alpha <= .004) return; this.a.setXYZW(i, x, y, z, size); this.b.setXYZW(i, alpha, spin, kind, seed); this.c.setXYZ(i, ink.r, ink.g, ink.b); this.n++; }
  puff(t, born, life, [x, y, z], [vx, vz], size, alpha, ink, k) { const u = (t - born) / life; if (u <= 0 || u >= 1) return; const o = 1 - (1 - u) * (1 - u), s = size * (.45 + o * .9); this.one(PUFF, x + vx * o, y + s * .45 + o * size * .5, z + vz * o, s, alpha * Math.min(1, u * 9) * (1 - u), ink, k * 6.3, k * 40); }
  drop(t, born, life, [x, y, z], [vx, vy, vz], size, ink, alpha = 1, kind = DROP) { const u = (t - born) / 1000; if (u <= 0 || u * 1000 >= life) return; const h1 = vy * u - 4.2 * u * u; if (h1 < -.02) return; this.one(kind, x + vx * u, y + h1, z + vz * u, size, alpha * Math.min(1, (1 - u * 1000 / life) * 4), ink); }
  // Everything the moves in `list` have in the air at this moment. Each is { a, t }: a the move, t its own clock in ms.
  set(list, T) {
    this.n = 0; const X = (q) => q % 10 - 4.5, Z = (q) => 4.5 - Math.floor(q / 10), ease = T.ease;
    for (const { a, t } of list) {
      const dir = (p, q) => { const x = X(q) - X(p), z = Z(q) - Z(p), l = Math.hypot(x, z) || 1; return [x / l, z / l, l]; };
      // feet: at every half stride, dust where he trod
      const walk = (p, from, to, t0, t1, e0, e1, id) => { if (!p) return; const [dx, dz, len] = dir(from, to), big = T.heavy(p.key), ride = T.mounted(p.key), n = Math.max(2, Math.round(Math.abs(e1 - e0) * len * (ride ? 5 : 3)));
        for (let j = 0; j < n; j++) { const u = (j + .4) / n, born = t0 + u * (t1 - t0); if (t < born || t > born + 1000) continue; const e = e0 + (e1 - e0) * ease(u), x = X(from) + dx * len * e, z = Z(from) + dz * len * e, q = Math.min(9, Math.max(0, Math.round(4.5 - z))) * 10 + Math.min(9, Math.max(0, Math.round(x + 4.5))), y = T.H(q), [ink, thick, bit, wet] = UNDER(T.kind(q)), k = h(id + j, 1), w = (k - .5) * (ride ? .34 : .22), way = Math.sign(e1 - e0) || 1, at = [x - dz * w - dx * .1 * way, y + .01, z + dx * w - dz * .1 * way];
          this.puff(t, born, big ? 950 : ride ? 850 : 600, at, [-dx * way * .16 + (h(j, id) - .5) * .12, -dz * way * .16 + (h(j, id + 3) - .5) * .12], big ? .36 : ride ? .28 : .15, (ride || big ? 1 : .72) * thick, ink, k);
          if (bit && (ride || big || wet)) for (let i = 0; i < (wet ? 5 : 3); i++) { const a1 = h(j * 7 + i, id) * 6.283, v = .25 + h(i, j + id) * .5; this.drop(t, born, wet ? 520 : 440, at, [Math.cos(a1) * v - dx * way * .3, .8 + h(i + 5, j) * (ride ? .9 : .5), Math.sin(a1) * v - dz * way * .3], (wet ? .015 : .0105) * (.7 + h(i, 9) * .7) * (ride ? 1.15 : .9), bit, wet ? .85 : 1); } } };
      const now = (q) => a.now.get(q);
      a.slides.forEach(([p, q], i) => { const [, , l] = dir(p, q), stop = a.take ? Math.max(0, 1 - .78 / l) : 1; walk(now(q), p, q, a.go, a.arrive, 0, stop, i * 31 + p); if (stop < 1) walk(now(q), p, q, a.struck + 330, a.struck + 620, stop, 1, i * 31 + q + 200); });
      a.late.forEach(([p, q], i) => walk(now(q), p, q, a.run, a.end, 0, 1, i * 47 + p + 400));
      if (a.back) { const [p, q] = a.back, [, , l] = dir(p, q), e = 1 - .78 / l; walk(now(p), p, q, a.go, a.arrive, 0, e, p); walk(now(p), p, q, a.struck + 380, a.end, e, 0, q + 90); }
      // a man goes down: dust all round him, more for a horse or an engine
      for (const p of a.ghosts) { const born = p.falls + 330, big = T.heavy(p.key), ride = T.mounted(p.key), y = T.H(p.q), v = a.take || a.shot, [dx, dz] = v && v[1] === p.q && v[0] !== p.q ? dir(v[0], p.q) : [0, 1], [ink, thick, bit, wet] = UNDER(T.kind(p.q)), n = big ? 16 : ride ? 13 : 9;
        for (let i = 0; i < n; i++) { const an = i / n * 6.283 + h(i, p.q), s = big ? .33 : ride ? .27 : .19, k = h(i + p.q, 5), at = [X(p.q) + dx * .3 + Math.cos(an) * .12, y + .01, Z(p.q) + dz * .3 + Math.sin(an) * .12]; this.puff(t, born + k * 50, 620 + k * 220, at, [Math.cos(an) * (.24 + k * .16), Math.sin(an) * (.24 + k * .16)], s, .95 * Math.max(.45, thick), ink, k); if (bit || big) this.drop(t, born, 600, at, [Math.cos(an) * .8, .9 + k, Math.sin(an) * .8], big ? .026 : wet ? .019 : .014, big ? CHIP : bit, .95); } }
      // steel: a flash where the blow lands, gone in a blink, and a few sparks
      const hit = a.take || a.back; if (hit) { const [dx, dz] = dir(...hit), at = [X(hit[1]) - dx * .24, T.H(hit[1]) + .56, Z(hit[1]) - dz * .24], u = (t - a.struck) / 170; if (u > 0 && u < 1) { this.one(STAR, ...at, .36 * (1 - u * .5), (1 - u) ** .6, WHITE, .35 + h(hit[0], hit[1])); }
        for (let i = 0; i < 9; i++) { const an = h(i, hit[1]) * 6.283, v = .5 + h(i, 3) * .9; this.drop(t, a.struck, 330, at, [Math.cos(an) * v - dx * .3, .5 + h(i, 8) * 1.2, Math.sin(an) * v - dz * .3], .011, SPARK, 1, LIT); } }
      if (a.shot) { const [p, q] = a.shot, [dx, dz] = dir(p, q), by = now(p) || now((a.slides.find((v) => v[0] === p) || [])[1]);
        if (by && T.gun(by.key)) { const y = T.H(p) + .52; for (let i = 0; i < 10; i++) { const k = h(i, p), f = .3 + i * .055; this.puff(t, a.loose + i * 9, 900 + k * 500, [X(p) + dx * f, y - .08, Z(p) + dz * f], [dx * (.2 + k * .25) + (h(i, 2) - .5) * .2, dz * (.2 + k * .25) + (h(i, 4) - .5) * .2], .17 + k * .1, .75, SMOKE, k); } const u = (t - a.loose) / 110; if (u > 0 && u < 1) this.one(STAR, X(p) + dx * .42, y, Z(p) + dz * .42, .3 * (1 - u * .4), 1 - u, SPARK, k0(p)); }
        // where it lands: a little dust, or chips off a shield or a plank
        const y = T.H(q); for (let i = 0; i < 4; i++) { const k = h(i, q); this.puff(t, a.struck, 420, [X(q) - dx * .15, y + .3, Z(q) - dz * .15], [-dx * .1 + (k - .5) * .25, -dz * .1 + (h(i, 6) - .5) * .25], a.drop || a.ball ? .17 : .08, .5, STONE, k); this.drop(t, a.struck, 420, [X(q) - dx * .15, y + .42, Z(q) - dz * .15], [-dx * .5 + (k - .5), .6 + k, -dz * .5 + (h(i, 6) - .5)], .012, CHIP); } }
      if (a.came) for (const q of a.came) { const p = now(q), out = p && p.side === 0 ? 1 : -1; if (!p) continue; for (let j = 0; j < 5; j++) { const u = (j + .3) / 5, k = h(q, j); this.puff(t, a.enter + u * 1100, 600, [X(q) + (k - .5) * .25, T.H(q) + .01, Z(q) + out * 2 * (1 - u)], [(k - .5) * .2, out * .14], T.mounted(p.key) ? .2 : .13, Math.abs(Z(q) + out * 2 * (1 - u)) > 5 ? 0 : .5, EARTH, k); } }
      if (a.broke && a.routs >= 0) for (const p of a.now.values()) if (p.side === a.routs && !T.heavy(p.key)) { const own = p.side === 0 ? 1 : -1, t0 = a.broke + (p.q * 37) % 10 * 32; for (let j = 0; j < 3; j++) { const u = .12 + j * .24, k = h(p.q, j); this.puff(t, t0 + u * 1150, 640, [X(p.q) + (k - .5) * .2, T.H(p.q) + .01, Z(p.q) + own * 3 * u * (.5 + .5 * u)], [(k - .5) * .2, -own * .15], T.mounted(p.key) ? .22 : .14, .45, EARTH, k); } }
    }
    this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) this.a.needsUpdate = this.b.needsUpdate = this.c.needsUpdate = true;
  }
}
const k0 = (p) => p % 7 * .3;

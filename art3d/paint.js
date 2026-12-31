// The painted finish. The figures are plain colours; this lays on them what a model painter would: a dark wash that settles in the
// recesses, light caught on what faces up, dust about the feet, and a surface for each stuff: rings of mail, the weave of cloth, the
// grain of wood and leather, scratches on plate. All computed: no pictures are fetched, and no faces are added.
import { THREE, MAIL } from './kit.js';
import { NOISE } from './carve.js';
import { SHEET, ROWS } from './shields.js';
const c = new THREE.Color(), h = {}, mail = new THREE.Color(MAIL);
const CLOTH = 0, SKIN = 1, WOOD = 2, RINGS = 3, PLATE = 4, GILT = 5, DEVICE = 6; // what a point is made of, told from its colour
export function stuffOf(r, g, b, metal) {
  c.setRGB(r, g, b); c.getHSL(h, THREE.SRGBColorSpace); const hue = h.h * 360;
  if (metal) return Math.abs(r - mail.r) + Math.abs(g - mail.g) + Math.abs(b - mail.b) < .02 ? RINGS : h.s > .3 && hue > 15 && hue < 60 ? GILT : PLATE;
  if (hue > 10 && hue < 42 && h.s > .18) return h.l < .4 ? WOOD : h.s > .3 && h.l < .8 ? SKIN : CLOTH; return CLOTH;
}
// How open each point lies, from 0 (in a corner, under a helmet, between a shield and the man) to 1. The whole model is laid in a grid of small
// cells, and each point looks out along nine lines for one that is taken. pairs: [[kind, geometry]], all of one model, so that armour shades cloth.
const CELL = .021, REACH = [.034, .062, .1, .16], WEIGH = [1, .75, .5, .25], COS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => k === 8 ? 0 : .8 * Math.cos(k * Math.PI / 4)), SIN = COS.map((_, k) => k === 8 ? 0 : .8 * Math.sin(k * Math.PI / 4));
export function shadeModel(pairs) {
  const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const [, g] of pairs) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; } }
  const n = lo.map((v, k) => Math.ceil((hi[k] - v) / CELL) + 2), full = new Uint8Array(n[0] * n[1] * n[2]);
  const [n0, n1, n2] = n, [l0, l1, l2] = lo;
  for (const [, g] of pairs) { const p = g.attributes.position.array, ix = g.index ? g.index.array : null, m = ix ? ix.length : p.length / 3; for (let i = 0; i < m; i += 3) { const a = (ix ? ix[i] : i) * 3, b = (ix ? ix[i + 1] : i + 1) * 3, d = (ix ? ix[i + 2] : i + 2) * 3;
    const ax = (p[a] - l0) / CELL + .5, ay = (p[a + 1] - l1) / CELL + .5, az = (p[a + 2] - l2) / CELL + .5, bx = (p[b] - p[a]) / CELL, by = (p[b + 1] - p[a + 1]) / CELL, bz = (p[b + 2] - p[a + 2]) / CELL, dx = (p[d] - p[a]) / CELL, dy = (p[d + 1] - p[a + 1]) / CELL, dz = (p[d + 2] - p[a + 2]) / CELL; // in cells
    const s = Math.min(24, Math.max(1, Math.ceil(Math.sqrt(Math.max(bx * bx + by * by + bz * bz, dx * dx + dy * dy + dz * dz, (bx - dx) ** 2 + (by - dy) ** 2 + (bz - dz) ** 2)))));
    for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) { const x = u / s, y = v / s; full[(((ax + bx * x + dx * y) | 0) * n1 + ((ay + by * x + dy * y) | 0)) * n2 + ((az + bz * x + dz * y) | 0)] = 1; } } }
  for (const [kind, g] of pairs) { const p = g.attributes.position.array, r = g.attributes.normal.array, col = g.attributes.color.array, m = p.length / 3, was = g.attributes.carve.array, out = new Float32Array(m * 4); let lr = -1, lg, lb, stuff = 0;
    for (let i = 0; i < m; i++) { const o = i * 3, nx = r[o], ny = r[o + 1], nz = r[o + 2]; let ax = nz, ay = 0, az = -nx; if (Math.abs(ny) >= .9) { ax = 0; ay = -nz; az = ny; } const l = Math.sqrt(ax * ax + ay * ay + az * az) || 1; ax /= l; ay /= l; az /= l; const bx = ny * az - nz * ay, by = nz * ax - nx * az, bz = nx * ay - ny * ax; let shut = 0;
      for (let k = 0; k < 9; k++) { const up = k === 8 ? 1 : .6, cs = COS[k], sn = SIN[k], dx = nx * up + ax * cs + bx * sn, dy = ny * up + ay * cs + by * sn, dz = nz * up + az * cs + bz * sn;
        for (let e = 0; e < 4; e++) { const d = REACH[e], y = p[o + 1] + dy * d; if (y < 0) { shut += up * WEIGH[e]; break; } const X = Math.floor((p[o] + dx * d - l0) / CELL + .5), Y = Math.floor((y - l1) / CELL + .5), Z = Math.floor((p[o + 2] + dz * d - l2) / CELL + .5); if (X >= 0 && Y >= 0 && Z >= 0 && X < n0 && Y < n1 && Z < n2 && full[(X * n1 + Y) * n2 + Z]) { shut += up * WEIGH[e]; break; } } }
      if (col[o] !== lr || col[o + 1] !== lg || col[o + 2] !== lb) { lr = col[o]; lg = col[o + 1]; lb = col[o + 2]; stuff = stuffOf(lr, lg, lb, kind === 'metal'); }
      const w = i * 4, dev = col[o] >= 99; out[w] = dev ? col[o] - 100 : was[o]; out[w + 1] = dev ? col[o + 1] : was[o + 1]; // on a shield's painted face these say where on the sheet (shields.js)
        out[w + 2] = 1 - shut / 5.8; out[w + 3] = dev ? DEVICE + col[o + 2] : stuff; }
    for (let i = 0; i < m * 3; i += 3) if (col[i] >= 99) col[i] = col[i + 1] = col[i + 2] = 1;
    g.setAttribute('carve', new THREE.BufferAttribute(out, 4)); }
  return pairs;
}
// Lay the finish on a material whose geometry has been through shadeModel.
export function painted(mat) {
  mat.onBeforeCompile = (s) => { s.uniforms.sheet = SHEET; s.uniforms.sheetRows = ROWS;
    s.vertexShader = 'attribute vec4 carve; varying vec4 vCv; varying vec3 vOb, vOn;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCv = carve; vOb = position; vOn = normal;');
    s.fragmentShader = 'varying vec4 vCv; varying vec3 vOb, vOn; uniform sampler2D sheet; uniform float sheetRows; float gH = 0., gR = 0.;\n' + NOISE + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float stuff = floor(vCv.w + .5), open = clamp(vCv.z, 0., 1.), px = length(fwidth(vOb)), blot = cn(vOb * 17. + 3.) - .5; vec3 an = abs(vOn);
  vec2 uv = an.y > .75 ? vOb.xz : vec2(an.x > an.z ? vOb.z : vOb.x, vOb.y);
  vec3 deep = vec3(.34, .27, .27), base = diffuseColor.rgb; vec2 su = vCv.xy / vec2(8., sheetRows), sx = dFdx(su), sy = dFdy(su);
  if (stuff < .5) { float see = 1. - smoothstep(.0035, .008, px), w = sin(uv.x * 560.) * sin(uv.y * 560.); base *= 1. + blot * .4 + w * .08 * see; gH = w * .0013 * see; }
  else if (stuff < 1.5) { deep = vec3(.74, .5, .42); base *= 1. + blot * .1; base.r *= 1. + max(0., blot) * .16; }
  else if (stuff < 2.5) { float see = 1. - smoothstep(.006, .016, px), f = cn(vOb * vec3(90., 11., 90.)) - .5; base *= 1. + blot * .34 + f * .95 * see; gH = f * .008 * see; gR = f * .2; }
  else if (stuff < 3.5) { float see = 1. - smoothstep(.006, .013, px); vec2 g = uv * vec2(40., 52.); g.x += .5 * mod(floor(g.y), 2.); vec2 q = fract(g) - .5; float r = length(q * vec2(1., 1.12)), ring = smoothstep(.2, .34, r) * (1. - smoothstep(.42, .56, r)); base *= mix(.95, mix(.3, 1.75, ring), see); gH = ring * .011 * see; deep = vec3(.2, .2, .23); }
  else if (stuff > 5.5) { vec3 q = vec3(vCv.xy, (stuff - 6.) * 3.7); float see = 1. - smoothstep(.006, .016, px), n1 = cn(vec3(q.x * 19. + q.y * 11., q.y * 19. - q.x * 11., q.z)), n2 = cn(vec3(q.x * 41. - q.y * 47., q.y * 41. + q.x * 47., q.z + 5.)), knock = smoothstep(.735, .775, n1 * .62 + n2 * .38) * see, f = cn(q * vec3(110., 12., 1.)) - .5; base *= textureGrad(sheet, su, sx, sy).rgb; base *= 1. + blot * .3 + f * .22 * see; base = mix(base, vec3(.2, .115, .055), knock * .8); gH = f * .002 * see - knock * .003; gR = blot * .2 + knock * .2 - .12; }
  else { float see = 1. - smoothstep(.003, .0075, px), f = cn(vOb * vec3(120., 22., 120.)) - .5; base *= 1.12 + blot * .3 + f * .3 * see; gR = blot * .5 + f * .35 * see; gH = blot * .008 + f * .0016 * see; deep = stuff > 4.5 ? vec3(.4, .2, .08) : vec3(.24, .22, .25); }
  float w = smoothstep(.2, .92, open); base *= mix(deep, vec3(1.), w); base *= 1. + .2 * vOn.y * w; float rim = pow(1. - abs(dot(normalize(vViewPosition), normalize(vNormal))), 3.); base *= 1. + rim * .55 * w; base = mix(base, base * 1.22 + .012, smoothstep(.9, 1., open) * .5);
  float dust = (1. - smoothstep(.02, .2, vOb.y)) * (.42 + blot * .8); base = mix(base, vec3(.3, .22, .13), clamp(dust, 0., .6) * step(-.02, vOb.y));
  diffuseColor.rgb = base; gR += (1. - w) * .25; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + gR, .12, 1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 gr = sign(det) * (dFdx(gH) * r1 + dFdy(gH) * r2); normal = normalize(abs(det) * normal - gr); }`);
  };
  mat.customProgramCacheKey = () => 'painted'; return mat;
}

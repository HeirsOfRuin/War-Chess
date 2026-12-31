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
// The same for the board's scenery: stone, planks and timber (their grain runs the long way: `run`, from kit.js), leaves, daub.
const STONE = 10, PLANK = 11, LEAF = 12, DAUB = 13;
export function groundStuff(r, g, b, metal) {
  if (metal) return stuffOf(r, g, b, true); c.setRGB(r, g, b); c.getHSL(h, THREE.SRGBColorSpace); const hue = h.h * 360;
  if (hue > 55 && hue < 175 && h.s > .12) return LEAF; if (hue < 14 || hue > 175) return CLOTH; return h.s < .27 && h.l > .3 ? STONE : hue > 34 && h.l > .69 ? DAUB : PLANK;
}
// How open each point lies, from 0 (in a corner, under a helmet, between a shield and the man) to 1. The whole model is laid in a grid of small
// cells, and each point looks out along nine lines for one that is taken. pairs: [[kind, geometry]], all of one model, so that armour shades cloth.
const SMALL = .021, REACH = [.034, .062, .1, .16], WEIGH = [1, .75, .5, .25], COS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => k === 8 ? 0 : .8 * Math.cos(k * Math.PI / 4)), SIN = COS.map((_, k) => k === 8 ? 0 : .8 * Math.sin(k * Math.PI / 4));
export function shadeModel(pairs, kindOf = stuffOf, CELL = SMALL, fly = null) { if (!pairs.length) return pairs;
  const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const [, g] of pairs) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; } }
  const far = REACH.map((d) => d * CELL / SMALL), n = lo.map((v, k) => Math.ceil((hi[k] - v) / CELL) + 2), full = new Uint8Array(n[0] * n[1] * n[2]);
  const [n0, n1, n2] = n, [l0, l1, l2] = lo;
  for (const [, g] of pairs) { const p = g.attributes.position.array, ix = g.index ? g.index.array : null, m = ix ? ix.length : p.length / 3; for (let i = 0; i < m; i += 3) { const a = (ix ? ix[i] : i) * 3, b = (ix ? ix[i + 1] : i + 1) * 3, d = (ix ? ix[i + 2] : i + 2) * 3;
    const ax = (p[a] - l0) / CELL + .5, ay = (p[a + 1] - l1) / CELL + .5, az = (p[a + 2] - l2) / CELL + .5, bx = (p[b] - p[a]) / CELL, by = (p[b + 1] - p[a + 1]) / CELL, bz = (p[b + 2] - p[a + 2]) / CELL, dx = (p[d] - p[a]) / CELL, dy = (p[d + 1] - p[a + 1]) / CELL, dz = (p[d + 2] - p[a + 2]) / CELL; // in cells
    const s = Math.min(24, Math.max(1, Math.ceil(Math.sqrt(Math.max(bx * bx + by * by + bz * bz, dx * dx + dy * dy + dz * dz, (bx - dx) ** 2 + (by - dy) ** 2 + (bz - dz) ** 2)))));
    for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) { const x = u / s, y = v / s; full[(((ax + bx * x + dx * y) | 0) * n1 + ((ay + by * x + dy * y) | 0)) * n2 + ((az + bz * x + dz * y) | 0)] = 1; } } }
  for (const [kind, g] of pairs) { const p = g.attributes.position.array, r = g.attributes.normal.array, col = g.attributes.color.array, m = p.length / 3, was = g.attributes.carve.array, out = new Float32Array(m * 4); let lr = -1, lg, lb, stuff = 0;
    for (let i = 0; i < m; i++) { const o = i * 3, nx = r[o], ny = r[o + 1], nz = r[o + 2]; let ax = nz, ay = 0, az = -nx; if (Math.abs(ny) >= .9) { ax = 0; ay = -nz; az = ny; } const l = Math.sqrt(ax * ax + ay * ay + az * az) || 1; ax /= l; ay /= l; az /= l; const bx = ny * az - nz * ay, by = nz * ax - nx * az, bz = nx * ay - ny * ax; let shut = 0;
      for (let k = 0; k < 9; k++) { const up = k === 8 ? 1 : .6, cs = COS[k], sn = SIN[k], dx = nx * up + ax * cs + bx * sn, dy = ny * up + ay * cs + by * sn, dz = nz * up + az * cs + bz * sn;
        for (let e = 0; e < 4; e++) { const d = far[e], y = p[o + 1] + dy * d; if (y < 0) { shut += up * WEIGH[e]; break; } const X = Math.floor((p[o] + dx * d - l0) / CELL + .5), Y = Math.floor((y - l1) / CELL + .5), Z = Math.floor((p[o + 2] + dz * d - l2) / CELL + .5); if (X >= 0 && Y >= 0 && Z >= 0 && X < n0 && Y < n1 && Z < n2 && full[(X * n1 + Y) * n2 + Z]) { shut += up * WEIGH[e]; break; } } }
      if (col[o] !== lr || col[o + 1] !== lg || col[o + 2] !== lb) { lr = col[o]; lg = col[o + 1]; lb = col[o + 2]; stuff = kindOf(lr, lg, lb, kind === 'metal'); }
      const w = i * 4, dev = col[o] >= 99; out[w] = dev ? col[o] - 100 : was[o]; out[w + 1] = dev ? col[o + 1] : was[o + 1]; // on a shield's painted face these say where on the sheet (shields.js)
        if (stuff === LEAF) out[w] = 0; // carved from maple, a leaf keeps none of its green
        out[w + 2] = 1 - shut / 5.8; out[w + 3] = (dev ? DEVICE + col[o + 2] : stuff) + (fly ? .45 * fly(p[o], p[o + 1], p[o + 2]) : 0); } // the fraction is how far a flag's point hangs from its pole
    for (let i = 0; i < m * 3; i += 3) if (col[i] >= 99) col[i] = col[i + 1] = col[i + 2] = 1;
    g.setAttribute('carve', new THREE.BufferAttribute(out, 4)); }
  return pairs;
}
// Lay the finish on a material whose geometry has been through shadeModel.
// The wind in the flags. It blows only while the board is being drawn anyway; when nothing moves they hang in a fold, as they were.
export const WIND = { value: 1.7 };
const FLY = `float flag = max(0., carve.w - floor(carve.w + .5)) / .45; vec4 stood = modelMatrix * ${'\n'}#ifdef USE_INSTANCING
instanceMatrix *
#endif
vec4(0., 0., 0., 1.); float wave = flag * 5.2 - gust * 6. + stood.x * 1.7 + stood.z * 2.3 + position.y * 1.6;`;
export function painted(mat) {
  mat.onBeforeCompile = (s) => { s.uniforms.sheet = SHEET; s.uniforms.gust = WIND; s.uniforms.sheetRows = ROWS;
    s.vertexShader = 'attribute vec4 carve; attribute vec3 run; varying vec4 vCv; varying vec3 vOb, vOn, vRun; uniform float gust;\n' + s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${FLY}\nobjectNormal.x += flag * cos(wave) * .75 * sign(objectNormal.z);`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvCv = carve; transformed.z += flag * sin(wave) * .048; vOb = position; vOn = normal; vRun = run;');
    s.fragmentShader = 'varying vec4 vCv; varying vec3 vOb, vOn, vRun; uniform sampler2D sheet; uniform float sheetRows; float gH = 0., gR = 0.;\n' + NOISE + '\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float stuff = floor(vCv.w + .5), open = clamp(vCv.z, 0., 1.), px = length(fwidth(vOb)), blot = cn(vOb * 17. + 3.) - .5; vec3 an = abs(vOn);
  vec2 uv = an.y > .75 ? vOb.xz : vec2(an.x > an.z ? vOb.z : vOb.x, vOb.y);
  vec3 deep = vec3(.34, .27, .27), base = diffuseColor.rgb; vec2 su = vCv.xy / vec2(8., sheetRows), sx = dFdx(su), sy = dFdy(su);
  if (stuff < .5) { float see = 1. - smoothstep(.0035, .008, px), w = sin(uv.x * 560.) * sin(uv.y * 560.); base *= 1. + blot * .4 + w * .08 * see; gH = w * .0013 * see; }
  else if (stuff < 1.5) { deep = vec3(.74, .5, .42); base *= 1. + blot * .1; base.r *= 1. + max(0., blot) * .16; }
  else if (stuff < 2.5) { float see = 1. - smoothstep(.006, .016, px), f = cn(vOb * vec3(90., 11., 90.)) - .5; base *= 1. + blot * .34 + f * .95 * see; gH = f * .008 * see; gR = f * .2; }
  else if (stuff < 3.5) { float see = 1. - smoothstep(.006, .013, px); vec2 g = uv * vec2(40., 52.); g.x += .5 * mod(floor(g.y), 2.); vec2 q = fract(g) - .5; float r = length(q * vec2(1., 1.12)), ring = smoothstep(.2, .34, r) * (1. - smoothstep(.42, .56, r)); base *= mix(.95, mix(.3, 1.75, ring), see); gH = ring * .011 * see; deep = vec3(.2, .2, .23); }
  else if (stuff > 12.5) { float see = 1. - smoothstep(.006, .02, px), run = cn(vec3(uv.x * 34., vOb.y * 5., 2.)), pock = cn(vOb * 70.), crack = 1. - smoothstep(.0, .055, abs(cn(vOb * 13. + 7.) - .5)); base *= .93 + blot * .5; base = mix(base, base * vec3(.62, .52, .4), smoothstep(.5, .85, run) * .5 * (1. - an.y)); base *= 1. - crack * .38 * see * step(.52, cn(vOb * 4.)); base *= 1. + (pock - .5) * .22 * see; base = mix(base, vec3(.2, .15, .08), (1. - smoothstep(.08, .2, vOb.y)) * .35); gH = (pock * .004 - crack * .004) * see; }
  else if (stuff > 11.5) { float see = 1. - smoothstep(.012, .035, px), f = cn(vOb * 34.), g = cn(vOb * 71. + 9.); deep = vec3(.2, .26, .2); base *= .8 + blot * .7 + (f - .5) * .7 * see + (g - .5) * .35 * see; base = mix(base, base * vec3(1.35, 1.18, .7), smoothstep(.62, .8, cn(vOb * 5. + 31.)) * .6); base += vec3(.05, .06, .0) * max(0., vOn.y) * f; gH = f * .012 * see; gR = .12; }
  else if (stuff > 10.5) { float see = 1. - smoothstep(.006, .02, px), along = dot(vOb, vRun); vec3 q = (vOb - vRun * along) * 85. + vRun * along * 7.; float f = cn(q) - .5, knot = cn(q * .32 + 11.); base *= .97 + blot * .34 + f * .8 * see; base *= 1. - smoothstep(.72, .84, knot) * .42 * see; base = mix(base, vec3(dot(base, vec3(.33))) * vec3(1.06, 1., .9), .12 * max(0., vOn.y)); base *= 1. - .14 * max(0., vOn.y); gH = f * .007 * see; gR = f * .2; }
  else if (stuff > 9.5) { float see = 1. - smoothstep(.006, .022, px), f = cn(vOb * 46.), g = cn(vOb * 118.), big = cn(vOb * 6.5 + 17.), chip = smoothstep(.68, .8, cn(vOb * 27. + 3.)); base *= .93 + big * .2 + (f - .5) * .3 * see + (g - .5) * .3 * see; base *= mix(vec3(1.), vec3(1.05, .98, .86), smoothstep(.45, .7, big)); base *= 1. - chip * .2 * see; deep = vec3(.33, .3, .27);
    float moss = smoothstep(.56, .74, cn(vOb * 9. + 5.) + (.5 - min(vOb.y, .5)) * .2 + (f - .5) * .3) * (.35 + .5 * max(0., vOn.y)); base = mix(base, vec3(.2, .23, .085) * (.7 + f * .7), moss * .62); base = mix(base, vec3(.62, .55, .3), smoothstep(.74, .8, cn(vOb * 21. + 41.)) * .35 * see); gH = (f * .008 + g * .003 - chip * .007) * see; gR = .1; }
  else if (stuff > 5.5) { vec3 q = vec3(vCv.xy, (stuff - 6.) * 3.7); float see = 1. - smoothstep(.006, .016, px), n1 = cn(vec3(q.x * 19. + q.y * 11., q.y * 19. - q.x * 11., q.z)), n2 = cn(vec3(q.x * 41. - q.y * 47., q.y * 41. + q.x * 47., q.z + 5.)), knock = smoothstep(.735, .775, n1 * .62 + n2 * .38) * see, f = cn(q * vec3(110., 12., 1.)) - .5; base *= textureGrad(sheet, su, sx, sy).rgb; base *= 1. + blot * .3 + f * .22 * see; base = mix(base, vec3(.2, .115, .055), knock * .8); gH = f * .002 * see - knock * .003; gR = blot * .2 + knock * .2 - .12; }
  else { float see = 1. - smoothstep(.003, .0075, px), f = cn(vOb * vec3(120., 22., 120.)) - .5; base *= 1.12 + blot * .3 + f * .3 * see; gR = blot * .5 + f * .35 * see; gH = blot * .008 + f * .0016 * see; deep = stuff > 4.5 ? vec3(.4, .2, .08) : vec3(.24, .22, .25); }
  float w = smoothstep(.2, .92, open); if (stuff > 11.5 && stuff < 12.5) w = .5 + w * .5; base *= mix(deep, vec3(1.), w); base *= 1. + .2 * vOn.y * w; float rim = pow(1. - abs(dot(normalize(vViewPosition), normalize(vNormal))), 3.); base *= 1. + rim * .55 * w; base = mix(base, base * 1.22 + .012, smoothstep(.9, 1., open) * .5);
  float dust = (1. - smoothstep(.02, .2, vOb.y)) * (.42 + blot * .8) * (stuff > 9.5 ? .55 : 1.); base = mix(base, vec3(.3, .22, .13), clamp(dust, 0., .6) * step(-.02, vOb.y));
  diffuseColor.rgb = base; gR += (1. - w) * .25; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + gR, .12, 1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 gr = sign(det) * (dFdx(gH) * r1 + dFdy(gH) * r2); normal = normalize(abs(det) * normal - gr); }`);
  };
  mat.customProgramCacheKey = () => 'painted'; return mat;
}

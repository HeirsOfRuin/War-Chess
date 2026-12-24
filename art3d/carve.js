// The carved finishes: the same figures and ground, cut from maple or marble, with faded paint left on the accents.
// Every vertex already has its paint colour. carveOf() decides, from that colour, how much of the paint survives (skin,
// linen, leather and iron show the bare material; cloth, shields and leaves keep a worn coat) and how deep the
// material is stained there, so hair, belts and brows still read. Grain and veins are computed, not pictures.
import { THREE } from './kit.js';
const c = new THREE.Color(), h = {};
export function carveOf(r, g, b) {
  c.setRGB(r, g, b); c.getHSL(h, THREE.SRGBColorSpace); const chroma = h.s * (1 - Math.abs(2 * h.l - 1)), hue = h.h * 360, L = h.l;
  const fleshy = hue > 10 && hue < 46; // skin, wood, leather, bronze: the material itself
  const strong = Math.min(1, Math.max(0, (chroma - .1) / .22)), k = fleshy ? Math.min(1, Math.max(0, (chroma - .56) / .12)) * .75 : strong;
  return [k, Math.min(1, .5 + 1.05 * Math.pow(L, .85))];
}
export function carveAttribute(g) { const a = g.attributes.color.array, n = a.length / 3, o = new Float32Array(n * 3), seen = new Map(); for (let i = 0; i < n; i++) { const r = a[i * 3], q = a[i * 3 + 1], b = a[i * 3 + 2], key = ((r * 1023) | 0) * 1048576 + ((q * 1023) | 0) * 1024 + ((b * 1023) | 0); let v = seen.get(key); if (!v) seen.set(key, v = carveOf(r, q, b)); o[i * 3] = v[0]; o[i * 3 + 1] = v[1]; o[i * 3 + 2] = 1; } g.setAttribute('carve', new THREE.BufferAttribute(o, 3)); return g; }
// A figure carved by block.mjs, unpacked: points, skin, and for each point its paint, tone and how open it lies (0 at the
// bottom of a cut, .5 on the plain surface, 1 on a sharp edge).
export function unpackBlock(b) {
  const s = atob(b.d), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const v = new DataView(u.buffer), pos = new Float32Array(b.n * 3), nor = new Float32Array(b.n * 3), col = new Float32Array(b.n * 3), cut = new Float32Array(b.n * 3), ix = new Uint16Array(b.i); let o = 0;
  for (let i = 0; i < b.n * 3; i++, o += 2) pos[i] = b.lo[i % 3] + v.getUint16(o, true) / 65535 * (b.hi[i % 3] - b.lo[i % 3]); for (let i = 0; i < b.i; i++, o += 2) ix[i] = v.getUint16(o, true); for (let i = 0; i < b.n * 3; i++) nor[i] = v.getInt8(o++) / 127;
  const pal = b.pal.map((h) => { if (h === 'base') return [1, 1, 1, 0, 1]; const k = new THREE.Color(h), a = [k.r, k.g, k.b]; return [...a, ...carveOf(...a)]; });
  for (let i = 0; i < b.n; i++) { const p = pal[u[o + b.n + i]]; col.set(p.slice(0, 3), i * 3); cut.set([p[3], p[4], u[o + i] / 255], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('carve', new THREE.BufferAttribute(cut, 3)); g.setIndex(new THREE.BufferAttribute(ix, 1)); return g;
}

// Two blocks of each material, one a side: pale maple and toasted maple, white marble and grey.
export const BLOCKS = {
  maple: { name: 'Maple', wood: true, sides: [['#dcb27c', '#a8743f', '#f3d9ae'], ['#7a4d2b', '#3a2212', '#b98451']], land: ['#dcb988', '#a5764a'], dark: '.5, .4, .32', frame: ['#7a4b2a', '#4c2b16'], rough: .5, fade: .62 },
  marble: { name: 'Marble', wood: false, sides: [['#ece6da', '#8f8b84', '#ffffff'], ['#474c51', '#b4b8ba', '#8d9397']], land: ['#e6e0d4', '#a39e93'], dark: '.44, .5, .47', frame: ['#5c5f63', '#2c2e31'], rough: .27, fade: .55 },
};
const NOISE = `
float ch(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float cn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(ch(i), ch(i + vec3(1,0,0)), f.x), mix(ch(i + vec3(0,1,0)), ch(i + vec3(1,1,0)), f.x), f.y), mix(mix(ch(i + vec3(0,0,1)), ch(i + vec3(1,0,1)), f.x), mix(ch(i + vec3(0,1,1)), ch(i + vec3(1,1,1)), f.x), f.y), f.z); }
float cf(vec3 p){ return cn(p) * .5 + cn(p * 2.1 + 3.) * .28 + cn(p * 4.7 + 7.) * .22; }
float c2(vec3 p){ return cn(p) * .64 + cn(p * 2.3 + 3.) * .36; }`;
const WOOD = `
  vec3 g = p; float ring = length((g.xz - vec2(.62, -.41)) * vec2(1., .8)) + cn(vec3(g.x * 3., g.y * 1.1, g.z * 3.)) * .11;
  float line = .5 + .5 * sin(ring * 118.); line = smoothstep(.1, .95, line); float fibre = cn(vec3(g.x * 95., g.y * 5., g.z * 95.)), curl = cn(vec3(g.x * 5., g.y * 24., g.z * 5.));
  float m = clamp(line * .34 + (fibre - .5) * .34 + (curl - .5) * .3 + .1, 0., 1.);`;
const STONE = `
  float w = c2(p * 2.6); float v1 = 1. - abs(2. * cf(p * 2.1 + w * 1.7) - 1.), v2 = 1. - abs(2. * c2(p.zxy * 4.6 + 11. + w * 1.2) - 1.);
  float m = clamp(pow(v1, 13.) * .85 + pow(v2, 26.) * .4 + (w - .42) * .34, 0., 1.);`;
// o: kind of block, pair of colours, land (big flat inlaid squares), paint (a plain colour in place of the painted ones), coat (how much of it stays), map
export function carved(style, pair, o = {}) {
  const B = BLOCKS[style], mat = new THREE.MeshStandardMaterial({ vertexColors: !o.paint && !o.map, color: o.paint || '#ffffff', map: o.map || null, roughness: o.rough || B.rough, metalness: 0, side: o.land ? THREE.FrontSide : THREE.DoubleSide, flatShading: !!o.facets && B.wood });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uLight = { value: new THREE.Color(pair[0]) }; s.uniforms.uRub = { value: new THREE.Color(pair[2] || pair[0]) }; s.uniforms.uDeep = { value: new THREE.Color(pair[1]) }; const attr = !o.paint && !o.map;
    s.vertexShader = (attr ? 'attribute vec3 carve; varying vec3 vCarve;' : '') + 'varying vec3 vCut;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCut = position;' + (attr ? 'vCarve = carve;' : ''));
    const cut = o.land ? 'vec2 cell = floor(vCut.xz); float odd = mod(cell.x + cell.y, 2.); vec2 q = vCut.xz - cell; vec3 p = ' + (B.wood ? '(odd > .5 ? vec3(q.y * .8, q.x, vCut.y * .5) : vec3(q.x * .8, q.y, vCut.y * .5)) + vec3(ch(vec3(cell, 1.)), ch(vec3(cell, 2.)) * 7., ch(vec3(cell, 3.)));' : 'vCut * .55 + vec3(ch(vec3(cell, 1.)) * 9., 0., ch(vec3(cell, 2.)) * 9.);') : 'vec3 p = vCut' + (o.scale ? ` * ${o.scale.toFixed(2)}` : '') + ';';
    s.fragmentShader = 'uniform vec3 uLight, uDeep, uRub; varying vec3 vCut;' + (attr ? 'varying vec3 vCarve;' : '') + NOISE + '\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ ${cut} ${B.wood ? WOOD : STONE}
  float keep = ${attr ? 'vCarve.x' : (o.coat ?? .8).toFixed(2)}, tone = ${attr ? 'vCarve.y' : '1.'};
  vec3 bare = mix(uLight, uDeep, m); ${o.land ? `bare *= mix(vec3(${B.dark}), vec3(1.), odd);` : ''} bare *= mix(vec3(.3, .27, .25), vec3(1.), smoothstep(.42, 1., tone));${o.block ? ` bare = mix(bare, bare * bare * 1.15, .35); keep *= ${o.paintLeft}; float open = smoothstep(.06, .47, vCarve.z), edge = smoothstep(.54, .86, vCarve.z); bare *= mix(${B.wood ? 'vec3(.13, .085, .06)' : 'vec3(.2, .18, .16)'}, vec3(1.), open); bare = mix(bare, uRub, edge * ${B.wood ? '.62' : '.4'}); keep *= 1. - edge * .7;` : ''}
  vec3 coat = diffuseColor.rgb; float grey = dot(coat, vec3(.3, .59, .11)); coat = mix(vec3(grey), coat, .8) * 1.08 + ${B.wood ? '.012' : '.03'};
  float left = 0.; if (keep > .01) { float wear = c2(vCut * ${o.land ? '3.' : '15.'} + 4.) + (cn(vCut * ${o.land ? '14.' : '46.'}) - .5) * ${o.land ? '.3' : '.42'}; left = keep * ${o.land ? 'mix(.34, 1., smoothstep(.28, .56, wear))' : attr ? 'mix(.5, 1., smoothstep(.24, .46, wear))' : 'mix(.72, 1., smoothstep(.24, .4, wear))'} * ${(o.land ? B.fade * .62 : attr ? B.fade + .2 : B.fade + .32).toFixed(2)}; }
  diffuseColor.rgb = mix(bare, coat * mix(1., .72, m)${o.block ? ' * mix(.45, 1., open)' : ''}, left); }`);
  };
  mat.customProgramCacheKey = () => [style, !!o.land, !!o.paint, !!o.map, o.coat, o.scale, !!o.block].join();
  return mat;
}

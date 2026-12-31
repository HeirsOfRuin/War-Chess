// The setting: the grass, the table under the board, the light each battlefield has, and the rings that say whose man is whose.
// Every picture here is drawn once by the machine from fixed numbers, so there is nothing to download and it never changes between visits.
import { THREE } from './kit.js';
import { NOISE } from './carve.js';
const dice = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const canvas = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
const picture = (c, repeat = true) => { const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };

// Close detail for the ground, in three layers: red the blades of grass, green the grit of bare earth, blue wide soft patches.
function detail() {
  const N = 512, r = dice(77), wrap = (g, x, y, f) => { for (const a of [0, x > N / 2 ? -N : N]) for (const b of [0, y > N / 2 ? -N : N]) { g.setTransform(1, 0, 0, 1, a, b); f(); } g.setTransform(1, 0, 0, 1, 0, 0); };
  const [, blade] = canvas(N), [, grit] = canvas(N), P = 8, lat = Array.from({ length: 5 }, () => Array.from({ length: P * P * 16 }, r));
  blade.fillStyle = '#6a6a6a'; blade.fillRect(0, 0, N, N); blade.lineCap = 'round';
  for (let i = 0; i < 5200; i++) { const x = r() * N, y = r() * N, l = 7 + r() * 13, a = -Math.PI / 2 + (r() - .5) * 1.5, v = 50 + Math.floor(r() * 190), bend = (r() - .5) * 5; blade.strokeStyle = `rgba(${v},${v},${v},.8)`; blade.lineWidth = 1.1 + r() * 1.3;
    wrap(blade, x, y, () => { blade.beginPath(); blade.moveTo(x, y); blade.quadraticCurveTo(x + Math.cos(a) * l * .5 + bend, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); blade.stroke(); }); }
  grit.fillStyle = '#808080'; grit.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) { const x = r() * N, y = r() * N, s = .7 + r() * r() * 4.2, v = 60 + Math.floor(r() * 150); grit.fillStyle = `rgba(${v},${v},${v},.6)`; wrap(grit, x, y, () => { grit.beginPath(); grit.ellipse(x, y, s, s * .7, r() * 3, 0, 7); grit.fill(); }); }
  const soft = (x, y, o) => { const n = P << o, u = x / N * n, v = y / N * n, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, F = f * f * (3 - 2 * f), G = g * g * (3 - 2 * g), L = (a, b) => lat[o][((b % n) * n + a % n) % lat[o].length]; return (L(i, j) * (1 - F) + L(i + 1, j) * F) * (1 - G) + (L(i, j + 1) * (1 - F) + L(i + 1, j + 1) * F) * G; };
  const [c, g] = canvas(N), out = g.createImageData(N, N), A = blade.getImageData(0, 0, N, N).data, B = grit.getImageData(0, 0, N, N).data;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; out.data[i] = A[i]; out.data[i + 1] = B[i]; out.data[i + 2] = 255 * (soft(x, y, 0) * .55 + soft(x, y, 1) * .3 + soft(x, y, 2) * .15); out.data[i + 3] = 255; }
  g.putImageData(out, 0, 0); return picture(c);
}
// The painted ground: the board's own colours, with grass or grit on them. `soil` on each point says which. Neighbouring squares have
// their grass combed two ways, as a mown field does, so they stay easy to tell apart without two loud colours.
export function landMaterial() {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96 }), map = { value: detail() };
  mat.onBeforeCompile = (s) => { s.uniforms.uDetail = map;
    s.vertexShader = 'attribute float soil; varying float vSoil; varying vec2 vAt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSoil = soil; vAt = position.xz;');
    s.fragmentShader = 'uniform sampler2D uDetail; varying float vSoil; varying vec2 vAt; float gLand;\nfloat lh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ vec2 cell = floor(vAt); float odd = mod(cell.x + cell.y, 2.); vec2 at = odd > .5 ? vAt : vec2(vAt.y, -vAt.x);
  vec3 d = texture2D(uDetail, at * .47).rgb; float wide = texture2D(uDetail, vAt * .093 + .31).b, bare = max(vSoil, smoothstep(.54, .72, wide + (d.g - .5) * .3) * .62);
  vec3 grass = diffuseColor.rgb * mix(.5, 1.42, d.r) * mix(.86, 1.12, wide), earth = mix(diffuseColor.rgb, vec3(.34, .235, .115), .62 * (1. - vSoil)) * mix(.62, 1.36, d.g);
  vec3 e = texture2D(uDetail, vec2(at.y, -at.x) * 1.31 + .17).rgb; float near = 1. - smoothstep(.006, .02, length(fwidth(vAt))); grass *= mix(1., mix(.62, 1.4, e.r), near); grass = mix(grass, vec3(.62, .55, .28), smoothstep(.62, .9, d.r * e.b * 1.5) * .3 * near); earth *= mix(1., mix(.7, 1.3, e.g), near);
  diffuseColor.rgb = mix(grass, earth, bare); gLand = mix(d.r * .7 + e.r * .3, d.g * .8, bare) * .014 * near;
  // small stones trodden into bare earth, each inside a cell of its own
  float px = length(fwidth(vAt)); for (int i = 0; i < 2; i++) { float n = i == 0 ? 17. : 31.; vec2 q = vAt * n + float(i) * 7.3, id = floor(q); float k = lh(id); vec2 off = fract(q) - .5 - (vec2(lh(id + 3.1), lh(id + 8.7)) - .5) * .4; off *= vec2(1., 1.25 + k * .4); float R = .1 + lh(id + 5.5) * .17, dist = length(off), on = step(1. - bare * .5, k) * (1. - smoothstep(.02, .05, px * n * .12));
    diffuseColor.rgb *= 1. - on * .45 * (1. - smoothstep(R, R + .13, length(off - vec2(.05, .06)))); float in1 = on * (1. - smoothstep(R - .05, R, dist)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.27, .23, .17), vec3(.5, .45, .36), lh(id + 1.7)) * (1.05 - off.y * 1.3 - off.x), in1 * .9); gLand += in1 * (R * R - dist * dist) * .16; } }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), c1 = cross(b, normal), c2 = cross(normal, a); float dt = dot(a, c1); vec3 g = sign(dt) * (dFdx(gLand) * c1 + dFdy(gLand) * c2); normal = normalize(abs(dt) * normal - g); }`); };
  mat.customProgramCacheKey = () => 'land'; return mat;
}
// Grass and flowers: a blade is lit as the ground it stands on, whichever side of it is seen, or half of them would be black.
export function grassMaterial() { const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, side: THREE.DoubleSide }); mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);'); }; mat.customProgramCacheKey = () => 'grass'; return mat; }
// Water, river or bog. `depth` on each point is how far down the ground lies there: thin and clear at the bank, dark in the middle, with a broken
// line of foam where it meets the land or a stone. It lies still: the board is only drawn when something on it has changed.
export function waterMaterial(p, foam) {
  const mat = new THREE.MeshStandardMaterial({ roughness: .1, metalness: .05, transparent: true, depthWrite: false, ...p });
  mat.onBeforeCompile = (s) => {
    s.vertexShader = 'attribute float depth; varying float vDepth; varying vec2 vAt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvDepth = depth; vAt = position.xz;');
    s.fragmentShader = `varying float vDepth; varying vec2 vAt; float gW = 0., gF = 0.;\n${NOISE}\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ float px = length(fwidth(vAt)), see = 1. - smoothstep(.008, .03, px), bend = cn(vec3(vAt * 1.7, 3.)) * 1.6, a = cn(vec3(vAt.x * 4. + bend, vAt.y * 17. + bend * 2., 1.)), b = cn(vec3(vAt.x * 11. + bend, vAt.y * 43., 7.)), wide = cn(vec3(vAt.x * .9, vAt.y * 2.6, 5.));
  float d = smoothstep(-.01, .12, vDepth + (wide - .5) * .05); vec3 base = diffuseColor.rgb;
  diffuseColor.rgb = mix(base * vec3(.95, .98, .8), base * vec3(.3, .42, .5), d) * (.82 + a * .36); diffuseColor.rgb += base * smoothstep(.62, .8, a * .7 + b * .3) * .55 * (1. - d * .4);
  float edge = vDepth + (cn(vec3(vAt * 24., 2.)) - .5) * .014; gF = 1. - smoothstep(.0, .015, edge); gF = clamp(gF, 0., 1.) * ${foam.toFixed(2)};
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86, .9, .86), gF * .75); diffuseColor.a *= smoothstep(-.002, .012, vDepth) * mix(.5, 1.12, d) + gF * .3; diffuseColor.a = min(diffuseColor.a, 1.); gW = (a * .02 + b * .006) * see; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .8, gF);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 a = dFdx(-vViewPosition), b = dFdy(-vViewPosition), c1 = cross(b, normal), c2 = cross(normal, a); float dt = dot(a, c1); vec3 g = sign(dt) * (dFdx(gW) * c1 + dFdy(gW) * c2); normal = normalize(abs(dt) * normal - g); }`); };
  mat.customProgramCacheKey = () => 'water' + foam; return mat;
}

// The table: walnut planks with long grain, a campaign map spread under the board, and lamplight that falls away toward the corners.
function planks() {
  const N = 1024, r = dice(31), [c, g] = canvas(N), H = N / 6; g.fillStyle = '#3d2413'; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 6; i++) { const y = i * H; let x0 = r() * N * .6 - N * .3; for (const len of [N * .62, N * .78]) { for (const off of [0, N]) { const x = x0 + off, k = dice(100 + i * 7 + Math.round(len)); g.save(); g.beginPath(); g.rect(x, y, len + 1, H); g.clip();
      const v = k(); g.fillStyle = `hsl(${21 + v * 7},${44 + v * 10}%,${15 + v * 6}%)`; g.fillRect(x, y, len + 1, H); const eye = x + len * (.2 + k() * .6), mid = y + H * (.25 + k() * .5);
      for (let j = 0; j < 46; j++) { const d = (j - 23) * H / 34, w = 24 / (1 + Math.abs(d) * .11); g.strokeStyle = `rgba(${k() > .3 ? '18,8,3' : '150,92,48'},${.1 + k() * .22})`; g.lineWidth = .5 + k() * 1.7; g.beginPath(); for (let a = -1; a <= 25; a++) { const X = x + len * a / 24, bulge = Math.exp(-Math.pow((X - eye) / (len * .16), 2)); g.lineTo(X, mid + d + Math.sign(d || 1) * w * bulge + Math.sin(a * .7 + i) * 1.6); } g.stroke(); }
      g.fillStyle = 'rgba(8,3,1,.85)'; g.fillRect(x, y, len, 2); g.fillRect(x, y, 2, H); g.fillStyle = 'rgba(255,205,140,.09)'; g.fillRect(x, y + 2, len, 2); g.restore(); } x0 += len; if (x0 > N) break; } }
  const t = picture(c); t.repeat.set(9, 9); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function mapSheet() { // a coast, hills, a river and roads: no real place, and no names on it
  const W = 1024, H = 1024, r = dice(204), [c, g] = canvas(W, H), edge = []; for (let i = 0; i < 160; i++) { const s = Math.floor(i / 40), f = (i % 40) / 40, j = 14 + r() * 7; edge.push(s === 0 ? [j + f * (W - 2 * j), j] : s === 1 ? [W - j, j + f * (H - 2 * j)] : s === 2 ? [W - j - f * (W - 2 * j), H - j] : [j, H - j - f * (H - 2 * j)]); }
  const line = (pts, st, w) => { g.strokeStyle = st; g.lineWidth = w; g.beginPath(); pts.forEach((p) => g.lineTo(...p)); g.stroke(); };
  g.beginPath(); edge.forEach((p) => g.lineTo(...p)); g.closePath(); g.clip(); g.fillStyle = '#a98f5f'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) { const x = r() * W, y = r() * H, s = 30 + r() * 120, q = g.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, r() > .5 ? 'rgba(214,190,140,.13)' : 'rgba(92,64,30,.1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2); }
  const coast = []; for (let i = 0; i <= 90; i++) coast.push([W * (.13 + .05 * Math.sin(i * .13) + .03 * Math.sin(i * .47 + 1)) + r() * 5, i / 90 * H]); g.fillStyle = 'rgba(70,104,108,.34)'; g.beginPath(); g.moveTo(0, 0); coast.forEach((p) => g.lineTo(...p)); g.lineTo(0, H); g.fill(); for (let k = 0; k < 4; k++) line(coast.map(([x, y]) => [x - k * 9, y]), `rgba(48,34,18,${.6 - k * .13})`, k ? 1 : 2.4);
  const wind = (x0, y0, x1, y1, a) => Array.from({ length: 41 }, (_, i) => { const f = i / 40; return [x0 + (x1 - x0) * f + Math.sin(f * 11 + a) * 14 * Math.sin(f * 3.1), y0 + (y1 - y0) * f + Math.cos(f * 9 + a) * 14]; });
  line(wind(990, 90, 160, 200, 1), 'rgba(52,84,92,.65)', 5); line(wind(900, 1000, 150, 850, 2), 'rgba(52,84,92,.65)', 4);
  g.setLineDash([12, 8]); line(wind(200, 60, 960, 160, 4), 'rgba(110,36,22,.6)', 3); line(wind(220, 960, 1000, 880, 5), 'rgba(110,36,22,.6)', 3); g.setLineDash([]);
  for (let i = 0; i < 46; i++) { const x = 240 + r() * 740, y = r() > .5 ? 40 + r() * 130 : 850 + r() * 140, s = 9 + r() * 10; line([[x - s, y + s * .7], [x, y - s * .6], [x + s, y + s * .7]], 'rgba(56,38,18,.55)', 1.8); line([[x + s * .2, y - s * .2], [x + s * .5, y + s * .6]], 'rgba(56,38,18,.4)', 1.3); }
  for (const [x, y] of [[330, 100], [700, 70], [860, 190], [420, 930], [760, 960]]) { g.fillStyle = 'rgba(110,30,20,.75)'; g.fillRect(x - 5, y - 5, 10, 10); line([[x - 9, y - 9], [x + 9, y - 9], [x + 9, y + 9], [x - 9, y + 9], [x - 9, y - 9]], 'rgba(56,38,18,.6)', 1.5); }
  g.strokeStyle = 'rgba(60,40,18,.8)'; g.lineWidth = 3; g.strokeRect(34, 34, W - 68, H - 68); g.lineWidth = 1; g.strokeRect(42, 42, W - 84, H - 84);
  g.lineWidth = 26; g.strokeStyle = 'rgba(50,30,12,.28)'; g.beginPath(); edge.forEach((p) => g.lineTo(...p)); g.closePath(); g.stroke();
  const t = picture(c, false); t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function tableTop() {
  const G = new THREE.Group(), flat = (geo, mat, y, turn = 0) => { const m = new THREE.Mesh(geo, mat); m.rotation.set(-Math.PI / 2, 0, turn); m.position.y = y; G.add(m); return m; };
  flat(new THREE.CircleGeometry(46, 48), new THREE.MeshStandardMaterial({ map: planks(), roughness: .72 }), -.57).receiveShadow = true;
  flat(new THREE.PlaneGeometry(17.4, 18.6), new THREE.MeshStandardMaterial({ map: mapSheet(), color: '#b3a897', roughness: .95, transparent: true }), -.56, .045).receiveShadow = true;
  const [c, g] = canvas(256), q = g.createRadialGradient(128, 128, 0, 128, 128, 128); for (const [a, o] of [[0, 0], [.17, 0], [.28, .4], [.42, .72], [.7, .88], [1, .95]]) q.addColorStop(a, `rgba(14,7,3,${o})`); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  const dark = flat(new THREE.PlaneGeometry(72, 72), new THREE.MeshBasicMaterial({ map: picture(c, false), transparent: true, depthWrite: false }), -.55); dark.renderOrder = 1; return G;
}
// Smoke over a roof: a few still wisps, thin enough to see a man through.
let puff = null;
export function smoke(x, y, z, k) {
  if (!puff) { const [c, g] = canvas(64), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(236,230,220,1)'); q.addColorStop(.5, 'rgba(226,220,210,.45)'); q.addColorStop(1, 'rgba(220,214,204,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); puff = new THREE.SpriteMaterial({ map: picture(c, false), transparent: true, opacity: .3, depthWrite: false }); }
  const G = new THREE.Group(); for (let i = 0; i < 5; i++) { const o = new THREE.Sprite(puff); o.position.set(x + i * i * .035 + Math.sin(i * 2 + k) * .03, y + i * .17, z - i * .05); o.scale.setScalar(.16 + i * .11); G.add(o); } return G;
}
// The light of each battlefield: sun colour, strength and place; sky, bounce and strength.
export const LIGHT = {
  open: { sun: ['#ffe8c4', 3.1, [-7, 11, 5]], sky: ['#fff3dc', '#8a7350', .95] },
  hill: { sun: ['#ffc583', 3.7, [-9.5, 8, 4.5]], sky: ['#ffe2bd', '#6e5a48', .8] }, // late in the day: long shadows
  ford: { sun: ['#e9f0f6', 2.5, [-6, 11, 4]], sky: ['#dbe9f2', '#6f7d72', 1.35] }, // a cool morning by the water
  village: { sun: ['#ffe2bf', 2.5, [-8, 9.5, 5]], sky: ['#ece6dc', '#80715c', 1.15] }, // hazy
};
LIGHT.river = LIGHT.river1 = LIGHT.ford; LIGHT.siege = LIGHT.hill;
// Each army's ring is its own colour. An ivory edge is yours, a black edge is theirs.
export const LIVERY = { ENG: '#d8362a', MON: '#3d8af0', JPN: '#a9adb6', VIK: '#35b968', ROM: '#b45fd0', CAR: '#1fc4bb', HUS: '#eda227', ASY: '#f3dfae' }, EDGE = ['#fff6df', '#0d0907'];

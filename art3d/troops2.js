// The troops of England, the Mongols, the samurai, the Vikings and the Hussites. From memory of the period, like the badges.
import { THREE, PLATE, MAIL } from './kit.js';
import { face, onDisc, HEATER, PAVISE } from './shields.js';
import { STEEL, IRON, BRONZE, GOLD, WOOD, SKIN, HAIR, LINEN, LEATHER, shade, hair, bars, bowl, man, cape, strap, mail, spear, discGeo, horse, rider } from './parts.js';
const PI = Math.PI, RED = '#b03022', BLUE = '#2b4f94', LAPIS = '#2f5fa0', LAC = '#29231f', VERM = '#c5402a', GREEN = '#3f6a50', FUR = '#6d5138', SKIN3 = '#c48f62';
const along = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// A man's armour put on a rider: the same shapes, smaller, at the height of the saddle.
const seat = (m, fn) => m.at([0, -.236, 0], [0, 0, 0], .87, fn);
const saddle = (m, fn) => m.at([0, .5, -.04], [0, 0, 0], 1, fn);

// ---------- arms ----------
function sword(m, p, rot, L, o = {}) {
  m.at(p, rot, 1, () => { const w = o.w || .021, c = o.curve || 0; m.slab([[-w, .035], [w, .035], [w * .9 + c * .4, L * .55], [w * .6 + c, L * .9], [c * 1.2, L], [-w * .6 + c, L * .88], [-w * .9 + c * .4, L * .55]], .011, STEEL, [0, 0, -.0055], [0, 0, 0], 1, true).box([0, .03, 0], [o.guard || .11, .018, .024], o.gold || GOLD, [0, 0, 0], true).rod([0, -.045, 0], [0, .03, 0], .013, o.grip || LEATHER);
    if (o.lobes) for (const k of [-1, 0, 1]) m.ball([k * .018, -.056 - (k ? 0 : .007), 0], .016, GOLD, true); else m.ball([0, -.057, 0], .019, o.gold || GOLD, true); }); }
// A bow at full draw: from the hand on the string to the hand on the grip. curve is the upper limb, [forward, up]; low scales the lower one.
function bow(m, grip, draw, curve, low, color, r = .013, bind = null) {
  const yaw = Math.atan2(grip[0] - draw[0], grip[2] - draw[2]), D = Math.hypot(grip[0] - draw[0], grip[2] - draw[2]), dy = draw[1] - grip[1];
  m.at(grip, [0, yaw, 0], 1, () => { const nock = [0, dy, -D];
    for (const s of [1, -low]) { const p = curve.map(([z, y]) => [0, y * s, z]); p.slice(1).forEach((q, i) => { m.limb(p[i], q, r * (1 - i * .13), color, r * (.87 - i * .13)); if (bind) m.wrap(p[i], q, .5, r * 1.02, .004, bind); }); m.rod(p.at(-1), nock, .0032, LINEN); }
    m.rod(nock, [0, 0, .1], .0065, '#d8c39a').cone([0, 0, .12], .014, .05, STEEL, [PI / 2, 0, 0], true, 5); for (const a of [0, 2.1, 4.2]) m.box([Math.sin(a) * .012, dy + Math.cos(a) * .012, -D + .05], [.003, .022, .06], LINEN, [0, 0, -a]); }); }
const outline = (H, depth) => new THREE.ExtrudeGeometry(new THREE.Shape(H.map(([x, y]) => new THREE.Vector2(x, y))), { depth, bevelEnabled: false }); // a flat shield, to be painted
function sheetGeo(f, nu, nv) { const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(p.getX(i) + .5, p.getY(i) + .5)); g.computeVertexNormals(); return g; } // a curved one
const LONG = [[0, 0], [-.008, .17], [-.05, .33], [-.115, .45]], HORN = [[-.03, 0], [.04, .08], [.03, .16], [-.055, .23], [-.045, .285]], YUMI = [[0, 0], [.005, .2], [-.045, .38], [-.11, .49], [-.105, .55]];
// What a bowman fights with hand to hand (docs/HISTORY-dress.md says why each has his). It hangs at his left side; drawn, it is in his right hand and the bow, its string slack, is lowered in his left.
// hip: where the hilt sits at his belt; tail: the scabbard's end; hand: his right hand; low: his left, and how far the bow is tipped forward there
function sidearm(m, drawn, { axe = false, L = .34, curve = 0, guard = .09, color = LEATHER, gold = GOLD, hip, tail, hand, turn = [.35, 0, -.12] }) {
  const hatchet = () => { m.rod([0, -.07, 0], [0, .27, 0], .0125, WOOD).at([0, .235, 0], [0, -PI / 2, 0], 1, () => m.slab([[-.022, -.022], [.02, -.02], [.085, -.06], [.1, 0], [.088, .05], [.02, .024], [-.022, .024]], .013, STEEL, [0, 0, -.0065], [0, 0, 0], 1, true)); };
  const blade = () => m.at([0, 0, 0], [0, PI / 2, 0], 1, () => sword(m, [0, 0, 0], [0, 0, 0], L, { curve, guard, gold, w: .018 }));
  if (drawn) m.at(hand, turn, 1, axe ? hatchet : blade);
  if (axe) { if (!drawn) m.as('scabbard', hip, () => m.at(hip, [-.5, .2, .12], .9, () => m.at([0, -.16, 0], [0, 0, 0], 1, hatchet))); return; }
  m.as('scabbard', hip, () => { const mid = along(hip, tail, .5); mid[1] -= curve * .5; m.rod(hip, mid, .0165, color).rod(mid, tail, .0165, color, .012).ball(tail, .017, gold, true); m.wrap(hip, mid, .12, .0185, .005, gold);
    if (!drawn) { const h = along(hip, tail, -.34 * .25 / Math.hypot(...hip.map((v, i) => v - tail[i]))); m.rod(hip, h, .0125, color).ball(h, .018, gold, true).ball(hip, [.026, .014, .026], gold, true); } }); }
function slack(m, grip, tip, curve, low, color, r = .013, bind = null) { m.at(grip, [tip, 0, 0], 1, () => { const ends = []; for (const s of [1, -low]) { const p = curve.map(([z, y]) => [0, y * s, z]); p.slice(1).forEach((q, i) => { m.limb(p[i], q, r * (1 - i * .13), color, r * (.87 - i * .13)); if (bind) m.wrap(p[i], q, .5, r * 1.02, .004, bind); }); ends.push(p.at(-1)); } m.rod(...ends, .0032, LINEN); }); }
// A man on foot and a man in the saddle: where each thing goes
const WALK = { hip: [-.135, .385, .07], tail: [-.21, .18, -.13], hand: [.235, .5, .09] }, RIDE = { hip: [-.135, .1, .05], tail: [-.225, -.08, -.17], hand: [.21, .34, .05] }, LOW = [-.215, .37, .1], LOWR = [-.215, .15, .12];
function arrows(m, p, rot, n, color, tip = LINEN) { m.at(p, rot, 1, () => { m.cyl([0, 0, 0], .04, .034, .17, color, [0, 0, 0], false, 12).ring([0, .08, 0], .04, .006, GOLD, [PI / 2, 0, 0]); for (let i = 0; i < n; i++) { const a = i / n * PI * 2, x = Math.sin(a) * .023, z = Math.cos(a) * .023; m.rod([x, 0, z], [x * 1.3, .16, z * 1.3], .005, '#d8c39a').box([x * 1.3, .15, z * 1.3], [.017, .05, .004], tip, [0, a, 0]); } }); }
// a round board shield in its owner's two colours
function round(m, p, rot, R, colors, edge, boss = STEEL, design = 'norse' + (m.look || 0)) {
  m.at(p, rot, 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.01], [PI / 2, 0, 0], [R * .97, .02, R * .97]).ring([0, 0, 0], R, .011, edge, [0, 0, 0], false); face(m, discGeo(), design, colors, 1, onDisc, [0, 0, .004], [PI / 2, 0, 0], [R * .98, .018, R * .98]);
    m.ball([0, 0, .018], [R * .25, R * .25, .035], boss, true).ring([0, 0, .015], R * .26, .006, boss); }); }

// ---------- armour ----------
// rows of small plates laced together: each row flares over the one below
function lamellar(m, y0, y1, r0, r1, z, rows, color, lace, metal = false) { const h = (y1 - y0) / rows; for (let i = 0; i < rows; i++) { const r = r0 + (r1 - r0) * (i + .5) / rows; m.at([0, y0 + (i + .5) * h, 0], [0, 0, 0], [1, 1, z], () => m.cyl([0, 0, 0], r - .002, r + .007, h * .93, color, [0, 0, 0], metal, 22)); m.band(y0 + (i + .42) * h, r + .0045, .0042, lace, z, false, 22, 4); } }
// a hanging board of laced rows, facing +z
function board(m, p, rot, w, h, rows, a, b) { m.at(p, rot, 1, () => { for (let i = 0; i < rows; i++) m.box([0, -h * (i + .5) / rows, 0], [w * (1 + i * .02), h / rows * .9, .015], i === rows - 1 ? LAC : a).box([0, -h * (i + .82) / rows, .003], [w * (1 + i * .02), h / rows * .2, .014], b); m.box([0, .004, 0], [w, .014, .02], GOLD, [0, 0, 0], true); }); }
function skirts(m, y, h, a, b, n = 4) { for (let i = 0; i < n; i++) { const t = i / n * PI * 2, s = Math.sin(t), c = Math.cos(t); m.at([s * .126, y, c * .108], [0, t, 0], 1, () => board(m, [0, 0, 0], [-.3, 0, 0], .185, h, 4, a, b)); } }
// the great armour of a mounted samurai (o-yoroi), or with lite the closer kind worn by men on foot
function yoroi(m, a, b, lite) { lamellar(m, .36, .56, .127, .146, .82, 5, a, b); m.band(.585, .125, .02, LAC, .8).band(.365, .13, .01, GOLD, .84, true); skirts(m, .362, lite ? .115 : .15, a, b, lite ? 6 : 4);
  for (const k of [-1, 1]) { m.limb([k * .09, .6, -.06], [k * .09, .57, .1], .017, LAC, .014); board(m, [k * (lite ? .178 : .196), .6, -.005], [0, k * PI / 2, 0], lite ? .11 : .16, lite ? .12 : .2, lite ? 3 : 5, a, b); }
  if (!lite) m.box([0, .5, .127], [.13, .12, .01], '#c9a25a').box([0, .5, .13], [.1, .09, .01], VERM); }
function kabuto(m, a, b, horns) { if (m.look) b = ['', '#d9c9a2', '#4f6f9a', '#c9973a'][m.look]; // the lacing on the neck guard is his own
  if (m.look === 2) for (const k of [-1, 1]) m.limb([k * .068, .735, .045], [k * .052, .668, .058], .021, a, .017); // iron over the cheeks
 
  bowl(m, .748, [.098, .092, .102], LAC); for (let i = 0; i < 5; i++) m.at([0, .748, 0], [0, i * PI / 5, 0], [1, .93, 1], () => m.ring([0, 0, 0], .1, .0032, GOLD, [0, 0, 0], true, PI, 16)); m.ring([0, .84, 0], .014, .006, GOLD, [PI / 2, 0, 0]);
  m.sheet((u, v) => { const t = (u - .5) * 2.3, r = .098 + .036 * v; return [Math.sin(t) * r, .742 - .016 * v, Math.cos(t) * r * 1.03]; }, 14, 2, LAC, GOLD, .3);
  const n = horns ? 4 : 3; for (let i = 0; i < n; i++) m.sheet((u, v) => { const t = PI + (u - .5) * 4.1, r = .1 + .017 * i + .024 * v; return [Math.sin(t) * r, .734 - .023 * i - .027 * v, Math.cos(t) * r * 1.02]; }, 24, 2, a, b, .3);
  for (const k of [-1, 1]) m.box([k * .115, .72, .048], [.012, .05, .04], a, [0, k * .75, k * -.35]).box([k * .121, .72, .052], [.008, .034, .026], GOLD, [0, k * .75, k * -.35], true);
  if (horns) for (const k of [-1, 1]) m.slab([[.004, 0], [.03, .006], [.062, .06], [.084, .165], [.052, .1], [.022, .04], [.004, .03]].map(([x, y]) => [k * x, y]), .009, GOLD, [0, .765, .1], [-.12, 0, 0], 1, true); else if (m.look !== 2) m.ball([0, .77, .102], [m.look === 1 ? .03 : .02, m.look === 1 ? .03 : .02, .008], GOLD, true);
}
function eboshi(m) {
  if (m.look === 2) { m.ball([0, .75, -.012], [.086, .074, .087], m.hair).limb([0, .815, -.035], [0, .83, -.075], .018, m.hair, .012).band(.738, .087, .011, LINEN, 1.03).limb([.02, .738, -.09], [.05, .67, -.12], .009, LINEN).limb([-.01, .738, -.09], [-.04, .68, -.12], .009, LINEN); return; } // his hair tied up, a cloth round his brow
  if (m.look === 1 || m.look === 3) { m.ball([0, .752, -.01], [.086, .058, .09], LAC); if (m.look === 1) m.limb([-.02, .78, -.02], [.05, .815, -.03], .058, LAC, .034); else m.limb([0, .77, -.01], [0, .9, -.03], .068, LAC, .028); m.band(.735, .089, .008, m.look === 1 ? VERM : LINEN, 1.03).limb([.03, .74, -.09], [.05, .68, -.12], .009, LINEN); return; } // folded over to one side, or standing tall
  m.ball([0, .755, -.01], [.086, .06, .09], LAC).limb([0, .77, -.015], [0, .85, -.05], .07, LAC, .036).band(.735, .089, .008, LINEN, 1.03).limb([.03, .74, -.09], [.05, .68, -.12], .009, LINEN).limb([-.02, .74, -.09], [-.05, .69, -.12], .009, LINEN); }
function bascinet(m, visor) { const up = visor && m.look === 1; if (visor && (m.look === 1 || m.look === 3)) visor = false; // 1: the visor pushed up; 3: none
  const open = visor || m.carving ? .71 : .73; // with no visor down, the rim stands clear of the eyes
  m.turn([[.093, open], [.096, .75], [.085, .795], [.05, .845], [.004, .878]], PLATE, 1.06).band(open + .018, .096, .006, GOLD, 1.06, true); mailcollar(m, !visor); if (up) lifted(m);
  if (visor) { m.at([0, .705, .055], [.12, 0, 0], 1, () => m.cone([0, 0, .055], .07, .15, PLATE, [PI / 2, 0, 0], true, 14).ball([0, 0, -.015], [.082, .06, .05], PLATE).box([0, .035, .036], [.105, .007, .03], '#17110d').rod([0, .055, .0], [0, -.012, .118], .005, GOLD, .003, true)); for (const k of [-1, 1]) { for (let i = 0; i < 3; i++) m.ball([k * (.03 + i * .009), .685, .13 - i * .02], .0045, '#17110d'); m.ball([k * .092, .73, .02], [.01, .016, .016], GOLD, true); } } }
const lifted = (m) => { m.at([0, .805, .055], [-.8, 0, 0], 1, () => m.cone([0, 0, .07], .066, .14, PLATE, [PI / 2, 0, 0], true, 14).ball([0, 0, .006], [.082, .056, .05], PLATE).box([0, -.036, .036], [.1, .007, .03], '#17110d')); for (const k of [-1, 1]) m.ball([k * .094, .755, .01], [.01, .018, .018], GOLD, true); };
function mailcollar(m, open) { // open: his face shows, and the mail comes up round it to the helmet
  if (open) m.sheet((u, v) => { const a = PI * 2 - .62 - u * (PI * 2 - 1.24), r = .099 + (1 - v) * .004; return [Math.sin(a) * r, .645 + v * .085, .004 + Math.cos(a) * r * .98]; }, 30, 5, MAIL);
  const p = new THREE.SplineCurve([[.158, .562], [.15, .59], [.122, .628], ...(open ? [[.1, .648]] : [[.1, .672], [.095, .725]])].map((q) => new THREE.Vector2(...q))).getSpacedPoints(26).map((q, i) => new THREE.Vector2(q.x + (i % 2 ? .0035 : -.002), q.y)); m.add(new THREE.LatheGeometry(p, 24), MAIL, [0, 0, .004], [0, 0, 0], [1, 1, .9], true).band(.562, .158, .0055, GOLD, .9, true); }
function kettle(m, plain) {
  if (m.look === 1 && !plain) { m.ball([0, .752, -.002], [.092, .086, .095], IRON, true).band(.722, .094, .008, shade(IRON, .75), 1.03, true); for (const k of [-1, 1]) m.limb([k * .084, .725, .015], [k * .066, .65, .04], .016, '#d9ceb2', .012); return; } // a plain skullcap over a linen coif
  if (m.look === 2 || m.look === 3) { const C = m.look === 2 ? '#6b7176' : '#8d9498', w = m.look === 2 ? .165 : .14; m.ball([0, .752, 0], [.09, m.look === 2 ? .078 : .098, .093], C, true).cyl([0, .736, 0], .09, w, m.look === 2 ? .03 : .022, C, [0, 0, 0], true, 22).band(.726, w - .003, .006, shade(C, .75), 1, true); if (m.look === 2) for (let i = 0; i < 8; i++) { const a = i * PI / 4; m.ball([Math.sin(a) * .104, .751, Math.cos(a) * .106], .0065, STEEL, true); } else m.at([0, .752, 0], [0, 0, 0], [1, 1.06, 1], () => m.ring([0, 0, 0], .093, .007, C, [0, PI / 2, 0], true, PI, 16)); return; } // a wide riveted one; a tall one with a ridge
  m.ball([0, .755, 0], [.09, .082, .093], IRON, true).cyl([0, .74, 0], .09, .15, .022, IRON, [0, 0, 0], true, 22).band(.732, .148, .006, shade(IRON, .8), 1, true).band(.752, .093, .006, BRONZE, 1, true); }
// a quilted jack: upright rolls of padding
function quilt(m, color, r = 1) { for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2, s = Math.sin(a), c = Math.cos(a) * .76; const P = [[.114, .36], [.118, .42], [.14, .49], [.15, .545], [.12, .598]].map(([q, y]) => [s * q * r, y, c * q * r]); P.slice(1).forEach((q, k) => m.rod(P[k], q, .021, color, .021)); } }
// a coat painted in quarters, front and back
function quarters(m, A, B, z = .8) { const P = new THREE.SplineCurve([[.128, .33], [.126, .39], [.137, .46], [.155, .53], [.146, .583], [.1, .614]].map((p) => new THREE.Vector2(...p))); for (let h = 0; h < 2; h++) for (let q = 0; q < 4; q++) m.sheet((u, v) => { const p = P.getPoint((h + v) / 2), a = (q + u) * PI / 2; return [Math.sin(a) * p.x, p.y, Math.cos(a) * p.x * z]; }, 7, 6, (q + h) % 2 ? A : B); }
const lily = (m, x, y, z, s = 1) => m.ball([x, y + .008 * s, z], [.006 * s, .015 * s, .004], GOLD, true).ball([x - .009 * s, y, z], [.004 * s, .009 * s, .004], GOLD, true).ball([x + .009 * s, y, z], [.004 * s, .009 * s, .004], GOLD, true).box([x, y - .006 * s, z], [.024 * s, .004 * s, .006], GOLD, [0, 0, 0], true);
function helm(m, metal = IRON, nasal = true, farmer = false) {
  if (farmer && m.look === 1) { m.ball([0, .757, -.006], [.09, .07, .093], '#5c4a34').cone([0, .83, -.012], .05, .06, '#5c4a34', [-.25, 0, 0], false, 14).band(.736, .092, .012, '#8a7350', 1.03); hairBack(m); return; } // most farmers had no helmet: a wool cap, or his own hair
  if (farmer && m.look === 3) { hair(m, m.hair, .05); return; }
  if (m.look === 1) metal = '#666d72'; if (m.look === 2) { m.turn([[.098, .718], [.097, .75], [.08, .8], [.04, .85], [.003, .87]], '#a3abb0', 1.05, [0, 0, 0], true).band(.727, .098, .009, shade(IRON, .7), 1.05, true).box([0, .703, .1], [.02, .064, .012], '#a3abb0', [-.05, 0, 0], true); return; } // beaten from one piece, nothing on it
  if (m.look === 3) for (const k of [-1, 1]) m.ring([k * .037, .708, .088], .024, .006, IRON, [0, k * .35, 0]); // guards round the eyes
  m.turn([[.098, .718], [.097, .75], [.08, .8], [.04, .85], [.003, .87]], metal, 1.05, [0, 0, 0], true).band(.727, .098, .009, BRONZE, 1.05, true); for (const a of [0, PI / 2]) m.at([0, .727, 0], [0, a, 0], [1, 1.36, 1], () => m.ring([0, 0, 0], .099, .0055, BRONZE, [0, 0, 0], true, PI, 16)); if (nasal) m.box([0, .703, .1], [.018, .06, .012], BRONZE, [-.05, 0, 0], true); }
const hairBack = (m) => m.ball([0, .695, -.055], [.076, .05, .045], m.hair);
function beard(m, color, long = 0) { if (m.look) { color = m.hair; if (m.look === 2 && long) { for (const k of [-1, 1]) m.limb([k * .02, .645, .07], [k * .036, .6 - long * .5, .108], .023, color, .009); long = 0; } else if (m.look === 3) long *= .35; } // forked, or cut short
  m.ball([0, .662, .045], [.062, .045 + long * .3, .052], color).ball([0, .688, .083], [.034, .011, .014], color); if (long) m.limb([0, .64, .075], [0, .6 - long, .1], .034, color, .014); for (const k of [-1, 1]) m.limb([k * .07, .725, .02], [k * .055, .66, .045], .02, color, .024); }

function steppe(m, metal, plume, fur, rows = 3) { // the Mongol helmet: a pointed bowl, a laced or furred neck guard
  m.turn([[.098, .725], [.097, .755], [.076, .805], [.036, .845], [.012, .87]], metal, 1.04, [0, 0, 0], true).band(.735, .099, .01, GOLD, 1.04, true).rod([0, .86, 0], [0, .93, 0], .008, GOLD, .004, true);
  for (let i = 0; i < rows; i++) m.sheet((u, v) => { const t = PI + (u - .5) * 4.2, r = .1 + .011 * i + .014 * v; return [Math.sin(t) * r, .728 - .03 * i - .033 * v, Math.cos(t) * r]; }, 22, 2, fur || shade(metal, .85), fur ? shade(fur, .8) : GOLD, .22);
  if (plume) for (const [a, b] of [[0, .05], [.4, .07], [-.4, .07]]) m.limb([0, .925, 0], [Math.sin(a) * .05, .97, -.03], .013, plume, .017).limb([Math.sin(a) * .05, .97, -.03], [Math.sin(a) * .08, .92, -.06 - b], .017, plume, .006); }
function furhat(m, c) { m.ball([0, .765, 0], [.082, .07, .084], c).cone([0, .84, 0], .05, .07, c, [0, 0, 0], false, 14).ball([0, .875, 0], .013, RED); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2; m.ball([Math.sin(a) * .092, .738, Math.cos(a) * .095], [.027, .024, .027], i % 2 ? FUR : shade(FUR, 1.15)); } for (const k of [-1, 1]) m.limb([k * .088, .725, -.01], [k * .082, .65, -.01], .024, FUR, .016); }
// the coat closes on his right side, as Mongols wore it and Turks did not (Rubruck): never mirrored
function lapel(m, c) { m.at([0, 0, 0], [0, 0, 0], [m.flip ? -1 : 1, 1, 1], () => { m.limb([.05, .622, .05], [-.06, .53, .113], .01, c).limb([-.06, .53, .113], [-.112, .4, .062], .01, c).limb([-.05, .622, .05], [-.01, .575, .1], .01, c); }); }
// Mongol hair (Rubruck, 1253 to 1255): the crown shaved, under the hat; a tuft left to fall to the brows, and the sides plaited and looped at the ears
function plaits(m) { const c = m.look ? m.hair : '#17110d', d = shade(c, 1.7); for (const k of [-1, 1]) { const P = [[.084, .715, .05], [.092, .672, .054], [.094, .632, .05], [.104, .608, .036], [.112, .632, .02], [.108, .668, .012]].map(([x, y, z]) => [k * x, y, z]); P.slice(1).forEach((q, i) => m.limb(P[i], q, .0125, i % 2 ? d : c, .0125)); m.ball(P[3], [.016, .009, .016], RED); }
  for (const x of [-.02, 0, .02]) m.limb([x, .732, .083], [x * .8, .717, .089], .008, c, .005); }

// ---------- horses' cloth and armour ----------
// the plan of a horse's cloth: square enough at the ends to cover the hindquarters
const plan = (u, rx, rz) => { const a = u * PI * 2, s = Math.sin(a), c = Math.cos(a); return [Math.sign(s) * Math.pow(Math.abs(s), .55) * rx, -.045 + Math.sign(c) * Math.pow(Math.abs(c), .8) * rz]; };
const back = (m, c, rx, rz, y) => m.sheet((u, v) => { const e = PI / 2 * (1 - v), [x, z] = plan(u, rx * Math.cos(e), rz * Math.cos(e)); return [x, y + Math.sin(e) * .085, z]; }, 40, 6, c);
function trapper(m, c, border, neck = c) { m.sheet((u, v) => { const f = Math.sin(u * PI * 20) * .007 * v, [x, z] = plan(u, .137 + .018 * v + f, .25 + .045 * v + f); return [x, .46 - .29 * v, z]; }, 60, 5, c, border, .1); back(m, c, .137, .25, .46); m.limb([0, .45, .14], [0, .665, .285], .114, neck, .073).wrap([0, .45, .14], [0, .665, .285], .98, .072, .01, border); }
function chanfron(m, metal = PLATE) { m.limb([0, .715, .312], [0, .605, .432], .056, metal, .036).cone([0, .705, .365], .012, .06, GOLD, [1.0, 0, 0], true); for (const k of [-1, 1]) m.ball([k * .052, .672, .36], [.007, .011, .014], '#17110d'); }
function barding(m, color, lace) { for (let i = 0; i < 6; i++) m.sheet((u, v) => { const g = .0045 * i + .009 * v, [x, z] = plan(u, .137 + g, .25 + g * 1.6); return [x, .465 - .043 * i - .046 * v, z]; }, 44, 2, i % 2 ? color : shade(color, .86), lace, .16); back(m, color, .138, .25, .464); for (let i = 0; i < 6; i++) m.wrap([0, .45, .14], [0, .67, .287], i / 5, .108 - i * .007, .017, i % 2 ? color : shade(color, .85)); }
function tassel(m, p, c, n = 8, h = .1, r = .03) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; m.limb(p, [p[0] + Math.sin(a) * r, p[1] - h, p[2] + Math.cos(a) * r], .008, c, .005); } }

// ---------- the Hussites ----------
const OCH = '#b27a2c';
// the chalice, their sign: h is its height, centred
function chalice(m, h, c) { m.slab([[-.3, .5], [.3, .5], [.27, .2], [.12, .02], [.05, -.05], [.05, -.3], [.24, -.42], [.24, -.5], [-.24, -.5], [-.24, -.42], [-.05, -.3], [-.05, -.05], [-.12, .02], [-.27, .2]].map(([x, y]) => [x * h, y * h]), .007, c); }
function hood(m, c) { if (m.look === 1 || m.look === 2) { m.turn([[.18, .555], [.17, .588], [.125, .632], [.092, .655]], c, .86).limb([0, .625, -.1], [0, .57, -.15], .05, c, .02); if (m.look === 1) hair(m, m.hair); else kettle(m, true); return; } // thrown back: his hair, or an iron hat
  m.ball([0, .742, -.018], [.089, .092, .093], c).limb([0, .76, -.07], [0, .7, -.15], .048, c, .014).turn([[.18, .555], [.17, .588], [.122, .632], [.078, .665]], c, .86); }
// a crossbow, level, aimed at +z from the hand under the stock
function crossbow(m, p, rot, k) { m.at(p, rot, k, () => { m.box([0, 0, -.02], [.03, .034, .4], WOOD).box([0, .019, .02], [.012, .008, .3], '#4b2f1a'); for (const s of [-1, 1]) m.limb([0, .004, .17], [s * .1, .004, .155], .015, STEEL, .012).limb([s * .1, .004, .155], [s * .19, .004, .1], .012, STEEL, .007).rod([s * .19, .004, .1], [0, .022, -.03], .004, LINEN);
  m.ring([0, -.002, .21], .028, .006, IRON, [0, 0, 0], true).rod([0, .028, -.03], [0, .028, .2], .007, '#d8c39a').cone([0, .028, .22], .013, .05, STEEL, [PI / 2, 0, 0], true, 5); }); }

export const MORE = {
  ENG: {
    C(m) { // the king: a crown on his helmet, the quartered arms on coat and banner
      cape(m, RED, LINEN); man(m, { tunic: BLUE, trim: GOLD, sleeve: PLATE, long: true, legs: PLATE, shoe: PLATE, skirt: [.36, .23, .155], r: [.27, .5, .06], l: [-.2, .4, .13] });
      quarters(m, RED, BLUE); for (const [x, y] of [[-.06, .54], [-.035, .5], [.05, .42], [.075, .45]]) lily(m, x, y, y > .48 ? .118 : .106); for (const y of [.5, .535]) m.box([.05, y, .115], [.05, .009, .01], GOLD); for (const y of [.4, .435]) m.box([-.055, y, .1], [.05, .009, .01], GOLD);
      m.band(.365, .13, .013, GOLD, .82, true); for (const k of [-1, 1]) m.ball([k * .15, .575, 0], [.058, .042, .062], PLATE);
      bascinet(m); m.band(.762, .097, .012, GOLD, 1.06, true); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; m.cone([Math.sin(a) * .097, .795, Math.cos(a) * .103], .016, .055, GOLD, [0, 0, 0], true, 4).ball([Math.sin(a) * .1, .763, Math.cos(a) * .106], .009, i % 2 ? RED : BLUE); } beard(m, '#8a6a3c');
      sword(m, [-.2, .4, .13], [PI, 0, -.06], .37, { guard: .13 });
      m.rod([.27, 0, .06], [.27, 1.2, .06], .015, WOOD).ball([.27, 1.215, .06], .022, GOLD, true); for (const [x, y, c] of [[0, 1, BLUE], [1, 1, RED], [0, 0, RED], [1, 0, BLUE]]) { m.box([.2 - x * .13, .93 + y * .12, .06], [.13, .12, .012], c); for (const s of [-1, 1]) if (c === BLUE) { lily(m, .175 - x * .13, .945 + y * .12, .06 + s * .008, 1.3); lily(m, .225 - x * .13, .945 + y * .12, .06 + s * .008, 1.3); lily(m, .2 - x * .13, .905 + y * .12, .06 + s * .008, 1.3); } else for (const d of [-.034, 0, .034]) m.box([.2 - x * .13, .93 + y * .12 + d, .06 + s * .008], [.085, .013, .006], GOLD); }
    },
    LB(m, drawn) { // a hooded archer in a quilted jack, the bow as tall as he is
      const G = drawn ? LOW : [-.13, .575, .29], D = drawn ? WALK.hand : [.1, .625, .04]; man(m, { tunic: LINEN, trim: RED, legs: '#7c3328', sleeve: LINEN, long: true, bracer: LEATHER, l: G, r: D, skirt: [.38, .25, .15] }); quilt(m, LINEN); m.band(.375, .122, .012, LEATHER, .84);
      if (m.look === 1 || m.look === 2) { m.limb([0, .625, -.1], [0, .57, -.155], .05, RED, .02); if (m.look === 1) hair(m, m.hair); else { m.ball([0, .752, -.002], [.092, .084, .095], IRON, true).band(.724, .094, .008, shade(IRON, .75), 1.03, true); hairBack(m); } } else m.ball([0, .742, -.018], [.089, .092, .093], RED).limb([0, .76, -.07], m.look === 3 ? [.05, .6, -.14] : [0, .68, -.17], .05, RED, .013); // his hood up, or thrown back off his hair or an iron cap
      m.turn([[.19, .55], [.178, .585], [.125, .632], [.078, .665]], RED, .86).band(.551, .19, .007, shade(RED, .7), .86);
      drawn ? slack(m, G, 1.2, LONG, 1, '#a8733a', .0145) : bow(m, G, D, LONG, 1, '#a8733a', .0145); sidearm(m, drawn, { ...WALK, L: .38, guard: .1, gold: IRON }); arrows(m, [.13, .31, -.05], [.25, 0, -.25], 7, LEATHER); m.box([.0, .462, .126], [.024, .1, .014], RED, [.16, 0, 0]).box([0, .475, .128], [.078, .024, .014], RED, [.16, 0, 0]);
    },
    MA(m) { // plate and mail, a pointed visor, the cross of St George on his shield
      man(m, { tunic: RED, trim: GOLD, sleeve: PLATE, long: true, legs: PLATE, shoe: PLATE, greaves: PLATE, skirt: [.36, .245, .152], l: [-.13, .41, .18], r: [.24, .5, .1] }); m.turn([[.127, .34], [.123, .39], [.138, .46], [.155, .53], [.145, .582], [.1, .612]], RED, .8).band(.366, .13, .012, GOLD, .83, true); bascinet(m, true);
      for (const k of [-1, 1]) m.ball([k * .152, .572, 0], [.058, .044, .064], PLATE).ball([k * .157, .545, 0], [.05, .034, .057], PLATE);
      m.at([-.1, .4, .215], [0, -.15, 0], 1, () => { const H = HEATER; m.slab(H.map(([x, y]) => [x * 1.07, y * 1.05]), .008, GOLD, [0, 0, -.003]).slab(H, .008, LEATHER, [0, 0, -.008]); face(m, outline(H, .012), 'george', ['#efe6d0', RED], .135 / .215, (x, y) => [x / .135, y / .215]); });
      sword(m, [.24, .5, .1], [.3, 0, -.12], .46, { guard: .13 });
    },
    HK(m) { // a knight of the household: the horse in a long blue cloth, a lance with a pennon
      horse(m, '#6d4a33', '#2d1e14', { walk: true }); trapper(m, BLUE, GOLD); for (const k of [-1, 1]) for (const [y, z] of [[.3, .11], [.3, -.21], [.23, -.05], [.24, .18]]) m.at([k * .147, y, z], [0, k * PI / 2, 0], 1, () => lily(m, 0, 0, 0, 1.7)); chanfron(m);
      saddle(m, () => { rider(m, { tunic: RED, trim: GOLD, sleeve: PLATE, long: true, legs: PLATE, r: [.21, .22, .08], l: [-.15, .16, .15] }); seat(m, () => { m.turn([[.128, .34], [.124, .39], [.138, .46], [.155, .53], [.145, .582], [.1, .612]], RED, .82).band(.37, .13, .012, GOLD, .84, true); bascinet(m, true); for (const k of [-1, 1]) m.ball([k * .152, .572, 0], [.058, .044, .062], PLATE); });
        m.at([-.19, .13, .14], [0, -.9, 0], .72, () => { const H = HEATER; m.slab(H.map(([x, y]) => [x * 1.08, y * 1.06]), .008, GOLD, [0, 0, -.003]).slab(H, .008, LEATHER, [0, 0, -.008]); face(m, outline(H, .012), 'lilies', [BLUE, GOLD], .135 / .215, (x, y) => [x / .135, y / .215]); });
        m.at([.21, .22, .08], [.32, 0, 0], 1, () => { m.rod([0, -.26, 0], [0, .52, 0], .015, '#e2d3ab', .009).cone([0, .56, 0], .02, .09, STEEL, [0, 0, 0], true, 6).cone([0, .035, 0], .038, .05, PLATE, [PI, 0, 0], true, 12); m.slab([[0, .5], [0, .4], [-.17, .44], [-.12, .455], [-.17, .485]], .008, RED, [0, 0, -.004]); }); });
    },
    BM(m) { // a padded coat, an iron hat, the hooked bill in both hands, its edge turned to the enemy
      const A = [.05, .09, .25], B = [.235, .86, .06], R = along(A, B, .66); man(m, { tunic: '#8c3a2c', trim: LINEN, legs: '#6f6047', sleeve: '#8c3a2c', long: true, r: R, l: along(A, B, .37), skirt: [.38, .235, .155] }); quilt(m, '#8c3a2c'); m.band(.375, .124, .013, LEATHER, .84).box([0, .375, .108], [.03, .028, .01], BRONZE, [0, 0, 0], true); m.turn([[.186, .555], [.172, .588], [.12, .632], [.08, .66]], LINEN, .86).band(.556, .186, .006, shade(LINEN, .75), .86); kettle(m);
      m.rod(A, B, .016, WOOD); m.at(B, [-.22, -.85, -.2], 1, () => m.slab([[-.018, -.04], [.02, -.04], [.028, .05], [.05, .09], [.1, .1], [.125, .07], [.12, .13], [.08, .165], [.035, .17], [.014, .27], [-.004, .17], [-.022, .1], [-.075, .085], [-.022, .065]], .013, STEEL, [0, 0, -.0065], [0, 0, 0], 1, true).cyl([0, -.03, 0], .022, .022, .07, IRON, [0, 0, 0], true)); m.rod([-.135, .37, .02], [-.17, .15, -.03], .014, LEATHER).ball([-.133, .385, .022], .016, IRON, true); // the bill, and a dagger at his belt
    },
  },
  MON: {
    C(m) { // the noyan beside the horsetail standard
      cape(m, LAPIS, GOLD); man(m, { tunic: LAPIS, trim: GOLD, skin: SKIN3, legs: '#5a4632', long: true, bracer: GOLD, r: [.27, .5, .06], l: [-.21, .38, .11], skirt: [.36, .15, .175] }); lamellar(m, .35, .58, .126, .15, .82, 6, '#c9973a', '#7a2a1c', true); m.band(.37, .132, .013, RED, .84); steppe(m, GOLD, null, FUR); plaits(m); beard(m, HAIR); sword(m, [-.21, .38, .11], [PI - .5, 0, -.1], .34, { curve: .035, guard: .08 });
      for (const k of [-1, 1]) for (let i = 0; i < 3; i++) m.ball([k * (.145 + i * .013), .585 - i * .032, 0], [.05, .026, .064], i % 2 ? '#a97d2e' : '#c9973a', true);
      m.rod([.27, 0, .06], [.27, 1.14, .06], .015, '#4a2c1b').cyl([.27, 1.06, .06], .05, .062, .03, GOLD, [0, 0, 0], true, 16); for (let i = 0; i < 14; i++) { const a = i / 14 * PI * 2, s = Math.sin(a), c = Math.cos(a); m.limb([.27 + s * .05, 1.05, .06 + c * .05], [.27 + s * .075, .93, .06 + c * .075], .015, i % 2 ? '#f1ead9' : '#ddd2ba', .014).limb([.27 + s * .075, .93, .06 + c * .075], [.27 + s * .06, .79, .06 + c * .06], .014, i % 2 ? '#f1ead9' : '#ddd2ba', .005); }
      m.cone([.27, 1.2, .06], .016, .13, GOLD, [0, 0, 0], true); for (const k of [-1, 1]) m.limb([.27, 1.1, .06], [.27 + k * .05, 1.13, .06], .009, GOLD).limb([.27 + k * .05, 1.13, .06], [.27 + k * .045, 1.22, .06], .009, GOLD, .003);
    },
    KS(m) { // the khan's guard: gilded plates, a plume, a drawn sabre
      horse(m, '#33261e', '#17110d', { cloth: LAPIS, bridle: '#c9973a' }); tassel(m, [0, .52, .215], RED);
      saddle(m, () => { rider(m, { tunic: LAPIS, trim: GOLD, skin: SKIN3, legs: '#5a4632', long: true, bracer: GOLD, r: [.21, .36, .04], l: [-.16, .14, .15] }); seat(m, () => { lamellar(m, .35, .58, .126, .15, .82, 6, '#c9973a', LAPIS, true); steppe(m, GOLD, RED, null); plaits(m); beard(m, HAIR); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) m.ball([k * (.145 + i * .014), .585 - i * .033, 0], [.05, .026, .062], i % 2 ? '#a97d2e' : '#c9973a', true); });
        round(m, [-.2, .13, .14], [0, -.9, 0], .1, [LAPIS, GOLD], GOLD, GOLD, 'steppe'); sword(m, [.21, .36, .04], [.5, 0, -.35], .42, { curve: .05, guard: .07 }); });
    },
    HA(m, drawn) { // a light rider in coat and fur hat, bow drawn
      const G = drawn ? LOWR : [-.17, .27, .24], D = drawn ? RIDE.hand : [.08, .31, .02]; horse(m, '#a9794a', '#3a2718', { bridle: LEATHER, cloth: '#a8452f' });
      saddle(m, () => { rider(m, { tunic: LAPIS, trim: '#e0b95a', skin: SKIN3, legs: '#5a4632', long: true, belt: RED, l: G, r: D }); seat(m, () => { lapel(m, '#e0b95a'); m.band(.385, .118, .014, RED, .84); furhat(m, LAPIS); plaits(m); m.limb([0, .688, .085], [.035, .665, .08], .007, HAIR, .003).limb([0, .688, .085], [-.035, .665, .08], .007, HAIR, .003); });
        drawn ? slack(m, G, .9, HORN, 1, '#7a4a24', .016, '#e0b95a') : bow(m, G, D, HORN, 1, '#7a4a24', .016, '#e0b95a'); sidearm(m, drawn, { ...RIDE, axe: true }); arrows(m, [.14, .02, -.1], [-.5, 0, -.3], 7, '#7a2a1c'); });
    },
    HL(m) { // man and horse in laced plates, a long lance with a red tassel
      horse(m, '#5a4030', '#231710', { walk: true }); barding(m, '#6f7f8d', '#7a2a1c'); chanfron(m, IRON);
      saddle(m, () => { rider(m, { tunic: '#6a3a28', trim: GOLD, skin: SKIN3, legs: '#4a3826', long: true, r: [.21, .24, .08], l: [-.15, .16, .16] }); seat(m, () => { lamellar(m, .34, .58, .128, .152, .82, 6, '#7f8f9c', '#7a2a1c', true); steppe(m, IRON, null, null, 4); plaits(m); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) m.ball([k * (.147 + i * .013), .588 - i * .034, 0], [.052, .027, .066], i % 2 ? '#5f6e7a' : '#7f8f9c', true); m.ball([0, .675, .05], [.064, .034, .056], shade(IRON, .75), true); });
        m.at([.21, .24, .08], [.42, 0, 0], 1, () => { m.rod([0, -.34, 0], [0, .54, 0], .013, WOOD).cone([0, .6, 0], .024, .13, STEEL, [0, 0, 0], true, 6).limb([0, .51, 0], [.045, .5, 0], .008, STEEL, .006).limb([.045, .5, 0], [.05, .45, 0], .006, STEEL, .002); tassel(m, [0, .51, 0], RED, 9, .13, .035); }); });
    },
    LI(m) { // a levied man: plain coat, felt cap, a woven shield
      man(m, { tunic: '#6f86a8', trim: LAPIS, skin: SKIN3, legs: '#5a4632', long: true, l: [-.13, .4, .18], r: [.24, .43, .08], skirt: [.39, .17, .175] }); lapel(m, LAPIS); plaits(m); m.band(.385, .115, .015, RED, .84); const W = ['#cdbd98', '#8f7a58', '#d9ceb0', '#6b5a48'][m.look || 0]; if (m.look === 1) furhat(m, W); else { m.ball([0, .76, -.004], [.09, .068, .092], W); if (m.look !== 2) m.cone([0, .84, 0], .048, .08, W, [0, 0, 0], false, 14); else m.cyl([0, .752, 0], .098, .122, .03, LAPIS, [PI, 0, 0], false, 20).ball([0, .83, 0], .014, RED); m.band(.733, .092, .016, m.look === 3 ? shade(FUR, 1.4) : FUR, 1.03); if (m.look === 3) for (const k of [-1, 1]) m.limb([k * .09, .73, 0], [k * .084, .655, .01], .022, W, .014); } if (!m.look) m.limb([0, .688, .085], [.032, .668, .08], .006, HAIR, .003).limb([0, .688, .085], [-.032, .668, .08], .006, HAIR, .003); // felt or fur, a turned-up brim, flaps over the ears
      m.at([-.1, .4, .225], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [PI / 2, 0, 0], [.195, .02, .195]); for (let i = 0; i < 8; i++) m.ring([0, 0, .004 + (8 - i) * .0016], .036 + i * .0225, .0125, i === 7 ? LAPIS : i % 2 ? '#c79f58' : '#a98143', [0, 0, 0], false, PI * 2, 26); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; m.limb([Math.cos(a) * .05, Math.sin(a) * .05, .027], [Math.cos(a) * .17, Math.sin(a) * .17, .016], .004, RED); } m.ball([0, 0, .02], [.038, .038, .026], BRONZE, true); }); spear(m, .24, .08, 1.02); tassel(m, [.24, 1.0, .08], '#7a2a1c', 7, .07, .025);
    },
  },
  JPN: {
    C(m) { // the general in great armour, gold horns, the white streamer of his house
      man(m, { tunic: '#e9dfc6', trim: GOLD, legs: '#7a2a1c', trousers: false, shoe: FUR, long: true, bracer: LAC, greaves: LAC, r: [.27, .5, .06], l: [-.22, .36, .12], skirt: [.37, .24, .14] }); yoroi(m, VERM, '#f0e4c8'); kabuto(m, VERM, '#f0e4c8', true);
      sword(m, [-.22, .36, .12], [PI - .65, 0, -.12], .4, { curve: -.04, guard: .045, grip: LINEN, w: .016 });
      m.rod([.27, 0, .06], [.27, 1.24, .06], .014, LAC).ball([.27, 1.25, .06], .02, GOLD, true).rod([.27, 1.19, .06], [.13, 1.19, .06], .009, LAC); m.sheet((u, v) => [.262 - u * .125, 1.19 - v * .37, .05 - Math.sin(v * 5) * .02 - v * .02], 6, 12, '#f3ecda'); for (const s of [0, 1]) m.box([.2, 1.13 - s * .3, .042 - s * .022], [.126, .03, .016], VERM); for (let i = 0; i < 3; i++) { const a = i * 2.09; m.ball([.2 + Math.sin(a) * .02, 1.03 + Math.cos(a) * .02, .034], [.016, .016, .02], LAC); }
    },
    JM(m, drawn) { // the bow and horse: great armour, the long bow gripped below its middle
      const G = drawn ? LOWR : [-.17, .28, .25], D = drawn ? [.225, .22, .16] : [.08, .33, .02]; /* his hand well clear of the shoulder plate, or the plate goes with the sword */ horse(m, '#4b3225', '#17110d', { bridle: VERM, cloth: '#d9a93f' }); for (const z of [.2, -.22]) tassel(m, [0, .5, z], VERM, 10, .1, .1);
      saddle(m, () => { rider(m, { tunic: '#e9dfc6', trim: VERM, legs: '#3f3a4a', long: true, bracer: LAC, l: G, r: D }); seat(m, () => { yoroi(m, '#2f3f5e', VERM); kabuto(m, '#2f3f5e', VERM, false); for (const k of [-1, 1]) m.slab([[.004, 0], [.02, .004], [.045, .045], [.058, .11], [.036, .068], [.004, .022]].map(([x, y]) => [k * x, y]), .008, GOLD, [0, .77, .102], [-.12, 0, 0], 1, true); });
        drawn ? slack(m, G, .7, YUMI, .55, '#2a1d17', .013, VERM) : bow(m, G, D, YUMI, .55, '#2a1d17', .013, VERM); sidearm(m, drawn, { ...RIDE, hand: D, L: .44, curve: .05, guard: .06, color: LAC }); arrows(m, [.1, .1, -.13], [.2, 0, -.5], 9, LAC, '#efe6d0'); });
    },
    RT(m) { // a house warrior on foot, the long curved blade
      const A = [.12, .1, .27], B = [.28, .88, .0]; man(m, { tunic: '#37455f', trim: LINEN, legs: '#37455f', shoe: '#c9ad74', long: true, bracer: LAC, greaves: LAC, r: along(A, B, .62), l: along(A, B, .34), le: [-.115, .41, .15], skirt: [.37, .26, .14] }); yoroi(m, LAC, VERM, true); kabuto(m, LAC, VERM, false);
      m.rod(A, B, .0145, LAC); for (let i = 0; i < 7; i++) m.wrap(A, B, .5 + i * .06, .0145, .004, VERM); m.at(B, [-.25, 0, -.14], 1, () => m.cyl([0, 0, 0], .025, .025, .016, GOLD, [0, 0, 0], true).slab([[-.016, 0], [.017, 0], [.027, .12], [.052, .22], [.1, .31], [.045, .27], [.008, .2], [-.013, .1]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true));
    },
    FA(m, drawn) { // a foot archer: black cap, light armour, arrows at his hip
      const G = drawn ? LOW : [-.13, .575, .29], D = drawn ? WALK.hand : [.1, .625, .04]; man(m, { tunic: '#e4d6b4', trim: VERM, legs: '#8d4a34', wraps: '#e4d6b4', shoe: '#c9ad74', long: true, bracer: LAC, l: G, r: D, skirt: [.37, .27, .14] }); lamellar(m, .365, .555, .125, .145, .82, 4, LAC, VERM); skirts(m, .366, .1, LAC, VERM, 6); for (const k of [-1, 1]) m.limb([k * .078, .612, -.04], [k * .082, .545, .115], .013, VERM, .011); eboshi(m);
      drawn ? slack(m, G, 1.1, YUMI, .55, '#2a1d17', .013, VERM) : bow(m, G, D, YUMI, .55, '#2a1d17', .013, VERM); sidearm(m, drawn, { ...WALK, L: .33, curve: .03, guard: .055, color: LAC }); m.at([.12, .38, -.1], [.15, .5, -.3], 1, () => { m.box([0, -.02, 0], [.1, .07, .055], LAC).box([0, .02, 0], [.106, .012, .06], GOLD, [0, 0, 0], true); for (let i = 0; i < 6; i++) { const x = (i - 2.5) * .017; m.rod([x, 0, 0], [x * 1.5, .2, 0], .0045, '#d8c39a').box([x * 1.5, .19, 0], [.004, .055, .024], '#efe6d0').box([x * 1.5, .2, 0], [.005, .012, .025], LAC); } });
    },
    GN(m) { // a follower behind his standing shield
      man(m, { tunic: '#a7663f', trim: LAC, legs: '#a7663f', wraps: '#d9c9a2', shoe: '#c9ad74', r: [.24, .46, .06], l: [-.15, .4, .09], skirt: [.38, .26, .15] }); m.band(.38, .115, .016, LINEN, .84); lamellar(m, .4, .54, .124, .142, .8, 3, LAC, '#d9a93f'); eboshi(m);
      m.at([-.07, .02, .24], [-.09, -.12, 0], 1, () => { m.box([0, .28, 0], [.27, .56, .02], '#c79a55'); face(m, new THREE.PlaneGeometry(.27, .56), 'tate', ['#c79a55', LAC, '#efe6d0'], .27 / .56, (x, y) => [x / .135, y / .28], [0, .28, .0115]); m.rod([0, .42, -.01], [0, .02, -.14], .012, '#7a5730'); });
      m.rod([.24, .02, .06], [.24, .92, .06], .012, WOOD).slab([[-.013, 0], [.013, 0], [.016, .08], [0, .17], [-.012, .1]], .011, STEEL, [.24, .92, .055], [0, 0, 0], 1, true).cyl([.24, .915, .06], .018, .018, .03, LAC, [0, 0, 0], true);
    },
  },
  VIK: {
    C(m) { // the jarl under the raven banner
      cape(m, GREEN, GOLD); for (let i = 0; i < 13; i++) { const a = PI + (i - 6) * .36; m.ball([Math.sin(a) * .135, .605 - Math.abs(i - 6) * .003, Math.cos(a) * .1], [.036, .03, .034], i % 2 ? FUR : shade(FUR, 1.2)); } man(m, { tunic: '#8f3a2a', trim: GOLD, legs: '#4a4a3a', wraps: '#b59d6c', long: true, r: [.27, .5, .06], l: [-.2, .4, .13], skirt: [.32, .19, .16] }); mail(m, [[.148, .26], [.138, .32], [.122, .37], [.127, .43], [.145, .49], [.156, .54], [.146, .582], [.1, .614]], .78, [.372, .124]);
      helm(m, IRON); for (const k of [-1, 1]) m.ring([k * .037, .708, .088], .024, .0065, GOLD, [0, k * .35, 0]); beard(m, '#b06a30', .06); locks(m, '#b06a30'); sword(m, [-.2, .4, .13], [PI, 0, -.06], .37, { lobes: true });
      m.rod([.27, 0, .06], [.27, 1.24, .06], .015, WOOD).cone([.27, 1.29, .06], .022, .11, STEEL, [0, 0, 0], true, 6); m.slab([[0, 1.2], [0, .92], [-.12, .935], [-.22, .99], [-.27, 1.08], [-.25, 1.19]], .012, '#efe4c8', [.262, 0, .054]); for (let i = 0; i < 9; i++) { const P = [[-.02, .92], [-.07, .926], [-.12, .935], [-.17, .96], [-.22, .99], [-.245, 1.035], [-.268, 1.08], [-.262, 1.135], [-.25, 1.18]][i]; m.limb([.262 + P[0], P[1], .06], [.262 + P[0] * 1.12, P[1] - .03, .06], .008, RED, .004); }
      for (const z of [.05, .07]) m.slab([[-.05, 1.09], [-.075, 1.11], [-.1, 1.1], [-.13, 1.13], [-.2, 1.16], [-.165, 1.1], [-.215, 1.05], [-.155, 1.055], [-.12, 1.02], [-.11, .99], [-.095, 1.03], [-.07, 1.07]], .003, '#1b1714', [.262, 0, z - .0015]);
    },
    VH(m) { // the jarl's household: mail to the thigh, the long axe
      const A = [-.09, .22, .2], B = [.31, .98, .0]; man(m, { tunic: '#8f3a2a', trim: LINEN, legs: '#4d5544', wraps: '#b59d6c', long: true, l: along(A, B, .2), r: along(A, B, .54), skirt: [.32, .195, .165] }); mail(m, [[.155, .245], [.142, .31], [.122, .37], [.127, .43], [.145, .49], [.156, .54], [.146, .582], [.1, .614]], .78, [.372, .124]); m.band(.612, .062, .017, GREEN, .9); helm(m); beard(m, '#8a5a2c', .05); locks(m, '#8a5a2c');
      m.rod(A, along(A, B, 1.04), .0165, WOOD); m.at(along(A, B, .95), [-.2, .55, -.47], 1, () => m.slab([[-.02, .03], [-.02, -.03], [.045, -.035], [.1, -.13], [.145, -.09], [.165, -.01], [.155, .07], [.125, .125], [.05, .035]], .014, STEEL, [0, 0, -.007], [0, 0, 0], 1, true).slab([[.125, -.112], [.145, -.09], [.165, -.01], [.155, .07], [.125, .125], [.138, .06], [.147, -.01], [.13, -.08]], .016, '#e9edf0', [0, 0, -.008], [0, 0, 0], 1, true).box([-.02, 0, 0], [.05, .055, .034], IRON, [0, 0, 0], true)); m.rod([-.12, .4, .06], [-.17, .24, -.04], .016, LEATHER).rod([-.12, .4, .06], [-.105, .44, .085], .012, '#d8c39a');
    },
    VC(m) { // a champion in a wolf's skin, sword up
      const F = '#7d7468', F2 = '#9a9184'; man(m, { tunic: SKIN, torso: SKIN, trousers: true, legs: '#4d5544', wraps: FUR, r: [.23, .64, .06], l: [-.24, .44, .14] }); m.band(.372, .117, .02, LEATHER, .84).ball([0, .372, .106], [.026, .022, .01], GOLD, true); for (let i = 0; i < 9; i++) { const a = i / 9 * PI * 2; m.limb([Math.sin(a) * .105, .36, Math.cos(a) * .09], [Math.sin(a) * .13, .27, Math.cos(a) * .115], .036, i % 2 ? F : F2, .02); }
      m.sheet((u, v) => { const a = u * 2 - 1; return [a * (.125 + .045 * v), .625 - a * a * .03 - v * (.36 - Math.abs(Math.sin(a * 7)) * .035), -.06 - .085 * (1 - Math.exp(-18 * v)) - .02 * v + a * a * .08 + Math.sin(a * 11) * .01 * v]; }, 26, 7, F); for (let i = 0; i < 11; i++) { const a = PI + (i - 5) * .4; m.ball([Math.sin(a) * .13, .6, Math.cos(a) * .095], [.04, .034, .037], i % 2 ? F : F2); } // the hide
      m.ball([0, .765, -.012], [.095, .078, .098], F).limb([0, .795, .03], [0, .775, .12], .05, F, .028).ball([0, .778, .146], [.013, .011, .01], '#1b1714'); for (const k of [-1, 1]) m.cone([k * .055, .85, -.01], .027, .07, F2, [-.15, 0, -k * .2]).ball([k * .034, .81, .075], [.008, .005, .006], '#1b1714').cone([k * .018, .748, .128], .006, .024, '#efe6d0', [PI, 0, 0], false, 5).limb([k * .105, .59, .055], [k * .07, .47, .115], .026, F2, .017); beard(m, '#b06a30', .07);
      sword(m, [.23, .64, .06], [.15, 0, -.3], .45, { lobes: true, w: .025 }); sword(m, [-.24, .44, .14], [.9, 0, .25], .25, { guard: .035, w: .018 }); m.wrap([.138, .555, 0], [.23, .6, .03], .55, .05, .009, GOLD, true);
    },
    VA(m, drawn) { // a bowman in a wool tunic and cap
      const G = drawn ? LOW : [-.13, .575, .29], D = drawn ? WALK.hand : [.1, .625, .04]; man(m, { tunic: '#6f8f6a', trim: '#d9b45a', legs: '#6a5a44', wraps: '#c4b186', long: true, bracer: LEATHER, l: G, r: D, skirt: [.38, .22, .17] }); m.band(.385, .115, .014, LEATHER, .84).turn([[.165, .56], [.145, .592], [.1, .632], [.075, .652]], '#8a4a30', .8); beard(m, '#c79a4a'); if (m.look === 3) hair(m, m.hair, .04); else { const K = ['#8a4a30', '#55603f', '#7d6a4c'][m.look || 0]; m.ball([0, .757, -.008], [.091, .072, .094], K).cone([0, .835, -.02], .05, .07, K, [-.35, 0, 0], false, 14).band(.735, .092, .012, FUR, 1.03); }
      const B = LONG.map(([z, y]) => [z * .85, y * .84]); drawn ? slack(m, G, 1.2, B, 1, '#6b4326', .0145) : bow(m, G, D, B, 1, '#6b4326', .0145); sidearm(m, drawn, { ...WALK, axe: true }); arrows(m, [.1, .47, -.13], [.1, 0, -.45], 7, LEATHER, '#e8dcc0'); strap(m);
    },
    VB(m) { // a free farmer: the painted round shield, a spear
      man(m, { tunic: '#9a7a4a', trim: '#8f3a2a', legs: '#4d5544', wraps: '#c4b186', long: true, l: [-.13, .4, .18], r: [.24, .43, .08], skirt: [.38, .21, .17] }); m.band(.385, .115, .014, LEATHER, .84).turn([[.16, .565], [.135, .6], [.09, .64]], GREEN, .8); beard(m, '#c79a4a', .02); helm(m, IRON, true, true);
      round(m, [-.1, .4, .225], [0, -.15, 0], .205, [RED, '#d9a93f'], LEATHER); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; m.ball([-.1 + Math.cos(a) * .185 * .99, .4 + Math.sin(a) * .185, .238 + Math.cos(a) * .028], .007, BRONZE, true); } spear(m, .24, .08, 1.04);
    },
  },
  HUS: {
    C(m) { // the captain: one eye bandaged, a fur-collared coat, a mace, the black banner with the red chalice
      cape(m, '#4a3a2a', FUR); man(m, { tunic: OCH, trim: '#5a3a18', legs: '#4a4038', sleeve: OCH, long: true, shoe: '#3a2718', skirt: [.38, .24, .165], l: [-.24, .45, .16], r: [.27, .5, .06] }); quilt(m, OCH);
      m.band(.38, .128, .014, LEATHER, .84).ball([0, .38, .118], [.022, .018, .01], GOLD, true); for (let i = 0; i < 13; i++) { const a = i / 13 * PI * 2; m.ball([Math.sin(a) * .115, .615, Math.cos(a) * .088], [.04, .028, .036], i % 2 ? FUR : shade(FUR, 1.15)); }
      m.ball([0, .755, -.006], [.088, .066, .09], '#5a2a20').band(.742, .09, .02, FUR, 1.03); m.at([0, .722, .004], [.12, 0, .32], 1, () => m.band(0, .083, .011, '#1d1712', 1.02)); m.ball([.03, .713, .078], [.022, .016, .01], '#1d1712');
      for (const k of [-1, 1]) m.limb([k * .006, .69, .086], [k * .045, .672, .075], .011, '#7a6a58', .007).limb([k * .045, .672, .075], [k * .056, .64, .07], .007, '#7a6a58', .004);
      m.rod([-.24, .32, .13], [-.25, .72, .22], .013, WOOD).ball([-.252, .75, .227], .036, IRON, true); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; m.at([-.252, .75, .227], [.22, a, 0], 1, () => m.box([0, 0, .036], [.01, .07, .036], STEEL, [0, 0, 0], true)); }
      m.rod([.27, 0, .06], [.27, 1.2, .06], .015, WOOD).cone([.27, 1.24, .06], .022, .09, STEEL, [0, 0, 0], true, 6).slab([[0, .27], [-.33, .27], [-.25, .135], [-.33, 0], [0, 0]], .012, '#1f1a17', [.265, .9, .054]);
      for (const z of [-1, 1]) m.at([.15, 1.03, .06 + z * .008], [0, z < 0 ? PI : 0, 0], 1, () => chalice(m, .2, '#c5331f'));
    },
    WW(m) { // the war wagon, broadside on: high planked boards with loopholes, two men over the top, a chain at each end
      const P = '#8a6238', P2 = '#765230', D = '#2a1c10'; m.box([0, .17, 0], [.72, .04, .3], P2);
      for (const z of [-1, 1]) m.at([0, .17, z * .165], [z * .13, 0, 0], 1, () => { for (let i = 0; i < 4; i++) m.box([0, .035 + i * .07, 0], [.76 - (i % 2) * .008, .066, .024], i % 2 ? P : P2); for (const x of [-.36, -.12, .12, .36]) m.box([x, .14, z * .016], [.032, .3, .02], shade(P2, .8)); for (const x of [-.24, .24]) for (const y of [.03, .24]) m.ball([x, y, z * .014], .009, IRON, true);
        if (z > 0) for (const x of [-.24, 0, .24]) m.box([x, .15, .013], [.06, .062, .006], D); });
      for (const x of [-.35, .35]) { for (let i = 0; i < 3; i++) m.box([x, .21 + i * .075, 0], [.022, .07, .33], i % 2 ? P : P2); }
      m.box([0, .09, .175], [.4, .1, .016], shade(P2, .85)); // the board that hangs under the bed
      for (const x of [-.25, .25]) m.at([0, 0, 0], [0, 0, 0], 1, () => { const id = x < 0 ? 'w0' : 'w1'; m.as(id, [x, .125, 0], () => { m.rod([x, .125, -.2], [x, .125, .2], .016, D); for (const z of [-1, 1]) { m.ring([x, .125, z * .205], .108, .017, shade(WOOD, .8), [0, 0, 0], false).ring([x, .125, z * .205], .122, .006, IRON, [0, 0, 0], true).ball([x, .125, z * .215], [.026, .026, .022], IRON, true); for (let i = 0; i < 4; i++) { const a = i * PI / 4 + .3, c = Math.cos(a) * .1, s = Math.sin(a) * .1; m.rod([x - c, .125 - s, z * .205], [x + c, .125 + s, z * .205], .009, P); } } }); m.joints[id].x = new THREE.Vector3(0, 0, 1).transformDirection(m.stack.at(-1)).toArray(); });
      for (const k of [-1, 1]) for (let i = 0; i < 4; i++) m.at([k * (.375 + i * .03), .2 - i * .022, .06], [0, i % 2 ? PI / 2 : 0, k * -.6], 1, () => m.ring([0, 0, 0], .017, .006, IRON, [0, 0, 0], true, PI * 2, 10));
      m.at([-.17, .13, -.01], [0, .1, 0], .72, () => { man(m, { tunic: OCH, trim: '#5a3a18', long: true, l: [-.07, .555, .25], r: [.09, .54, .1] }); quilt(m, OCH); kettle(m); m.rod([.06, .575, -.04], [-.03, .59, .2], .017, WOOD).rod([-.02, .592, .17], [-.09, .61, .42], .024, IRON, .024, true).ball([-.09, .61, .42], .026, D); });
      m.at([.17, .13, -.01], [0, -.1, 0], .72, () => { man(m, { tunic: '#6f5a44', trim: LINEN, long: true, l: [-.05, .55, .24], r: [.09, .55, .06] }); hood(m, '#8c3324'); crossbow(m, [.02, .585, .16], [0, -.12, 0], .8); });
    },
    FL(m) { // a farmer in a quilted jack, the threshing flail upright in both hands, its head hanging by a chain and studded with nails
      const A = [.03, .385, .185], B = [.1, .585, .135]; man(m, { tunic: '#b98d4a', trim: '#5a3a18', legs: '#5f4a36', wraps: '#cbb88e', long: true, l: A, r: B, skirt: [.38, .22, .155] }); quilt(m, '#b98d4a'); m.band(.378, .124, .012, LEATHER, .84); if (m.look === 1) { m.ball([0, .762, 0], [.082, .066, .084], '#cfae62').cyl([0, .742, 0], .085, .17, .026, '#cfae62', [0, 0, 0], false, 22).band(.758, .085, .009, '#8a3a24', 1.02); hairBack(m); } else if (m.look === 2) hood2(m, '#5f6b45'); else kettle(m); beard(m, '#6a4a2c'); // a straw hat, a hood, or iron
      const top = along(A, B, 2.75), end = [top[0] + .03, top[1] - .3, top[2] + .01]; m.rod(along(A, B, -.5), top, .016, WOOD).ball(top, .021, IRON, true); m.wrap(A, top, .94, .018, .007, IRON, true);
      m.as('fl', top, () => { for (let i = 0; i < 3; i++) m.at(along(top, end, .04 + i * .065), [0, i % 2 ? PI / 2 : 0, 0], 1, () => m.ring([0, 0, 0], .016, .0055, IRON, [0, 0, 0], true, PI * 2, 10)); // the head swings from the chain: its own joint in rig.js
        const h0 = along(top, end, .24); m.limb(h0, end, .03, '#6b4326', .037); for (const t of [.12, .9]) m.wrap(h0, end, t, .034, .008, IRON, true);
        for (let i = 0; i < 12; i++) { const a = i * 2.4, c = along(h0, end, .22 + (i % 4) * .19); m.ball([c[0] + Math.cos(a) * .038, c[1], c[2] + Math.sin(a) * .038], .0105, STEEL, true); } }, 'ra');
      m.at([.125, .36, -.02], [.2, 0, -.15], 1, () => m.box([0, -.07, 0], [.026, .15, .012], LEATHER)); // a knife at his belt
    },
    XB(m) { // a crossbowman behind a standing pavise painted with the chalice
      m.at([.05, 0, -.07], [0, 0, 0], 1, () => { man(m, { tunic: '#7a3a26', trim: OCH, legs: '#4a4038', sleeve: '#7a3a26', long: true, l: [-.05, .6, .26], r: [.1, .6, .07], skirt: [.38, .24, .15] }); quilt(m, '#7a3a26'); m.band(.375, .124, .012, LEATHER, .84); hood(m, OCH); crossbow(m, [.025, .64, .18], [0, -.1, 0], 1); arrows(m, [.16, .3, -.06], [.2, 0, -.2], 6, LEATHER, '#e8dcc0'); });
      m.at([-.07, .015, .245], [-.1, -.08, 0], 1, () => { const W = .145, H = .5, f = (o, z) => (u, v) => { const x = (u * 2 - 1), rib = Math.exp(-x * x * 26) * .032; return [x * (W + o), -o + v * (H + o * 2), z - x * x * .03 + rib]; }; m.sheet(f(.012, -.008), 20, 3, '#33230f'); face(m, sheetGeo(f(0, 0), m.light ? 12 : 20, 4), 'chalice', [OCH, '#8f1f16', '#3a2718'], W / (H / 2), (x, y) => [x / W, y / (H / 2) - 1]); for (const x of [-1, 1]) m.limb([x * .15, 0, -.035], [x * .15, .5, -.035], .011, '#4a3018').ball([0, 0, 0], .001, OCH); m.limb([-.15, .5, -.035], [.15, .5, -.035], .011, '#4a3018'); if (m.plain) m.at([0, .27, .034], [0, 0, 0], 1, () => chalice(m, .23, '#8f1f16')); m.rod([0, .36, -.03], [0, .0, -.17], .012, WOOD); });
    },
    HH(m) { // light horse: a kettle hat, a padded coat, a lance with a black pennon
      horse(m, '#8f8a80', '#4b4640', { walk: true, cloth: '#3a2f28', bridle: LEATHER });
      saddle(m, () => { rider(m, { tunic: OCH, trim: '#5a3a18', long: true, legs: '#5f4a36', r: [.21, .22, .08], l: [-.15, .16, .15] }); seat(m, () => { quilt(m, OCH, .96); kettle(m); beard(m, '#4a3422'); });
        m.at([-.19, .14, .15], [0, -.9, 0], .74, () => { const S = PAVISE; m.slab(S.map(([x, y]) => [x * 1.08, y * 1.06]), .01, '#4a3018', [0, 0, -.006]); face(m, outline(S, .012), 'chalice2', ['#1f1a17', '#c5331f', OCH], .13 / .19, (x, y) => [x / .13, y / .19]); if (m.plain) m.at([0, .01, .013], [0, 0, 0], 1, () => chalice(m, .19, '#c5331f')); });
        m.at([.21, .22, .08], [.3, 0, 0], 1, () => { m.rod([0, -.26, 0], [0, .54, 0], .014, WOOD, .01).cone([0, .58, 0], .021, .09, STEEL, [0, 0, 0], true, 6).slab([[0, .52], [0, .4], [-.18, .46]], .008, '#1f1a17', [0, 0, -.004]); }); });
    },
  },
};
const hood2 = (m, c) => m.ball([0, .742, -.018], [.089, .092, .093], c).limb([0, .76, -.07], [0, .7, -.15], .048, c, .014).turn([[.18, .555], [.17, .588], [.122, .632], [.078, .665]], c, .86);
// hair below the rim of a helmet
function locks(m, c) { if (m.look) c = m.hair; m.limb([0, .7, -.06], [0, .61, -.11], .068, c, .04); for (const k of [-1, 1]) m.limb([k * .075, .7, -.02], [k * .08, .6, .03], .02, c, .01); }
export { sidearm, slack, WALK, LOW, along, seat, saddle, bow, arrows, lamellar, tassel };

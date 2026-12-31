// What every figure is made from: men, riders, horses, armour and arms. One large figure to a token, wide in the shoulder and big in the shield so the shape reads at the
// size of a phone square. Feet stand at y = 0 (the top of the base); a man is about 0.8 tall.
import { THREE, MAIL, skinned } from './kit.js'; import { FACE } from './looks.js'; import { face, onDisc } from './shields.js';
export const STEEL = '#b9c0c4', IRON = '#7f878c', BRONZE = '#c08a45', GOLD = '#dba93c', WOOD = '#7a5230', SKIN = '#d39b72', SKIN2 = '#8a5a3c', HAIR = '#3a2718';
export const RED = '#a8291d', LINEN = '#ece0c4', TEAL = '#1f7a75', LEATHER = '#6b4326', OCHRE = '#c4702f';

export const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
skinned(SKIN, SKIN2, '#c48f62', '#b97f56', '#b97a50'); // these, and the Mongols', the Assyrians' and the slingers'
// A head at p. The eyes are narrow and sit in the shadow of the brow, as on a carved figure.
// For the carved boards the face is cut bolder: without paint, only depth can draw it. m.faces says where the faces are.
export function head(m, p, k, skin) {
  if (m.carving) { m.at(p, [0, 0, 0], k, () => { (m.faces ||= []).push(new THREE.Vector3(0, -.012, .1).applyMatrix4(m.stack.at(-1)).toArray());
    m.ball([0, 0, 0], [.077, .088, .08], skin).ball([0, -.042, .018], [.056, .05, .058], skin).ball([0, -.071, .056], [.024, .02, .022], skin);
    for (const q of [-1, 1]) m.limb([q * .008, .026, .084], [q * .05, .024, .066], .0125, skin, .01).ball([q * .029, .001, .073], [.0145, .0085, .0115], skin).ball([q * .041, -.026, .062], [.02, .016, .017], skin).ball([q * .078, -.006, -.002], [.012, .022, .016], skin);
    m.limb([0, .012, .084], [0, -.018, .104], .0095, skin, .0145).ball([0, -.0225, .097], [.021, .0085, .012], skin).limb([-.018, -.0435, .076], [.018, -.0435, .076], .0068, skin).limb([-.013, -.0565, .075], [.013, -.0565, .075], .0072, skin); }); return; }
  const D = shade(skin, .62), S = shade(skin, .86), F = FACE[m.look || 0], n = F.nose;
  m.at(p, [0, 0, 0], F.s.map((v) => v * k), () => {
    m.ball([0, 0, 0], [.076, .088, .08], skin).ball([0, -.042, .016], [.054, .048, .056], skin).ball([0, .02, .062], [.05, .011, .02], S);
    m.limb([0, .008, .076], [0, -.018, .086 + .004 * n], .0085, S, .0125 * (.6 + .4 * n)).ball([0, -.044, .0695], [.018, .0035, .005], D);
    if (m.look !== undefined) for (const q of [-1, 1]) m.limb([q * .012, .0195, .0815], [q * .046, .0215 - (F.old ? .003 : 0), .067], .0044, m.hair, .0032); // brows
    if (F.old) for (const q of [-1, 1]) m.limb([q * .024, -.02, .072], [q * .034, -.045, .06], .0042, D, .003); // the lines beside his mouth
    if (m.look === 2) for (const q of [-1, 1]) m.ball([q * .046, -.014, .052], [.017, .01, .014], S); // cheekbones
    for (const q of [-1, 1]) m.ball([q * .028, .003, .0715], [.014, .0052, .006], '#4a3022').ball([q * .076, -.006, -.002], [.011, .021, .015], S);
  });
}
// What grows on a chin, for a man whose kind is drawn without: close-cropped, full, a moustache, or a moustache and a tuft.
export function whiskers(m, how, c) {
  if (how === 'short' || how === 'full') { const f = how === 'full' ? 1 : 0; m.ball([0, .664 - f * .008, .042 + f * .004], [.058 + f * .006, .038 + f * .012, .046 + f * .007], c); for (const k of [-1, 1]) m.limb([k * .071, .715, .018], [k * .054, .668, .045], .014 + f * .006, c, .017 + f * .006); }
  if (how) for (const k of [-1, 1]) m.limb([0, .6885, .087], [k * .031, how === 'tash' ? .671 : .68, .078], .0085, c, .0045);
  if (how === 'goat') m.limb([0, .662, .072], [0, .628, .078], .015, c, .006);
}
// A head of hair, cut to the ears. long: to the collar.
export function hair(m, c, long = 0) { m.ball([0, .748, -.014], [.086, .076, .086], c).ball([0, .7, -.05], [.08, .05 + long * .4, .05], c); for (const k of [-1, 1]) m.limb([k * .076, .735, .012], [k * .078, .69 - long, 0], .019, c, .014); for (let i = -2; i <= 2; i++) m.limb([i * .021, .805 - Math.abs(i) * .006, .035], [i * .026, .762, .076], .017, c, .008); }
// Two bars crossed over a helmet, against a blow from above.
export const bars = (m, c, r = .1, y = .745) => { for (const a of [0, Math.PI / 2]) m.at([0, y, 0], [0, a, 0], [1, .93, 1], () => m.ring([0, 0, 0], r, .0065, c, [0, 0, 0], true, Math.PI, 16)); };

// An arm: bare to the shoulder under a loose short sleeve with a border, or sleeved to the wrist.
export function arm(m, S, H, out, k, o, skin) { const id = S[0] < 0 ? 'la' : 'ra'; m.hand(id, H); m.as(id, S, () => armShapes(m, S, H, out, k, o, skin)); }
function armShapes(m, S, H, out, k, o, skin) {
  const E = S[0] < 0 && o.le || [(S[0] + H[0]) / 2 + out, (S[1] + H[1]) / 2 - .035 * k, (S[2] + H[2]) / 2 - .03 * k], c = o.sleeve || o.tunic, at = (t) => S.map((v, i) => v + (E[i] - v) * t);
  m.limb(S, E, .043 * k, skin, .036 * k).limb(E, H, .036 * k, skin, .026 * k).ball(H, [.03 * k, .036 * k, .034 * k], skin);
  if (c === skin) { m.ball(S, [.054 * k, .052 * k, .052 * k], skin); return; }
  m.ball(S, [.057 * k, .053 * k, .055 * k], c).rod(S, at(.72), .051 * k, c, .057 * k).wrap(S, E, .72, .054 * k, .0065 * k, o.trim || shade(c, .72));
  if (o.long) m.ball(E, .041 * k, c).rod(E, E.map((v, i) => v + (H[i] - v) * .86), .041 * k, c, .035 * k).rod(at(.6), E, .046 * k, c, .041 * k).wrap(E, H, .86, .035 * k, .006 * k, o.trim || shade(c, .72));
  if (o.bracer) m.rod(E.map((v, i) => v + (H[i] - v) * .3), E.map((v, i) => v + (H[i] - v) * .85), .039 * k, o.bracer, .033 * k);
}
// the straps that hang from a cuirass, each with a tip
export function straps(m, y, R, n, len, colors, tip, z = .84, wide = .05) { m.as('body', null, () => strapsShapes(m, y, R, n, len, colors, tip, z, wide)); }
function strapsShapes(m, y, R, n, len, colors, tip, z, wide) {
  for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2; m.at([Math.sin(a) * R, y, Math.cos(a) * R * z], [0, a, 0], 1, () => m.at([0, 0, 0], [-.3, 0, 0], 1, () => { m.box([0, -len / 2, .004], [wide, len, .012], colors[i % colors.length]); if (tip) m.box([0, -len + .008, .002], [wide * .9, .016, .014], tip, [0, 0, 0], true); })); } }
// A standing man. o: tunic, trim, skin, legs (bare or cloth), torso, hands {l, r} as points, skirt [top, hem]
export function man(m, o) { m.as('body', null, () => manShapes(m, o)); }
function manShapes(m, o) {
  const skin = o.skin || SKIN, t = o.tunic, L = o.l || [-.2, .4, .16], R = o.r || [.24, .42, .1], top = o.torso || t, sh = o.shoe || LEATHER;
  for (const [k, z, f] of [[-1, .02, .055], [1, -.01, -.05]]) { // legs: hip, knee, calf, ankle, and a shaped foot
    const hip = [k * .06, .31, 0], knee = [k * .083, .178, z + .022], calf = [k * .09, .13, (z + f) / 2 - .002], ankle = [k * .098, .055, f], c = o.legs || skin;
    const w = o.wraps || c, id = k < 0 ? 'l' : 'r'; m.as(id + 'u', hip, () => m.limb(hip, knee, .058, c, .042)); m.as(id + 'l', knee, () => { m.limb(knee, calf, .041, w, .042).limb(calf, ankle, .042, w, .026);
    m.limb([ankle[0], .03, f - .014], [ankle[0] + k * .01, .024, f + .064], .029, sh, .024).box([ankle[0] + k * .005, .006, f + .026], [.055, .012, .125], shade(sh, .55), [0, k * .1, 0]);
    if (o.wraps) for (const [a, b, R, d] of [[knee, calf, .041, 0], [calf, ankle, .041, .013]]) for (const q of [.1, .5, .9]) m.wrap(a, b, q, R - d * q, .0042, shade(o.wraps, .72));
    else if (o.legs) m.wrap(calf, ankle, .85, .03, .006, shade(sh, .8)).rod([ankle[0], .03, f], [ankle[0], .085, f], .036, sh, .037);
    else for (const q of [.25, .6, .92]) m.wrap(calf, ankle, q, .042 - q * .013, .0055, sh); // bootlaces
    if (o.greaves) m.limb([knee[0], knee[1] - .01, knee[2] + .012], [ankle[0], .075, f + .008], .041, o.greaves, .03).ball([knee[0], knee[1], knee[2] + .03], [.026, .03, .016], o.greaves, true); }, id + 'u'); }
  if (o.trousers) m.ball([0, .325, 0], [.115, .075, .095], o.legs); else m.skirt((o.skirt || [])[0] || .39, (o.skirt || [])[1] || .215, .108, (o.skirt || [])[2] || .17, t, o.trim || shade(t, .72));
  m.turn([[.106, .345], [.112, .40], [.132, .47], [.15, .53], [.142, .575], [.1, .608], [.045, .622]], top, .74);
  arm(m, [-.138, .555, 0], L, -.045, 1, o, skin); arm(m, [.138, .555, 0], R, .045, 1, o, skin);
  m.limb([0, .6, 0], [0, .66, .004], .042, skin, .038); head(m, [0, .71, .01], 1, skin); if (m.grown) whiskers(m, m.grown, m.hair);
}
// a cloak hung from the shoulders, falling in folds, pinned with a brooch
export function cape(m, color, border, k = 1, y = .605) { m.as('body', null, () => capeShapes(m, color, border, k, y)); }
function capeShapes(m, color, border, k, y) {
  m.at([0, y, 0], [0, 0, 0], k, () => { m.sheet((u, v0) => { const v = Math.pow(v0, 1.7), a = u * 2 - 1, w = .135 + .085 * v, e = 1 - Math.exp(-18 * v); return [a * w, .026 - a * a * .03 - v * (.51 - a * a * .03), -.052 - .102 * e - .02 * v + a * a * (.085 - .03 * v) + Math.sin(a * 13 + .6) * .016 * e * (.35 + v)]; }, 34, 12, color, border, .035);
    m.limb([-.13, -.01, .02], [-.05, .004, .062], .02, color, .016).limb([.13, -.01, .02], [.05, .004, .062], .02, color, .016).limb([-.05, .004, .062], [.05, .004, .062], .017, color).ball([.075, .006, .066], [.02, .02, .012], GOLD, true); });
}
// a strap over the left shoulder to the right hip
export const strap = (m) => m.at([.004, .496, 0], [0, 0, -.8], [1, 1, .72], () => m.ring([0, 0, 0], .163, .0095, LEATHER, [Math.PI / 2, 0, 0], false));
// a mail shirt: close rows of rings, a doubled piece over the shoulders, a belt. y0 is the hem
export function mail(m, prof, z, belt) { m.as('body', null, () => mailShapes(m, prof, z, belt)); }
function mailShapes(m, prof, z, belt) {
  const pts = new THREE.SplineCurve(prof.map(([x, y]) => new THREE.Vector2(x, y))).getSpacedPoints(44).map((p, i) => new THREE.Vector2(p.x + (i % 2 ? .005 : -.003), p.y));
  m.add(new THREE.LatheGeometry(pts, 20), MAIL, [0, 0, 0], [0, 0, 0], [1, 1, z], true).band(prof[0][1], prof[0][0], .006, shade(IRON, .75), z, true); if (belt) m.band(belt[0], belt[1] + .008, .012, LEATHER, z).ball([0, belt[0], (belt[1] + .014) * z], [.02, .018, .008], BRONZE, true);
}
export function spear(m, x, z, h, color = STEEL) { m.rod([x, .02, z], [x, h, z], .013, WOOD); m.cone([x, h + .055, z], .028, .12, color, [0, 0, 0], true, 6); }
export function oval(m, w, h, color, edge, p, rot, boss = STEEL, design = 'wreath', ...cols) {
  m.at(p, rot, 1, () => { m.add(discGeo(), edge, [0, 0, 0], [Math.PI / 2, 0, 0], [w, .022, h]); m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [w * .95, .022, h * .97]); face(m, discGeo(), design, [color, ...(cols.length ? cols : [edge])], w / h, onDisc, [0, 0, .008], [Math.PI / 2, 0, 0], [w * .92, .022, h * .94]);
    m.ball([0, 0, .025], [.048, .048, .032], boss, true); });
}
export const discGeo = () => new THREE.CylinderGeometry(1, 1, 1, 30);
// the Roman helmet: bowl, brow guard, ribbed neck guard, shaped cheek plates, a bristle crest in its holder
// A helmet's bowl, open below its rim, and the cropped hair under it. A whole ball reaches down past the brim and hides the eyes: Rome's and the samurai's did.
export const bowl = (m, y, r, metal) => m.add(new THREE.SphereGeometry(1, m.light || m.coarse ? 10 : 20, m.light || m.coarse ? 4 : 8, 0, Math.PI * 2, 0, 1.68), metal, [0, y, 0], [0, 0, 0], r, true).ball([0, .714, -.016], [.0795, .068, .0765], m.hair || HAIR);
export function galea(m, crest, metal = IRON) { m.as('body', null, () => galeaShapes(m, crest, metal)); }
function galeaShapes(m, crest, metal) {
  if (m.look === 1 && metal === IRON) metal = '#b98a4a'; // a bronze one: both were worn side by side
  if (m.look === 2) for (const k of [-1, 1]) for (const y of [0, .014]) m.limb([k * .016, .772 + y, .092], [k * .062, .784 + y, .072], .005, BRONZE, .003); // brows beaten into the bowl
  if (m.look === 3) bars(m, metal, .098);
  const D = shade(metal, .8);
  bowl(m, .745, [.095, .087, .1], metal).band(.738, .097, .006, BRONZE, 1.03, true).ring([0, .752, .012], .094, .011, BRONZE, [Math.PI / 2 - .12, 0, 0], true, Math.PI);
  m.sheet((u, v) => { const a = Math.PI + (u - .5) * 2.5, r = .092 + .05 * v; return [Math.sin(a) * r, .722 - .028 * v - .006 * Math.sin(v * 9), Math.cos(a) * r * 1.02]; }, 16, 4, D, BRONZE, .14);
  for (const k of [-1, 1]) m.at([k * .078, .69, .03], [0, k * 1.22, 0], 1, () => m.slab([[-.03, .035], [.03, .035], [.036, 0], [.018, -.012], [.024, -.045], [.004, -.058], [-.022, -.03]], .008, metal, [0, 0, 0], [0, 0, 0], 1, true).ball([0, -.004, .01], [.007, .007, .004], BRONZE, true));
  if (crest) { m.at([0, .748, 0], [0, 0, 0], 1, () => { for (let i = 0; i < 26; i++) { const a = -1.25 + i * .108; m.box([0, Math.cos(a) * .128, -Math.sin(a) * .128], [.026, .07 + (i % 2) * .006, .0135], i % 2 ? crest : shade(crest, .82), [-a, 0, 0]); } }).at([0, .748, 0], [0, Math.PI / 2, 0], 1, () => m.ring([0, 0, 0], .096, .009, BRONZE, [0, 0, .25], true, 2.7)); }
}
// the stiff linen corselet of the Greek kind: a wrapped body, shoulder flaps tied down in front, two rows of straps
export function corselet(m, edge, metal) { m.as('body', null, () => corseletShapes(m, edge, metal)); }
function corseletShapes(m, edge, metal) {
  m.turn([[.124, .35], [.12, .39], [.13, .45], [.147, .51], [.152, .555], [.13, .597], [.09, .614]], LINEN, .79).band(.352, .124, .009, edge, .8).band(.452, .132, .007, edge, .79).band(.4, .122, .013, edge, .8).ball([0, .4, .108], [.02, .017, .008], metal, true);
  for (const k of [-1, 1]) { m.limb([k * .088, .602, -.06], [k * .09, .606, .035], .025, LINEN, .024).limb([k * .09, .606, .035], [k * .066, .54, .106], .024, LINEN, .02); for (const e of [-1, 1]) m.limb([k * .09 + e * .017, .62, .045], [k * .066 + e * .014, .549, .121], .0045, edge); m.limb([k * .064, .535, .122], [k * .015, .468, .112], .0045, edge); }
  straps(m, .35, .126, 15, .075, [LINEN], null, .84, .047); straps(m, .342, .121, 15, .115, [LINEN, shade(LINEN, .88)], edge === TEAL ? null : metal, .84, .047);
}
// A horse, about 0.5 at the shoulder. The rider sits at y 0.5.
export function horse(m, coat, mane, o = {}) { m.as('body', null, () => horseShapes(m, coat, mane, o)); }
function horseShapes(m, coat, mane, o) {
  m.ball([0, .4, -.03], [.115, .115, .22], coat, false, 2).ball([0, .42, -.18], [.112, .115, .1], coat, false, 2).ball([0, .42, .13], [.1, .115, .1], coat, false, 2);
  for (const [x, z, f, u] of [[-.07, .15, o.walk ? .2 : .22, o.walk ? .05 : .17], [.07, .15, .08, 0], [-.07, -.2, -.26, 0], [.07, -.2, -.14, 0]]) {
    const i = (z > 0 ? 0 : 2) + (x > 0 ? 1 : 0), knee = [x, .2 + u, f + (u ? .07 : 0)], foot = [x, .03 + u, f + (u ? .0 : (z > 0 ? .02 : -.03))];
    m.as('h' + i, [x * .95, .38, z], () => m.limb([x * .95, .38, z], knee, .066, coat, .036)); m.as('k' + i, knee, () => m.limb(knee, foot, .036, coat, .025).cyl([foot[0], foot[1] - .005, foot[2]], .026, .036, .05, '#2b2019'), 'h' + i); }
  m.limb([0, .44, .14], [0, .69, .3], .102, coat, .06).limb([0, .7, .29], [0, .58, .43], .062, coat, .038);
  for (const k of [-1, 1]) m.cone([k * .032, .775, .28], .02, .07, coat, [-.1, 0, -k * .15]);
  for (const k of [-1, 1]) m.at([k * .049, .668, .345], [0, k * 1.15, 0], 1, () => m.ball([0, 0, .001], [.0105, .006, .005], '#1c120b').ball([0, .0065, 0], [.017, .005, .006], shade(coat, .8)));
  for (let i = 0; i < 6; i++) m.box([0, .52 + i * .047, .135 + i * .027], [.026, .075, .06], mane, [-.5, 0, 0]);
  m.limb([0, .47, -.26], [0, .4, -.36], .036, mane, .032).limb([0, .4, -.36], [0, .17, -.37], .035, mane, .014);
  if (o.cloth) { m.add(new THREE.SphereGeometry(1, 12, 5, 0, 6.3, 0, 1.75), o.cloth, [0, .405, -.03], [0, 0, 0], [.128, .125, .13]); }
  if (o.bridle) m.ring([0, .625, .395], .047, .008, o.bridle, [.9, 0, 0], false).rod([.045, .62, .38], [.05, .56, .07], .006, o.bridle).rod([-.045, .62, .38], [-.05, .56, .07], .006, o.bridle);
  if (o.rope) m.ring([0, .56, .22], .09, .014, o.rope, [1.05, 0, 0], false);
}
export function rider(m, o) { m.as('body', null, () => riderShapes(m, o)); }
function riderShapes(m, o) { // seated at the origin of the saddle
  const t = o.tunic, skin = o.skin || SKIN, L = o.l || [-.17, .13, .13], R = o.r || [.22, .2, .06], c = o.legs || skin;
  for (const k of [-1, 1]) { const knee = [k * .142, -.075, .1], ankle = [k * .138, -.235, .035]; m.limb([k * .055, .03, 0], knee, .055, c, .041).limb(knee, ankle, .04, c, .026).limb([ankle[0], -.262, .025], [ankle[0], -.262, .085], .026, LEATHER, .021); for (const q of [.55, .8, .98]) m.wrap(knee, ankle, q, .041 - q * .013, .005, LEATHER);
    m.rod([k * .06, .035, .005], [k * .122, -.045, .078], .066, t, .064).wrap([k * .055, .03, 0], knee, .78, .062, .0065, o.trim || shade(t, .72)); }
  m.turn([[.13, -.01], [.122, .04], [.098, .09]], t, .85); m.turn([[.092, .06], [.1, .11], [.122, .18], [.13, .22], [.118, .258], [.08, .284], [.038, .294]], o.torso || t, .74); if (!o.torso && o.belt !== null) m.band(.075, .1, .01, o.belt || LEATHER, .82);
  arm(m, [-.12, .238, 0], L, -.04, .88, o, skin); arm(m, [.12, .238, 0], R, .04, .88, o, skin);
  m.limb([0, .28, 0], [0, .335, .004], .037, skin, .033); head(m, [0, .385, .01], .88, skin);
}


// The troops. One large figure to a token, wide in the shoulder and big in the shield so the shape reads at the
// size of a phone square. Feet stand at y = 0 (the top of the base); a man is about 0.8 tall.
import { Model } from './kit.js';
const STEEL = '#b9c0c4', IRON = '#7f878c', BRONZE = '#c08a45', GOLD = '#dba93c', WOOD = '#7a5230', SKIN = '#d39b72', SKIN2 = '#8a5a3c', HAIR = '#3a2718';
const RED = '#a8291d', LINEN = '#ece0c4', TEAL = '#1f7a75', LEATHER = '#6b4326', OCHRE = '#c4702f';

const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
// A head at p. The eyes are narrow and sit in the shadow of the brow, as on a carved figure.
function head(m, p, k, skin) {
  const D = shade(skin, .62), S = shade(skin, .86);
  m.at(p, [0, 0, 0], k, () => {
    m.ball([0, 0, 0], [.076, .088, .08], skin).ball([0, -.042, .016], [.054, .048, .056], skin).ball([0, .02, .062], [.05, .011, .02], S);
    m.limb([0, .008, .076], [0, -.018, .09], .0085, S, .0125).ball([0, -.044, .0695], [.018, .0035, .005], D);
    for (const q of [-1, 1]) m.ball([q * .028, .003, .0715], [.014, .0052, .006], '#4a3022').ball([q * .076, -.006, -.002], [.011, .021, .015], S);
  });
}
// An arm: bare to the shoulder under a loose short sleeve with a border, or sleeved to the wrist.
function arm(m, S, H, out, k, o, skin) {
  const E = [(S[0] + H[0]) / 2 + out, (S[1] + H[1]) / 2 - .035 * k, (S[2] + H[2]) / 2 - .03 * k], c = o.sleeve || o.tunic, at = (t) => S.map((v, i) => v + (E[i] - v) * t);
  m.limb(S, E, .043 * k, skin, .036 * k).limb(E, H, .036 * k, skin, .026 * k).ball(H, [.03 * k, .036 * k, .034 * k], skin);
  if (c === skin) { m.ball(S, [.054 * k, .052 * k, .052 * k], skin); return; }
  m.ball(S, [.057 * k, .053 * k, .055 * k], c).rod(S, at(.72), .051 * k, c, .057 * k).wrap(S, E, .72, .054 * k, .0065 * k, o.trim || shade(c, .72));
  if (o.long) m.limb(E, H, .041 * k, c, .034 * k).rod(at(.6), E, .046 * k, c, .041 * k).wrap(E, H, .86, .035 * k, .006 * k, o.trim || shade(c, .72));
  if (o.bracer) m.rod(E.map((v, i) => v + (H[i] - v) * .3), E.map((v, i) => v + (H[i] - v) * .85), .039 * k, o.bracer, .033 * k);
}
// the straps that hang from a cuirass, each with a tip
function straps(m, y, R, n, len, colors, tip, z = .84, wide = .05) {
  for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2; m.at([Math.sin(a) * R, y, Math.cos(a) * R * z], [0, a, 0], 1, () => m.at([0, 0, 0], [-.3, 0, 0], 1, () => { m.box([0, -len / 2, .004], [wide, len, .012], colors[i % colors.length]); if (tip) m.box([0, -len + .008, .002], [wide * .9, .016, .014], tip, [0, 0, 0], true); })); } }
// A standing man. o: tunic, trim, skin, legs (bare or cloth), torso, hands {l, r} as points, skirt [top, hem]
function man(m, o) {
  const skin = o.skin || SKIN, t = o.tunic, L = o.l || [-.2, .4, .16], R = o.r || [.24, .42, .1], top = o.torso || t, sh = o.shoe || LEATHER;
  for (const [k, z, f] of [[-1, .02, .055], [1, -.01, -.05]]) { // legs: hip, knee, calf, ankle, and a shaped foot
    const hip = [k * .06, .31, 0], knee = [k * .083, .178, z + .022], calf = [k * .09, .13, (z + f) / 2 - .002], ankle = [k * .098, .055, f], c = o.legs || skin;
    m.limb(hip, knee, .058, c, .042).limb(knee, calf, .041, c, .042).limb(calf, ankle, .042, c, .026);
    m.limb([ankle[0], .03, f - .014], [ankle[0] + k * .01, .024, f + .064], .029, sh, .024).box([ankle[0] + k * .005, .006, f + .026], [.055, .012, .125], shade(sh, .55), [0, k * .1, 0]);
    if (o.legs) m.wrap(calf, ankle, .85, .03, .006, shade(sh, .8)).rod([ankle[0], .03, f], [ankle[0], .085, f], .036, sh, .037);
    else for (const q of [.25, .6, .92]) m.wrap(calf, ankle, q, .042 - q * .013, .0055, sh); // bootlaces
    if (o.greaves) m.limb([knee[0], knee[1] - .01, knee[2] + .012], [ankle[0], .075, f + .008], .041, o.greaves, .03).ball([knee[0], knee[1], knee[2] + .03], [.026, .03, .016], o.greaves, true); }
  if (o.trousers) m.ball([0, .325, 0], [.115, .075, .095], o.legs); else m.skirt((o.skirt || [])[0] || .39, (o.skirt || [])[1] || .215, .108, (o.skirt || [])[2] || .17, t, o.trim || shade(t, .72));
  m.turn([[.106, .345], [.112, .40], [.132, .47], [.15, .53], [.142, .575], [.1, .608], [.045, .622]], top, .74);
  arm(m, [-.138, .555, 0], L, -.045, 1, o, skin); arm(m, [.138, .555, 0], R, .045, 1, o, skin);
  m.limb([0, .6, 0], [0, .66, .004], .042, skin, .038); head(m, [0, .71, .01], 1, skin);
}
// a cloak hung from the shoulders, falling in folds, pinned with a brooch
function cape(m, color, border, k = 1, y = .605) {
  m.at([0, y, 0], [0, 0, 0], k, () => { m.sheet((u, v0) => { const v = Math.pow(v0, 1.7), a = u * 2 - 1, w = .135 + .085 * v, e = 1 - Math.exp(-18 * v); return [a * w, .026 - a * a * .03 - v * (.51 - a * a * .03), -.052 - .102 * e - .02 * v + a * a * (.085 - .03 * v) + Math.sin(a * 13 + .6) * .016 * e * (.35 + v)]; }, 34, 12, color, border, .035);
    m.limb([-.13, -.01, .02], [-.05, .004, .062], .02, color, .016).limb([.13, -.01, .02], [.05, .004, .062], .02, color, .016).limb([-.05, .004, .062], [.05, .004, .062], .017, color).ball([.075, .006, .066], [.02, .02, .012], GOLD, true); });
}
// a strap over the left shoulder to the right hip
const strap = (m) => m.at([.004, .496, 0], [0, 0, -.8], [1, 1, .72], () => m.ring([0, 0, 0], .163, .0095, LEATHER, [Math.PI / 2, 0, 0], false));
// a mail shirt: close rows of rings, a doubled piece over the shoulders, a belt. y0 is the hem
function mail(m, prof, z, belt) {
  const pts = new THREE.SplineCurve(prof.map(([x, y]) => new THREE.Vector2(x, y))).getSpacedPoints(44).map((p, i) => new THREE.Vector2(p.x + (i % 2 ? .005 : -.003), p.y));
  m.add(new THREE.LatheGeometry(pts, 20), IRON, [0, 0, 0], [0, 0, 0], [1, 1, z], true).band(prof[0][1], prof[0][0], .006, shade(IRON, .75), z, true); if (belt) m.band(belt[0], belt[1] + .008, .012, LEATHER, z).ball([0, belt[0], (belt[1] + .014) * z], [.02, .018, .008], BRONZE, true);
}
function spear(m, x, z, h, color = STEEL) { m.rod([x, .02, z], [x, h, z], .013, WOOD); m.cone([x, h + .055, z], .028, .12, color, [0, 0, 0], true, 6); }
function oval(m, w, h, color, edge, p, rot, boss = STEEL) {
  m.at(p, rot, 1, () => { m.add(discGeo(), edge, [0, 0, 0], [Math.PI / 2, 0, 0], [w, .022, h]); m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [w * .95, .022, h * .97]); m.add(discGeo(), color, [0, 0, .008], [Math.PI / 2, 0, 0], [w * .88, .022, h * .9]);
    m.ball([0, 0, .025], [.048, .048, .032], boss, true); });
}
import { THREE } from './kit.js';
const discGeo = () => new THREE.CylinderGeometry(1, 1, 1, 20);
// the Roman helmet: bowl, brow guard, ribbed neck guard, shaped cheek plates, a bristle crest in its holder
function galea(m, crest, metal = IRON) {
  const D = shade(metal, .8);
  m.ball([0, .745, 0], [.095, .087, .1], metal, true).band(.738, .097, .006, BRONZE, 1.03, true).ring([0, .752, .012], .094, .011, BRONZE, [Math.PI / 2 - .12, 0, 0], true, Math.PI);
  m.sheet((u, v) => { const a = Math.PI + (u - .5) * 2.5, r = .092 + .05 * v; return [Math.sin(a) * r, .722 - .028 * v - .006 * Math.sin(v * 9), Math.cos(a) * r * 1.02]; }, 16, 4, D, BRONZE, .14);
  for (const k of [-1, 1]) m.at([k * .078, .69, .03], [0, k * 1.22, 0], 1, () => m.slab([[-.03, .035], [.03, .035], [.036, 0], [.018, -.012], [.024, -.045], [.004, -.058], [-.022, -.03]], .008, metal, [0, 0, 0], [0, 0, 0], 1, true).ball([0, -.004, .01], [.007, .007, .004], BRONZE, true));
  if (crest) { m.at([0, .748, 0], [0, 0, 0], 1, () => { for (let i = 0; i < 26; i++) { const a = -1.25 + i * .108; m.box([0, Math.cos(a) * .128, -Math.sin(a) * .128], [.026, .07 + (i % 2) * .006, .0135], i % 2 ? crest : shade(crest, .82), [-a, 0, 0]); } }).at([0, .748, 0], [0, Math.PI / 2, 0], 1, () => m.ring([0, 0, 0], .096, .009, BRONZE, [0, 0, .25], true, 2.7)); }
}
// the stiff linen corselet of the Greek kind: a wrapped body, shoulder flaps tied down in front, two rows of straps
function corselet(m, edge, metal) {
  m.turn([[.124, .35], [.12, .39], [.13, .45], [.147, .51], [.152, .555], [.13, .597], [.09, .614]], LINEN, .79).band(.352, .124, .009, edge, .8).band(.452, .132, .007, edge, .79).band(.4, .122, .013, edge, .8).ball([0, .4, .108], [.02, .017, .008], metal, true);
  for (const k of [-1, 1]) { m.limb([k * .088, .602, -.06], [k * .09, .606, .035], .025, LINEN, .024).limb([k * .09, .606, .035], [k * .066, .54, .106], .024, LINEN, .02); for (const e of [-1, 1]) m.limb([k * .09 + e * .017, .62, .045], [k * .066 + e * .014, .549, .121], .0045, edge); m.limb([k * .064, .535, .122], [k * .015, .468, .112], .0045, edge); }
  straps(m, .35, .126, 15, .075, [LINEN], null, .84, .047); straps(m, .342, .121, 15, .115, [LINEN, shade(LINEN, .88)], edge === TEAL ? null : metal, .84, .047);
}
// A horse, about 0.5 at the shoulder. The rider sits at y 0.5.
function horse(m, coat, mane, o = {}) {
  m.ball([0, .4, -.03], [.115, .115, .22], coat, false, 2).ball([0, .42, -.18], [.112, .115, .1], coat, false, 2).ball([0, .42, .13], [.1, .115, .1], coat, false, 2);
  for (const [x, z, f, u] of [[-.07, .15, .22, .17], [.07, .15, .08, 0], [-.07, -.2, -.26, 0], [.07, -.2, -.14, 0]]) {
    const knee = [x, .2 + u, f + (u ? .07 : 0)], foot = [x, .03 + u, f + (u ? .0 : (z > 0 ? .02 : -.03))];
    m.limb([x * .95, .38, z], knee, .066, coat, .036).limb(knee, foot, .036, coat, .025); m.cyl([foot[0], foot[1] - .005, foot[2]], .026, .036, .05, '#2b2019'); }
  m.limb([0, .44, .14], [0, .69, .3], .102, coat, .06).limb([0, .7, .29], [0, .58, .43], .062, coat, .038);
  for (const k of [-1, 1]) m.cone([k * .032, .775, .28], .02, .07, coat, [-.1, 0, -k * .15]).ball([k * .046, .665, .35], .011, '#160f0a');
  for (let i = 0; i < 6; i++) m.box([0, .52 + i * .047, .135 + i * .027], [.026, .075, .06], mane, [-.5, 0, 0]);
  m.limb([0, .47, -.26], [0, .4, -.36], .036, mane, .032).limb([0, .4, -.36], [0, .17, -.37], .035, mane, .014);
  if (o.cloth) { m.add(new THREE.SphereGeometry(1, 12, 5, 0, 6.3, 0, 1.75), o.cloth, [0, .405, -.03], [0, 0, 0], [.128, .125, .13]); }
  if (o.bridle) m.ring([0, .625, .395], .047, .008, o.bridle, [.9, 0, 0], false).rod([.045, .62, .38], [.05, .56, .07], .006, o.bridle).rod([-.045, .62, .38], [-.05, .56, .07], .006, o.bridle);
  if (o.rope) m.ring([0, .56, .22], .09, .014, o.rope, [1.05, 0, 0], false);
}
function rider(m, o) { // seated at the origin of the saddle
  const t = o.tunic, skin = o.skin || SKIN, L = o.l || [-.17, .13, .13], R = o.r || [.22, .2, .06], c = o.legs || skin;
  for (const k of [-1, 1]) { const knee = [k * .142, -.075, .1], ankle = [k * .138, -.235, .035]; m.limb([k * .055, .03, 0], knee, .055, c, .041).limb(knee, ankle, .04, c, .026).limb([ankle[0], -.262, .025], [ankle[0], -.262, .085], .026, LEATHER, .021); for (const q of [.55, .8, .98]) m.wrap(knee, ankle, q, .041 - q * .013, .005, LEATHER);
    m.rod([k * .06, .035, .005], [k * .122, -.045, .078], .066, t, .064).wrap([k * .055, .03, 0], knee, .78, .062, .0065, o.trim || shade(t, .72)); }
  m.turn([[.13, -.01], [.122, .04], [.098, .09]], t, .85); m.turn([[.092, .06], [.1, .11], [.122, .18], [.13, .22], [.118, .258], [.08, .284], [.038, .294]], o.torso || t, .74); if (!o.torso) m.band(.075, .1, .01, o.belt || LEATHER, .82);
  arm(m, [-.12, .238, 0], L, -.04, .88, o, skin); arm(m, [.12, .238, 0], R, .04, .88, o, skin);
  m.limb([0, .28, 0], [0, .335, .004], .037, skin, .033); head(m, [0, .385, .01], .88, skin);
}

export const TROOPS = {
  ROM: {
    C(m) { // the general, crested, in a bronze cuirass and red cloak, beside the eagle
      cape(m, RED, GOLD); man(m, { tunic: LINEN, trim: RED, r: [.27, .5, .06], l: [-.23, .36, .1], shoe: RED, greaves: BRONZE, skirt: [.36, .19, .142] });
      m.turn([[.124, .345], [.12, .38], [.127, .43], [.143, .485], [.154, .53], [.147, .578], [.105, .612]], BRONZE, .8, [0, 0, 0], true).band(.35, .124, .009, GOLD, .8, true).band(.61, .092, .008, GOLD, .8, true);
      for (const k of [-1, 1]) m.limb([k * .088, .607, -.05], [k * .092, .598, .062], .02, BRONZE, .017); // shoulder pieces
      m.band(.452, .137, .013, RED, .8).band(.436, .134, .009, shade(RED, .8), .8).ball([0, .447, .112], [.024, .02, .014], RED).slab([[-.012, 0], [.004, 0], [-.012, -.09], [-.034, -.085]], .008, RED, [0, .445, .112]).slab([[.012, 0], [-.004, 0], [.02, -.075], [.038, -.066]], .008, RED, [0, .445, .112]); // the sash and its knot
      m.cyl([0, .53, .119], .026, .028, .012, GOLD, [Math.PI / 2 - .1, 0, 0], true, 16).ball([0, .53, .126], [.013, .013, .006], BRONZE, true);
      straps(m, .348, .126, 14, .085, [LINEN], GOLD, .84, .046); straps(m, .34, .122, 14, .125, [RED, shade(RED, .85)], GOLD, .84, .046);
      galea(m, RED, GOLD); m.rod([-.23, .36, .1], [-.3, .08, -.02], .018, WOOD).ball([-.23, .38, .1], .025, GOLD, true);
      m.rod([.27, 0, .06], [.27, 1.06, .06], .016, WOOD).box([.27, 1.07, .06], [.13, .03, .045], GOLD, [0, 0, 0], true).cyl([.27, .93, .06], .05, .05, .02, GOLD, [Math.PI / 2, 0, 0], true).cyl([.27, .82, .06], .042, .042, .02, GOLD, [Math.PI / 2, 0, 0], true);
      m.ball([.27, 1.15, .06], [.038, .065, .036], GOLD, true).ball([.27, 1.235, .08], .029, GOLD, true).cone([.27, 1.23, .12], .012, .04, GOLD, [Math.PI / 2, 0, 0], true);
      for (const k of [-1, 1]) m.slab([[0, 0], [.06, .1], [.17, .17], [.16, .1], [.145, .06], [.12, .03], [.09, -.01], [.05, -.03]].map(([x, y]) => [k * x, y]), .018, GOLD, [.27 + k * .02, 1.14, .05], [0, 0, 0], 1, true);
    },
    LGx(m) { TROOPS.ROM.LG(m, true); }, // the pilum thrown, his sword drawn
    LG(m, thrown) { // the curved shield up, the pilum ready
      man(m, { tunic: RED, skirt: [.37, .205], l: [-.1, .4, .2], r: thrown ? [.25, .42, .12] : [.25, .48, -.02] });
      for (let i = 0; i < 7; i++) m.at([0, .372 + i * .031, 0], [0, 0, 0], [1, 1, .79], () => m.cyl([0, 0, 0], .119 + i * .0065, .127 + i * .0065, .027, i % 2 ? STEEL : shade(STEEL, .93), [0, 0, 0], true, 24)); // hoops, with a shadow between
      for (const z of [-1, 1]) for (let i = 0; i < 6; i++) m.box([0, .386 + i * .031, z * (.101 + i * .0052)], [.03, .011, .008], GOLD, [0, 0, 0], true); // brass fittings
      for (const k of [-1, 1]) { for (let i = 0; i < 4; i++) m.ball([k * (.105 + i * .024), .601 - i * .017 - (i > 2 ? .012 : 0), 0], [.042, .03, .078 - i * .005], i % 2 ? shade(STEEL, .9) : STEEL, true); m.box([k * .07, .597, .072], [.022, .035, .009], GOLD, [-.5, 0, 0], true); }
      m.band(.612, .062, .018, shade(RED, .8), .9).band(.362, .124, .012, LEATHER, .82); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; m.box([Math.sin(a) * .133, .362, Math.cos(a) * .111], [.02, .02, .008], GOLD, [0, a, 0], true); }
      for (const k of [-1, 0, 1]) m.box([k * .026, .3, .124], [.017, .1, .008], LEATHER, [-.22, 0, 0]).ball([k * .026, .255, .137], [.009, .009, .005], GOLD, true); // the studded apron
      m.rod([.135, .37, -.04], [.15, .17, -.075], .018, RED, .015).ball([.15, .165, -.076], .018, GOLD, true).rod([.134, .38, -.038], [.13, .43, -.03], .011, LINEN).ball([.129, .44, -.028], .017, WOOD); // the sheathed sword
      galea(m, null);
      m.at([-.075, .36, .06], [0, -.12, 0], 1, () => { // the scutum
        const arc = 1.75, shell = (r, c, h, y = 0) => m.add(new THREE.CylinderGeometry(r, r, h, 12, 1, true, -arc / 2, arc), c, [0, y, 0]);
        shell(.205, GOLD, .56); shell(.212, RED, .52); shell(.2, LEATHER, .55);
        m.ball([0, 0, .215], [.05, .05, .035], GOLD, true);
        for (const s of [-1, 1]) { m.box([0, s * .145, .217], [.018, .16, .012], GOLD); for (const k of [-1, 1]) m.box([k * .075, s * .13, .2], [.085, .018, .014], GOLD, [0, k * .38, s * k * .6]).box([k * .09, s * .175, .194], [.06, .015, .014], GOLD, [0, k * .45, s * k * .6]); } });
      if (thrown) { m.at([.25, .42, .12], [.75, 0, 0], 1, () => { m.slab([[-.02, .03], [.02, .03], [.022, .2], [0, .27], [-.022, .2]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true).ball([0, .03, 0], [.036, .014, .022], GOLD, true).rod([0, -.04, 0], [0, .03, 0], .014, LINEN).ball([0, -.055, 0], .021, WOOD); }); return; }
      m.rod([.25, .1, -.1], [.25, .74, .04], .017, WOOD).ball([.25, .74, .04], .028, WOOD).rod([.25, .74, .04], [.25, 1.0, .097], .008, IRON, .006, true).cone([.25, 1.02, .102], .017, .06, STEEL, [.22, 0, 0], true, 5);
    },
    AX(m) { // mail shirt, flat oval shield, spear
      man(m, { tunic: '#6d7d53', trim: '#d9c79a', legs: '#8d6b45', skirt: [.32, .2], l: [-.13, .4, .17], r: [.24, .43, .08] });
      mail(m, [[.15, .265], [.138, .32], [.122, .37], [.127, .43], [.145, .49], [.156, .54], [.146, .582], [.1, .614]], .78, [.372, .124]); m.band(.612, .06, .017, OCHRE, .9);
      for (const k of [-1, 1]) m.limb([k * .1, .608, -.03], [k * .085, .555, .098], .022, shade(IRON, .9), .018).at([k * .078, .69, .03], [0, k * 1.22, 0], 1, () => m.slab([[-.028, .035], [.028, .035], [.03, -.01], [.012, -.05], [-.02, -.03]], .008, BRONZE, [0, 0, 0], [0, 0, 0], 1, true));
      m.ball([0, .745, 0], [.092, .085, .096], BRONZE, true).band(.735, .094, .009, GOLD, 1.04, true).ball([0, .835, 0], .02, BRONZE, true);
      oval(m, .165, .255, '#2f6f86', GOLD, [-.1, .38, .22], [0, -.15, 0], BRONZE); m.box([-.103, .38, .238], [.014, .43, .01], GOLD, [0, -.15, 0]);
      spear(m, .24, .08, .98);
    },
    EQ(m) { // auxiliary horse, spear raised, red plume
      horse(m, '#8a5a36', '#2d1e14', { cloth: RED, bridle: LEATHER });
      m.at([0, .51, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: RED, trim: GOLD, legs: '#8d6b45', r: [.21, .33, .02] }); mail(m, [[.128, .005], [.105, .075], [.124, .15], [.138, .21], [.124, .258], [.084, .288]], .8, [.072, .107]);
        m.at([0, -.335, 0], [0, 0, 0], 1, () => galea(m, RED)); oval(m, .1, .17, '#c79a3a', LINEN, [-.215, .1, .08], [0, -1.1, 0]);
        m.at([.21, .33, .02], [1.05, 0, 0], 1, () => { m.rod([0, -.36, 0], [0, .42, 0], .012, WOOD); m.cone([0, .47, 0], .026, .11, STEEL, [0, 0, 0], true, 6); }); });
    },
    SC(m) { // the scorpion on its stand, one man bent to the winch
      for (const [x, z] of [[-.17, .2], [.17, .2], [0, -.1]]) m.rod([0, .36, .06], [x, 0, z], .022, WOOD); m.rod([0, .1, .05], [0, .42, .06], .028, WOOD);
      m.at([0, .46, .06], [-.1, 0, 0], 1, () => {
        m.box([0, 0, -.06], [.07, .06, .56], WOOD).box([0, .034, -.02], [.024, .014, .52], '#4b2f1a').box([0, .075, .16], [.32, .03, .06], WOOD).box([0, -.075, .16], [.32, .03, .06], WOOD);
        for (const k of [-1, 1]) { m.cyl([k * .115, 0, .16], .036, .036, .15, '#d9c79a', [0, 0, 0], false, 10); for (const y of [-.088, .088]) m.cyl([k * .115, y, .16], .045, .045, .024, BRONZE, [0, 0, 0], true); m.box([k * .158, 0, .16], [.016, .17, .07], BRONZE, [0, 0, 0], true);
          m.rod([k * .115, 0, .16], [k * .32, 0, .04], .019, WOOD, .011).rod([k * .32, 0, .04], [0, .035, -.2], .005, LINEN); }
        m.rod([0, .05, -.2], [0, .05, .3], .01, LINEN).cone([0, .05, .34], .022, .09, STEEL, [Math.PI / 2, 0, 0], true, 5).rod([-.09, 0, -.31], [.09, 0, -.31], .016, IRON, .016, true); });
      m.at([.03, 0, -.23], [.16, 0, 0], .82, () => { man(m, { tunic: RED, trim: LINEN, l: [-.12, .5, .16], r: [.13, .5, .16] }); m.band(.385, .11, .012, LEATHER, .82); strap(m); galea(m, null, BRONZE); });
    },
  },
  CAR: {
    C(m) { // the general, one hand to his sword, beside the crescent and disc
      const P = '#5e2350'; cape(m, P, GOLD); man(m, { tunic: TEAL, trim: GOLD, torso: LINEN, skin: '#b97a50', bracer: GOLD, greaves: BRONZE, skirt: [.36, .19, .142], l: [-.21, .33, .08], r: [.27, .5, .06] });
      corselet(m, P, GOLD); m.cyl([0, .53, .122], .03, .032, .012, GOLD, [Math.PI / 2 - .1, 0, 0], true, 16).ball([0, .53, .13], [.014, .014, .006], TEAL);
      m.ball([0, .65, .055], [.06, .06, .05], HAIR); m.ball([0, .75, 0], [.093, .085, .097], GOLD, true, 2).cone([0, .855, -.01], .05, .12, GOLD, [-.25, 0, 0], true).ring([0, .735, 0], .094, .012, BRONZE, [Math.PI / 2, 0, 0]);
      m.rod([-.21, .34, .1], [-.27, .1, -.12], .019, '#5e2350').ball([-.205, .37, .11], .024, GOLD, true);
      m.rod([.27, 0, .06], [.27, 1.02, .06], .016, WOOD).cyl([.27, 1.06, .06], .085, .085, .024, GOLD, [Math.PI / 2, 0, 0], true, 20).ball([.27, 1.06, .078], .026, LINEN).ring([.27, 1.2, .06], .11, .02, '#f4ead0', [0, 0, Math.PI], false, Math.PI, 14);
      for (const k of [-1, 1]) m.slab([[0, 0], [.13, .02], [.11, -.17], [.07, -.13], [.03, -.19]].map(([x, y]) => [k * x, y]), .012, TEAL, [.27 + k * .01, .94, .055], [0, k * .3, 0]);
    },
    EL(m) { // an African elephant, head up, trunk curled, the mahout on its neck
      const G = '#8d8c88', G2 = '#777672';
      m.ball([0, .47, -.08], [.215, .215, .27], G, false, 2).ball([0, .45, .1], [.185, .2, .16], G, false, 2);
      for (const [x, z, f] of [[-.12, .12, .16], [.12, .1, .06], [-.12, -.22, -.24], [.12, -.22, -.18]]) { m.limb([x, .42, z], [x, .2, f], .1, G, .074).rod([x, .2, f], [x, .0, f + .01], .074, G, .078, false, 14); for (const k of [-1, 0, 1]) m.ball([x + k * .035, .02, f + .068], .016, LINEN); }
      m.limb([0, .52, .06], [0, .66, .2], .16, G, .12).ball([0, .68, .24], [.14, .15, .14], G, false, 2).ball([0, .76, .2], [.1, .08, .09], G, false, 2);
      const trunk = [[0, .62, .36], [0, .47, .43], [0, .33, .44], [0, .24, .5], [0, .27, .57], [0, .35, .585]]; trunk.slice(1).forEach((p, i) => m.limb(trunk[i], p, .062 - i * .008, i % 2 ? G2 : G, .054 - i * .008));
      for (const k of [-1, 1]) { m.at([k * .11, .73, .2], [0, k * -.55, 0], 1, () => m.slab([[0, .1], [.12, .15], [.23, .08], [.24, -.06], [.17, -.2], [.1, -.25], [.03, -.12]].map(([x, y]) => [k * x, y]), .02, G2).slab([[.02, .06], [.12, .1], [.19, .05], [.195, -.05], [.14, -.16], [.09, -.18], [.04, -.08]].map(([x, y]) => [k * x, y]), .006, '#a58a80', [0, 0, .021]));
        m.limb([k * .075, .59, .34], [k * .11, .49, .47], .025, '#f4ead0', .02).rod([k * .11, .49, .47], [k * .09, .56, .6], .02, '#f4ead0', .005).ball([k * .115, .7, .33], .014, '#160f0a'); }
      m.rod([0, .5, -.34], [0, .22, -.38], .016, G2, .01); m.add(new THREE.SphereGeometry(1, 14, 6, 0, 6.3, 0, 1.5), RED, [0, .475, -.1], [0, 0, 0], [.226, .226, .2]); m.ring([0, .49, -.1], .222, .012, GOLD, [Math.PI / 2, 0, 0]);
      m.slab([[-.085, .1], [.085, .1], [.05, -.04], [0, -.1], [-.05, -.04]], .014, RED, [0, .74, .352], [-.3, 0, 0]).ball([0, .755, .375], .022, GOLD, true);
      m.at([0, .8, .08], [0, 0, 0], .82, () => { rider(m, { tunic: LINEN, trim: TEAL, belt: TEAL, skin: SKIN2, r: [.2, .3, .1] }); m.ball([0, .42, 0], [.075, .05, .078], TEAL); m.rod([.2, .22, .1], [.2, .56, .14], .012, WOOD).ring([.2, .57, .175], .035, .009, IRON, [0, Math.PI / 2, 0], true, 4); });
    },
    NU(m) { // a light rider: no saddle, no bridle, a javelin drawn back
      horse(m, '#c09a6a', '#4a2f1c', { rope: TEAL });
      m.at([0, .5, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: LINEN, trim: OCHRE, skin: SKIN2, r: [.2, .4, -.1], l: [-.16, .15, .15] }); m.ball([0, .425, -.005], [.077, .06, .08], '#1d130c');
        m.add(discGeo(), LEATHER, [-.2, .16, .16], [Math.PI / 2, 0, .9], [.105, .02, .105]).ball([-.215, .16, .175], .024, BRONZE, true);
        m.at([.2, .4, -.1], [1.32, 0, 0], 1, () => { m.rod([0, -.26, 0], [0, .34, 0], .01, WOOD); m.cone([0, .38, 0], .019, .08, STEEL, [0, 0, 0], true, 5); });
        m.rod([-.13, -.1, .2], [-.2, .44, .1], .008, WOOD).cone([-.206, .47, .094], .016, .07, STEEL, [-.18, 0, .1], true, 5); });
    },
    AF(m) { // linen corselet, round shield with the palm, a long spear
      man(m, { tunic: TEAL, trim: OCHRE, torso: LINEN, skin: SKIN2, greaves: BRONZE, skirt: [.36, .2, .142], l: [-.13, .41, .18], r: [.24, .43, .08] }); corselet(m, '#5e2350', BRONZE);
      m.ball([0, .745, 0], [.094, .08, .097], BRONZE, true, 2).cone([0, .85, 0], .06, .14, BRONZE, [0, 0, 0], true, 10).ring([0, .73, 0], .096, .011, BRONZE, [Math.PI / 2, 0, 0]);
      m.at([-.1, .4, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.2, .03, .2]).add(discGeo(), BRONZE, [0, 0, 0], [Math.PI / 2, 0, 0], [.215, .03, .215], true).add(discGeo(), LINEN, [0, 0, .008], [Math.PI / 2, 0, 0], [.188, .03, .188]);
        m.box([0, -.045, .027], [.024, .2, .012], WOOD).box([0, -.145, .027], [.12, .016, .012], WOOD); for (const k of [-1, 1]) { for (const [a, b, c, d] of [[.07, .1, .125, .015], [.045, .125, .1, .1], [.05, .065, .08, -.02]]) m.rod([0, .05, .03], [k * a, b, .03], .013, '#2f6b3a').rod([k * a, b, .03], [k * c, d, .03], .013, '#2f6b3a', .003); m.ball([k * .02, .025, .034], .016, RED); } });
      spear(m, .24, .08, 1.06);
    },
    SL(m) { // the slinger: left hand out to aim, the loaded sling drawn back over his head
      const H = [.2, .83, -.05], P = [-.1, .97, -.2], C = '#9b7443';
      man(m, { tunic: LINEN, trim: TEAL, skin: '#b97a50', r: H, l: [-.24, .52, .24] }); m.band(.388, .11, .012, LEATHER, .82); strap(m).ball([.135, .32, .06], [.055, .065, .042], LEATHER).ball([.135, .355, .064], [.058, .03, .045], '#54331b');
      m.ball([0, .745, -.012], [.086, .072, .088], HAIR).ring([0, .73, 0], .086, .012, TEAL, [Math.PI / 2, 0, 0], false);
      const mid = [(H[0] + P[0]) / 2, (H[1] + P[1]) / 2, (H[2] + P[2]) / 2]; // two cords, a little apart in the middle, meeting at the pouch
      for (const k of [-1, 1]) { const q = [mid[0], mid[1] + k * .02, mid[2]], e = [P[0] + .035, P[1] + k * .018, P[2] + .018]; m.limb(H, q, .0095, C).limb(q, e, .0095, C); }
      m.limb(H, [H[0] + .02, H[1] - .1, H[2] - .015], .009, C, .007); // the free end hangs from his fist
      m.ball(P, [.056, .036, .042], LEATHER).ball([P[0] - .004, P[1] + .018, P[2] + .008], [.036, .03, .032], '#c9ced1', true);
      for (const p of [[-.24, .022, .14], [-.19, .022, .2], [-.27, .022, .2]]) m.ball(p, [.03, .02, .02], IRON, true);
    },
    GA(m) { // bare-chested, checked trousers, the long shield, a sword over the shoulder
      man(m, { tunic: SKIN, torso: SKIN, legs: '#5b7a4a', trousers: true, l: [-.13, .42, .17], r: [.23, .62, .02] }); m.band(.368, .114, .015, LEATHER, .82).box([0, .368, .102], [.036, .032, .012], GOLD, [0, 0, 0], true).ring([0, .622, .004], .056, .011, GOLD, [Math.PI / 2 + .15, 0, 0]);
      for (const [k, z, f] of [[-1, .02, .055], [1, -.01, -.05]]) { const hip = [k * .06, .31, 0], knee = [k * .083, .178, z + .022], ank = [k * .098, .075, f]; for (const q of [.35, .62, .9]) m.wrap(hip, knee, q, .058 - q * .015, .005, q === .62 ? OCHRE : '#2f4a2b'); for (const q of [.3, .65]) m.wrap(knee, ank, q, .044 - q * .008, .005, q > .5 ? OCHRE : '#2f4a2b'); // the check
        for (const a of [-1, 1]) m.rod([hip[0] + a * .034, hip[1], hip[2] + .046], [knee[0] + a * .025, knee[1], knee[2] + .035], .004, '#2f4a2b').rod([hip[0] + a * .034, hip[1], hip[2] - .046], [knee[0] + a * .025, knee[1], knee[2] - .035], .004, '#2f4a2b'); }
      m.ball([0, .75, -.02], [.092, .078, .092], '#c98b3a'); for (let i = 0; i < 6; i++) { const a = 2.1 + i * .42; m.cone([Math.sin(a) * .085, .69, Math.cos(a) * .085], .033, .15, '#c98b3a', [Math.PI + Math.cos(a) * .2, 0, 0], false, 5); } for (const k of [-1, 1]) m.rod([0, .685, .09], [k * .045, .65, .085], .014, '#c98b3a', .006);
      m.at([-.1, .38, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.152, .02, .32]).add(discGeo(), LINEN, [0, 0, 0], [Math.PI / 2, 0, 0], [.16, .02, .33]).add(discGeo(), OCHRE, [0, 0, .008], [Math.PI / 2, 0, 0], [.14, .02, .305]).ball([0, 0, .02], [.017, .27, .02], WOOD).ball([0, 0, .035], [.075, .045, .03], STEEL, true);
        for (const s of [-1, 1]) for (const k of [-1, 1]) m.ring([k * .065, s * .15, .018], .032, .008, LINEN, [0, 0, 0], false, 4.6, 12); });
      m.at([.23, .62, .02], [-.35, 0, -.3], 1, () => { m.slab([[-.024, .04], [.024, .04], [.022, .4], [0, .45], [-.022, .4]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true).box([0, .035, 0], [.1, .022, .03], GOLD, [0, 0, 0], true).ball([0, -.05, 0], .024, GOLD, true); });
    },
  },
};
export function buildTroop(army, key) { const m = new Model(); m.at([0, 0, 0], [0, 0, 0], army === 'CAR' && key === 'EL' ? 1.12 : .97, () => TROOPS[army][key](m)); return m; }

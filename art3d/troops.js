// The troops. One large figure to a token, wide in the shoulder and big in the shield so the shape reads at the
// size of a phone square. Feet stand at y = 0 (the top of the base); a man is about 0.8 tall.
import { Model } from './kit.js';
const STEEL = '#b9c0c4', IRON = '#7f878c', BRONZE = '#c08a45', GOLD = '#dba93c', WOOD = '#7a5230', SKIN = '#d39b72', SKIN2 = '#8a5a3c', HAIR = '#3a2718';
const RED = '#a8291d', LINEN = '#ece0c4', TEAL = '#1f7a75', LEATHER = '#6b4326', OCHRE = '#c4702f';

// A standing man. o: tunic, skin, legs (bare or cloth), torso, hands {l, r} as points, wide
function man(m, o) {
  const skin = o.skin || SKIN, t = o.tunic, L = o.l || [-.2, .4, .16], R = o.r || [.24, .42, .1];
  m.limb([-.075, .3, -.01], [-.1, .05, .07], .052, o.legs || skin, .04).limb([.075, .3, -.01], [.11, .05, -.06], .052, o.legs || skin, .04);
  m.box([-.1, .025, .1], [.075, .05, .14], o.shoe || LEATHER).box([.11, .025, -.03], [.075, .05, .14], o.shoe || LEATHER);
  if (!o.trousers) m.cyl([0, .3, 0], .105, .165, .16, t, [0, 0, 0], false, 9);
  m.cyl([0, .46, 0], .15, .11, .22, o.torso || t, [0, 0, 0], false, 9); m.ball([0, .565, 0], [.155, .06, .105], o.torso || t);
  for (const [k, H] of [[-1, L], [1, R]]) { const S = [k * .155, .56, 0], E = [(S[0] + H[0]) / 2 + k * .045, (S[1] + H[1]) / 2 - .035, (S[2] + H[2]) / 2 - .03];
    m.limb(S, E, .046, o.sleeve || t, .042).limb(E, H, .038, skin, .034).ball(H, .043, skin); m.ball(S, .06, o.sleeve || t); }
  m.rod([0, .58, 0], [0, .65, 0], .042, skin).ball([0, .705, .01], [.078, .09, .08], skin, false, 2); m.box([0, .7, .088], [.022, .035, .03], skin);
}
function cape(m, color) { m.at([0, .59, -.07], [.2, 0, 0], 1, () => { m.slab([[-.15, 0], [.15, 0], [.2, -.3], [.12, -.47], [0, -.43], [-.12, -.47], [-.2, -.3]], .025, color, [0, 0, -.03]); }); }
function spear(m, x, z, h, color = STEEL) { m.rod([x, .02, z], [x, h, z], .013, WOOD); m.cone([x, h + .055, z], .028, .12, color, [0, 0, 0], true, 6); }
function oval(m, w, h, color, edge, p, rot, boss = STEEL) {
  m.at(p, rot, 1, () => { m.add(discGeo(), edge, [0, 0, 0], [Math.PI / 2, 0, 0], [w, .022, h]); m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [w * .95, .022, h * .97]); m.add(discGeo(), color, [0, 0, .008], [Math.PI / 2, 0, 0], [w * .88, .022, h * .9]);
    m.ball([0, 0, .025], [.048, .048, .032], boss, true); });
}
import { THREE } from './kit.js';
const discGeo = () => new THREE.CylinderGeometry(1, 1, 1, 20);
// the Roman helmet: bowl, neck guard, cheek plates, brow band
function galea(m, crest, metal = IRON) {
  m.ball([0, .745, 0], [.096, .085, .1], metal, true, 2).cyl([0, .725, -.06], .1, .125, .02, metal, [.25, 0, 0], true).ring([0, .735, .005], .096, .011, BRONZE, [Math.PI / 2, 0, 0]);
  for (const k of [-1, 1]) m.box([k * .08, .68, .035], [.014, .085, .055], metal, [0, 0, k * .12], true);
  if (crest) for (let i = 0; i < 9; i++) { const a = -.35 + i * .34; m.box([0, .755 + Math.cos(a - .9) * .115, -Math.sin(a - .9) * .115], [.03, .075, .045], crest, [-(a - .9), 0, 0]); }
}
// A horse, about 0.5 at the shoulder. The rider sits at y 0.5.
function horse(m, coat, mane, o = {}) {
  m.ball([0, .4, -.03], [.115, .115, .22], coat, false, 2).ball([0, .42, -.18], [.112, .115, .1], coat, false, 2).ball([0, .42, .13], [.1, .115, .1], coat, false, 2);
  for (const [x, z, f, u] of [[-.07, .15, .22, .17], [.07, .15, .08, 0], [-.07, -.2, -.26, 0], [.07, -.2, -.14, 0]]) {
    const knee = [x, .2 + u, f + (u ? .07 : 0)], foot = [x, .03 + u, f + (u ? .0 : (z > 0 ? .02 : -.03))];
    m.limb([x, .37, z], knee, .05, coat, .032).limb(knee, foot, .029, coat, .024); m.cyl([foot[0], foot[1] - .005, foot[2]], .028, .036, .05, '#2b2019'); }
  m.limb([0, .44, .17], [0, .69, .3], .085, coat, .062).limb([0, .7, .29], [0, .58, .43], .062, coat, .038);
  for (const k of [-1, 1]) m.cone([k * .032, .775, .28], .02, .07, coat, [-.1, 0, -k * .15]).ball([k * .046, .665, .35], .011, '#160f0a');
  for (let i = 0; i < 6; i++) m.box([0, .52 + i * .047, .135 + i * .027], [.026, .075, .06], mane, [-.5, 0, 0]);
  m.limb([0, .47, -.26], [0, .4, -.36], .036, mane, .032).limb([0, .4, -.36], [0, .17, -.37], .035, mane, .014);
  if (o.cloth) { m.add(new THREE.SphereGeometry(1, 12, 5, 0, 6.3, 0, 1.75), o.cloth, [0, .405, -.03], [0, 0, 0], [.128, .125, .13]); }
  if (o.bridle) m.ring([0, .625, .395], .047, .008, o.bridle, [.9, 0, 0], false).rod([.045, .62, .38], [.05, .56, .07], .006, o.bridle).rod([-.045, .62, .38], [-.05, .56, .07], .006, o.bridle);
  if (o.rope) m.ring([0, .56, .235], .078, .013, o.rope, [1.05, 0, 0], false);
}
function rider(m, o) { // seated at the origin of the saddle
  const t = o.tunic, skin = o.skin || SKIN, L = o.l || [-.17, .13, .13], R = o.r || [.22, .2, .06];
  for (const k of [-1, 1]) m.limb([k * .06, .02, 0], [k * .145, -.08, .09], .05, o.legs || skin, .04).limb([k * .145, -.08, .09], [k * .14, -.25, .03], .037, o.legs || skin, .03).box([k * .14, -.27, .055], [.05, .04, .11], LEATHER);
  m.cyl([0, .05, 0], .09, .125, .1, t, [0, 0, 0], false, 9).cyl([0, .17, 0], .13, .09, .18, o.torso || t, [0, 0, 0], false, 9).ball([0, .26, 0], [.135, .05, .09], o.torso || t);
  for (const [k, H] of [[-1, L], [1, R]]) { const S = [k * .135, .255, 0], E = [(S[0] + H[0]) / 2 + k * .04, (S[1] + H[1]) / 2 - .03, (S[2] + H[2]) / 2 - .02]; m.limb(S, E, .04, o.sleeve || t, .036).limb(E, H, .033, skin, .03).ball(H, .037, skin); }
  m.rod([0, .27, 0], [0, .34, 0], .037, skin).ball([0, .385, .01], [.068, .08, .07], skin, false, 2);
}

export const TROOPS = {
  ROM: {
    C(m) { // the general, crested, in a bronze cuirass and red cloak, beside the eagle
      cape(m, RED); man(m, { tunic: LINEN, torso: BRONZE, r: [.27, .5, .06], l: [-.23, .36, .1], shoe: RED });
      m.cyl([0, .47, 0], .158, .12, .215, BRONZE, [0, 0, 0], true, 14); m.ball([-.055, .52, .11], [.062, .05, .035], BRONZE, true).ball([.055, .52, .11], [.062, .05, .035], BRONZE, true);
      for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; m.box([Math.sin(a) * .14, .3, Math.cos(a) * .14], [.05, .16, .018], i % 2 ? RED : LEATHER, [.12 * Math.cos(a), a, 0]); }
      galea(m, RED, GOLD); m.rod([-.23, .36, .1], [-.3, .08, -.02], .018, WOOD).ball([-.23, .38, .1], .025, GOLD, true);
      m.rod([.27, 0, .06], [.27, 1.06, .06], .016, WOOD).box([.27, 1.07, .06], [.13, .03, .045], GOLD, [0, 0, 0], true).cyl([.27, .93, .06], .05, .05, .02, GOLD, [Math.PI / 2, 0, 0], true).cyl([.27, .82, .06], .042, .042, .02, GOLD, [Math.PI / 2, 0, 0], true);
      m.ball([.27, 1.15, .06], [.038, .065, .036], GOLD, true).ball([.27, 1.235, .08], .029, GOLD, true).cone([.27, 1.23, .12], .012, .04, GOLD, [Math.PI / 2, 0, 0], true);
      for (const k of [-1, 1]) m.slab([[0, 0], [.06, .1], [.17, .17], [.16, .1], [.145, .06], [.12, .03], [.09, -.01], [.05, -.03]].map(([x, y]) => [k * x, y]), .018, GOLD, [.27 + k * .02, 1.14, .05], [0, 0, 0], 1, true);
    },
    LG(m) { // the curved shield up, the pilum ready
      man(m, { tunic: RED, l: [-.1, .4, .2], r: [.25, .48, -.02] });
      for (let i = 0; i < 5; i++) m.cyl([0, .38 + i * .043, 0], .125 + i * .009, .121 + i * .009, .036, STEEL, [0, 0, 0], true, 14);
      for (const k of [-1, 1]) m.ball([k * .15, .58, 0], [.075, .045, .085], STEEL, true);
      galea(m, null);
      m.at([-.075, .36, .06], [0, -.12, 0], 1, () => { // the scutum
        const arc = 1.75, shell = (r, c, h, y = 0) => m.add(new THREE.CylinderGeometry(r, r, h, 12, 1, true, -arc / 2, arc), c, [0, y, 0]);
        shell(.205, GOLD, .56); shell(.212, RED, .52); shell(.2, LEATHER, .55);
        m.ball([0, 0, .215], [.05, .05, .035], GOLD, true);
        for (const s of [-1, 1]) { m.box([0, s * .145, .217], [.018, .16, .012], GOLD); for (const k of [-1, 1]) m.box([k * .075, s * .13, .2], [.085, .018, .014], GOLD, [0, k * .38, s * k * .6]).box([k * .09, s * .175, .194], [.06, .015, .014], GOLD, [0, k * .45, s * k * .6]); } });
      m.rod([.25, .1, -.1], [.25, .74, .04], .017, WOOD).ball([.25, .74, .04], .028, WOOD).rod([.25, .74, .04], [.25, 1.0, .097], .008, IRON, .006, true).cone([.25, 1.02, .102], .017, .06, STEEL, [.22, 0, 0], true, 5);
    },
    AX(m) { // mail shirt, flat oval shield, spear
      man(m, { tunic: '#6d7d53', torso: IRON, legs: '#8d6b45', l: [-.13, .4, .17], r: [.24, .43, .08] });
      m.cyl([0, .43, 0], .152, .15, .27, IRON, [0, 0, 0], true, 14); m.ball([0, .745, 0], [.092, .085, .096], BRONZE, true, 2).ring([0, .735, 0], .093, .01, BRONZE, [Math.PI / 2, 0, 0]).ball([0, .835, 0], .02, BRONZE, true);
      oval(m, .165, .255, '#2f6f86', GOLD, [-.1, .38, .22], [0, -.15, 0], BRONZE); m.box([-.103, .38, .238], [.014, .43, .01], GOLD, [0, -.15, 0]);
      spear(m, .24, .08, .98);
    },
    EQ(m) { // auxiliary horse, spear raised, red plume
      horse(m, '#8a5a36', '#2d1e14', { cloth: RED, bridle: LEATHER });
      m.at([0, .51, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: RED, torso: IRON, legs: '#8d6b45', r: [.21, .33, .02] }); m.cyl([0, .16, 0], .135, .105, .2, IRON, [0, 0, 0], true);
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
      m.at([.03, 0, -.23], [.16, 0, 0], .82, () => { man(m, { tunic: RED, l: [-.12, .5, .16], r: [.13, .5, .16] }); galea(m, null, BRONZE); });
    },
  },
  CAR: {
    C(m) { // the general, one hand to his sword, beside the crescent and disc
      cape(m, '#5e2350'); man(m, { tunic: TEAL, torso: LINEN, skin: '#b97a50', l: [-.21, .33, .08], r: [.27, .5, .06] });
      m.ring([0, .4, 0], .13, .02, GOLD, [Math.PI / 2, 0, 0]).ball([0, .53, .115], [.045, .045, .02], GOLD, true); for (const y of [.46, .59]) m.ring([0, y, 0], .135, .01, '#5e2350', [Math.PI / 2, 0, 0], false);
      m.ball([0, .65, .055], [.06, .06, .05], HAIR); m.ball([0, .75, 0], [.093, .085, .097], GOLD, true, 2).cone([0, .855, -.01], .05, .12, GOLD, [-.25, 0, 0], true).ring([0, .735, 0], .094, .012, BRONZE, [Math.PI / 2, 0, 0]);
      m.rod([-.21, .34, .1], [-.27, .1, -.12], .019, '#5e2350').ball([-.205, .37, .11], .024, GOLD, true);
      m.rod([.27, 0, .06], [.27, 1.02, .06], .016, WOOD).cyl([.27, 1.06, .06], .085, .085, .024, GOLD, [Math.PI / 2, 0, 0], true, 20).ball([.27, 1.06, .078], .026, LINEN).ring([.27, 1.2, .06], .11, .02, '#f4ead0', [0, 0, Math.PI], false, Math.PI, 14);
      for (const k of [-1, 1]) m.slab([[0, 0], [.13, .02], [.11, -.17], [.07, -.13], [.03, -.19]].map(([x, y]) => [k * x, y]), .012, TEAL, [.27 + k * .01, .94, .055], [0, k * .3, 0]);
    },
    EL(m) { // an African elephant, head up, trunk curled, the mahout on its neck
      const G = '#8d8c88', G2 = '#777672';
      m.ball([0, .47, -.08], [.215, .215, .27], G, false, 2).ball([0, .45, .1], [.185, .2, .16], G, false, 2);
      for (const [x, z, f] of [[-.12, .12, .16], [.12, .1, .06], [-.12, -.22, -.24], [.12, -.22, -.18]]) { m.limb([x, .4, z], [x, .2, f], .085, G, .068).rod([x, .2, f], [x, .0, f + .01], .066, G, .074, false, 9); for (const k of [-1, 0, 1]) m.ball([x + k * .035, .02, f + .068], .016, LINEN); }
      m.ball([0, .68, .24], [.14, .15, .14], G, false, 2).ball([0, .76, .2], [.1, .08, .09], G, false, 2);
      const trunk = [[0, .62, .36], [0, .47, .43], [0, .33, .44], [0, .24, .5], [0, .27, .57], [0, .35, .585]]; trunk.slice(1).forEach((p, i) => m.limb(trunk[i], p, .062 - i * .008, i % 2 ? G2 : G, .054 - i * .008));
      for (const k of [-1, 1]) { m.at([k * .11, .73, .2], [0, k * -.55, 0], 1, () => m.slab([[0, .1], [.12, .15], [.23, .08], [.24, -.06], [.17, -.2], [.1, -.25], [.03, -.12]].map(([x, y]) => [k * x, y]), .02, G2).slab([[.02, .06], [.12, .1], [.19, .05], [.195, -.05], [.14, -.16], [.09, -.18], [.04, -.08]].map(([x, y]) => [k * x, y]), .006, '#a58a80', [0, 0, .021]));
        m.limb([k * .075, .59, .34], [k * .11, .49, .47], .025, '#f4ead0', .02).rod([k * .11, .49, .47], [k * .09, .56, .6], .02, '#f4ead0', .005).ball([k * .115, .7, .33], .014, '#160f0a'); }
      m.rod([0, .5, -.34], [0, .22, -.38], .016, G2, .01); m.add(new THREE.SphereGeometry(1, 14, 6, 0, 6.3, 0, 1.5), RED, [0, .475, -.1], [0, 0, 0], [.226, .226, .2]); m.ring([0, .49, -.1], .222, .012, GOLD, [Math.PI / 2, 0, 0]);
      m.slab([[-.085, .1], [.085, .1], [.05, -.04], [0, -.1], [-.05, -.04]], .014, RED, [0, .74, .352], [-.3, 0, 0]).ball([0, .755, .375], .022, GOLD, true);
      m.at([0, .8, .08], [0, 0, 0], .82, () => { rider(m, { tunic: LINEN, skin: SKIN2, r: [.2, .3, .1] }); m.ball([0, .42, 0], [.075, .05, .078], TEAL); m.rod([.2, .22, .1], [.2, .56, .14], .012, WOOD).ring([.2, .57, .175], .035, .009, IRON, [0, Math.PI / 2, 0], true, 4); });
    },
    NU(m) { // a light rider: no saddle, no bridle, a javelin drawn back
      horse(m, '#c09a6a', '#4a2f1c', { rope: TEAL });
      m.at([0, .5, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: LINEN, skin: SKIN2, r: [.2, .4, -.1], l: [-.16, .15, .15] }); m.ball([0, .425, -.005], [.077, .06, .08], '#1d130c');
        m.add(discGeo(), LEATHER, [-.2, .16, .16], [Math.PI / 2, 0, .9], [.105, .02, .105]).ball([-.215, .16, .175], .024, BRONZE, true);
        m.at([.2, .4, -.1], [1.32, 0, 0], 1, () => { m.rod([0, -.26, 0], [0, .34, 0], .01, WOOD); m.cone([0, .38, 0], .019, .08, STEEL, [0, 0, 0], true, 5); });
        m.rod([-.13, -.1, .2], [-.2, .44, .1], .008, WOOD).cone([-.206, .47, .094], .016, .07, STEEL, [-.18, 0, .1], true, 5); });
    },
    AF(m) { // linen corselet, round shield with the palm, a long spear
      man(m, { tunic: TEAL, torso: LINEN, skin: SKIN2, l: [-.13, .41, .18], r: [.24, .43, .08] });
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; m.box([Math.sin(a) * .135, .33, Math.cos(a) * .135], [.06, .12, .016], LINEN, [.12 * Math.cos(a), a, 0]); } m.ring([0, .4, 0], .122, .016, '#5e2350', [Math.PI / 2, 0, 0], false);
      m.ball([0, .745, 0], [.094, .08, .097], BRONZE, true, 2).cone([0, .85, 0], .06, .14, BRONZE, [0, 0, 0], true, 10).ring([0, .73, 0], .096, .011, BRONZE, [Math.PI / 2, 0, 0]);
      m.at([-.1, .4, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.2, .03, .2]).add(discGeo(), BRONZE, [0, 0, 0], [Math.PI / 2, 0, 0], [.215, .03, .215], true).add(discGeo(), LINEN, [0, 0, .008], [Math.PI / 2, 0, 0], [.188, .03, .188]);
        m.box([0, -.045, .027], [.024, .2, .012], WOOD).box([0, -.145, .027], [.12, .016, .012], WOOD); for (const k of [-1, 1]) { for (const [a, b, c, d] of [[.07, .1, .125, .015], [.045, .125, .1, .1], [.05, .065, .08, -.02]]) m.rod([0, .05, .03], [k * a, b, .03], .013, '#2f6b3a').rod([k * a, b, .03], [k * c, d, .03], .013, '#2f6b3a', .003); m.ball([k * .02, .025, .034], .016, RED); } });
      spear(m, .24, .08, 1.06);
    },
    SL(m) { // the slinger at full swing, bag of shot at the hip
      man(m, { tunic: LINEN, skin: '#b97a50', r: [.2, .84, -.02], l: [-.26, .5, .2] }); m.rod([-.13, .6, .06], [.13, .36, .08], .016, LEATHER).ball([.15, .32, .06], [.06, .07, .045], LEATHER);
      m.ball([0, .745, -.012], [.086, .072, .088], HAIR).ring([0, .73, 0], .087, .012, TEAL, [Math.PI / 2, 0, 0], false);
      m.ring([.02, .97, -.02], .23, .009, '#c9a878', [Math.PI / 2 - .22, .12, 0], false, 4.6, 26); m.rod([.2, .86, -.02], [.24, .95, .01], .008, '#c9a878').ball([-.18, .975, -.16], [.05, .03, .035], LEATHER).ball([-.18, .995, -.16], .026, IRON, true);
      for (const p of [[-.24, .02, .14], [-.19, .02, .2], [-.27, .02, .2]]) m.ball(p, [.03, .02, .02], IRON, true);
    },
    GA(m) { // bare-chested, checked trousers, the long shield, a sword over the shoulder
      man(m, { tunic: SKIN, torso: SKIN, legs: '#5b7a4a', trousers: true, l: [-.13, .42, .17], r: [.23, .62, .02] }); m.cyl([0, .33, 0], .115, .12, .1, '#5b7a4a').ring([0, .37, 0], .115, .014, LEATHER, [Math.PI / 2, 0, 0], false).ring([0, .625, 0], .06, .012, GOLD, [Math.PI / 2, 0, 0]);
      m.ball([0, .75, -.02], [.092, .078, .092], '#c98b3a'); for (let i = 0; i < 6; i++) { const a = 2.1 + i * .42; m.cone([Math.sin(a) * .085, .69, Math.cos(a) * .085], .033, .15, '#c98b3a', [Math.PI + Math.cos(a) * .2, 0, 0], false, 5); } for (const k of [-1, 1]) m.rod([0, .685, .09], [k * .045, .65, .085], .014, '#c98b3a', .006);
      m.at([-.1, .38, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.152, .02, .32]).add(discGeo(), LINEN, [0, 0, 0], [Math.PI / 2, 0, 0], [.16, .02, .33]).add(discGeo(), OCHRE, [0, 0, .008], [Math.PI / 2, 0, 0], [.14, .02, .305]).ball([0, 0, .02], [.017, .27, .02], WOOD).ball([0, 0, .035], [.075, .045, .03], STEEL, true);
        for (const s of [-1, 1]) for (const k of [-1, 1]) m.ring([k * .065, s * .15, .018], .032, .008, LINEN, [0, 0, 0], false, 4.6, 12); });
      m.at([.23, .62, .02], [-.35, 0, -.3], 1, () => { m.slab([[-.024, .04], [.024, .04], [.022, .4], [0, .45], [-.022, .4]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true).box([0, .035, 0], [.1, .022, .03], GOLD, [0, 0, 0], true).ball([0, -.05, 0], .024, GOLD, true); });
    },
  },
};
export function buildTroop(army, key) { const m = new Model(); m.at([0, 0, 0], [0, 0, 0], army === 'CAR' && key === 'EL' ? 1.12 : .97, () => TROOPS[army][key](m)); return m; }

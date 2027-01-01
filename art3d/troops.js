// The troops of Rome and Carthage; the other five armies are in troops2.js. A unit's outline has to be known from
// above and behind at the size of a phone square: shield, spear, horse, elephant, machine.
import { ramModel, towerModel, gunModel } from './works.js';
export const RAM_CLOTH = { ENG: '#b03022', MON: '#2b5da8', JPN: '#c5402a', VIK: '#3f6a50', ROM: '#7a2f6f', CAR: '#1f8a84', HUS: '#1f1a17', ASY: '#2e8f86' };
import { THREE, Model } from './kit.js';
import { dress } from './looks.js';
import { face, onDisc } from './shields.js';
import { STEEL, IRON, BRONZE, GOLD, WOOD, SKIN, SKIN2, whiskers, HAIR, RED, LINEN, TEAL, LEATHER, OCHRE, shade, straps, man, cape, strap, mail, spear, oval, discGeo, galea, hair, bars, corselet, horse, rider } from './parts.js';
import { MORE } from './troops2.js';
import { ASSYRIA } from './troops3.js';
const broad = (m, [x, y, z]) => m.slab([[-.006, 0], [-.026, .03], [-.02, .06], [0, .105], [.02, .06], [.026, .03], [.006, 0]], .008, STEEL, [x, y, z - .004], [0, 0, 0], 1, true); // a short, wide spearhead
function braids(m, c) { m.ball([0, .752, -.012], [.084, .068, .086], c); for (let i = 0; i < 15; i++) { const a = .95 + i / 14 * (Math.PI * 2 - 1.9), s = Math.sin(a), k = Math.cos(a), y = .665 - (i % 2) * .018; m.limb([s * .078, .765, k * .08 - .01], [s * .091, .72, k * .092 - .008], .015, c, .013).limb([s * .091, .72, k * .092 - .008], [s * .09, y, k * .094 - .006], .013, i % 2 ? c : shade(c, 1.5), .008); if (i % 5 === 2) m.ball([s * .09, y, k * .094 - .006], .0105, GOLD, true); }
  for (let i = -2; i <= 2; i++) m.limb([i * .026, .812 - Math.abs(i) * .008, .02], [i * .031, .765, .073], .015, i % 2 ? shade(c, 1.5) : c, .01); }
// a goatskin round the arm he aims with, his only shield (Strabo 3.5.1)
function goatskin(m) { m.as('la', null, () => { const A = [-.165, .53, .07], B = [-.222, .518, .195], W = '#8a6844', D = '#4a3524'; m.limb(A, B, .05, W, .043); for (let i = 0; i < 7; i++) { const t = i / 6, x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t, z = A[2] + (B[2] - A[2]) * t, h = .1 + Math.sin(t * Math.PI) * .05; for (const k of [-1, 1]) m.limb([x + k * .022, y - .025, z - k * .008], [x + k * .03, y - h + (i % 2) * .016, z - k * .01], .017, (i + (k > 0 ? 1 : 0)) % 3 ? W : D, .006); } m.ball([-.2, .565, .12], [.03, .012, .035], D); }); }
// A sword in its scabbard, his hand on the hilt. The blade is there inside it, in his hand: the scabbard stays at his side when he draws (rig.js moves the hand and what it holds).
const sheathed = (m, p, q, color) => { const k = (t) => p.map((v, i) => v + (q[i] - v) * t); m.as('scabbard', p, () => m.rod(k(.06), q, .019, color)); m.ball(k(-.07), .025, GOLD, true).rod(k(-.05), k(.9), .0125, STEEL, .006, true); };
export const TROOPS = {
  ROM: {
    C(m) { // the general, crested, in a bronze cuirass and red cloak, beside the eagle
      cape(m, RED, GOLD); man(m, { tunic: LINEN, trim: RED, r: [.27, .5, .06], l: [-.23, .36, .1], shoe: RED, greaves: BRONZE, skirt: [.36, .19, .142] });
      m.turn([[.124, .345], [.12, .38], [.127, .43], [.143, .485], [.154, .53], [.147, .578], [.105, .612]], BRONZE, .8, [0, 0, 0], true).band(.35, .124, .009, GOLD, .8, true).band(.61, .092, .008, GOLD, .8, true);
      for (const k of [-1, 1]) m.limb([k * .088, .607, -.05], [k * .092, .598, .062], .02, BRONZE, .017); // shoulder pieces
      m.band(.452, .137, .013, RED, .8).band(.436, .134, .009, shade(RED, .8), .8).ball([0, .447, .112], [.024, .02, .014], RED).slab([[-.012, 0], [.004, 0], [-.012, -.09], [-.034, -.085]], .008, RED, [0, .445, .112]).slab([[.012, 0], [-.004, 0], [.02, -.075], [.038, -.066]], .008, RED, [0, .445, .112]); // the sash and its knot
      m.cyl([0, .53, .119], .026, .028, .012, GOLD, [Math.PI / 2 - .1, 0, 0], true, 16).ball([0, .53, .126], [.013, .013, .006], BRONZE, true);
      straps(m, .348, .126, 14, .085, [LINEN], GOLD, .84, .046); straps(m, .34, .122, 14, .125, [RED, shade(RED, .85)], GOLD, .84, .046);
      galea(m, RED, GOLD); sheathed(m, [-.23, .36, .1], [-.3, .08, -.02], WOOD);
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
        shell(.205, GOLD, .56); face(m, new THREE.CylinderGeometry(.212, .212, .53, 14, 1, true, -arc / 2, arc), 'bolt', [RED, GOLD], .212 * arc / .53, (x, y, z) => [Math.atan2(x, z) / (arc / 2), y / .265]); shell(.2, LEATHER, .55);
        m.ball([0, 0, .215], [.05, .05, .035], GOLD, true); });
      if (thrown) { m.at([.25, .42, .12], [.75, 0, 0], 1, () => { m.slab([[-.02, .03], [.02, .03], [.022, .2], [0, .27], [-.022, .2]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true).ball([0, .03, 0], [.036, .014, .022], GOLD, true).rod([0, -.04, 0], [0, .03, 0], .014, LINEN).ball([0, -.055, 0], .021, WOOD); }); return; }
      m.rod([.25, .1, -.1], [.25, .74, .04], .017, WOOD).ball([.25, .74, .04], .028, WOOD).rod([.25, .74, .04], [.25, 1.0, .097], .008, IRON, .006, true).cone([.25, 1.02, .102], .017, .06, STEEL, [.22, 0, 0], true, 5);
    },
    AX(m) { // mail shirt, flat oval shield, spear
      man(m, { tunic: '#6d7d53', trim: '#d9c79a', legs: '#8d6b45', skirt: [.32, .2], l: [-.13, .4, .17], r: [.24, .43, .08] });
      mail(m, [[.15, .265], [.138, .32], [.122, .37], [.127, .43], [.145, .49], [.156, .54], [.146, .582], [.1, .614]], .78, [.372, .124]); m.band(.612, .06, .017, OCHRE, .9);
      for (const k of [-1, 1]) m.limb([k * .1, .608, -.03], [k * .085, .555, .098], .022, shade(IRON, .9), .018).at([k * .078, .69, .03], [0, k * 1.22, 0], 1, () => m.slab([[-.028, .035], [.028, .035], [.03, -.01], [.012, -.05], [-.02, -.03]], .008, BRONZE, [0, 0, 0], [0, 0, 0], 1, true));
      const H = m.look === 1 || m.look === 3 ? IRON : BRONZE; m.ball([0, .745, 0], [.092, .085, .096], H, true).band(.735, .094, .009, m.look === 1 ? BRONZE : GOLD, 1.04, true); if (m.look === 2) m.cone([0, .845, 0], .05, .09, H, [0, 0, 0], true, 14).ball([0, .895, 0], .011, H, true); else m.ball([0, .835, 0], .02, H, true); if (m.look === 3) bars(m, BRONZE, .096);
      oval(m, .165, .255, '#2f6f86', GOLD, [-.1, .38, .22], [0, -.15, 0], BRONZE);
      spear(m, .24, .08, .98);
    },
    EQ(m) { // auxiliary horse, spear raised, red plume
      horse(m, '#8a5a36', '#2d1e14', { cloth: RED, bridle: LEATHER });
      m.at([0, .51, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: RED, trim: GOLD, legs: '#8d6b45', r: [.21, .33, .02] }); mail(m, [[.128, .005], [.105, .075], [.124, .15], [.138, .21], [.124, .258], [.084, .288]], .8, [.072, .107]);
        m.at([0, -.236, 0], [0, 0, 0], .87, () => galea(m, RED)); /* a rider's head is .87 of a standing man's: at full size the brim sat over his eyes */ oval(m, .1, .17, '#c79a3a', LINEN, [-.215, .1, .08], [0, -1.1, 0], STEEL, 'wreath', RED);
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
      sheathed(m, [-.21, .34, .1], [-.27, .1, -.12], '#5e2350');
      m.rod([.27, 0, .06], [.27, 1.02, .06], .016, WOOD).cyl([.27, 1.06, .06], .085, .085, .024, GOLD, [Math.PI / 2, 0, 0], true, 20).ball([.27, 1.06, .078], .026, LINEN).ring([.27, 1.2, .06], .11, .02, '#f4ead0', [0, 0, Math.PI], false, Math.PI, 14);
      for (const k of [-1, 1]) m.slab([[0, 0], [.13, .02], [.11, -.17], [.07, -.13], [.03, -.19]].map(([x, y]) => [k * x, y]), .012, TEAL, [.27 + k * .01, .94, .055], [0, k * .3, 0]);
    },
    EL(m) { // an African elephant, head up, trunk curled, the mahout on its neck
      const G = '#8d8c88', G2 = '#777672';
      m.ball([0, .47, -.08], [.215, .215, .27], G, false, 2).ball([0, .45, .1], [.185, .2, .16], G, false, 2);
      for (const [x, z, f] of [[-.12, .12, .16], [.12, .1, .06], [-.12, -.22, -.24], [.12, -.22, -.18]]) m.as('e' + ((z > 0 ? 0 : 2) + (x > 0 ? 1 : 0)), [x, .42, z], () => { m.limb([x, .42, z], [x, .2, f], .1, G, .074).rod([x, .2, f], [x, .0, f + .01], .074, G, .078, false, 14); for (const k of [-1, 0, 1]) m.ball([x + k * .035, .02, f + .068], .016, LINEN); });
      m.limb([0, .52, .06], [0, .66, .2], .16, G, .12).ball([0, .68, .24], [.14, .15, .14], G, false, 2).ball([0, .76, .2], [.1, .08, .09], G, false, 2);
      const trunk = [[0, .62, .36], [0, .47, .43], [0, .33, .44], [0, .24, .5], [0, .27, .57], [0, .35, .585]]; m.as('trunk', trunk[0], () => trunk.slice(1).forEach((p, i) => m.limb(trunk[i], p, .062 - i * .008, i % 2 ? G2 : G, .054 - i * .008)));
      for (const k of [-1, 1]) { m.at([k * .11, .73, .2], [0, k * -.55, 0], 1, () => m.slab([[0, .1], [.12, .15], [.23, .08], [.24, -.06], [.17, -.2], [.1, -.25], [.03, -.12]].map(([x, y]) => [k * x, y]), .02, G2).slab([[.02, .06], [.12, .1], [.19, .05], [.195, -.05], [.14, -.16], [.09, -.18], [.04, -.08]].map(([x, y]) => [k * x, y]), .006, '#a58a80', [0, 0, .021]));
        m.limb([k * .075, .59, .34], [k * .11, .49, .47], .025, '#f4ead0', .02).rod([k * .11, .49, .47], [k * .09, .56, .6], .02, '#f4ead0', .005); m.at([k * .101, .703, .327], [0, k * .86, 0], 1, () => m.ball([0, -.001, .003], [.012, .0055, .006], '#2a1c12').ball([0, .008, .001], [.026, .009, .009], G2).ball([0, -.011, 0], [.022, .006, .007], G2)); } // small eyes under a heavy lid
      m.rod([0, .5, -.34], [0, .22, -.38], .016, G2, .01); m.add(new THREE.SphereGeometry(1, 14, 6, 0, 6.3, 0, 1.5), RED, [0, .475, -.1], [0, 0, 0], [.226, .226, .2]); m.ring([0, .49, -.1], .222, .012, GOLD, [Math.PI / 2, 0, 0]);
      m.slab([[-.085, .1], [.085, .1], [.05, -.04], [0, -.1], [-.05, -.04]], .014, RED, [0, .74, .352], [-.3, 0, 0]).ball([0, .755, .375], .022, GOLD, true);
      m.at([0, .8, .08], [0, 0, 0], .82, () => { rider(m, { tunic: LINEN, trim: TEAL, belt: TEAL, skin: SKIN2, r: [.2, .3, .1] }); m.ball([0, .42, 0], [.075, .05, .078], TEAL); m.rod([.2, .22, .1], [.2, .56, .14], .012, WOOD).ring([.2, .57, .175], .035, .009, IRON, [0, Math.PI / 2, 0], true, 4); });
    },
    NU(m) { // a light rider: no saddle, no bridle, a javelin drawn back; hair in braids, a beard, a loose tunic with broad borders, a hide shield (Strabo 17.3.7)
      horse(m, '#c09a6a', '#4a2f1c', { rope: TEAL });
      m.at([0, .5, -.04], [0, 0, 0], 1, () => { rider(m, { tunic: LINEN, trim: OCHRE, skin: SKIN2, belt: null, r: [.2, .4, -.1], l: [-.16, .15, .15] }); m.at([0, -.236, 0], [0, 0, 0], .87, () => { braids(m, '#1d130c'); whiskers(m, 'full', '#1d130c'); }); m.band(.012, .128, .019, OCHRE, .86).band(.272, .102, .012, OCHRE, .78);
        m.at([-.205, .16, .165], [0, -.9, 0], 1, () => { m.add(discGeo(), '#c4a271', [0, 0, 0], [Math.PI / 2, 0, 0], [.105, .02, .105]).ring([0, 0, .006], .103, .008, '#6b4a2c', [0, 0, 0], false); for (const [x, y, a, b] of [[-.04, .04, .036, .026], [.045, .01, .03, .042], [-.02, -.05, .04, .022]]) m.ball([x, y, .009], [a, b, .006], '#6f4a2b'); }); // raw hide, the hair left on
        m.at([.2, .4, -.1], [1.32, 0, 0], 1, () => { m.rod([0, -.26, 0], [0, .34, 0], .01, WOOD); broad(m, [0, .33, 0]); });
        m.rod([-.13, -.1, .2], [-.2, .44, .1], .008, WOOD); m.at([-.2, .44, .1], [-.18, 0, .12], 1, () => broad(m, [0, -.01, 0])); });
    },
    AF(m) { // linen corselet, round shield with the palm, a long spear
      man(m, { tunic: TEAL, trim: OCHRE, torso: LINEN, skin: SKIN2, greaves: BRONZE, skirt: [.36, .2, .142], l: [-.13, .41, .18], r: [.24, .43, .08] }); corselet(m, '#5e2350', BRONZE);
      const H = m.look === 2 ? IRON : BRONZE; m.ball([0, .745, 0], [.094, .08, .097], H, true, 2).ring([0, .73, 0], .096, .011, BRONZE, [Math.PI / 2, 0, 0]);
      if (m.look === 1) { m.ball([0, .83, 0], [.022, .018, .022], H, true); for (const k of [-1, 1]) m.limb([k * .088, .725, .02], [k * .072, .665, .045], .018, H, .013); } else if (m.look === 3) m.limb([0, .8, 0], [0, .86, .035], .042, H, .024).ball([0, .868, .045], .022, H, true); else m.cone([0, .85, 0], .06, .14, H, [0, 0, 0], true, 10); // a knob and cheek pieces, a cap bent forward, or a point
      m.at([-.1, .4, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.2, .03, .2]).add(discGeo(), BRONZE, [0, 0, 0], [Math.PI / 2, 0, 0], [.215, .03, .215], true);
        face(m, discGeo(), 'palm', [LINEN, '#2f6b3a', WOOD, RED, TEAL], 1, onDisc, [0, 0, .008], [Math.PI / 2, 0, 0], [.196, .03, .196]); });
      spear(m, .24, .08, 1.06);
    },
    SL(m) { // the slinger, a sling in hand, a second round his head and a third round his waist, a goatskin on his arm (docs/HISTORY-dress.md): left hand out to aim, the loaded sling drawn back over his head
      const H = [.2, .83, -.05], P = [-.1, .97, -.2], C = '#9b7443';
      man(m, { tunic: LINEN, trim: TEAL, skin: '#b97a50', r: H, l: [-.24, .52, .24] }); m.band(.388, .11, .012, LEATHER, .82); goatskin(m); const RUSH = '#2b2018', twist = (y, r, z) => { for (const [d, e] of [[-.006, 0], [.006, .5]]) m.sheet((u, v) => { const a = u * Math.PI * 2, w = Math.sin(a * 11 + e * Math.PI * 2) * .004; return [Math.sin(a) * (r + .005 + w), y + d * .7 + (v - .5) * .01, Math.cos(a) * (r + .005 + w) * z]; }, 40, 1, RUSH); };
      twist(.352, .124, .84); m.ball([-.05, .345, .118], [.03, .022, .012], LEATHER).limb([-.075, .35, .11], [-.085, .265, .13], .008, RUSH, .006).limb([-.03, .35, .12], [-.022, .28, .138], .008, RUSH, .006); twist(.752, m.look === 2 ? .09 : .086, 1.02); strap(m).ball([.135, .32, .06], [.055, .065, .042], LEATHER).ball([.135, .355, .064], [.058, .03, .045], '#54331b');
      if (m.look === 2) m.ball([0, .75, -.006], [.09, .072, .092], LINEN).band(.735, .09, .012, shade(LINEN, .8), 1.03).limb([.02, .735, -.09], [.05, .66, -.115], .013, LINEN, .008); else m.ball([0, m.look === 3 ? .725 : .745, m.look === 3 ? -.03 : -.012], [.086, .072, .088], m.look ? m.hair : HAIR); // a headcloth, or a high forehead
      const mid = [(H[0] + P[0]) / 2, (H[1] + P[1]) / 2, (H[2] + P[2]) / 2]; // two cords, a little apart in the middle, meeting at the pouch
      for (const k of [-1, 1]) { const q = [mid[0], mid[1] + k * .02, mid[2]], e = [P[0] + .035, P[1] + k * .018, P[2] + .018]; m.limb(H, q, .0095, C).limb(q, e, .0095, C); }
      m.limb(H, [H[0] + .02, H[1] - .1, H[2] - .015], .009, C, .007); // the free end hangs from his fist
      m.ball(P, [.056, .036, .042], LEATHER).ball([P[0] - .004, P[1] + .018, P[2] + .008], [.036, .03, .032], '#c9ced1', true);
      for (const p of [[-.24, .022, .14], [-.19, .022, .2], [-.27, .022, .2]]) m.ball(p, [.03, .02, .02], IRON, true);
    },
    GA(m) { // bare-chested, checked trousers, the long shield, a sword over the shoulder, made to cut: it has no point (Polybius 2.33)
      man(m, { tunic: SKIN, torso: SKIN, legs: '#5b7a4a', trousers: true, l: [-.13, .42, .17], r: [.23, .62, .02] }); m.band(.368, .114, .015, LEATHER, .82).box([0, .368, .102], [.036, .032, .012], GOLD, [0, 0, 0], true).ring([0, .622, .004], .056, .011, GOLD, [Math.PI / 2 + .15, 0, 0]);
      for (const [k, z, f] of [[-1, .02, .055], [1, -.01, -.05]]) { const hip = [k * .06, .31, 0], knee = [k * .083, .178, z + .022], ank = [k * .098, .075, f]; for (const q of [.35, .62, .9]) m.wrap(hip, knee, q, .058 - q * .015, .005, q === .62 ? OCHRE : '#2f4a2b'); for (const q of [.3, .65]) m.wrap(knee, ank, q, .044 - q * .008, .005, q > .5 ? OCHRE : '#2f4a2b'); // the check
        for (const a of [-1, 1]) m.rod([hip[0] + a * .034, hip[1], hip[2] + .046], [knee[0] + a * .025, knee[1], knee[2] + .035], .004, '#2f4a2b').rod([hip[0] + a * .034, hip[1], hip[2] - .046], [knee[0] + a * .025, knee[1], knee[2] - .035], .004, '#2f4a2b'); }
      const Y = ['#c98b3a', '#8f4a28', '#7a5230', '#cdb078'][m.look || 0]; m.ball([0, .75, -.02], [.092, .078, .092], Y); for (let i = 0; i < 6; i++) { const a = 2.1 + i * .42; m.cone([Math.sin(a) * .085, .69, Math.cos(a) * .085], .033, .15, Y, [Math.PI + Math.cos(a) * .2, 0, 0], false, 5); } for (const k of [-1, 1]) m.rod([0, .685, .09], [k * .045, .65, .085], .014, Y, .006); if (m.look === 2) m.ball([0, .757, 0], [.096, .08, .099], BRONZE, true).band(.735, .098, .009, shade(BRONZE, .75), 1.03, true).ball([0, .845, 0], [.02, .026, .02], BRONZE, true); if (m.look === 3) for (const k of [-1, 1]) m.limb([k * .075, .68, .03], [k * .082, .57, .075], .019, Y, .01); // a helmet with a knob; two plaits
      m.at([-.1, .38, .23], [0, -.15, 0], 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.008], [Math.PI / 2, 0, 0], [.152, .02, .32]).add(discGeo(), LINEN, [0, 0, 0], [Math.PI / 2, 0, 0], [.16, .02, .33]); face(m, discGeo(), 'gaul' + (m.look || 0), [OCHRE, LINEN], .152 / .32, onDisc, [0, 0, .008], [Math.PI / 2, 0, 0], [.152, .02, .32]); m.ball([0, 0, .02], [.017, .27, .02], WOOD).ball([0, 0, .035], [.075, .045, .03], STEEL, true); });
      m.at([.23, .62, .02], [-.35, 0, -.3], 1, () => { m.slab([[-.024, .04], [.024, .04], [.023, .4], [.017, .425], [.007, .435], [-.007, .435], [-.017, .425], [-.023, .4]], .012, STEEL, [0, 0, -.006], [0, 0, 0], 1, true).box([0, .035, 0], [.1, .022, .03], GOLD, [0, 0, 0], true).ball([0, -.05, 0], .024, GOLD, true); });
    },
  },
  ...MORE, ASY: ASSYRIA,
};
export function buildTroop(army, key, carving = false, light = false, look = 0, plain = false) { const m = new Model(); m.plain = plain; m.carving = carving; m.light = light; if (!carving) dress(m, army, key, look); if (key === 'TW') { towerModel(m, RAM_CLOTH[army]); return m; } if (key === 'GG') { gunModel(m, RAM_CLOTH[army]); return m; } if (key === 'RM') { ramModel(m, RAM_CLOTH[army]); return m; } // every army's ram is the same machine under its own pennon
  // Men face +z, so +x is a man's left. The troops are written with the weapon at +x and the shield at -x, and are built through a mirror: weapon in the
  // right hand, shield on the left arm. What must not be mirrored turns itself back (face in shields.js, lapel in troops2.js). A Commander is written the
  // right way round, sword at -x and standard at +x, so he is not mirrored.
  m.flip = key !== 'C'; const k = key === 'EL' ? 1.12 : key === 'CH' ? 1.2 : .97;
  m.at([0, 0, 0], [0, 0, 0], [m.flip ? -k : k, k, k], () => TROOPS[army][key] ? TROOPS[army][key](m) : TROOPS[army][key.slice(0, -1)](m, true)); return m; } // 'LBx': a bowman with his sidearm drawn

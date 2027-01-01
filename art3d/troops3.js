// The troops of Assyria, about 700 to 650 BC (docs/FRAME-assyria.md). From memory of the palace carvings, to be checked. art3d/sheet.html shows them close to.
import { THREE } from './kit.js';
import { STEEL, IRON, BRONZE, GOLD, WOOD, LINEN, LEATHER, shade, man, spear, discGeo, horse, rider } from './parts.js';
import { sidearm, slack, WALK, LOW, along, seat, saddle, bow, arrows, lamellar, tassel } from './troops2.js';
const PI = Math.PI, CLAY = '#b5532e', NILE = '#2e8f86', CREAM = '#efe2c0', NIGHT = '#20304f', SKIN = '#b97f56', BEARD = '#1d1512', WICKER = '#c39a56', BAY = '#6a4027', MANE = '#1c130e';
// Small things there are many of (threads, curls, reeds) are cut from few faces: a figure must stay near the 10,000 to 26,000 triangles of the other armies.
const thread = (m, a, b, r1, c, r2 = r1) => m.rod(a, b, r1, c, r2, false, 4);
const BEAD = new THREE.IcosahedronGeometry(1, 1), SPECK = new THREE.IcosahedronGeometry(1, 0), bead = (m, p, r, c) => m.add(m.light ? SPECK : BEAD, c, p, [0, 0, 0], Array.isArray(r) ? r : [r, r, r]);
const cord = (m, p, c, h, r) => { for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; thread(m, p, [p[0] + Math.sin(a) * r, p[1] - h, p[2] + Math.cos(a) * r], .007, c, .008); } };
// An angular bow: two straight limbs that meet in a point, as the carvings draw it.
const ANGLE = [[0, 0], [-.02, .13], [-.075, .27], [-.105, .35]];

// the long squared beard in rows of curls, and the hair bunched on the neck
function curls(m, long = .1) { long *= [1, .72, 1.18, .9][m.look || 0]; // cut to his own length

  for (const k of [-1, 1]) m.limb([k * .07, .72, .015], [k * .052, .668, .05], .02, BEARD, .022);
  m.box([0, .655 - long / 2, .068 + long * .2], [.088, long, .05], BEARD, [-.38, 0, 0]);
  const n = Math.max(2, Math.round(long / .026)); for (let i = 0; i < n; i++) for (let j = -2; j <= 2; j++) bead(m, [j * .0195, .645 - i * long / n, .092 + i * long / n * .4], [.0115, .0125, .0095], i % 2 ? BEARD : '#33261f');
  m.ball([0, .688, .083], [.033, .01, .013], BEARD).ball([0, .665, -.085], [.078, .052, .042], BEARD); for (let j = -2; j <= 2; j++) for (let i = 0; i < 2; i++) bead(m, [j * .029, .672 - i * .024, -.118 + Math.abs(j) * .012], .0145, i ? BEARD : '#33261f');
}
// the pointed helmet
function point(m, metal = IRON, band = BRONZE) { if (m.look === 1) [metal, band] = ['#b98a4a', '#8a6230']; if (m.look === 2) metal = '#6f777c'; if (m.look === 3) m.ring([0, .735, 0], .0975, .006, band, [PI / 2, 0, 0]).cone([0, .965, 0], .012, .05, CLAY, [0, 0, 0], false, 6); // bronze, dark iron, or a tuft on the point
 m.turn([[.096, .715], [.096, .75], [.08, .8], [.05, .855], [.02, .91], [.003, .955]], metal, 1.05, [0, 0, 0], true).band(.722, .097, .009, band, 1.05, true).band(.752, .0955, .004, band, 1.05, true); for (const k of [-1, 1]) m.limb([k * .092, .735, .005], [k * .083, .672, .022], .015, metal, .01); }
// the crested helmet of the men from the west: a crest that curls forward
function crested(m, c) { if (m.look) c = [c, NILE, '#d29a3a', NIGHT][m.look]; m.ball([0, .748, 0], [.094, .085, .098], BRONZE, true).band(.722, .096, .008, shade(BRONZE, .75), 1.04, true); let p = [0, .82, -.045]; for (let i = 0; i < 15; i++) { const a = -1.05 + i * .155, q = [0, .748 + Math.cos(a) * .125 + i * .0018, Math.sin(a) * .125]; m.box(q, [.024, .055, .021], i % 2 ? c : CREAM, [a, 0, 0]); } for (const k of [-1, 1]) m.limb([k * .09, .735, .005], [k * .082, .675, .022], .014, BRONZE, .01); }
// a tunic's fringe, and the high laced boots
function fringe(m, y, r, c, z = .86, n = 30, h = .034) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; thread(m, [Math.sin(a) * r, y, Math.cos(a) * r * z], [Math.sin(a) * (r + .006), y - h, Math.cos(a) * (r + .006) * z], .0075, i % 2 ? c : shade(c, .82), .005); } }
const scale = (m, metal = '#8d969c', lace = BRONZE) => { lamellar(m, .372, .585, .126, .15, .81, 7, metal, lace, true); m.band(.372, .13, .013, CLAY, .84).band(.392, .13, .006, GOLD, .83, true); };
// a rosette, the mark of the palace
function rosette(m, r, c, d) { for (let i = 0; i < 8; i++) { const a = i * PI / 4; bead(m, [Math.sin(a) * r * .62, Math.cos(a) * r * .62, 0], [r * .24, r * .24, .006], c); } m.ball([0, 0, .003], [r * .27, r * .27, .009], d, true); }
// the great shield of plaited reeds, tall as a man, its top bent back over him
function pavise(m, p, rot) { m.at(p, rot, 1, () => {
  const W = .175, at = (u, v) => { const x = (u * 2 - 1) * W, top = Math.max(0, v - .74) / .26; return [x, v * .7 - top * top * .05, .03 * (1 - (x / W) ** 2) - top * top * .15]; };
  m.sheet((u, v) => at(u, v), 10, 12, WICKER); m.sheet((u, v) => { const q = at(u, v); return [q[0] * .985, q[1], q[2] - .014]; }, 8, 10, LEATHER);
  for (let i = 0; i < 11; i++) { const u = (i + .5) / 11; for (let j = 0; j < 10; j++) thread(m, at(u, j / 10), at(u, (j + 1) / 10), .014, (i + j) % 2 ? WICKER : shade(WICKER, .78)); }
  for (const v of [.02, .28, .52, .74, .98]) for (let i = 0; i < 6; i++) { const a = at(i / 6, v), b = at((i + 1) / 6, v); a[2] += .012; b[2] += .012; m.rod(a, b, .013, v === .52 ? CLAY : LEATHER, .013, false, 6); }
  for (const u of [0, 1]) for (let j = 0; j < 10; j++) m.rod(at(u, j / 10), at(u, (j + 1) / 10), .014, LEATHER, .014, false, 6); }); }
// a round shield of bronze over wood, in rings
function buckler(m, p, rot, R, a, b) { m.at(p, rot, 1, () => { m.add(discGeo(), LEATHER, [0, 0, -.01], [PI / 2, 0, 0], [R * .97, .02, R * .97]).add(discGeo(), a, [0, 0, .002], [PI / 2, 0, 0], [R, .02, R]).ring([0, 0, .01], R, .011, BRONZE).add(discGeo(), b, [0, 0, .006], [PI / 2, 0, 0], [R * .66, .022, R * .66]).ring([0, 0, .016], R * .66, .007, BRONZE); m.at([0, 0, .02], [0, 0, 0], 1, () => rosette(m, R * .56, CREAM, GOLD)); }); }
const boots = { legs: '#5b3a26', shoe: '#3a261a', wraps: CREAM }; // dark boots, pale laces
const cloth = (m, c) => { fringe(m, .222, .164, c); };
// a horse in its harness: a crest, a fringe on the brow, tassels at the chest
function harness(m, c = CLAY) { m.at([0, .775, .3], [-.35, 0, 0], 1, () => { m.rod([0, 0, 0], [0, .05, 0], .009, GOLD, .009, true); for (let i = -3; i <= 3; i++) thread(m, [0, .045, i * .003], [0, .12 - Math.abs(i) * .009, i * .021], .013, i % 2 ? CREAM : c, .008); });
  m.wrap([0, .44, .14], [0, .69, .3], .12, .101, .014, c).wrap([0, .44, .14], [0, .69, .3], .22, .097, .007, GOLD, true); for (let i = -2; i <= 2; i++) cord(m, [i * .045, .415 + Math.abs(i) * .012, .232 - Math.abs(i) * .012], i % 2 ? CREAM : c, .06, .013); }

export const ASSYRIA = {
  C(m) { // the general under his parasol, a mace on his shoulder; the pole stands beside him
    man(m, { tunic: CREAM, trim: CLAY, skin: SKIN, ...boots, sleeve: CREAM, skirt: [.4, .1, .165], bracer: GOLD, l: [-.17, .44, .17], r: [.24, .47, .1] }); fringe(m, .105, .168, CLAY, .86, 34, .04);
    m.sheet((u, v) => { const a = -2.3 + u * 4.2, r = .163 + .012 * v - .012 * Math.sin(v * PI), y = .57 - v * .32 - u * .07; return [Math.sin(a) * r, y, Math.cos(a) * r * .84]; }, 34, 10, NILE, GOLD, .1); // the wrapped shawl
    for (let i = 0; i < 26; i++) { const u = i / 25, a = -2.3 + u * 4.2, y = .25 - u * .07; thread(m, [Math.sin(a) * .176, y, Math.cos(a) * .147], [Math.sin(a) * .182, y - .038, Math.cos(a) * .152], .0075, i % 2 ? CLAY : CREAM, .005); }
    m.band(.392, .158, .014, CLAY, .85).band(.41, .158, .006, GOLD, .85, true); curls(m, .12);
    m.turn([[.088, .725], [.086, .77], [.078, .83], [.066, .875], [.03, .885], [.013, .895], [.002, .945]], CREAM, 1.04).band(.735, .09, .012, GOLD, 1.04, true).band(.8, .083, .006, CLAY, 1.04).band(.85, .073, .006, CLAY, 1.04); // the tall hat with its point
    for (const k of [-1, 1]) m.limb([k * .03, .74, -.09], [k * .045, .56, -.13], .014, CLAY, .018).ball([k * .082, .69, .012], [.012, .02, .012], GOLD, true);
    m.at([-.17, .44, .17], [.35, 0, .42], 1, () => { m.rod([0, -.09, 0], [0, .27, 0], .012, WOOD).ball([0, .29, 0], [.036, .04, .036], GOLD, true).ring([0, .262, 0], .02, .006, BRONZE, [PI / 2, 0, 0]); });
    m.at([.24, 0, .1], [0, 0, 0], 1, () => { m.rod([0, .02, 0], [0, 1.2, 0], .012, WOOD); });
    m.at([.1, 1.12, .03], [0, 0, 0], 1, () => { const n = 12, f = (u, v) => { const a = u * PI * 2, r = .29 * v; return [Math.sin(a) * r, .1 * (1 - v * v) - .004 * Math.cos(a * n), Math.cos(a) * r]; };
      for (let i = 0; i < n; i++) m.sheet((u, v) => f((i + u) / n, v), 4, 6, i % 2 ? CREAM : CLAY); m.ring([0, .002, 0], .29, .009, GOLD, [PI / 2, 0, 0]); for (let i = 0; i < 24; i++) { const a = i / 24 * PI * 2; thread(m, [Math.sin(a) * .29, 0, Math.cos(a) * .29], [Math.sin(a) * .295, -.045, Math.cos(a) * .295], .009, i % 2 ? NILE : CREAM, .006); }
      m.ball([0, .115, 0], .018, GOLD, true).rod([.14, -.02, .07], [0, .09, 0], .008, WOOD); });
  },
  SB(m) { // the shield-bearer: scale armour, a spear, and the great reed shield that covers two
    man(m, { tunic: CLAY, trim: CREAM, skin: SKIN, ...boots, l: [-.13, .42, .16], r: [.25, .45, .06] }); cloth(m, CREAM); scale(m); curls(m); point(m); m.at([.15, .37, -.03], [.35, 0, -.12], 1, () => m.box([0, -.1, 0], [.03, .2, .016], NIGHT).box([0, -.2, 0], [.042, .022, .022], GOLD, [0, 0, 0], true).rod([0, 0, 0], [0, .06, 0], .012, CREAM).ball([0, .065, 0], .017, GOLD, true)); spear(m, .25, .06, 1.08); pavise(m, [-.105, 0, .235], [0, -.18, 0]);
  },
  AB(m, drawn) { // the archer: scale armour, an angular bow drawn to the ear, the quiver on his back
    const G = drawn ? LOW : [-.13, .575, .29], D = drawn ? WALK.hand : [.1, .63, .04]; man(m, { tunic: NILE, trim: CREAM, skin: SKIN, ...boots, bracer: LEATHER, l: G, r: D }); cloth(m, CREAM); scale(m); curls(m); point(m);
    drawn ? slack(m, G, 1.1, ANGLE, 1, '#8a4a26', .0155, GOLD) : bow(m, G, D, ANGLE, 1, '#8a4a26', .0155, GOLD); sidearm(m, drawn, { ...WALK, L: .31, guard: .06 }); arrows(m, [.08, .53, -.15], [.12, 0, -.42], 8, CLAY); m.at([.004, .5, 0], [0, 0, -.8], [1, 1, .78], () => m.ring([0, 0, 0], .165, .0095, CLAY, [PI / 2, 0, 0], false));
  },
  CH(m) { // the heavy chariot: four horses abreast, eight-spoked wheels, a driver, an archer and a shield
    m.at([0, 0, .01], [0, 0, 0], .6, () => m.small(() => {
      [-.36, -.12, .12, .36].forEach((x, i) => m.at([x, 0, .27 - (i === 0 || i === 3 ? .03 : 0)], [0, 0, 0], [.92, .98, .94], () => { horse(m, [BAY, '#4b2e1e', '#7d4e2f', '#3c261a'][i], MANE, { walk: i % 2 === 0, bridle: CLAY }); harness(m, i % 2 ? CLAY : NILE); }));
      m.rod([-.42, .52, .36], [.42, .52, .36], .017, WOOD).ball([-.42, .52, .36], .024, GOLD, true).ball([.42, .52, .36], .024, GOLD, true).rod([0, .24, -.3], [0, .5, .36], .019, WOOD); // yoke and pole
      const z0 = -.46; m.at([0, 0, z0], [0, 0, 0], 1, () => {
        m.box([0, .27, 0], [.42, .035, .33], WOOD); // the box: a rail front and sides, painted boards
        for (const [p, s, r] of [[[0, .41, .16], [.42, .27, .02], 0], [[-.2, .41, 0], [.32, .27, .02], PI / 2], [[.2, .41, 0], [.32, .27, .02], PI / 2]]) m.at(p, [0, r, 0], 1, () => { m.box([0, 0, 0], s, NILE); for (const y of [-.12, .125]) m.box([0, y, 0], [s[0] + .012, .026, .034], GOLD, [0, 0, 0], true); for (const x of [-.1, .1]) for (const k of [-1, 1]) m.at([x, 0, k * .013], [0, k < 0 ? PI : 0, 0], 1, () => rosette(m, .06, CREAM, CLAY)); });
        for (const k of [-1, 1]) m.as(k < 0 ? 'w0' : 'w1', [k * .28, .235, -.03], () => { const x = k * .28, r = .215; m.ring([x, .235, -.03], r, .024, WOOD, [0, PI / 2, 0], false).ring([x, .235, -.03], r + .02, .009, IRON, [0, PI / 2, 0]).cyl([x, .235, -.03], .04, .04, .075, BRONZE, [0, 0, PI / 2], true); for (let i = 0; i < 8; i++) { const a = i * PI / 4; m.rod([x, .235, -.03], [x, .235 + Math.cos(a) * r, -.03 + Math.sin(a) * r], .0135, CREAM); } for (let i = 0; i < 16; i++) { const a = i * PI / 8 + .1; bead(m, [x, .235 + Math.cos(a) * (r + .026), -.03 + Math.sin(a) * (r + .026)], .009, IRON); } });
        m.rod([-.28, .235, -.03], [.28, .235, -.03], .018, shade(WOOD, .7));
        m.at([-.1, .28, .01], [0, 0, 0], .8, () => { man(m, { tunic: CLAY, trim: CREAM, skin: SKIN, legs: '#5b3a26', l: [-.07, .5, .22], r: [.1, .5, .22] }); scale(m); curls(m); point(m); });
        for (const x of [-.36, -.12, .12, .36]) m.rod([-.1 + x * .15, .69, .19], [x, .63, .62], .0055, CLAY); // the reins
        m.at([.11, .28, .02], [0, 0, 0], .8, () => { const G = [-.1, .6, .3], D = [.12, .64, .05]; man(m, { tunic: NILE, trim: CREAM, skin: SKIN, legs: '#5b3a26', bracer: LEATHER, l: G, r: D }); scale(m); curls(m); point(m); bow(m, G, D, ANGLE, .8, '#8a4a26', .017, GOLD); });
        m.at([-.02, .28, -.12], [0, -2.5, 0], .76, () => { man(m, { tunic: CREAM, trim: NILE, skin: SKIN, legs: '#5b3a26', l: [-.12, .47, .19], r: [.2, .4, .05] }); scale(m); curls(m, .06); point(m, BRONZE); buckler(m, [-.1, .47, .235], [0, -.15, 0], .15, CLAY, NIGHT); }); // he guards the open back
 m.at([-.215, .44, -.05], [.3, 0, .1], 1, () => arrows(m, [0, 0, 0], [0, 0, 0], 7, CLAY));
      }); }));
  },
  HO(m) { // the horseman: scale armour, a long lance, a fringed cloth for a saddle
    horse(m, '#7d4e2f', MANE, { walk: true, cloth: NILE, bridle: CLAY }); harness(m); for (const k of [-1, 1]) for (let i = 0; i < 9; i++) thread(m, [k * .128, .4, -.13 + i * .025], [k * .131, .362, -.13 + i * .025], .008, i % 2 ? CREAM : CLAY, .006);
    saddle(m, () => { rider(m, { tunic: CLAY, trim: CREAM, skin: SKIN, legs: '#5b3a26', r: [.21, .24, .08], l: [-.15, .16, .16] }); seat(m, () => { scale(m); curls(m, .085); point(m); });
      m.at([.21, .24, .08], [.42, 0, 0], 1, () => { m.rod([0, -.3, 0], [0, .52, 0], .013, WOOD).cone([0, .57, 0], .023, .11, STEEL, [0, 0, 0], true, 6); tassel(m, [0, .5, 0], CLAY, 7, .06, .02); });
      m.at([-.04, .1, -.12], [.5, 0, .5], 1, () => arrows(m, [0, 0, 0], [0, 0, 0], 6, NIGHT)); });
  },
  AL(m) { // the levied spearman of the west: a crested helmet, crossed belts with a bronze plate, a reed shield
    man(m, { tunic: CREAM, trim: NILE, skin: '#a86f48', legs: '#a86f48', wraps: CREAM, shoe: '#3a261a', l: [-.13, .42, .18], r: [.24, .45, .08] }); fringe(m, .222, .164, NILE); m.band(.385, .125, .017, NILE, .84); curls(m, .06); crested(m, CLAY);
    for (const k of [-1, 1]) m.at([0, .492, 0], [0, 0, k * .78], [1, 1, .77], () => m.ring([0, 0, 0], .163, .0115, CLAY, [PI / 2, 0, 0], false)); m.ball([0, .5, .118], [.042, .042, .014], BRONZE, true);
    m.at([-.11, .41, .235], [0, -.15, 0], 1, () => { const R = .185; m.add(discGeo(), LEATHER, [0, 0, -.008], [PI / 2, 0, 0], [R * .97, .022, R * .97]).add(discGeo(), WICKER, [0, 0, 0], [PI / 2, 0, 0], [R, .02, R]); for (let i = 1; i < 6; i++) m.ring([0, 0, .011], R * i / 6, .0125, i % 2 ? shade(WICKER, .8) : WICKER, [0, 0, 0], false); m.ring([0, 0, .006], R, .014, LEATHER, [0, 0, 0], false).ball([0, 0, .02], [.045, .045, .03], BRONZE, true); });
    spear(m, .24, .08, 1.0);
  },
};

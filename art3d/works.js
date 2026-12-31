// The town's works, drawn a square at a time: a stone wall with battlements, its towers, the gate, a ladder against it.
// The outside is toward the far edge (-z). A piece stands on the walk, so the battlements hang out over the foot of the wall
// on corbels, clear of his base. Shapes from memory of plain medieval curtain walls, not after one town.
const STONE = ['#b3a992', '#9f9682', '#c1b8a2', '#8f8675'], DARK = '#5d564a', OAK = ['#7a5532', '#6b4828', '#86603a'], IRON = '#3c3a38';
export const WALK = .5, TOWER_WALK = .74;

export function works(m, rnd) {
  const pick = (a, b, c) => STONE[Math.floor(rnd(a, b, c) * 4)];
  // Fitted stones across one face, from the ground to `top`. dir -1 is the outer face, 1 the inner.
  function face(x, z, dir, top, w = 1, off = .5, slit = false) {
    const n = Math.round(top / .1), h = top / n;
    for (let y = 0; y < n; y++) { let a = -w / 2, i = 0; while (a < w / 2 - .01) { let s = .17 + rnd(y * 3 + dir, x * 5 + i, 4) * .13; if (w / 2 - a - s < .1) s = w / 2 - a;
      m.box([x + a + s / 2, (y + .5) * h, z + dir * (off + .004 + rnd(y, i, x * 3) * .012)], [s - .012, h - .012, .05], pick(y * 7 + i, x + 9, z + dir)); a += s; i++; } }
    if (slit) m.box([x, top * .56, z + dir * (off + .03)], [.12, top * .5, .02], STONE[2]).box([x, top * .56, z + dir * (off + .04)], [.032, top * .4, .012], '#1d1712').box([x, top * .56, z + dir * (off + .04)], [.08, .026, .011], '#1d1712');
  }
  const paving = (x, y, z, light) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m.box([x - .333 + i * .333, y - .012, z - .32 + j * .333], [.32, .03, .32], light ? ['#c8bea6', '#bfb59c'][(i + j) % 2] : ['#a59c86', '#9c937d'][(i + j) % 2]); };
  // The breastwork: a low wall with three merlons to a square, each with a sloped cap. `y` is the walk.
  function battlement(x, y, z, w = 1, n = 3, turn = 0) {
    m.at([x, y, z], [0, turn, 0], 1, () => { m.box([0, .035, 0], [w, .13, .1], STONE[1]).box([0, -.035, .01], [w, .03, .13], STONE[2]);
      for (let i = 0; i < n; i++) { const a = (i + .5) / n * w - w / 2; m.box([a, .165, 0], [w / n * .6, .14, .1], pick(i, x * 3, y + turn)).box([a, .245, 0], [w / n * .66, .026, .125], STONE[2]).box([a, -.085, .035], [.07, .08, .07], STONE[3]); } });
  }
  function rampart(x, z, light) { m.box([x, WALK / 2 - .01, z], [1, WALK - .03, 1], DARK); face(x, z, -1, WALK - .03); face(x, z, 1, WALK - .03); paving(x, WALK, z, light); battlement(x, WALK + .02, z - .535); }
  function tower(x, z, light) {
    const H = TOWER_WALK; m.box([x, H / 2 - .01, z], [1.03, H - .03, 1.03], DARK); face(x, z, -1, H - .03, 1.06, .53, true); face(x, z, 1, H - .03, 1.06, .53);
    for (const k of [-1, 1]) for (let y = 5; y < 7; y++) for (let i = 0; i < 4; i++) m.box([x + k * .528, .1 * y + .06, z - .39 + i * .26], [.03, .09, .245], pick(y, i, x + k)); // the sides show above the wall
    paving(x, H, z, light); battlement(x, H + .02, z - .565, 1.2, 3);
    for (const k of [-1, 1]) battlement(x + k * .545, H + .02, z - .06, .92, 2, Math.PI / 2 * -k);
  }
  // hits: blows the gate has taken (0 to 2); 3 is a broken gate, its leaves on the ground.
  function gate(x, z, hits) {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) m.box([x - .37 + i * .185, .004, z - .4 + j * .2], [.17, .03, .185], ['#8d8473', '#9a917e', '#827a6a'][Math.floor(rnd(i, j, 5) * 3)], [0, (rnd(j, i, 2) - .5) * .12, 0]);
    for (const k of [-1, 1]) for (let y = 0; y < 5; y++) for (const d of [-.44, -.2, .06, .32]) m.box([x + k * .478, .05 + y * .098, z + d], [.05, .09, .24], pick(y, d * 9, k)); // the passage's sides
    pennons(x, z);
    if (hits < 3) {
      for (const k of [-1, 1]) m.at([x + k * .455, 0, z - .47], [0, k * -.05 * hits, hits > 1 ? k * .035 : 0], 1, () => {
        for (let i = 0; i < 4; i++) { const gone = hits > 1 && i === 3 ? .17 : hits > 0 && i === 3 && k > 0 ? .1 : 0; m.box([-k * (.055 + i * .108), .255 - gone / 2, 0], [.1, .47 - gone, .05], OAK[(i + (k > 0 ? 1 : 0)) % 3]); }
        for (const y of [.12, .38]) { m.box([-k * .21, y, -.031], [.4, .035, .016], IRON); for (let i = 0; i < 4; i++) m.ball([-k * (.055 + i * .108), y, -.042], [.013, .013, .01], '#8b9196', true, 0); m.box([-k * .21, y, .031], [.4, .05, .016], OAK[1]); }
      });
      if (hits < 2) m.box([x, .27, z - .425], [.5, .05, .04], OAK[2]); // the bar across the inside
      m.box([x, WALK - .005, z - .5], [1, .05, .15], STONE[3]); battlement(x, WALK + .02, z - .535);
    } else {
      for (const k of [-1, 1]) m.at([x + k * .5, WALK + .02, z - .535], [0, 0, 0], 1, () => m.box([-k * .06, .03, 0], [.12, .1, .1], STONE[1], [0, 0, k * .2]));
      for (const [a, d, r, o] of [[-.3, -.62, .4, 0], [.27, -.56, -.5, 1], [-.36, .3, 1.2, 2], [.36, .12, 1.4, 0], [.1, -.7, .1, 1]]) m.box([x + a, .035, z + d], [.09, .025, .34], OAK[o], [0, r, .08]);
      for (let i = 0; i < 9; i++) { const k = i % 2 ? 1 : -1; m.ball([x + k * (.33 + rnd(i, 1, 1) * .14), .04, z - .5 + rnd(i, 2, 2) * .8], [.05 + rnd(i, 3, 3) * .03, .04, .05], STONE[i % 4], false, 0); }
    }
  }
  // Where the great gun has brought the wall down: a slope of its own stone, and the torn ends on either side.
  function gap(x, z) {
    for (const k of [-1, 1]) for (let y = 0; y < 5; y++) for (const d of [-.38, -.12, .14, .38]) m.box([x + k * (.455 + .01 * y), .05 + y * .098, z + d], [.09 - y * .012, .09, .25], pick(y, d * 9, k));
    for (let i = 0; i < 26; i++) { const a = (rnd(i, x, 1) - .5) * .8, b = (rnd(i, z, 2) - .5) * .95, s = .05 + rnd(i, 3, x) * .06; m.box([x + a, .025 + Math.max(0, .1 - Math.abs(b) * .16) * rnd(i, 5, 5), z + b], [s * 1.5, s, s * 1.2], STONE[i % 4], [rnd(i, 6, 1) - .5, rnd(i, 7, 2) * 3, rnd(i, 8, 3) - .5]); }
  }
  // A pennon on each side of the gate, so it can be picked out from above.
  const pennons = (x, z) => { for (const k of [-1, 1]) (m.flown ||= []).push([x + k * .5, .97, z - .506]) && m.rod([x + k * .5, WALK, z - .5], [x + k * .5, 1.16, z - .5], .012, '#5b3d24').ball([x + k * .5, 1.17, z - .5], [.02, .02, .02], '#dba93c', true).slab([[0, 0], [0, .17], [.27, .085]], .01, '#b03022', [x + k * .5, .97, z - .505]).slab([[0, .05], [0, .12], [.16, .085]], .014, '#e3c063', [x + k * .5, .97, z - .507]); };
  // Against the outside, to one side of the square so that a man can stand at its foot.
  function ladder(x, z) { const A = [.3, .01, -.8], B = [.3, .86, -.585], w = .075, at = (t, k) => [x + A[0] + k * w, A[1] + (B[1] - A[1]) * t, z + A[2] + (B[2] - A[2]) * t];
    for (const k of [-1, 1]) m.rod(at(0, k), at(1, k), .017, '#a97c48'); for (let i = 1; i < 9; i++) m.rod(at(i / 9, -1), at(i / 9, 1), .011, '#c39a63'); }
  return { rampart, tower, gate, ladder, gap };
}

// The ram: a log with an iron head slung under a roof of planks and wet hides, on four wheels. It points toward +z, at the gate.
export function ramModel(m, cloth) {
  const P = '#8a6238', P2 = '#6f4c2c', HIDE = ['#8c7358', '#7a6148', '#997f62'];
  for (const k of [-1, 1]) { m.box([k * .2, .13, 0], [.045, .05, .78], P2); for (const z of [-.3, 0, .3]) m.rod([k * .2, .14, z], [k * .185, .37, z], .018, P); m.box([k * .19, .37, 0], [.04, .035, .8], P2);
    for (const z of [-.26, .26]) m.cyl([k * .255, .1, z], .1, .1, .04, P, [0, 0, Math.PI / 2], false, 16).cyl([k * .262, .1, z], .103, .103, .014, '#3c3a38', [0, 0, Math.PI / 2], true, 16).ball([k * .285, .1, z], [.018, .026, .026], '#3c3a38', true);
    m.at([k * .125, .475, 0], [0, 0, k * -.72], 1, () => { for (let i = 0; i < 5; i++) m.box([0, 0, -.33 + i * .165], [.33, .022, .16], i % 2 ? P : P2); for (let i = 0; i < 3; i++) m.box([k * .005, .016, -.27 + i * .27], [.34, .014, .255], HIDE[(i + (k > 0 ? 1 : 0)) % 3]); }); }
  for (const z of [-.26, .26]) m.rod([-.24, .1, z], [.24, .1, z], .018, P2);
  m.rod([0, .585, -.42], [0, .585, .42], .022, P2);
  for (const z of [-.24, .2]) for (const k of [-1, 1]) m.rod([k * .03, .56, z], [k * .05, .27, z], .007, '#cbb88e');
  m.rod([0, .25, -.4], [0, .25, .42], .058, '#5b3d24', .062).rod([0, .25, .4], [0, .25, .47], .07, '#4b4a48', .06, true).ball([0, .25, .475], [.06, .06, .045], '#4b4a48', true); for (const z of [-.3, .12]) m.ring([0, .25, z], .062, .008, '#3c3a38', [0, 0, 0], true);
  m.rod([0, .58, -.36], [0, .9, -.36], .01, P2).slab([[0, 0], [0, .13], [-.2, .065]], .008, cloth, [0, .76, -.364], [0, Math.PI / 2, 0]);
}

// The siege tower: a timber frame on four wheels, hides nailed over the front and sides, a fighting deck level with the wall and a bridge
// at the front, held upright until it lands. It points toward +z, at the town. `down`: standing at the wall with the bridge across the battlements.
export function towerModel(m, cloth, down = false) {
  const P = ['#8a6238', '#7a5532', '#96703f'], P2 = '#5f4126', HIDE = ['#8c7358', '#7a6148', '#997f62'], w = .33, d = .34, H = WALK;
  for (const x of [-1, 1]) { for (const z of [-1, 1]) m.box([x * w, H * .5 + .08, z * d], [.055, H - .1, .055], P2); // corner posts
    for (const y of [.12, H - .035]) m.box([x * w, y, 0], [.05, .05, d * 2 + .06], P2);
    m.rod([x * (w + .015), .15, -d], [x * (w + .015), H - .05, d], .016, P[2]);
    for (let i = 0; i < 4; i++) m.box([x * (w + .032), .3 + (i % 2) * .008, -.26 + i * .174], [.016, .3, .165], HIDE[(i + (x > 0 ? 1 : 0)) % 3], [0, 0, x * .02]); // hides
    for (const z of [-.22, .22]) m.cyl([x * (w + .07), .1, z], .1, .1, .045, P[0], [0, 0, Math.PI / 2], false, 16).cyl([x * (w + .078), .1, z], .103, .103, .014, '#3c3a38', [0, 0, Math.PI / 2], true, 16).ball([x * (w + .1), .1, z], [.018, .026, .026], '#3c3a38', true);
    if (down) continue; // the rail would stand up through the base of the man on the deck
    m.box([x * w, H + .16, -.03], [.035, .035, d * 2 - .02], P2); for (const z of [-d, 0, d - .06]) m.box([x * w, H + .08, z], [.04, .17, .04], P2); // the deck's rail
    for (let i = 0; i < 4; i++) m.box([x * (w + .002), H + .085, -.27 + i * .15], [.02, .13, .125], P[i % 3]); }
  for (let i = 0; i < 5; i++) m.box([-.26 + i * .13, .3, d + .032], [.124, .31, .018], HIDE[(i * 2) % 3]).box([0, H - .012, -.27 + i * .135], [w * 2, .024, .13], P[i % 3]);
  for (const z of [-.22, .22]) m.rod([-w - .08, .1, z], [w + .08, .1, z], .018, P2);
  for (const k of [-1, 1]) m.rod([k * .1, .02, -d - .16], [k * .1, H + .06, -d - .02], .014, P[2]); for (let i = 1; i < 7; i++) { const t = i / 7; m.rod([-.1, .02 + t * (H + .04), -d - .16 + t * .14], [.1, .02 + t * (H + .04), -d - .16 + t * .14], .01, '#c39a63'); } // the way up, at the back
  const L = down ? .4 : .42; m.at([0, H + .005, d + .015], [down ? -.86 : -Math.PI / 2 + .06, 0, 0], 1, () => { // the bridge, hinged at the deck
    for (let i = 0; i < 5; i++) m.box([-.24 + i * .12, 0, L / 2], [.114, .024, L], P[(i + 1) % 3]); for (const z of [.07, L - .06]) m.box([0, .018, z], [.6, .016, .04], P2);
    for (const k of [-1, 1]) m.box([k * .24, 0, L + .02], [.03, .03, .07], '#3c3a38', [0, 0, 0], true); });
  for (const k of [-1, 1]) { const e = down ? [k * .29, H + .29, d + .27] : [k * .29, H + .38, d + .03]; m.rod([k * w, down ? H : H + .17, -.1], e, .008, '#cbb88e'); }
  m.rod([-w, H, -d], [-w, H + .52, -d], .012, P2).slab([[0, 0], [0, .15], [-.24, .075]], .008, cloth, [-w, H + .36, -d], [0, Math.PI / 2, 0]);
}

// The great gun: iron staves hooped like a barrel, bedded in a timber block on the ground, a shield of planks before it that swings up to
// let it fire, and its stone balls beside it. It points toward +z, at the wall.
export function gunModel(m, cloth) {
  const P = ['#8a6238', '#7a5532', '#96703f'], P2 = '#5f4126', IRON = '#55585a', HOOP = '#3b3d3f', BALL = ['#b3aa97', '#a0978a', '#bdb5a3'];
  for (const k of [-1, 1]) { m.box([k * .17, .07, -.02], [.07, .14, .82], P2).box([k * .2, .17, -.12], [.05, .1, .56], P[0]); for (const z of [-.32, .02, .24]) m.rod([k * .21, 0, z], [k * .25, .25, z], .016, P2); }
  for (const [z, h, i] of [[-.36, .1, 0], [-.1, .1, 1], [.16, .13, 2], [.34, .15, 0]]) m.box([0, h / 2, z], [.4, h, .08], P[i]);
  for (const [i, h] of [[0, .2], [1, .3]]) m.box([0, h, -.43 - i * .055], [.36, h * .9, .05], P[i]); // the block that takes the kick
  const A = [0, .22, -.36], B = [0, .32, .42], at = (t) => [0, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
  m.rod(at(0), at(.36), .068, IRON, .068, true).rod(at(.34), at(1), .108, IRON, .118, true).rod(at(1), at(1.004), .072, '#141210', .072); // a narrow chamber, a wide barrel, the bore
  for (const t of [.03, .16, .3]) m.rod(at(t), at(t + .035), .08, HOOP, .08, true); for (const t of [.36, .47, .58, .69, .8, .94]) m.rod(at(t), at(t + .04), .124, HOOP, .124, true);
  for (const t of [.2, .55]) { const [, y, z] = at(t), r = t < .3 ? .09 : .13; for (const k of [-1, 1]) m.rod([k * r, y, z], [k * .19, .12, z], .011, '#cbb88e'); m.rod([-r, y + .02, z], [0, y + r, z], .011, '#cbb88e').rod([0, y + r, z], [r, y + .02, z], .011, '#cbb88e'); } // roped down
  for (const k of [-1, 1]) m.rod([k * .3, 0, .4], [k * .3, .62, .38], .022, P2).rod([k * .3, .5, .38], [k * .24, 0, .12], .014, P2); m.rod([-.32, .6, .385], [.32, .6, .385], .02, P2);
  m.at([0, .6, .39], [-1.15, 0, 0], 1, () => { for (let i = 0; i < 5; i++) m.box([-.22 + i * .11, -.17, 0], [.104, .34, .025], P[i % 3]); for (const y of [-.06, -.28]) m.box([0, y, .018], [.54, .03, .012], P2); }); // the shield, swung up
  for (const [x, y, z, i] of [[.36, .065, -.12, 0], [.36, .065, -.26, 1], [.36, .175, -.19, 2], [.36, .065, .02, 1]]) m.ball([x, y, z], [.065, .065, .065], BALL[i], false, 1);
  m.cyl([-.35, .08, -.24], .065, .065, .16, P[1], [0, 0, 0], false, 14).cyl([-.35, .1, -.24], .068, .068, .014, HOOP, [0, 0, 0], true, 14).cyl([-.35, .163, -.24], .05, .05, .006, '#1d1a17', [0, 0, 0], false, 12); // the powder
  m.rod([-.24, .1, -.42], [-.24, .92, -.42], .012, P2).slab([[0, 0], [0, .15], [-.24, .075]], .008, cloth, [-.24, .76, -.42], [0, Math.PI / 2, 0]);
}

// The village: a cottage whose roof has gone, so the man who holds it can be seen from above, and a loaded supply cart. rnd as in works().
export function cottage(m, x, z, rnd) {
  const DAUB = ['#d9c7a0', '#cdb98f', '#e0d0ac'], P = '#5f4126', FOOT = ['#9a917e', '#8a8171', '#aaa18d'], S = .455;
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) m.box([x - .36 + i * .18, .008, z - .36 + j * .18], [.172, .02, .172], ['#a98f63', '#9d8358', '#b39a6d'][Math.floor(rnd(i, j, 1) * 3)]);
  // side by side: a gap for a door toward each army, a window in each end wall
  const wall = (len, h, at, turn, door) => m.at(at, [0, turn, 0], 1, () => { const n = Math.round(len / .115);
    for (let i = 0; i < n; i++) { const a = -len / 2 + (i + .5) * len / n, mid = Math.abs(a) < .13, broken = rnd(i, at[0] * 9, at[2] * 7) * .09; if (door && mid) continue; m.box([a, .045, 0], [len / n - .006, .09, .085], FOOT[i % 3]);
      const t = !door && mid ? .1 : h - broken; m.box([a, .09 + t / 2, 0], [len / n + .001, t, .055], DAUB[(i + n) % 3]); }
    for (const a of door ? [-len / 2 + .02, -.14, .14, len / 2 - .02] : [-len / 2 + .02, -.13, .13, len / 2 - .02]) m.box([a, .2, 0], [.035, .4, .07], P); if (!door) m.box([0, .2, 0], [.27, .025, .072], P);
    for (const k of [-1, 1]) m.rod([k * .17, .1, .036], [k * (len / 2 - .05), .1 + h * .8, .036], .011, P).rod([k * .17, .1, -.036], [k * (len / 2 - .05), .1 + h * .8, -.036], .011, P); });
  wall(.93, .24, [x, 0, z - S], 0, true); wall(.93, .24, [x, 0, z + S], 0, true); wall(.9, .3, [x - S, 0, z], Math.PI / 2, false); wall(.9, .3, [x + S, 0, z], Math.PI / 2, false);
  for (let y = 0; y < 8; y++) for (const [a, b] of [[-.055, -.05], [.055, -.05], [-.055, .05], [.055, .05]]) m.box([x + .435 + a, .05 + y * .095, z - .435 + b], [.112, .088, .1], FOOT[(y + (a > 0 ? 1 : 0) + (b > 0 ? 1 : 0)) % 3]); m.box([x + .435, .815, z - .435], [.25, .03, .23], FOOT[0]).box([x + .435, .835, z - .435], [.12, .012, .11], '#2a1d12'); // the chimney
  m.rod([x - .455, .38, z - .47], [x - .455, .38, z + .47], .02, P).rod([x + .455, .38, z - .3], [x + .455, .38, z + .47], .02, P); // the plates the roof stood on
  for (let i = 0; i < 9; i++) { const a = rnd(i, 3, 3), b = rnd(i, 5, 5); m.rod([x - .47 - a * .03, .39 + (i % 3) * .015, z + .46 - i * .055], [x - .3 - b * .08, .46 + (i % 2) * .02, z + .44 - i * .055], .024, ['#c9a85c', '#b8964b', '#d6b86f'][i % 3], .014); } // what is left of the thatch
}
export function supplyCart(m, x, z) {
  const P = ['#8a6238', '#7a5532', '#96703f'], P2 = '#5f4126';
  m.at([x, .02, z], [0, .5, 0], 1.12, () => {
    for (let i = 0; i < 5; i++) m.box([-.2 + i * .1, .2, 0], [.094, .028, .66], P[i % 3]);
    for (const k of [-1, 1]) { for (const y of [.25, .32]) m.box([k * .25, y, 0], [.022, .055, .68], P[y > .3 ? 0 : 1]); for (const q of [-.3, 0, .3]) m.box([k * .266, .27, q], [.022, .19, .03], P2);
      m.cyl([k * .315, .155, -.02], .155, .155, .032, P2, [0, 0, Math.PI / 2], false, 18).cyl([k * .315, .155, -.02], .128, .128, .036, '#b39a6d', [0, 0, Math.PI / 2], false, 18).cyl([k * .33, .155, -.02], .032, .032, .04, P2, [0, 0, Math.PI / 2], false, 10);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; m.rod([k * .336, .155 - Math.sin(a) * .13, -.02 - Math.cos(a) * .13], [k * .336, .155 + Math.sin(a) * .13, -.02 + Math.cos(a) * .13], .011, P2); }
      m.rod([k * .17, .19, .3], [k * .13, .05, .66], .018, P2); }
    m.rod([-.33, .155, -.02], [.33, .155, -.02], .018, P2).box([0, .275, -.335], [.5, .12, .022], P[2]).box([0, .275, .335], [.5, .12, .022], P[2]);
    for (const [a, b] of [[-.13, -.2], [.12, -.2]]) { m.cyl([a, .31, b], .09, .09, .2, '#8a5f36', [0, 0, 0], false, 14).cyl([a, .31, b], .098, .098, .05, '#9a6c3f', [0, 0, 0], false, 14); for (const y of [.25, .37]) m.cyl([a, y, b], .1, .1, .014, '#4b4a48', [0, 0, 0], true, 14); } // casks
    for (let s = 0; s < 5; s++) { const a = -.17 + s * .085, y = .3 + (s % 2) * .07; m.at([a, y, .12], [0, (s - 2) * .06, 0], 1, () => { for (let i = 0; i < 5; i++) { const u = Math.cos(i * 1.257) * .021, v = Math.sin(i * 1.257) * .021; m.rod([u, v, -.18], [u, v, .15], .0065, '#d8bd8a').box([u, v, .13], [.004, .028, .06], i % 2 ? '#ece0c4' : '#b03022'); } m.ring([0, 0, -.04], .031, .006, '#6b4326', [0, 0, 0], false); }); } // sheaves of arrows
    m.ball([-.02, .34, -.02], [.17, .07, .1], '#cdb98f').rod([-.2, .3, -.03], [.2, .3, -.01], .012, '#6b4326');
  });
}

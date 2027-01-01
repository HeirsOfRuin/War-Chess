// A figure that can move its limbs. The board draws a whole army from merged models; only while a man walks or strikes is he
// taken out of that and drawn from this jointed copy of the same model, so nothing changes when he stands still again.
// The joints come from the builders in parts.js (hips, knees, shoulders, a horse's legs). What a man holds is found by
// touch: the shapes that meet his hand, and the shapes that meet those.
import { THREE, Model } from './kit.js';
const S = Math.sin, C = Math.cos, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
const soft = (k) => k * k * (3 - 2 * k);

// Do two shapes meet, to within `gap`? By points of one against the faces of the other: a long shaft has corners only at its ends.
const tri = new THREE.Triangle(), P = new THREE.Vector3(), Q = new THREE.Vector3();
function near(p, s, gap) {
  if (p[0] < s.lo[0] - gap || p[1] < s.lo[1] - gap || p[2] < s.lo[2] - gap || p[0] > s.hi[0] + gap || p[1] > s.hi[1] + gap || p[2] > s.hi[2] + gap) return false;
  P.fromArray(p); const v = s.v; for (let i = 0; i < v.length; i += 9) { tri.a.fromArray(v, i); tri.b.fromArray(v, i + 3); tri.c.fromArray(v, i + 6); if (tri.closestPointToPoint(P, Q).distanceToSquared(P) < gap * gap) return true; }
  return false;
}
function meet(a, b, gap) {
  for (let i = 0; i < 3; i++) if (a.lo[i] > b.hi[i] + gap || b.lo[i] > a.hi[i] + gap) return false;
  for (const [x, y] of [[a, b], [b, a]]) { const step = 3 * Math.max(1, Math.floor(x.v.length / 3 / 60)); for (let i = 0; i < x.v.length; i += step) if (near([x.v[i], x.v[i + 1], x.v[i + 2]], y, gap)) return true; }
  return false;
}
const box = (v) => { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (let i = 0; i < v.length; i++) { const k = i % 3; if (v[i] < lo[k]) lo[k] = v[i]; if (v[i] > hi[k]) hi[k] = v[i]; } return { lo, hi }; };

// What a man's work is: some hold still to a machine, bowmen shove with the bow, a slinger whirls, a flail's head whips over on its chain, a man-at-arms cuts with a sword as long as some spears, a Commander keeps the standard up and strikes with the other hand.
// 'ra' is the arm written at +x: the right arm of a man built through the mirror (buildTroop), a Commander's left.
const WORK = { SC: 'still', XB: 'still', LB: 'bow', AB: 'bow', VA: 'bow', FA: 'bow', JM: 'bow', HA: 'bow', SL: 'sling', FL: 'flail', MA: 'cut', BM: 'thrust', C: 'lead' };
export function makeRig(model, key) {
  const work = WORK[key] || (/x$/.test(key) ? 'cut' : ''); // x: his sword, axe or sabre is out
  const wagon = !!model.joints.w0, loose = [], hands = wagon ? {} : model.hands || {}; // a wagon's or a chariot's crew ride: only the wheels turn, and the team's legs
  if (wagon) for (const kind of ['paint', 'metal']) for (const p of model.parts[kind]) if (!/^[whk]\d$/.test(p[3] || '')) p[3] = 'body'; // four horses share one set of joints: they turn about the same height, so it serves for all
  for (const kind of ['paint', 'metal']) for (const p of model.parts[kind]) if (p[3] === null) loose.push(Object.assign({ p, v: p[0], held: '' }, box(p[0])));
  // Clothes and armour wrap the body's own axis, or sit small and close to it: never something he holds.
  const worn = (s) => { const w = s.hi.map((h, i) => h - s.lo[i]), c = s.hi.map((h, i) => (h + s.lo[i]) / 2); return (s.lo[0] < 0 && s.hi[0] > 0 && s.lo[2] < 0 && s.hi[2] > 0 && w[0] > .15 && w[2] > .13 && Math.max(...w) < .42) || (Math.hypot(c[0], c[2] + .02) < .135 && Math.max(...w) < .4); };
  const free = loose.filter((s) => !worn(s));
  for (const h of ['ra', 'la']) if (hands[h]) {
    const list = free.filter((s) => near(hands[h], s, .05)); for (const s of list) s.held += h;
    for (let i = 0; i < list.length; i++) for (const s of free) if (!s.held.includes(h) && meet(list[i], s, .012)) { s.held += h; list.push(s); }
  }
  // a flag or a sling's stone hangs clear of the pole or the cord it belongs to
  if (work === 'lead' || work === 'sling') for (const s of loose) { const x = model.flip ? -s.hi[0] : s.lo[0]; if (!s.held && s.lo[1] > (x > .12 ? .62 : .83) && (x > .12 || Math.abs(s.lo[2] + s.hi[2]) > .08)) s.held = 'ra'; }
  const both = free.some((s) => s.held === 'rala'), W = free.filter((s) => s.held.startsWith('ra'));
  for (const s of loose) s.p[3] = s.held === 'la' && !both ? 'la' : s.held ? (both ? 'ra' : 'rw') : 'body';
  // The weapon's point is its farthest corner from the hand; which way it points says how far it has to come down to be level.
  let far = 0, tilt = 0; if (hands.ra) for (const s of W) for (let i = 0; i < s.v.length; i += 3) { const y = s.v[i + 1] - hands.ra[1], z = s.v[i + 2] - hands.ra[2], d = Math.hypot(y, z) * (y > -.05 || z > .2 ? 1 : .3); if (d > far) { far = d; tilt = Math.atan2(z, y); } }
  // A Commander's weapon turns in his hand too: which way it points from his grip, from straight up (0) round to the front and down (a sheathed sword hangs behind him, past 3).
  let tiltL = 0; if (work === 'lead' && hands.la) { let d = 0; for (const s of loose) if (s.p[3] === 'la') { s.p[3] = 'lw'; for (let i = 0; i < s.v.length; i += 3) { const y = s.v[i + 1] - hands.la[1], z = s.v[i + 2] - hands.la[2], r = Math.hypot(y, z); if (r > d) { d = r; tiltL = Math.atan2(z, y); } } } if (tiltL < -.8) tiltL += 2 * Math.PI; }
  const groups = new Map(); for (const kind of ['paint', 'metal']) for (const p of model.parts[kind]) { const id = p[3] + '|' + kind; if (!groups.has(id)) groups.set(id, new Model()); groups.get(id).parts[kind].push(p); }
  const j = { ...(model.joints || {}) }; if (hands.ra) j.rw = { p: hands.ra, x: (j.ra || { x: [1, 0, 0] }).x, up: 'ra' }; if (work === 'lead' && hands.la) j.lw = { p: hands.la, x: (j.la || { x: [1, 0, 0] }).x, up: 'la' };
  return { work, meshes: [...groups].map(([id, m]) => { const [bone, kind] = id.split('|'); return { bone, kind, geometry: m.geometry(kind) }; }), joints: j, both, armed: W.length > 0, long: far > .42, tilt, tiltL, legs: !!j.lu, horse: !!j.h0, beast: !!j.e0 };
}

// The turn of every joint, for a pose. go: distance walked in squares; amt: 0 to 1, how much of a stride; hit: where he is in
// a blow (0 to 1 drawing back, 1 to 2 striking, 2 to 3 recovering); aim: 0 to 1, a bow brought down and up again.
export function pose(rig, o) {
  const r = {}, amt = o.amt || 0, bob = { y: 0 };
  if (rig.legs && amt) { const f = o.go * 8.2; for (const [u, l, ph] of [['lu', 'll', 0], ['ru', 'rl', Math.PI]]) { r[u] = .62 * S(f + ph) * amt; r[l] = .95 * Math.max(0, -C(f + ph)) * amt; } r.la = .1 * S(f + Math.PI) * amt; r.ra = .16 * S(f) * amt; bob.y = -.045 * Math.abs(S(f)) * amt; if (rig.work === 'still') r.la = r.ra = 0; else if (rig.work === 'lead') r.ra *= .3; else if (rig.both) { r.la = r.ra = .07 * S(f) * amt; if (rig.work === 'flail') r.fl = .22 * S(f - .8) * amt; } }
  if (rig.horse && amt) { const f = o.go * 6.6; [[0, 0], [1, .7], [2, 3.3], [3, 4]].forEach(([i, ph]) => { r['h' + i] = .72 * S(f + ph) * amt; r['k' + i] = 1.05 * Math.max(0, -C(f + ph)) * amt; }); bob.y = .05 * (.5 + .5 * S(f + 1)) * amt; bob.x = .07 * S(f) * amt; }
  if (rig.beast && amt) { const f = o.go * 5.5; [[0, 0], [1, 3.14], [2, 4.4], [3, 1.3]].forEach(([i, ph]) => { r['e' + i] = .32 * S(f + ph) * amt; }); bob.y = .02 * Math.abs(S(f)) * amt; r.trunk = .12 * S(f * .5) * amt; }
  if (rig.joints.w0 && amt) for (const w of ['w0', 'w1']) r[w] = -o.go * 8 * (o.back ? -1 : 1);
  if (o.hit > 0) { const h = o.hit, up = soft(clamp(h, 0, 1)), dn = clamp(h - 1, 0, 1), on = dn * dn, off = soft(clamp(h - 2, 0, 1)), run = (a, b) => mix(mix(a * up, b, on), 0, off);
    if (rig.beast) r.trunk = run(-.9, .5);
    else if (rig.work === 'still') ;
    else if (rig.work === 'bow') r.ra = r.la = run(-.45, .4);
    else if (rig.work === 'sling') r.ra = -2 * Math.PI * soft(clamp(h / 2, 0, 1)) * (h < 2 ? 1 : 0); // once round, and let go
    else if (rig.work === 'lead') { r.la = run(-1.9, -.8); r.lw = run(1.4 - rig.tiltL, 2.35 - rig.tiltL); r.ra = run(-.08, .1); } // up past his ear, and down level with the other man's chest
    else if (rig.work === 'flail') { const a = r.ra = r.la = run(-.8, .8); r.fl = mix(mix(1.3 * up, 4.9, Math.pow(dn, 1.5)), 2 * Math.PI, off) - a; } // the staff goes back and comes down; the head trails behind, passes over the top, lands out in front and falls to hang again
    else if (rig.work === 'thrust') { r.ra = r.la = run(.85, .1); } // a spear in both hands: levelled at the hip, and kept level as the whole man goes in behind it
    else if (rig.both) r.ra = r.la = rig.long ? run(-.75, .95) : run(-1.1, .35); // both hands on it: over the shoulder and down
    else if (o.cast && rig.armed) { r.ra = run(-2.6, -1.2); r.rw = run(3.85 - rig.tilt, 2.75 - rig.tilt); } // a pilum: carried up over the shoulder, level, and flung
    else if (rig.long && rig.armed && rig.tilt > .95) { const arm = run(-.45, 1.05); r.ra = arm; r.rw = run(.05, .6) - arm; } // a spear already level over the shoulder: drawn back and stabbed down
    else if (rig.long && rig.armed && rig.work !== 'cut') { const level = clamp(1.42 - rig.tilt, -.4, 1.5), arm = run(.45, -.75); r.ra = arm; r.rw = mix(level * up, level + (rig.horse ? .3 : 0), on) * (1 - off) - arm; } // a spear or lance: levelled, then driven home; from a saddle, down at him
    else { r.ra = run(-2.1, -.35); r.rw = run(-.35, rig.horse ? 1.3 : .95); r.la = run(-.15, .2); } // a sword or mace: up and over
  }
  if (o.aim > 0 && rig.work === 'bow') { const d = S(Math.PI * clamp(o.aim, 0, 1)); r.ra = r.la = (r.ra || 0) + .5 * d; }
  if (o.kick > 0 && rig.work === 'bow') { r.ra = (r.ra || 0) + .16 * S(Math.PI * clamp(o.kick, 0, 1)); }
  return { r, bob };
}

const M = new THREE.Matrix4(), T = new THREE.Matrix4(), R = new THREE.Matrix4(), ax = new THREE.Vector3();
// Set each mesh of an actor: base is where the whole figure stands.
export function stand(actor, rig, base, ps) {
  const done = {}, at = (b) => { if (done[b]) return done[b]; const j = rig.joints[b]; if (!j) return done[b] = done.body; const m = (j.up ? at(j.up) : done.body).clone(), a = ps.r[b];
    if (a) m.multiply(T.makeTranslation(...j.p)).multiply(R.makeRotationAxis(ax.fromArray(j.x), a)).multiply(T.makeTranslation(-j.p[0], -j.p[1], -j.p[2])); return done[b] = m; };
  done.body = base.clone().multiply(M.makeTranslation(0, ps.bob.y, 0)); if (ps.bob.x) done.body.multiply(M.makeRotationX(ps.bob.x));
  for (const o of actor.children) { o.matrix.copy(at(o.userData.bone)); o.matrixWorldNeedsUpdate = true; }
}

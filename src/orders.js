// Standing orders for the enemy in a campaign battle: what that army set out to do on the day (docs/FRAME-campaign.md, "How the enemy fights").
// The author: "Each campaign battle should be played historically by the bots." Before them Rome at Cannae stepped back 14 times and
// changed places 10 times against 13 steps forward (playtest 32). They lean on the bot's choice at the first move only, as src/plans.js does, and never on
// what it sees coming: a man worth taking is still taken and the Commander still saved.
//  men      the letters of src/mixes.js. files: only men standing on these files (0 to 9). from, to: plies. when: 'hidden' until the ambush is sprung, 'sprung' after.
//  drive    hundredths of a point for each square nearer the far edge (by the way he can walk, fords and all), more for the men behind, so the column stays packed.
//           It asks as much for a step back. lane: the files he makes for.
//  hunt     the same for each square nearer the closest enemy of these kinds.
//  behind   the same for each square nearer the ground behind the enemy's line.
//  stand    what a quiet move costs him: he keeps his place in the line.
//  alone    these stand in place of the army's general plan (src/plans.js); otherwise the two are added together.
//  relief:  men change places only to bring a fresh one up for a wounded one; anything else costs this.
'use strict';
const R = require('./war.js');
const { T, TER, SQ, typeOf, sideOf, rowOf, colOf } = R;
const HORSE = ['EQ', 'NU'];
const ORDERS = {
  // Drawn across the river after the Numidians, horse first, then the legions straight on through the ford and through the middle. Once out, the horse keep their
  // place until there is a man to take: sent to hunt horse they trotted about their own back rank for 14 of Rome's 47 turns (playtest 36, KILLGATE round 136).
  trebia: { relief: 60, list: [{ men: ['EQ'], to: 12, drive: 40 }, { men: ['EQ'], from: 13, stand: 25 }, { men: ['LG', 'AX', 'GA'], drive: 45, lane: [2, 7] }] },
  // On the march along the shore, looking for nobody. When the woods empty, the head of the column cuts its way on and the rest turn and fight.
  trasimene: { alone: true, relief: 60, list: [{ men: ['LG', 'AX', 'EQ'], when: 'hidden', drive: 45, lane: [2, 7] }, { men: ['LG', 'AX'], when: 'sprung', rows: 5, drive: 45 }, { men: ['EQ'], when: 'sprung', hunt: ['NU', 'GA', 'SL'], rate: 25 }] },
  // The great column: everything through the middle, the legions paid twice what the allies are. Paid alike, the allies went and the legions stood for 71 moves (playtest 37);
  // paid more than twice, the legions outran them and were cut up (round 136). The horse wait on the wings.
  cannae: { alone: true, relief: 60, list: [{ men: ['LG'], drive: 80, lane: [2, 7] }, { men: ['AX'], drive: 40, lane: [2, 7] }, { men: ['EQ'], stand: 25 }] },
  // Scipio lets the elephants come and go through the lanes while the horse clear the wings. Then the line goes in, and the horse come back behind it.
  zama: { relief: 60, list: [{ men: ['LG', 'AX'], to: 24, stand: 25 }, { men: ['LG', 'AX'], from: 25, drive: 45 }, { men: ['EQ', 'NU'], to: 60, hunt: HORSE, rate: 40 }, { men: ['EQ', 'NU'], from: 61, behind: 25 }] },
  // Žižka's enemies. Through the mud of the drained pond, knights and all, straight at the dam.
  sudomer: { list: [{ men: ['HK', 'MA', 'BM'], drive: 12 }] }, // in a body: at 45 they came up in ones and twos and lost 84 in 100
  // Only the eastern end of the hill could be climbed: everything on the files from f on.
  vitkov: { alone: true, list: [{ men: ['HK', 'MA', 'BM'], drive: 25, lane: [5, 9] }] },
  // The ring: the Hungarians ride round behind, the rest close from the front.
  kutna: { list: [{ men: ['HA'], to: 60, behind: 30 }, { men: ['HK', 'MA', 'BM'], drive: 35 }] },
  // Out of the valley road and up the slope at him, the wagons in the middle.
  malesov: { alone: true, list: [{ men: ['WW', 'FL', 'HK'], drive: 25, lane: [2, 7] }] },
  // Edward's enemies. Three schiltrons, straight up the hill on foot, and in step: driven harder they came up in ones and twos and lost 92 in 100.
  halidon: { list: [{ men: ['VB', 'MA'], drive: 12, lane: [1, 8] }] },
  // They hold their own bank and let him come to the ford; only when he is across, or long delayed, do they close.
  blanchetaque: { list: [{ men: ['XB', 'BM', 'MA'], to: 50, stand: 25 }, { men: ['HK'], to: 50, stand: 15 }, { men: ['BM', 'MA', 'HK'], from: 51, drive: 30 }] },
  // The Genoese go up first; then the knights, charge after charge, not waiting for anybody.
  crecy: { list: [{ men: ['XB'], to: 24, drive: 25 }, { men: ['HK'], from: 13, drive: 20, lane: [1, 8] }] },
  // Yoshitsune's enemies. The bridge is up and the far bank is held: they wait for him in the water, and then close. Waiting longer only drew battles out.
  uji: { list: [{ men: ['FA', 'GN', 'RT'], to: 30, stand: 25 }, { men: ['JM'], to: 30, stand: 15 }, { men: ['GN', 'RT', 'JM'], from: 31, drive: 30 }] },
  // Men who know how it ends, riding at whoever is nearest.
  awazu: { list: [{ men: ['JM', 'RT'], drive: 20 }] },
  // They were looking out to sea: nobody stirs at first, then they come to push him off the beach.
  yashima: { list: [{ men: ['FA', 'GN', 'RT', 'JM'], to: 16, stand: 25 }, { men: ['GN', 'RT', 'JM'], from: 17, drive: 20 }] },
  koromogawa: { list: [{ men: ['JM', 'RT', 'GN'], drive: 12, lane: [1, 8] }] },
  // Subutai's enemies. A nine days' chase had strung the Rus out: the horse comes on first and the foot when it can.
  kalka: { list: [{ men: ['HA', 'HL'], drive: 30 }, { men: ['VB', 'VH'], drive: 20 }] },
  // Trying to get through to their capital, all together.
  sanfeng: { list: [{ men: ['HL', 'LI'], drive: 12 }] },
  // Crossbows hold the water; the knights come out of the camp when it is light.
  mohi: { list: [{ men: ['XB', 'BM', 'HA'], to: 24, stand: 25 }, { men: ['HK'], to: 24, stand: 15 }, { men: ['HK', 'BM'], from: 25, drive: 15 }] },
  // Trajan's enemies. The Dacians come down the pass together.
  tapae: { list: [{ men: ['VC', 'GA'], drive: 15 }] },
  // A raid: the lancers ahead, the foot after them.
  adamclisi: { list: [{ men: ['HL'], drive: 22 }, { men: ['VC', 'GA'], drive: 15 }] },
  // They took their stand on the bank and tried to stop him landing.
  tigris: { list: [{ men: ['HA', 'LI'], to: 24, stand: 25 }, { men: ['HL'], to: 24, stand: 15 }, { men: ['HL', 'LI'], from: 25, drive: 18 }] },
  // Sennacherib's enemies. Elam's bowmen shoot first and the levy follows.
  kish: { list: [{ men: ['HO'], drive: 20 }, { men: ['AL', 'SB'], drive: 15 }] },
  diyala: { list: [{ men: ['AB', 'AL'], to: 20, stand: 20 }, { men: ['HO', 'CH', 'AL'], from: 21, drive: 18 }] },
  // 'Like locusts in the spring': all of them, all at once.
  halule: { list: [{ men: ['CH', 'HO', 'AL', 'SB'], drive: 15 }] },
  // Harald's enemies. The farmers came on in one mass; so did Harold's men, off the march.
  stiklestad: { list: [{ men: ['VB', 'VH'], drive: 15 }] },
  bulgaria: { list: [{ men: ['VB', 'VH', 'VA'], stand: 15 }] },
  // The English struck first, before he had everybody up.
  fulford: { list: [{ men: ['VB', 'VH'], to: 30, drive: 28 }, { men: ['VB', 'VH'], from: 31, drive: 12 }] },
  stamford: { list: [{ men: ['VH', 'VB'], drive: 15 }] },
};
const horse = (ty) => R.CAVALRY.has(ty), apart = (a, b) => Math.max(Math.abs(rowOf(a) - rowOf(b)), Math.abs(colOf(a) - colOf(b)));
// Steps from every square to the far edge's second row inside the lane, over ground this kind of man can cross.
function road(s, side, lane, cav) {
  const d = new Int8Array(SQ).fill(99), goal = side ? 1 : 8, q = []; for (let c = lane[0]; c <= lane[1]; c++) { const x = goal * 10 + c; if (R.passable(s.t[x], cav)) { d[x] = 0; q.push(x); } }
  for (let i = 0; i < q.length; i++) for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const r = rowOf(q[i]) + dr, c = colOf(q[i]) + dc, x = r * 10 + c; if (r < 0 || r > 9 || c < 0 || c > 9 || d[x] < 99 || !R.passable(s.t[x], cav)) continue; d[x] = d[q[i]] + 1; q.push(x); }
  return d;
}
// Read once a turn; the answer weighs any one move in hundredths of a point.
function brief(s, side, O, hidden) {
  const mine = [], foes = []; for (let q = 0; q < SQ; q++) if (s.b[q]) (sideOf(s.b[q]) === side ? mine : foes).push(q);
  const code = (q) => Object.keys(T).find((k) => T[k] === typeOf(s.b[q])), jobs = new Map(), back = side ? 0 : 9;
  for (const o of O.list) {
    if (s.ply < (o.from || 0) || s.ply > (o.to || 9999) || (o.when === 'hidden' && !hidden) || (o.when === 'sprung' && hidden)) continue;
    const men = mine.filter((q) => o.men.includes(code(q)) && !jobs.has(q) && (!o.files || (colOf(q) >= o.files[0] && colOf(q) <= o.files[1])) && (!o.rows || Math.abs(rowOf(q) - back) <= o.rows)); if (!men.length) continue;
    let to = null, rate = o.rate || o.drive || o.behind || 0, at = null;
    if (o.drive) { const by = [road(s, side, o.lane || [0, 9], false), road(s, side, o.lane || [0, 9], true)]; at = (q, m) => by[+horse(typeOf(s.b[m]))][q]; }
    else if (o.hunt) { const g = foes.filter((q) => o.hunt.includes(code(q))); if (!g.length) continue; at = (q) => Math.min(...g.map((x) => apart(q, x))); }
    else if (o.behind) at = (q) => Math.abs(rowOf(q) - back);
    const mean = at ? men.reduce((t, q) => t + at(q, q), 0) / men.length : 0;
    for (const q of men) jobs.set(q, { stand: o.stand || 0, rate: rate * (o.drive ? Math.min(1.8, Math.max(.4, 1 + .25 * (at(q, q) - mean))) : 1), at });
  }
  const step = (f, t) => { const j = jobs.get(f); return !j ? 0 : j.stand ? -j.stand : j.rate * (Math.min(30, j.at(f, f)) - Math.min(30, j.at(t, f))); };
  return (m) => {
    if (m.k === 'x') return s.w[m.f] !== s.w[m.to] ? 0 : -(O.relief || 0);
    if (m.k === 'l') { let v = 0; for (let i = 0; i < m.n; i++) v += step(m.f + i, m.to + i); return v; }
    return m.k === 'm' && !s.b[m.to] ? step(m.f, m.to) : 0;
  };
}
// An ordinary battle in the open, at the ford or in the village (KILLGATE round 122): the foot keep marching. 78 turns each in place of 90, and no weaker for it.
// England stands on its archers: marching took it from 45% to 27.
const FOOT = ['BM', 'MA', 'LI', 'GN', 'RT', 'VH', 'VB', 'LG', 'AX', 'AF', 'GA', 'FL', 'SB', 'AL'];
const marchOf = (army) => army === 'ENG' ? null : { relief: 0, list: [{ men: FOOT, drive: 20 }] };
module.exports = { ORDERS, brief, marchOf };

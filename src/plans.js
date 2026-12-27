// How each army fights: how much it cares about each of mind.js's notes. From 14,647 quick games in which both
// sides cared at random (KILLGATE round 67), -2 to 2; only what made a difference is written down. `go` notes count once it is time to strike.
'use strict';
const { NOTES } = require('./mind.js');
const PLANS = {
  ENG: { bare: -2, form: 2, shy: -2, wide: -2, mass: -2, guard: 2, close: -2, massGo: 2, closeGo: 2 },
  MON: { bare: -2, aim: 2, wide: -2, hurt: -2, prey: 2, close: -2, massGo: 2, closeGo: 2 },
  JPN: { bare: -2, form: 2, shy: -2, wide: -2, guard: 2, hurt: -2, prey: 2, close: -2, massGo: 2, closeGo: 2 },
  VIK: { bare: -2, aim: 2, guard: 2, prey: 2, close: -2, bareGo: 2, massGo: 2, closeGo: 2 },
  ROM: { bare: -1, form: 2, wide: -2, mass: -2, hurt: -2, close: -2, bareGo: 2, massGo: 2, closeGo: 2 },
  CAR: { bare: -2, form: 2, shy: -2, mass: -2, guard: 2, close: -2, massGo: 2, closeGo: 2 },
  HUS: { bare: -2, form: 2, shy: -2, mass: -2, hurt: -2, close: -2, bareGo: 2, closeGo: 2 },
};
const UNIT = 14; // hundredths of a point of army value, for one man doing it, at a care of 1
// The plan the bot is given (opts.plan). Changing it for each enemy was tried from the same games and won no more (65% against 69%, round 67),
// so what a setting knows of its enemy goes into the ground and the formation, and into when it strikes.
// press (off: no setting uses it; it halved the draws but won only 45% on new games, round 69): once it strikes it closes harder, and by turn 80 (ply 160) it strikes whatever the score. Without it two careful computers wait for each other: 30% of open-field
// games were drawn, 17% with one side pressing (round 69). Not the Hussites, whose way is to wait in the fort: it cost them 9 points in 100 (+-9).
const PRESS = { closeGo: 5, massGo: 4 }, PRESS_BY = 160, WAITS = ['HUS'];
function planFor(army, lead, press) {
  const own = PLANS[army]; if (!own) return null; const on = press && !WAITS.includes(army), care = on ? { ...own, ...PRESS } : own;
  return { w: NOTES.map((n) => UNIT * (care[n] || 0)), lead, patience: 24, by: on ? PRESS_BY : 0 };
}
// What each difficulty setting knows (docs/FRAME-tactics.md), by how many moves ahead it looks: 1 Sergeant, 2 Captain, 3 Marshal.
// ground, forms: how much of the enemy it sees when it lays tiles and chooses a formation (setup.js). lead: how many points ahead before it strikes; -99 is at once.
const WITS = [null, { ground: 1, forms: 1, lead: -99 }, { ground: 2, forms: 2, lead: 2 }, { ground: 3, forms: 3, lead: 2 }];
module.exports = { WITS, PLANS, planFor };

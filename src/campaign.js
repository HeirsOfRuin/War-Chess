// The campaign's battles (docs/FRAME-campaign.md). Playable one by one from the setup screen, in testing; the story, the pay and the
// army that lasts from battle to battle come later. foe: an army of src/mixes.js. role 'att': you storm; otherwise you stand at the bottom.
// The notes are from memory and encyclopedias until checked (docs/FRAME-campaign.md, "What was checked").
'use strict';
const { T } = require('./war.js');
const CAMPAIGNS = {
  hannibal: { name: 'Hannibal', army: 'CAR', battles: [
    { id: 'saguntum', name: 'Saguntum', year: '219 BC', foe: 'SAG', map: 'siege', role: 'att', note: 'A walled town in Spain, allied to Rome. It held out for about eight months, and its fall began the war.' },
    { id: 'trebia', name: 'Trebia', year: '218 BC', foe: 'TRB', map: 'ford', role: 'def', where: 'the reeds', hidden: [['a6', 'NU'], ['b6', 'GA'], ['a7', 'GA']],
      note: 'December. The Romans waded a cold river to reach ground Hannibal had chosen. Three of your men are hidden in the reeds on their side of it. Rome does not know; choose your moment.' },
    { id: 'trasimene', name: 'Trasimene', year: '217 BC', foe: 'TRS', map: 'lake', role: 'def', hidden: [['b6', 'NU'], ['a7', 'NU'], ['a6', 'GA'], ['b5', 'GA']],
      note: 'A Roman army caught on the march between a lake and the wooded hills. Four of your men start hidden in the woods. Rome does not know; choose your moment.' },
    { id: 'cannae', name: 'Cannae', year: '216 BC', foe: 'CNN', map: 'open', role: 'def', note: 'Rome brings half as many men again as you, packed deep. Don\'t meet them head on; get round them.' },
    { id: 'zama', name: 'Zama', year: '202 BC', foe: 'ZAM', map: 'open', role: 'def', note: 'The Numidians ride for Rome now, and lanes stand open for your elephants. Hannibal lost here.' },
  ] },
};
const battleOf = (id) => { for (const c of Object.values(CAMPAIGNS)) for (const b of c.battles) if (b.id === id) return { ...b, army: c.army, campaign: c.name }; return null; };
// A battle's hidden men, for rules.ambush. They are always the campaign army's.
const ambushOf = (b) => b && b.hidden ? { side: b.role === 'att' ? 1 : 0, where: b.where || 'the woods', men: b.hidden.map(([q, ty]) => ['abcdefghij'.indexOf(q[0]) + 10 * (q.slice(1) - 1), T[ty]]) } : null;
module.exports = { ambushOf, CAMPAIGNS, battleOf };

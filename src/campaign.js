// The campaign's battles (docs/FRAME-campaign.md). Playable one by one from the setup screen, in testing; the story, the pay and the
// army that lasts from battle to battle come later. foe: an army of src/mixes.js. role 'att': you storm; otherwise you stand at the bottom.
// The notes are from memory and encyclopedias until checked (docs/FRAME-campaign.md, "What was checked").
'use strict';
const CAMPAIGNS = {
  hannibal: { name: 'Hannibal', army: 'CAR', battles: [
    { id: 'saguntum', name: 'Saguntum', year: '219 BC', foe: 'SAG', map: 'siege', role: 'att', note: 'A walled town in Spain, allied to Rome. It held out for about eight months, and its fall began the war.' },
    { id: 'trebia', name: 'Trebia', year: '218 BC', foe: 'TRB', map: 'ford', role: 'def', note: 'December. The Romans waded a cold river to reach ground Hannibal had chosen.' },
    { id: 'trasimene', name: 'Trasimene', year: '217 BC', foe: 'TRS', map: 'open', role: 'def', note: 'A Roman army caught on the march beside a lake. The lake and the ambush are not built yet: for now it is an open field.' },
    { id: 'cannae', name: 'Cannae', year: '216 BC', foe: 'CNN', map: 'open', role: 'def', note: 'Rome brings half as many men again as you, packed deep. Don\'t meet them head on; get round them.' },
    { id: 'zama', name: 'Zama', year: '202 BC', foe: 'ZAM', map: 'open', role: 'def', note: 'The Numidians ride for Rome now, and lanes stand open for your elephants. Hannibal lost here.' },
  ] },
};
const battleOf = (id) => { for (const c of Object.values(CAMPAIGNS)) for (const b of c.battles) if (b.id === id) return { ...b, army: c.army, campaign: c.name }; return null; };
module.exports = { CAMPAIGNS, battleOf };

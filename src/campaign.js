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
  zizka: { name: 'Žižka', army: 'HUS', battles: [
    { id: 'sudomer', name: 'Sudoměř', year: '1420', foe: 'SUD', map: 'lake', role: 'def', note: 'March. A few hundred on the march, caught behind a dam between two ponds. Knights are coming across the drained one, through the mud.' },
    { id: 'vitkov', name: 'Vítkov Hill', year: '1420', foe: 'VTK', map: 'hill', role: 'def', note: 'July. The hill keeps the last road into Prague open. The crusaders can only come up the ridge at its eastern end.' },
    { id: 'kutna', name: 'Kutná Hora', year: '1421', foe: 'KTN', map: 'open', role: 'def', note: 'December. The king has the town behind you and his army all round you. Break it, and you are out.' },
    { id: 'brod', name: 'Německý Brod', year: '1422', foe: 'BRD', map: 'siege', role: 'att', note: 'January. The king has run for it over the frozen river. His men still hold the town.' },
    { id: 'malesov', name: 'Malešov', year: '1424', foe: 'PRG', map: 'hill', role: 'def', note: 'June. Hussites against Hussites: Prague and its Catholic allies, wagons and all, coming up at you out of the valley.' },
  ] },
  edward: { name: 'Edward III', army: 'ENG', battles: [
    { id: 'halidon', name: 'Halidon Hill', year: '1333', foe: 'HAL', map: 'hill', role: 'def', note: 'July. You are besieging Berwick, and the Scots have come to save it. They have to climb to you, on foot, behind their spears.' },
    { id: 'caen', name: 'Caen', year: '1346', foe: 'CAE', map: 'siege', role: 'att', note: 'July. The chief town of this end of Normandy, with the Constable of France to hold it.' },
    { id: 'blanchetaque', name: 'Blanchetaque', year: '1346', foe: 'BLQ', map: 'ford', role: 'def', note: 'August. The King of France is behind you and the Somme in front. There is one ford, for as long as the tide is out, and it is held.' },
    { id: 'crecy', name: 'Crécy', year: '1346', foe: 'CRE', map: 'hill', role: 'def', note: 'Two days later. You have stopped running and picked a hillside. Here come the King of France and his knights, with the Genoese crossbows in front.' },
    { id: 'calais', name: 'Calais', year: '1350', foe: 'CLS', map: 'siege', role: 'def', note: 'New Year\'s Day. Somebody has been paid to open a gate to the French. You heard of it in time.' },
  ] },
  yoshitsune: { name: 'Yoshitsune', army: 'JPN', battles: [
    { id: 'uji', name: 'Uji', year: '1184', foe: 'UJI', map: 'ford', role: 'def', note: 'Early in the year. Yoshinaka holds the capital, and his men have torn up the bridge. You will have to ride through the river.' },
    { id: 'awazu', name: 'Awazu', year: '1184', foe: 'AWZ', map: 'open', role: 'def', note: 'The next day or so. Yoshinaka is running, with the few who will not leave him. They are the best he had.' },
    { id: 'ichinotani', name: 'Ichi-no-Tani', year: '1184', foe: 'ICH', map: 'siege', role: 'att', where: 'the rocks above the fort', hidden: [['i1', 'JM'], ['j1', 'JM']], note: 'March. The Taira have a fort between the mountain and the sea. Two of your riders are in the rocks behind it, above the back row.' },
    { id: 'yashima', name: 'Yashima', year: '1185', foe: 'YSH', map: 'lake', role: 'def', note: 'The Taira have an island for a base and are watching the sea. You have come by land.' },
    { id: 'koromogawa', name: 'Koromogawa', year: '1189', foe: 'KRM', map: 'hill', role: 'def', note: 'Your brother wants you dead, and the last friend you had has a son who will oblige him.' },
  ] },
  subutai: { name: 'Subutai', army: 'MON', battles: [
    { id: 'kalka', name: 'Kalka', year: '1223', foe: 'KLK', map: 'ford', role: 'def', note: 'May. The princes of the Rus have been chasing you across the steppe for days. This is where you stop.' },
    { id: 'sanfeng', name: 'Sanfeng', year: '1232', foe: 'SNF', map: 'open', role: 'def', note: 'February. The last field army of the Jin is on its way home to save its capital, and you are in the road.' },
    { id: 'vladimir', name: 'Vladimir', year: '1238', foe: 'VLD', map: 'siege', role: 'att', note: 'February. The Grand Prince has gone to find an army. His city is on its own.' },
    { id: 'kiev', name: 'Kiev', year: '1240', foe: 'KIE', map: 'siege', role: 'att', note: 'The turn of the winter. A great city, a stubborn commander, and no prince in it.' },
    { id: 'mohi', name: 'Mohi', year: '1241', foe: 'MOH', map: 'ford', role: 'def', where: 'the reeds behind the camp', hidden: [['a10', 'HA'], ['b10', 'HA']], note: 'April. The King of Hungary holds the bridge. Two of your riders have crossed lower down and are behind him.' },
  ] },
  trajan: { name: 'Trajan', army: 'ROM', battles: [
    { id: 'tapae', name: 'Tapae', year: '101', foe: 'TPE', map: 'open', role: 'def', note: 'You have crossed the Danube. King Decebalus is waiting in the pass that leads to his capital.' },
    { id: 'adamclisi', name: 'Adamclisi', year: '102', foe: 'ADM', map: 'village', role: 'def', note: 'Winter. The Dacians are over the river and behind you, and they have brought Sarmatian lancers.' },
    { id: 'sarmizegetusa', name: 'Sarmize\u00adgetusa', year: '106', foe: 'SRM', map: 'siege', role: 'att', note: 'The second war. Decebalus has nothing left but his capital, up in the mountains.' },
    { id: 'tigris', name: 'The Tigris', year: '116', foe: 'TGR', map: 'ford', role: 'def', note: 'The far end of the empire. The other bank is full of riders, and they were not expecting boats.' },
    { id: 'hatra', name: 'Hatra', year: '117', foe: 'HTR', map: 'siege', role: 'att', note: 'A small city in a desert. There is hardly any water outside the walls, and there are a great many flies.' },
  ] },
  sennacherib: { name: 'Sennacherib', army: 'ASY', battles: [
    { id: 'kish', name: 'Kish', year: '703 BC', foe: 'KSH', map: 'open', role: 'def', note: 'You have been king two years. Somebody else is sitting on the throne of Babylon, and Elam has lent him its bowmen.' },
    { id: 'lachish', name: 'Lachish', year: '701 BC', foe: 'LCH', map: 'siege', role: 'att', note: 'The King of Judah has stopped paying. This is his second city.' },
    { id: 'diyala', name: 'The Diyala', year: '693 BC', foe: 'DYL', map: 'ford', role: 'def', note: 'You raided Elam from the sea. Elam came in behind you and took your son.' },
    { id: 'halule', name: 'Halule', year: '691 BC', foe: 'HLL', map: 'open', role: 'def', note: 'Babylon has bought itself every friend it could find, and they have all come at once.' },
    { id: 'babylon', name: 'Babylon', year: '689 BC', foe: 'BBL', map: 'siege', role: 'att', note: 'Elam cannot help it this time. There is only the city.' },
  ] },
  harald: { name: 'Harald', army: 'VIK', battles: [
    { id: 'stiklestad', name: 'Stiklestad', year: '1030', foe: 'STK', map: 'open', role: 'def', note: 'July. Your brother Olaf wants his kingdom back, and the farmers of Norway do not want him. You are fifteen.' },
    { id: 'sicily', name: 'Sicily', year: '1038', foe: 'SIC', map: 'siege', role: 'att', note: 'You work for the Emperor of the Greeks now, and he wants the island back a town at a time.' },
    { id: 'bulgaria', name: 'Bulgaria', year: '1041', foe: 'BLG', map: 'hill', role: 'att', note: 'The Bulgars have risen and crowned a man of their own. The Emperor has come himself, and brought you.' },
    { id: 'fulford', name: 'Fulford', year: '1066', foe: 'FUL', map: 'lake', role: 'def', note: '20 September. You are King of Norway and mean to be King of England. Two earls are in the road, in front of York.' },
    { id: 'stamford', name: 'Stamford Bridge', year: '1066', foe: 'STB', map: 'ford', role: 'def', note: '25 September. York has given in and you are not expecting anybody. There is a good deal of dust on the road.' },
  ] },
};
const battleOf = (id) => { for (const c of Object.values(CAMPAIGNS)) for (const b of c.battles) if (b.id === id) return { ...b, army: c.army, campaign: c.name }; return null; };
const roadOf = (id) => Object.keys(CAMPAIGNS).find((k) => CAMPAIGNS[k].battles.some((b) => b.id === id)) || null; // which campaign a battle belongs to
// A battle's hidden men, for rules.ambush. They are always the campaign army's.
const ambushOf = (b) => b && b.hidden ? { side: b.role === 'att' ? 1 : 0, where: b.where || 'the woods', men: b.hidden.map(([q, ty]) => ['abcdefghij'.indexOf(q[0]) + 10 * (q.slice(1) - 1), T[ty]]) } : null;
module.exports = { roadOf, ambushOf, CAMPAIGNS, battleOf };

// The campaign's pages. Nothing is said here that isn't in the "Safe to say" or "Disagreed" columns of docs/HISTORY-hannibal.md and docs/HISTORY-zizka.md, or plainly the game's own.
'use strict';
const STORY = { hannibal: {
  title: 'Hannibal\'s war', who: 'You lead the army of Carthage, 219 to 202 BC. One army, five battles: whoever falls stays fallen, unless you pay to replace him.',
  small: 'The armies are about a hundredth of the size they were, and Rome\'s soldiers are men from the game\'s other armies, repainted.',
  pages: {
    saguntum: { before: 'Saguntum is an ally of Rome, and you have come to take it. In history its defences were broken down one after another, a javelin struck Hannibal in the thigh, and the town fell in the eighth month.',
      won: 'The town is yours, as it was Hannibal\'s. Rome answers with war.', lost: 'The town still stands. In history it fell in the eighth month. You march on all the same, because the war won\'t wait.' },
    trebia: { before: 'Midwinter, raw and snowing. At dawn your Numidians cross the river and draw the Romans out, unfed, through the cold water. Some of your men lie hidden by the bank. Let Rome come, then call them out.',
      won: 'The Romans break in the snow. So it went in 218: Mago\'s hidden men struck them from behind.', lost: 'This time Rome keeps the river. In history the hidden men came out behind them, and the day was Hannibal\'s.' },
    trasimene: { before: 'June. A road runs between the hills and the lake, and fog lies on the water. The consul Flaminius is marching his army along it and has seen nobody. Your men are in the woods.',
      won: 'The column is destroyed. In history Flaminius died here with about 15,000 men. Hannibal lost some 1,500 to 2,500, most of them Gauls.', lost: 'The column cuts its way through. In history Flaminius died on this road, and about 15,000 with him.' },
    cannae: { before: '2 August. Rome has brought far more foot than you have, and means to go straight through your middle. Don\'t meet it head on; get round it. This is the hardest battle of the five.',
      won: 'It was the worst day Rome had known. The dead are argued over still: 70,000 in Polybius, 48,200 in Livy, about 30,000 to some historians now.', lost: 'The great column goes through. In history the ends of Hannibal\'s line closed round it, and it was the worst day Rome had known.' },
    zama: { before: 'Fourteen years on, and Scipio is the one attacking. Masinissa\'s Numidians ride for Rome now, and Scipio has left lanes through his ranks for your elephants. Hannibal lost here.',
      won: 'Hannibal lost this battle. You have won it. What that would have changed, nobody can say.', lost: 'So it went in 202: the horse came back and struck Hannibal from behind, and Carthage had lost the war.' },
  } }, zizka: {
  title: 'Žižka\'s war', who: 'You lead the Hussites, 1420 to 1424, behind Jan Žižka, who had lost one eye young and would lose the other in this war. One army, five battles: whoever falls stays fallen, unless you pay to replace him.',
  small: 'The armies are a fraction of the size they were, and the enemy\'s soldiers are men from the game\'s other armies, repainted.',
  pages: {
    sudomer: { before: '25 March. Your people are on the road and the king\'s men have caught them. You draw your few wagons up behind a dam between two ponds. One of the ponds has been drained, and the knights are coming across it through the mud.',
      won: 'You are still there when they give up. So it went in 1420: Žižka got his people away. They told it later that the women had spread cloths on the mud to catch the knights\' spurs.', lost: 'The knights get across. In history the mud and the wagons held them, and Žižka got away.' },
    vitkov: { before: '14 July. The crusade has come to Prague, and this hill keeps the last road into it open. You have a timber fort and very few men. The slopes are too steep everywhere but the east, so that is where they will come.',
      won: 'The crusaders go back down faster than they came. In history a relief party came out of the city and up through the vineyards, and some 400 or 500 knights were lost. The hill is called Žižkov now.', lost: 'The hill is lost, and the road with it. In history a relief party came up through the vineyards and threw the knights off it.' },
    kutna: { before: '21 December 1421. King Sigismund has the town, let in by people inside it, and his army is all round you. Žižka is wholly blind by now. Put the wagons together and break the ring.',
      won: 'You are out. In history the wagon column went through the king\'s line, guns firing. The king kept the town for a few weeks. Then Žižka came back.', lost: 'The ring holds this time. In history the wagon column broke through it, guns firing.' },
    brod: { before: 'January 1422. You came back, and the king is running for it. He has crossed the frozen Sázava. The chronicles say 548 of his knights went through the ice behind him. The town he left still has men on its wall.',
      won: 'The town is yours. In history it was sacked and burned, and a thousand or two of its people were killed. It was not a day to be proud of.', lost: 'The town holds. In history it was taken, sacked and burned, and the king was gone from Bohemia.' },
    malesov: { before: '7 June 1424. The crusaders are gone, and Hussites are fighting Hussites. Prague and its Catholic allies have followed you up a valley, wagons and all. You have stopped on the hill above the road and turned round.',
      won: 'Prague\'s army breaks in the valley. In history Žižka had wagons loaded with stones and sent them down the hill at it. He died that October, of plague, on campaign. They say he had never lost a battle.', lost: 'Prague takes the hill. Žižka never lost here: he sent wagons full of stones down on them. He died that October, of plague, on campaign.' },
  } }, edward: {
  title: 'Edward\'s war', who: 'You lead the English, 1333 to 1350, behind Edward III. One army, five battles: whoever falls stays fallen, unless you pay to replace him.',
  small: 'The armies are a fraction of the size they were, and the enemy\'s soldiers are men from the game\'s other armies, repainted.',
  pages: {
    halidon: { before: '19 July. You have Berwick shut in and the Scots have come to save it. You are on the hill between them and the town. Their knights have got down off their horses to walk with the spearmen, and they are coming up.',
      won: 'The Scots go down in heaps and the rest run. So it went in 1333: the archers did terrible work on the packed spearmen, and most of the rest was the chase. The Guardian of Scotland was killed, and several of his earls. Remember how it was done.',
      lost: 'The Scots have the hill. In history the archers did terrible work on the packed spearmen, and the Guardian of Scotland died there.' },
    caen: { before: '26 July. You have landed in Normandy, and Caen is the chief town of this end of it. The Constable of France is in it, with a thousand or so soldiers and every townsman who owns a weapon.',
      won: 'The town is yours in a day. So it was in 1346, and the Constable of France was taken prisoner. Then the army looted it for five days. By one account more than 5,000 were killed, soldiers and townspeople together.',
      lost: 'Caen holds. In history it fell in a day, some of the English crossing the river in the town\'s own boats. Then they looted it for five days.' },
    blanchetaque: { before: '24 August. The King of France is close behind you and the Somme is in front. There is one ford, about ten miles from the sea, and the tide has gone out. Godemar du Fay is on the far bank with crossbowmen and some thousands more.',
      won: 'You are over. In history the longbowmen stood in the river and shot until the crossbows stopped, and the French bank broke and ran. That got you two days.',
      lost: 'They keep you off the far bank. In history the longbowmen stood in the river and shot until the crossbows stopped, and the army got across.' },
    crecy: { before: '26 August. You have run far enough. You are on a hillside, on foot, the archers ready, and the King of France is coming at you with all he has. The Genoese crossbowmen are in front. Their big shields are still in the wagons.',
      won: 'The hill is yours. In history the knights rode up the hill time after time, fifteen times by one count, and every charge was thrown back.',
      lost: 'The knights have the hill. In history they rode at it time after time, fifteen times by one count, and every charge was thrown back.' },
    calais: { before: '1 January 1350. Calais has been yours for two years, and there is a truce. Geoffroi de Charny has paid one of your officers to open a gate tonight. You have come over from England to be there when he does.',
      won: 'Charny is your prisoner. In history you went out at them with your household knights. Froissart says you fought unknown, under Sir Walter Manny\'s banner, and gave a circlet of pearls to the French knight who had fought you best.',
      lost: 'The French have Calais. In history you went out at them with your household knights, and Charny ended the night a prisoner.' },
  } } };
module.exports = { STORY };

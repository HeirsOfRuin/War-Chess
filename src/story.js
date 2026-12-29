// The campaign's pages. Nothing is said here that isn't in the "Safe to say" or "Disagreed" columns of docs/HISTORY-hannibal.md, or plainly the game's own.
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
  } } };
module.exports = { STORY };

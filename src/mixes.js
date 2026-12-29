// Armies for the campaign made of men already in the game, repainted (the author, 2026-12-28: "just use a mix of troops we have already
// made elsewhere, but repaint them as needed"). A mix is an army like any other to the rules: a three-letter code, a roster and two formations.
// It has no turn of its own (no pits, no Tumen); each man keeps the rules of the army he comes from.
// units: letter -> [type, the army he is drawn as, how many, what he is called here]. plan: whose plan the computer borrows.
// paint: colours changed on his figure and badge, old -> new (art3d/troops.js). Rosters are the game's guess at what fought there, from memory until checked.
'use strict';
const { T } = require('./war.js');
const ROME = { '#a8291d': '#a4553a', '#b9c0c4': '#8d8f8a', '#2f6f86': '#d9c9a0', '#6d7d53': '#b08a5a' }; // the Republic's men: madder and undyed wool, dull iron, pale shields for the allies
const MIXES = {
  SAG: { name: 'Saguntum', plan: 'CAR', livery: '#e0683a', base: '#7a3b22', men: T.GA, paint: { '#1f7a75': '#8e2f24', '#c4702f': '#7d2a1e', '#5e2350': '#e4d8bd', '#2f6b3a': '#ece0c4', '#2f6f86': '#b07a3a' },
    units: { C: [T.C, 'CAR', 1, 'Commander'], F: [T.AF, 'CAR', 5, 'Spearmen'], S: [T.SL, 'CAR', 3, 'Slingers'], X: [T.AX, 'ROM', 6, 'Shield-men'], G: [T.GA, 'CAR', 6, 'Townsmen'], Q: [T.EQ, 'ROM', 2, 'Horsemen'] },
    rows: [['Behind the wall', 'Spearmen and townsmen on the wall, slingers over their shoulders.', ['__Q_C__Q__', 'GXXSSSXXXG', 'XGGFFFFFGG']], ['A deep centre', 'The best men behind the gate.', ['__QSCSQ___', '_XXFFFXXG_', 'XGGGFFSGGX']]] },
};
// The Republic against Hannibal: the same men, in the mix each battle is remembered for.
// Rule set 19 (KILLGATE rounds 115 and 116): the Trebia is 2 legionaries and 3 allies smaller than it was. Cannae is meant to be the hardest. Zama lost a legionary then and got him back in set 20 (round 119); Trasimene gained one in set 21 (round 121).
const LEGION = (name, n, rows, more = {}) => ({ name, plan: 'ROM', livery: '#c05a50', base: '#5c2c22', men: T.AX, paint: ROME, rows,
  units: { C: [T.C, 'ROM', 1, 'Consul'], L: [T.LG, 'ROM', n[0], 'Legionaries'], X: [T.AX, 'ROM', n[1], 'Italian allies'], Q: [T.EQ, 'ROM', n[2], 'Horsemen'], ...more } });
Object.assign(MIXES, {
  TRB: LEGION('Rome at the Trebia', [7, 4, 4], [['Two lines', 'Legionaries in a double line, allies on the wings, horse outside them.', ['Q___C___QQ', 'QG_LLLLXGX', 'XGXLLL__G_']], ['Horse in reserve', 'All four horsemen behind the line.', ['__QQCQQ___', '_XGLLLLX_X', 'XG_LLL__GG']]], { G: [T.GA, 'CAR', 4, 'Gauls'] }),
  TRS: LEGION('Rome at Trasimene', [9, 7, 3], [['On the march', 'Strung out along the shore, foot in the middle.', ['Q___C___QQ', 'X__LLLL__X', 'XXLLLLLXXX']], ['Closed up', 'The legions two deep.', ['_Q_QCQ____', 'X_LLLL___X', 'XXLLLLLXXX']]]),
  CNN: LEGION('Rome at Cannae', [8, 13, 2], [['The great column', 'Legions packed behind one another, allies to either side.', ['_X__C___XQ', 'QXXLLLLXXX', 'XXXLLLLXXX']], ['A broader front', 'More men in the first line.', ['QX__C__X_Q', 'XXXLLL_XXX', 'XXLLLLLXXX']]]),
  ZAM: LEGION('Rome at Zama', [8, 7, 2], [['Lanes for the elephants', 'Gaps left through the line; Masinissa\'s riders on one wing.', ['N___C___QQ', 'N_LLX_LL_X', 'NXLLXXLLXX']], ['Two lines', 'Legionaries in a double line, horse on both wings.', ['NN__C___QQ', 'N_XLLLLX__', 'XX_LLLLXXX']]], { N: [T.NU, 'CAR', 3, 'Masinissa\'s riders'] }),
});
module.exports = { MIXES };

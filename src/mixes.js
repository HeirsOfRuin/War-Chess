// Armies for the campaign made of men already in the game, repainted (the author, 2026-12-28: "just use a mix of troops we have already
// made elsewhere, but repaint them as needed"). A mix is an army like any other to the rules: a three-letter code, a roster and two formations.
// It has no turn of its own (no pits, no Tumen); each man keeps the rules of the army he comes from.
// arms: what is on its commander's badge, [quarters, the others, lilies?]; without it he would carry Edward III's.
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
// The kings' men, the crusaders and the Praguers against Žižka (docs/HISTORY-zizka.md). Knights and town foot are England's men repainted, the crossbowmen the Hussites',
// the Hungarian horse the Mongols'. even: a town besieged by the ordinary rules, a ram and a tower and one more of each man, not by a table.
const KNIGHTS = (name, livery, base, paint, units, rows, more = {}) => ({ name, plan: 'ENG', livery, base, men: T.BM, paint, rows, units: { C: [T.C, 'ENG', 1, 'Commander'], ...units }, ...more });
const PLAIN = { '#b27a2c': '#d9d2bd', '#8f1f16': '#d9d2bd' }; // the crossbowman's tall shield without the chalice, which was the Hussites' own sign
const K = (n, what = 'Knights') => [T.HK, 'ENG', n, what], M = (n, what = 'Men-at-arms') => [T.MA, 'ENG', n, what], B = (n, what = 'Foot') => [T.BM, 'ENG', n, what], X = (n) => [T.XB, 'HUS', n, 'Crossbowmen'];
Object.assign(MIXES, {
  SUD: KNIGHTS('The Iron Lords', '#6f95d6', '#2d3f63', { '#8c3a2c': '#3a4f7a', '#b03022': '#2f4f8f', '#2b4f94': '#e8dcc0' }, { K: K(4), M: M(10, 'Knights on foot'), B: B(9) },
    [['Across the drained pond', 'Knights on foot in front, the rest still mounted behind them.', ['_K_KCK_K__', '_BBMMMMBBB', 'BBMMMMMMBB']], ['Horse on the wings', 'The foot in the middle.', ['_BB_C_B___', 'KKBMMMMBKK', 'BBMMMMMMBB']]], { arms: ['#2f4f8f', '#e8dcc0'] }),
  VTK: KNIGHTS('The crusaders', '#c8c0ac', '#3a352c', { '#8c3a2c': '#3a3630', '#b03022': '#26231f', '#2b4f94': '#d8b24a', ...PLAIN }, { K: K(5, 'Knights of Meissen'), M: M(7), X: X(5), B: B(8) },
    [['Up the ridge', 'Knights leading, crossbows behind.', ['B_KXCXK___', 'BBKXXXKBMM', 'KBBMMMMMBB']], ['Foot first', 'The knights wait.', ['MK_KCK_K__', 'BBXXXXXKMB', 'BBMMMMMBBB']]], { arms: ['#26231f', '#d8b24a'] }),
  KTN: KNIGHTS('King Sigismund\'s army', '#c98ab0', '#552741', { '#8c3a2c': '#6a3350', '#b03022': '#7d2f5c', '#2b4f94': '#e3c25c', '#2f5fa0': '#8a3a3a', ...PLAIN }, { K: K(4), M: M(4), X: X(3), A: [T.HA, 'MON', 3, 'Hungarian horse'], B: B(6) },
    [['The ring closes', 'Hungarian horse on both wings.', ['A___C___AA', '_KX_XKXKK_', 'BBBMMMMBBB']], ['Horse massed', 'All the horse on one side.', ['____C__AAA', '_XXX__KKKK', 'BBBMMMMBBB']]], { arms: ['#7d2f5c', '#e3c25c'] }),
  BRD: KNIGHTS('Německý Brod', '#86b58c', '#2f4a38', { '#8c3a2c': '#45684c', '#b03022': '#3f6b4a', '#2b4f94': '#e8dcc0', ...PLAIN }, { K: K(1), M: M(2), X: X(1), B: B(9, 'Townsmen') },
    [['Behind the wall', 'Men-at-arms and townsmen on the wall, a crossbow over their shoulders.', ['____C_K___', '__BBX_B___', 'BBBMMBBB__']], ['A deep centre', 'The best men behind the gate.', ['___KC_____', '__BXBB____', '_BBBMMBBB_']]], { arms: ['#3f6b4a', '#e8dcc0'], even: true }),
  PRG: { name: 'The Praguers', plan: 'HUS', livery: '#e07a68', base: '#6b2323', men: T.FL, paint: { '#c9973a': '#c9c4b6', '#b27a2c': '#a03a30', '#7a2a1c': '#e6dcc4', '#b98d4a': '#d9d4c6', '#8a6238': '#86423a', '#765230': '#6e342e' },
    units: { C: [T.C, 'HUS', 1, 'Captain'], W: [T.WW, 'HUS', 3, 'War wagons'], F: [T.FL, 'HUS', 9, 'Town levy'], X: X(7), K: K(6, 'Catholic knights'), H: [T.HH, 'HUS', 1, 'Horsemen'] },
    rows: [['Out of the road', 'Wagons in front, knights behind them.', ['_KXKCKXKX_', '_XFXKXFXKH', 'FFFWWWFFFF']], ['The long column', 'Strung out along the valley road.', ['KKF_C_FKKX', 'HXXXXXXKK_', 'FFFWWWFFFF']]] },
});
// The Scots and the French against Edward III (docs/HISTORY-edward.md). The Scots' spearmen are the Vikings' free farmers: shoulder to shoulder they
// are a wall that one archer can't shoot into, as a schiltron was, and two can. The French are England's men in the King of France's blue and gold.
const LILIES = ['#24427e', '#24427e', 1]; // the King of France's arms
const FRANCE = { '#8c3a2c': '#3a5288', '#7c3328': '#4a4f63', '#b03022': '#2c4a9a', '#2b4f94': '#e3c25c', ...PLAIN };
Object.assign(MIXES, {
  HAL: KNIGHTS('The Scots', '#8fb4d9', '#2a4560', { '#b03022': '#3d6f9e', '#2b4f94': '#ece0c4', '#9a7a4a': '#7c8a6a', '#8f3a2a': '#3d6f9e', '#d9a93f': '#e8e0cc', '#3f6a50': '#3d5f80' }, { M: M(10, 'Knights on foot'), S: [T.VB, 'VIK', 16, 'Spearmen'], A: [T.VA, 'VIK', 3, 'Bowmen'] },
    [['Three schiltrons', 'Spearmen shoulder to shoulder, knights on foot among them.', ['SMAMCMAMSS', 'SSMSAMSMSS', 'SMSSMSSMSS']], ['One wide front', 'Hardly anyone but spears in the first line.', ['SAMMCMMASS', 'SMMSAMSMSS', 'SSSMSMSSSS']]], { arms: ['#d8b24a', '#3d6f9e'], plan: 'VIK' }),
  CAE: KNIGHTS('Caen', '#7f9be0', '#26386e', FRANCE, { K: K(1), M: M(3), X: X(3), B: B(11, 'Townsmen') },
    [['Behind the wall', 'Men-at-arms and townsmen on the wall, crossbows over their shoulders.', ['____C_K___', '_BBXXXBB__', 'BBBMMMBBBB']], ['A deep centre', 'The best men behind the gate.', ['___KC_____', '_BBXXXBBB_', 'BBBMMMBBB_']]], { arms: LILIES, even: true }),
  BLQ: KNIGHTS('Godemar du Fay\'s men', '#7f9be0', '#26386e', FRANCE, { K: K(4), M: M(4), X: X(5), B: B(8) },
    [['Facing the ford', 'Crossbows at the water, horse behind them.', ['__K_C_K___', 'BKBXXXXBKX', '_BBBMMMMBB']], ['Horse on the wings', 'The foot in the middle.', ['K___C____K', 'KBXXXXXBK_', 'BBBMMMMBBB']]], { arms: LILIES }),
  CRE: KNIGHTS('The King of France\'s army', '#7f9be0', '#26386e', FRANCE, { K: K(11), M: M(3), X: X(6), B: B(7) },
    [['Crossbows first', 'The Genoese in front, the knights crowding up behind them.', ['KKK_CKKKK_', 'KBMKMKMBKB', 'BBXXXXXXBB']], ['Horse on both wings', 'The King in the middle.', ['KKK_C_KKKK', 'KKBMMMBKKB', 'BBXXXXXXBB']]], { arms: LILIES }),
  CLS: KNIGHTS('Geoffroi de Charny\'s men', '#7f9be0', '#26386e', FRANCE, { K: K(4), M: M(5), X: X(4), B: B(8) },
    [['At the gate', 'The best men in the middle.', ['_K_KCK_K__', '_BXX_XXBB_', 'BBBMMMMMBB']], ['Spread along the wall', 'A ladder party on either side.', ['__KKCKK___', '_BXXBXXB__', 'BBBMMMMMBB']]], { arms: LILIES, even: true }),
});
// Samurai against samurai (docs/HISTORY-yoshitsune.md): our own men with other lacing. Yoshinaka's are green, the Taira red as their banners were, the north blue.
const SAMURAI = (name, livery, base, paint, n, men, rows, more = {}) => ({ name, plan: 'JPN', livery, base, men: T.GN, paint, rows, units: { C: [T.C, 'JPN', 1, 'Commander'], J: [T.JM, 'JPN', n[0], 'Mounted warriors'], R: [T.RT, 'JPN', n[1], 'Retainers'], A: [T.FA, 'JPN', n[2], 'Archers'], G: [T.GN, 'JPN', n[3], men] }, ...more });
const KISO = { '#37455f': '#33503d', '#2f3f5e': '#33503d', '#c5402a': '#4f8f63', '#a7663f': '#6f7f55', '#8d4a34': '#4d5f45' }, TAIRA = { '#37455f': '#5c2430', '#2f3f5e': '#5c2430', '#29231f': '#97281f', '#c5402a': '#e6cf86', '#a7663f': '#8a5a86', '#8d4a34': '#6d4a6b' }, NORTH = { '#c5402a': '#3f74b5', '#a7663f': '#63768c', '#8d4a34': '#41566e' };
Object.assign(MIXES, {
  UJI: SAMURAI('Yoshinaka\'s men', '#8fc49a', '#2c5a3f', KISO, [3, 5, 4, 8], 'Followers',
    [['On the far bank', 'Archers behind the shields, riders behind the archers.', ['_J__C_J_J_', '_ARARRARA_', '_GGGGGGGGR']], ['Watching both ends', 'Riders on the wings.', ['J___C___JJ', '_ARRARRA_A', '_GGGGGGGGR']]]),
  AWZ: SAMURAI('Yoshinaka\'s last men', '#8fc49a', '#2c5a3f', KISO, [5, 4, 1, 2], 'Followers',
    [['Those who are left', 'Riders round their lord.', ['__JJCJJ___', '_RJRA_R___', '___GRG____']], ['One last ride', 'Riders on both wings.', ['_J_JCJ_J__', '__R_ARRJ__', '___GRG____']]]),
  ICH: SAMURAI('The Taira', '#f0a08a', '#8c2420', TAIRA, [2, 6, 4, 10], 'Followers',
    [['Behind the wall', 'Shields and retainers on the wall, archers over their shoulders.', ['__GJCJG___', '_GARARARA_', 'GGGGRRRGGG']], ['A deep centre', 'The best men behind the gate.', ['__GJCJ____', '_GARRAARAG', 'GGGRRRGGGG']]], { even: true }),
  YSH: SAMURAI('The Taira at Yashima', '#f0a08a', '#8c2420', TAIRA, [2, 5, 4, 8], 'Followers',
    [['Between the woods and the water', 'Archers in the second line.', ['__J_C_J___', '_RARARA_RA', 'RGGGGGGGG_']], ['A wall of shields', 'Every shield in front.', ['__J_C_J___', 'R_ARARARAR', '_GGGGGGGG_']]]),
  KRM: SAMURAI('Yasuhira\'s men', '#8fb4e6', '#23406e', NORTH, [4, 5, 3, 8], 'Followers',
    [['Up to the house', 'Foot in front, riders on both wings.', ['_J_JCJ_J__', '_RARARA___', 'GGGGRRGGGG']], ['Riders first', 'The horse in the middle.', ['__JJCJJ___', '_RAR_ARA__', 'GGGGRRGGGG']]]),
});
// Subutai's enemies (docs/HISTORY-subutai.md). The Rus' are the Vikings' foot with armoured riders and Cuman bowmen, in red; the Jin are lancers, crossbows and
// spearmen in gold; Hungary is England's knights in green, with crossbows and light horse. The colours are ours.
const RUS = { '#3f6a50': '#a5352c', '#6f8f6a': '#a8794c', '#9a7a4a': '#9c6a48', '#2f5fa0': '#7d4a2c', '#6a3a28': '#8f2f28', '#7a2a1c': '#d8b24a', '#6f86a8': '#a8794c', '#c48f62': '#d8a67e' };
const JIN = { '#2f5fa0': '#b9862c', '#6f86a8': '#c9a862', '#6a3a28': '#94681f', '#7a2a1c': '#3a3026', '#7a3a26': '#94681f', '#a8452f': '#94681f', ...PLAIN };
const RUSSIAN = (name, n, rows, more = {}) => { const [H, L, A, B, S] = n, units = { C: [T.C, 'VIK', 1, 'Prince'] }; if (H) units.H = [T.VH, 'VIK', H, 'Guardsmen']; if (L) units.L = [T.HL, 'MON', L, 'Armoured riders']; if (A) units.A = [T.HA, 'MON', A, 'Cumans']; if (B) units.B = [T.VA, 'VIK', B, 'Bowmen']; units.S = [T.VB, 'VIK', S, more.town ? 'Townsmen' : 'Spearmen'];
  return { name, plan: 'VIK', livery: '#ee8f7c', base: '#7a2420', men: T.VB, paint: RUS, units, rows, ...(more.town ? { even: true } : {}) }; };
Object.assign(MIXES, {
  KLK: RUSSIAN('The Rus and the Cumans', [3, 3, 4, 2, 7], [['The chase', 'Cumans and riders out in front of the foot.', ['____CH____', '_HSBSSBSH_', 'AALSSLSLAA']], ['Closed up', 'Spearmen in front, horse on both wings.', ['_A_LCL__A_', 'ALHBHHB__A', '__SSSSSSS_']]]),
  SNF: { name: 'The Jin', plan: 'MON', livery: '#f0cf6a', base: '#77560f', men: T.LI, paint: JIN, units: { C: [T.C, 'MON', 1, 'Commander'], L: [T.HL, 'MON', 4, 'Heavy lancers'], X: X(3), S: [T.LI, 'MON', 10, 'Spearmen'] },
    rows: [['Dug in on the hill', 'Foot in front, lancers behind them.', ['__L_CL____', '__LXXLX___', 'SSSSSSSSSS']], ['Breaking out', 'Lancers on both wings.', ['L___C____L', 'L_XX_X__L_', 'SSSSSSSSSS']]] },
  VLD: RUSSIAN('Vladimir', [5, 0, 0, 5, 10], [['Behind the wall', 'Guardsmen and townsmen on the wall, bowmen over their shoulders.', ['___SCS____', '_SSBBBBBSS', 'SSSHHHHH_S']], ['A deep centre', 'The best men behind the gate.', ['___SCS____', '_SBBH_BBBS', 'SSSHHHHSSS']]], { town: true }),
  KIE: RUSSIAN('Kiev', [6, 0, 0, 5, 10], [['Behind the wall', 'Guardsmen and townsmen on the wall, bowmen over their shoulders.', ['___SCS____', '_SSBBBBBSS', 'SSSHHHHHHS']], ['A deep centre', 'The best men behind the gate.', ['___SCS____', '_SBBHHBBBS', 'SSSHHHHSSS']]], { town: true }),
  MOH: KNIGHTS('The King of Hungary\'s army', '#8fcf9a', '#2a5a3a', { '#8c3a2c': '#4b7352', '#b03022': '#2f7a4a', '#2b4f94': '#ece0c4', '#7c3328': '#4a5f4c', '#2f5fa0': '#4b7352', '#a8452f': '#ece0c4', ...PLAIN }, { K: K(5), X: X(6), A: [T.HA, 'MON', 3, 'Light horse'], B: B(7) },
    [['At the bridge', 'Crossbows at the water, knights behind them.', ['__KKCKK___', 'XAXXKXXXA_', 'ABBBBBBB__']], ['Out of the camp', 'Knights in the middle, light horse on the wings.', ['_A_KCK_X__', 'AXXXKKKXXA', '_BBBBBBB__']]], { arms: ['#2f7a4a', '#ece0c4'] }),
});
// Hatra is spearmen more than slingers on purpose: Rome's roof of shields stops every shot, and a town with six slingers fell 79 times in 100 (round 132).
// Trajan's enemies (docs/HISTORY-trajan.md): the Dacians are Viking champions and bowmen and Carthage's Gauls, in olive, with Sarmatian lancers at Adamclisi;
// the men on the Tigris are the Mongols' riders in turquoise; Hatra is Carthage's slingers and spearmen and Assyria's levy, in sand. The colours are ours.
const DACIA = { '#3f6a50': '#7d8a3a', '#8f3a2a': '#6f7a34', '#6f8f6a': '#8f9550', '#8a4a30': '#5d5a2c', '#5b7a4a': '#8a8a45', '#2f4a2b': '#4d5122', '#2f5fa0': '#6f7a34', '#6a3a28': '#5f6630', '#7a2a1c': '#c9b45a', '#c48f62': '#d8a67e' };
const PARTHIA = { '#2f5fa0': '#1f8a8f', '#6f86a8': '#6fb0ab', '#6a3a28': '#1f6a70', '#7a2a1c': '#e6d08a', '#a8452f': '#1f6a70', '#b03022': '#e0b95a' };
const HATRA = { '#1f7a75': '#b8772a', '#c4702f': '#8f4f22', '#5e2350': '#7a3a22', '#2f5fa0': '#a8652a', '#a8452f': '#8f4f22', '#b03022': '#c98a35' };
const DACIANS = (name, n, rows, more = {}) => { const [F, L, B, G] = n, units = { C: [T.C, 'VIK', 1, 'Chief'], F: [T.VC, 'VIK', F, 'Nobles'] }; if (L) units.L = [T.HL, 'MON', L, 'Sarmatian lancers']; units.B = [T.VA, 'VIK', B, 'Bowmen']; units.G = [T.GA, 'CAR', G, 'Warriors'];
  return { name, plan: 'VIK', livery: '#c3cf82', base: '#454d1f', men: T.GA, paint: DACIA, units, rows, ...more }; };
Object.assign(MIXES, {
  TPE: DACIANS('The Dacians', [5, 0, 4, 8], [['Out of the trees', 'Nobles and bowmen among the warriors.', ['___BCB____', '__FBFBF___', 'GGGFGGFGGG']], ['The best men forward', 'Nobles in the first line, bowmen behind.', ['____C_____', '_GBBFBBG__', 'GGFFGGFFGG']]]),
  ADM: DACIANS('The Dacians and the Roxolani', [3, 4, 2, 8], [['Riders on both wings', 'The Dacians in the middle.', ['_L__C__L__', '_LBFFFBL__', '_GGGGGGGG_']], ['Riders on one wing', 'All the lancers together.', ['____C_LLLL', '_GBFFFBG__', '__GGGGGG__']]]),
  SRM: DACIANS('Sarmizegetusa', [6, 0, 5, 10], [['Behind the wall', 'Nobles and warriors on the wall, bowmen over their shoulders.', ['__GGCG____', '_GBBBBBGG_', 'GGFFFFFFGG']], ['A deep centre', 'The best men behind the gate.', ['__GGCG____', '_GBBFFBBB_', 'GGGFFFFGGG']]], { even: true }),
  TGR: { name: 'The men on the far bank', plan: 'MON', livery: '#7fd3d6', base: '#17545a', men: T.LI, paint: PARTHIA, units: { C: [T.C, 'MON', 1, 'Commander'], A: [T.HA, 'MON', 5, 'Horse archers'], L: [T.HL, 'MON', 4, 'Armoured riders'], S: [T.LI, 'MON', 9, 'Spearmen'] },
    rows: [['Along the bank', 'Spearmen and horse archers at the water, armoured riders behind.', ['___LCL____', 'AL_S__S_LA', 'SASSSASSAS']], ['Riders on one wing', 'The heavy horse kept together.', ['____C___LL', 'A_SSSSS_LL', 'A_SSSSAAA_']]] },
  HTR: { name: 'Hatra', plan: 'CAR', livery: '#f0bd6c', base: '#7a4a18', men: T.AL, paint: HATRA, even: true, units: { C: [T.C, 'CAR', 1, 'Lord'], S: [T.SL, 'CAR', 3, 'Slingers'], A: [T.HA, 'MON', 4, 'Horse archers'], F: [T.AF, 'CAR', 6, 'Spearmen'], T: [T.AL, 'ASY', 10, 'Townsmen'] },
    rows: [['Behind the wall', 'Spearmen in the middle of the wall, riders waiting inside.', ['_ATACATA__', '_TFSSSFTT_', 'TTFFFFTTT_']], ['One step along', 'The same, with the spearmen shifted to one side.', ['_ATACATA__', '_TFSSSFTT_', 'TTTFFFFTT_']]] },
});
// Sennacherib's enemies (docs/HISTORY-sennacherib.md) are Assyria's own men with other cloth: Babylon blue, Elam plum. Judah has Carthage's slingers and spearmen, in green.
const BABYLON = { '#b5532e': '#2f5f9e', '#2e8f86': '#d8b24a', '#20304f': '#1d3a66', '#efe2c0': '#dfe3e6' }, ELAM = { '#b5532e': '#8a3a68', '#2e8f86': '#d99a3a', '#20304f': '#4a1f3a', '#efe2c0': '#ecd9c4' };
const JUDAH = { '#b5532e': '#3f7a55', '#2e8f86': '#b98a3a', '#20304f': '#2a4a38', '#1f7a75': '#3f7a55', '#c4702f': '#7a5a2c', '#5e2350': '#2f5a42' };
const EASTERN = (name, look, n, rows, more = {}) => { const [S, A, V, H, L] = n, units = { C: [T.C, 'ASY', 1, 'Commander'] }; if (S) units.S = [T.SB, 'ASY', S, 'Shield-bearers']; units.A = [T.AB, 'ASY', A, 'Bowmen']; if (V) units.V = [T.CH, 'ASY', V, 'Chariots']; if (H) units.H = [T.HO, 'ASY', H, 'Horsemen']; units.L = [T.AL, 'ASY', L, more.even ? 'Townsmen' : 'Levy'];
  return { name, plan: 'ASY', livery: look[0], base: look[1], men: T.AL, paint: look[2], units, rows, ...more }; };
const BLUE = ['#8fb8ea', '#1f3f70', BABYLON], PLUM = ['#dd9cc0', '#5c2444', ELAM];
Object.assign(MIXES, {
  KSH: EASTERN('Babylon and Elam', BLUE, [3, 6, 0, 4, 9], [['Bowmen in the middle', 'Elam\'s bowmen in one long line behind the levy.', ['_H_HC_H_H_', '_LAAAAAAL_', 'LLSLLSLLSL']], ['Horse on one wing', 'The bowmen in pairs.', ['____CHHHH_', '_AALAALAA_', 'LLSLSLSLLL']]]),
  LCH: { name: 'Lachish', plan: 'CAR', livery: '#93cda6', base: '#26503a', men: T.AL, paint: JUDAH, even: true, units: { C: [T.C, 'ASY', 1, 'Captain'], S: [T.SL, 'CAR', 4, 'Slingers'], A: [T.AB, 'ASY', 3, 'Bowmen'], F: [T.AF, 'CAR', 4, 'Spearmen'], T: [T.AL, 'ASY', 10, 'Townsmen'] },
    rows: [['Behind the wall', 'Spearmen and townsmen on the wall, slingers and bowmen over their shoulders.', ['__TSCT____', '_TSASASAT_', 'TTTFFFFTTT']], ['A deep centre', 'The best men behind the gate.', ['__TSCT____', '_TSAFASAST', 'TTTFFFTTT_']]] },
  DYL: EASTERN('Elam', PLUM, [3, 5, 2, 2, 8], [['At the water', 'Bowmen behind the shields, the chariots in the middle.', ['_H_LCL_H__', '_LAAVAAL__', 'LSLSV_LSLA']], ['One long line', 'Every bowman together.', ['_H_VCV_H__', '_LAAAAAL__', 'LLSLSL_LSL']]]),
  HLL: EASTERN('Babylon and all its friends', BLUE, [2, 5, 3, 2, 9], [['Chariots on the wings', 'Bowmen in the middle.', ['_HL_C_LH__', '_LAAVAAAL_', 'VS_LLLLSLV']], ['Chariots by their king', 'Two held back.', ['LH_VCV_H__', '_LAAAAAL__', '_LSLVLLLSL']]]),
  BBL: EASTERN('Babylon', BLUE, [3, 5, 0, 2, 13], [['Behind the wall', 'Shield-bearers over the gate, bowmen behind them.', ['_L_HCHLL__', '_LAAAAALL_', 'LLLLSSSLLL']], ['A deep centre', 'The best men behind the gate.', ['_L_HCHLL__', '_LAASAALL_', 'LLLSLASLLL']]], { even: true }),
});
// Harald's enemies (docs/HISTORY-harald.md): Norwegian farmers in brown, Bulgars in wine, the English in gold, all Vikings repainted; a town in Sicily in slate blue.
const WOOL = { '#3f6a50': '#6d5a3a', '#8f3a2a': '#8a6a44', '#6f8f6a': '#9a8a66', '#8a4a30': '#5f4a30', '#9a7a4a': '#8c7450' };
const WINE = { '#3f6a50': '#7a2c50', '#8f3a2a': '#6f2c48', '#6f8f6a': '#8f6a78', '#8a4a30': '#5a2438', '#9a7a4a': '#8a5a6a', '#2f5fa0': '#7a2c50', '#6a3a28': '#5a2438', '#7a2a1c': '#d8b24a', '#c48f62': '#d8a67e' };
const WESSEX = { '#3f6a50': '#c0922c', '#8f3a2a': '#a87a24', '#6f8f6a': '#b59a58', '#8a4a30': '#7a5a24', '#9a7a4a': '#a8863c' };
const SICILY = { '#1f7a75': '#3a5f86', '#c4702f': '#2f4a6a', '#5e2350': '#263c58', '#2f6b3a': '#3a5f86', '#2f6f86': '#8fa6bd', '#b5532e': '#3a5f86', '#2e8f86': '#c9b27a', '#20304f': '#22354e' };
const NORSE = (name, look, n, rows, names = {}) => { const [H, L, B, S] = n, units = { C: [T.C, 'VIK', 1, 'Leader'], H: [T.VH, 'VIK', H, names.H || 'Household men'] }; if (L) units.L = [T.HL, 'MON', L, 'Horsemen']; units.B = [T.VA, 'VIK', B, 'Bowmen']; units.S = [T.VB, 'VIK', S, names.S || 'Spearmen'];
  return { name, plan: 'VIK', livery: look[0], base: look[1], men: T.VB, paint: look[2], units, rows }; };
const GOLDEN = ['#f0cd78', '#7a5a18', WESSEX];
Object.assign(MIXES, {
  STK: NORSE('The farmers\' army', ['#d8c49a', '#4f3f28', WOOL], [8, 0, 4, 14], [['Shoulder to shoulder', 'Farmers in front, the landed men among them.', ['SBHCHBS___', 'SHBSHSBHSS', 'SSSHHHSSSS']], ['Weight on both wings', 'Farmers three deep at the ends.', ['SS_BCB_SS_', 'HHSBHBSHHS', 'SSSHHHSSSS']]], { H: 'Landed men', S: 'Farmers' }),
  SIC: { name: 'The town in Sicily', plan: 'CAR', livery: '#9dbbe0', base: '#26405c', men: T.AL, paint: SICILY, even: true, units: { C: [T.C, 'CAR', 1, 'Governor'], S: [T.SL, 'CAR', 5, 'Slingers'], N: [T.NU, 'CAR', 2, 'Light horse'], F: [T.AF, 'CAR', 5, 'Spearmen'], T: [T.AL, 'ASY', 10, 'Townsmen'] },
    rows: [['Behind the wall', 'Spearmen and townsmen on the wall, slingers over their shoulders.', ['__NTCTN___', '_TFSSSFTT_', 'TTFFFSSTTT']], ['A deep centre', 'The best men behind the gate.', ['__NTCTN___', '_TSSFSSTT_', 'TTFFFFSTTT']]] },
  BLG: NORSE('The Bulgars', ['#e29ab4', '#571f38', WINE], [3, 2, 3, 11], [['On the hill', 'Spearmen in front, horsemen behind either wing.', ['_L__C__L__', '_SBHBHBS__', 'SSSHSSSSSS']], ['A tight ring', 'Household men two deep in the middle.', ['_SL_CL____', '_BSHHSB___', 'SSSBHSSSSS']]]),
  FUL: NORSE('Edwin and Morcar\'s men', GOLDEN, [7, 0, 3, 16], [['Between river and marsh', 'Housecarls in the middle.', ['SSSHCHSSS_', '_HBSBSBHS_', 'SSSHHHSSSS']], ['Two lines', 'Bowmen behind a wall of shields.', ['SSSHCHSSS_', '_SBSHSBSB_', 'SSSHHHHSSS']]], { H: 'Housecarls', S: 'Shire men' }),
  STB: NORSE('Harold of England\'s army', GOLDEN, [7, 0, 3, 14], [['Off the march', 'Housecarls behind the shire men.', ['_SHHCHHS__', '_SBHBHBSS_', 'SSSSHSSSSS']], ['A wedge at the bridge', 'Housecarls together in the middle.', ['_SHHCHHS__', '_BSBHHBSS_', 'SSSSHSSSSS']]], { H: 'Housecarls', S: 'Shire men' }),
});
module.exports = { MIXES };

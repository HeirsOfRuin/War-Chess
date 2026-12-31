// What makes one man of a kind different from the next: four looks, 0 to 3. Look 0 is the figure as first drawn, and commanders, machines and the
// carved boards only ever have that one. A look changes the face, the hair, the beard and what is on his head, and never his weapon or the
// colours of his coat and shield: those say what he is, and a player must be able to trust them. (Gauls and bondi: the same colours, their own design.)
// The dress is checked in docs/HISTORY-dress.md; the hair and beards of each look are from memory where it says nothing.
export const LOOKS = 4, RIDERS = 2;
const PLAIN = /^(C|EL|WW|RM|TW|GG|SC|CH)$/, RIDES = /^(EQ|NU|HK|KS|HA|HL|JM|HH|HO)$/;
export const looksOf = (key) => PLAIN.test(key) ? 1 : RIDES.test(key) ? RIDERS : LOOKS;
// Heads: how wide, tall and deep; how big a nose; how weathered the skin.
export const FACE = [
  { s: [1, 1, 1], nose: 1, skin: [1, 1, 1] },
  { s: [1.07, .97, 1.03], nose: 1.3, skin: [1.08, 1.0, .95] }, // broad and ruddy
  { s: [.93, 1.03, .98], nose: 1.45, skin: [.8, .75, .72] }, // lean and burnt
  { s: [1.02, 1.01, 1], nose: 1.2, skin: [.92, .86, .82], old: true }]; // an old soldier
const HAIRS = { ROM: ['#3a2718', '#5a3a24', '#22170f', '#8b8478'], CAR: ['#3a2718', '#2b1b12', '#1d130c', '#77706a'], ENG: ['#5a3d22', '#9a7038', '#33231a', '#8b8478'], MON: ['#3a2718', '#1f1712', '#17110d', '#6f6964'], JPN: ['#241a15', '#1f1712', '#17110d', '#77716a'],
  CARGA: ['#8a5c24', '#74391f', '#5a3a22', '#a58a58'], VIK: ['#c79a4a', '#8f4a28', '#5f3f26', '#a39a8c'], HUS: ['#6a4a2c', '#a07a48', '#33241a', '#8b8478'], ASY: ['#1d1512', '#1d1512', '#2a1c14', '#3a322c'] };
// Faces that were bare: what grows on each look.
const GROWN = { ROMLG: ['', '', '', 'short'], ROMAX: ['', 'short', 'full', 'short'], ENGLB: ['', 'full', 'tash', 'short'], ENGMA: ['', 'full', '', 'short'], ENGBM: ['', 'full', 'short', 'tash'], MONLI: ['', 'goat', 'tash', 'goat'], JPNRT: ['', 'tash', '', 'goat'], JPNFA: ['', 'goat', '', 'tash'], JPNGN: ['', 'tash', 'short', 'goat'], CARAF: ['', 'short', 'full', 'short'], CARSL: ['', 'short', 'full', 'short'], HUSXB: ['', 'full', 'tash', 'short'] };
export function dress(m, army, key, look) { m.look = look; m.hair = (HAIRS[army + key] || HAIRS[army] || HAIRS.ENG)[look]; m.grown = (GROWN[army + key.replace(/x$/, '')] || [])[look] || ''; m.tan = look ? FACE[look].skin : null; }

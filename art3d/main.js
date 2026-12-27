// The look sample: three positions the test bot reached, to look at and turn. The game itself is play/page.html.
import { Table } from './table.js';
import { SCENES, DEFS, BADGES } from './data.js';
const $ = (s) => document.querySelector(s), NAME = { ENG: 'England', MON: 'The Mongols', JPN: 'The samurai', VIK: 'The Vikings', ROM: 'Rome', CAR: 'Carthage', HUS: 'The Hussites', ASY: 'Assyria' };
let T, S, sel = null, tour = -1; try { T = new Table($('#view'), { badges: BADGES, defs: DEFS }); } catch (e) { $('#wait').textContent = 'This browser can\'t show 3D here.'; throw e; }
function draw() {
  T.update({ t: S.t, pieces: S.pieces.map((p) => ({ ...p, army: S.armies[p.side] })), marks: sel ? [[sel.q, 'sel'], ...sel.moves.map(([to, k]) => [to, ['move', 'take', 'shot'][k]])] : [] });
  const card = $('#card'); card.hidden = !sel; if (!sel) return; const n = sel.moves.filter((m) => !m[1]).length, a = sel.moves.length - n, b = document.createElement('b'); card.textContent = ''; b.textContent = sel.name;
  card.append(b, `${NAME[S.armies[sel.side]]}${sel.w ? ', wounded' : ''}. ${n} move${n === 1 ? '' : 's'}${a ? `, ${a} target${a === 1 ? '' : 's'}` : ''}.`);
}
const lay = (name) => { S = SCENES[name]; sel = null; tour = -1; draw(); };
function show(step) { const best = {}; for (const p of S.pieces) { // of each kind, the one with most room around it
    const near = S.pieces.reduce((n, o) => n + Math.max(0, 2.6 - Math.hypot((o.q % 10) - p.q % 10, Math.floor(o.q / 10) - Math.floor(p.q / 10) - (p.side ? -.7 : .7))), 0) + (S.t[p.q] === 1 ? 3 : 0), k = p.side + p.key; if (!best[k] || near < best[k][0]) best[k] = [near, p]; }
  const order = Object.values(best).map((x) => x[1]).sort((a, b) => a.side - b.side || (a.key < b.key ? -1 : 1)); tour = tour < 0 ? 0 : (tour + step + order.length) % order.length; sel = order[tour]; draw(); T.look(sel.q, sel.side); }
T.onTap = (f) => { sel = S.pieces.find((p) => p.q === f) || null; draw(); };
T.onView = (v) => document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === v));
document.querySelectorAll('[data-view]').forEach((b) => b.onclick = () => { T.view(b.dataset.view); tour = -1; });
document.querySelectorAll('[data-map]').forEach((b) => b.onclick = () => { lay(b.dataset.map); document.querySelectorAll('[data-map]').forEach((o) => o.setAttribute('aria-pressed', o === b)); });
$('#next').onclick = () => show(1); $('#prev').onclick = () => show(-1);
const finish = (st) => { T.setStyle(st); document.querySelectorAll('[data-style]').forEach((o) => o.setAttribute('aria-pressed', o.dataset.style === st)); };
document.querySelectorAll('[data-style]').forEach((b) => b.onclick = () => finish(b.dataset.style));
lay('rome'); finish('maple'); $('#wait').remove(); window.__a3 = { T, get sel() { return sel; }, info: T.gl.info, c1: T.c1 };

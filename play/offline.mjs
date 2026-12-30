// The whole game in one file that needs no network: dist/campus-martius-offline.html. Called by play/build.mjs, after the page and the 3D files are made.
// A page opened from a phone's own files may not load other files beside it, so the fonts and every 3D module travel inside it and are handed to the browser from memory.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// family, style, weights, files as Google serves them: [latin, latin-ext]. All under the SIL Open Font License (play/fonts/OFL-*.txt).
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const MORE = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';
const FONTS = [
  ['Alegreya', 'normal', '400 700', '4UaBrEBBsBhlBjvfkSLhx6g', '4UaBrEBBsBhlBjvfkSLvx6jx4w'],
  ['Alegreya', 'italic', '400', '4UaSrEBBsBhlBjvfkSLk3abBFkvpkARTPlbgv5qhmSU', '4UaSrEBBsBhlBjvfkSLk3abBFkvpkARTPlbgv5qvmSW1rw'],
  ['Alegreya SC', 'normal', '500', 'taiTGmRtCJ62-O0HhNEa-ZZc-oU2SKo', 'taiTGmRtCJ62-O0HhNEa-ZZc-oU4SKqGFQ'],
  ['Alegreya SC', 'normal', '700', 'taiTGmRtCJ62-O0HhNEa-ZYU_IU2SKo', 'taiTGmRtCJ62-O0HhNEa-ZYU_IU4SKqGFQ'],
  ['Cinzel', 'normal', '700', '8vIU7ww63mVu7gtR-kwKxNvkNOjw-jHgfY3lDQ', '8vIU7ww63mVu7gtR-kwKxNvkNOjw-jHgfYPlDX5Z'],
];

// In the browser: a 3D file's address, made the first time it is asked for, with the files it leans on made first.
const LOADER = `window.CM_FILE = (function () { const made = {}; return function file(name) { if (made[name]) return made[name];
  const el = document.getElementById('f:' + name); if (!el) throw new Error('not in the offline game: ' + name);
  const src = JSON.parse(el.textContent).replace(/(from\\s*)'\\.\\/([^']+)'/g, (m, from, x) => from + "'" + file(x) + "'"); el.remove();
  return made[name] = URL.createObjectURL(new Blob([src], { type: 'text/javascript' })); }; })();`;

export function writeOffline(root) {
  const read = (p, how = 'utf8') => readFileSync(join(root, p), how), one = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('offline: expected once: ' + a); return s.replace(a, () => b); };
  const faces = FONTS.flatMap(([fam, style, w, a, b]) => [[a, LATIN], [b, MORE]].map(([f, range]) => `@font-face{font-family:"${fam}";font-style:${style};font-weight:${w};src:url(data:font/woff2;base64,${read(`play/fonts/${f}.woff2`, 'base64')}) format("woff2");unicode-range:${range}}`)).join('\n');
  let page = read('dist/war-chess.html');
  page = page.replace(/<link [^>]*(googleapis|gstatic)[^>]*>\n/g, '').replace(/<meta name="claude:[^>]*>\n/g, '');
  page = one(page, "import('./art3d/table.js')", "import(CM_FILE('table.js'))");
  page = one(page, '<title>Campus Martius playtest</title>', '<title>Campus Martius</title>');
  const dir = 'dist/art3d/', files = [...readdirSync(join(root, dir)).filter((f) => f.endsWith('.js')), 'vendor/three.module.min.js', ...readdirSync(join(root, dir, 'blocks')).filter((f) => f.endsWith('.js')).map((f) => 'blocks/' + f)];
  const held = files.map((f) => { let s = read(dir + f); if (f === 'table.js') s = one(s, 'import(`./blocks/${army}.js`)', 'import(CM_FILE(`blocks/${army}.js`))');
    return `<script type="application/json" id="f:${f}">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`; }).join('\n');
  const icon = `data:image/png;base64,${read('play/icon/icon-192.png', 'base64')}`;
  // The opening picture: on the screen while the phone reads the rest of the file, gone when the game is up.
  const opening = `<div id="opening" style="position:fixed;inset:0;z-index:99;display:grid;place-content:center;justify-items:center;gap:22px;background:#24150c;color:#f0d68e;font:700 30px Cinzel,Georgia,serif"><img src="${icon}" width="160" height="160" alt="">Campus Martius</div>`;
  const out = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="theme-color" content="#24150c">\n<link rel="icon" type="image/png" href="${icon}">\n<link rel="apple-touch-icon" href="${icon}">\n<meta name="mobile-web-app-capable" content="yes">\n<!-- Fonts: Alegreya, Alegreya SC (The Alegreya Project Authors) and Cinzel (The Cinzel Project Authors), SIL Open Font License 1.1, https://openfontlicense.org. 3D drawing: three.js, MIT licence. -->\n<style>\n${faces}\n</style>\n</head>\n<body>\n${opening}\n${held}\n<script>${LOADER}</script>\n${page.replace(/^<meta charset[^>]*>\n/, '')}\n<script>document.getElementById('opening').remove();</script>\n</body>\n</html>\n`;
  const net = page.match(/(?:src|href)="https?:[^"]*"|url\(https?:[^)]*\)|import\('\.[^']*'\)/g); if (net) throw new Error('offline: still reaches out: ' + net[0]);
  writeFileSync(join(root, 'dist/campus-martius-offline.html'), out);
  console.log('dist/campus-martius-offline.html', (out.length / 1048576).toFixed(1) + ' MB');
}

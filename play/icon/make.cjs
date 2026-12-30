// node play/icon/make.cjs : the PNG files from icon.svg (needs Playwright). Run it after changing the drawing; the files are committed.
//  icon-512, icon-192   the coin alone, clear behind it
//  app-1024             the coin on walnut to the edges, small enough that a phone may cut the corners round
//  opening-2732         the opening picture of the app: coin and title in the middle, plain walnut around
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), at = (f) => path.join(__dirname, f), b64 = (f) => fs.readFileSync(f).toString('base64');
(async () => {
  const b = await chromium.launch(), svg = `data:image/svg+xml;base64,${b64(at('icon.svg'))}`, font = b64(at('../fonts/8vIU7ww63mVu7gtR-kwKxNvkNOjw-jHgfY3lDQ.woff2')), page = await b.newPage();
  const draw = async (name, size, html, clear, flat) => { await page.setViewportSize({ width: size, height: size }); await page.setContent(`<style>@font-face{font-family:C;src:url(data:font/woff2;base64,${font})}body{margin:0;height:100vh;display:grid;place-content:center;justify-items:center;${clear ? '' : flat ? 'background:#24150c' : 'background:radial-gradient(circle,#432710,#24150c 60%)'}}h1{font:700 130px C;color:#f0d68e;margin:70px 0 0}</style>${html}`); await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())])); await page.screenshot({ path: at(name), omitBackground: !!clear }); };
  const coin = (n) => `<img src="${svg}" width="${n}" height="${n}">`;
  await draw('icon-512.png', 512, coin(512), true); await draw('icon-192.png', 192, coin(192), true); await draw('app-1024.png', 1024, coin(700)); await draw('opening-2732.png', 2732, coin(760) + '<h1>Campus Martius</h1>', false, true);
  // the app's icon: the coin small in the middle, since each phone cuts the edges to its own shape; the walnut behind it is a colour in app/android
  const layer = '../../app/android/app/src/main/res/mipmap-xxxhdpi'; fs.mkdirSync(at(layer), { recursive: true }); await draw(layer + '/ic_launcher_foreground.png', 432, coin(270), true);
  await b.close();
})();

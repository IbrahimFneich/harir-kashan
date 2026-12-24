// Screenshots of the running site in a hidden browser, at chosen scroll points.
//   node tools/shots.cjs <out dir> <phone|desktop> <name=scrollY or name=#selector or name=@pileStep> ...
// Needs the site on http://127.0.0.1:8140 (python3 -m http.server 8140).
const { chromium } = require(process.env.HOME + '/.nvm/versions/node/v16.20.2/lib/node_modules/playwright');
const [out, device, ...marks] = process.argv.slice(2);
const size = device === 'phone' ? { width: 390, height: 844 } : { width: 1440, height: 900 };

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell' });
  const page = await (await browser.newContext({ viewport: size, deviceScaleFactor: device === 'phone' ? 2 : 1, isMobile: device === 'phone', hasTouch: device === 'phone' })).newPage();
  const problems = [];
  page.on('console', m => { if (m.type() === 'error') problems.push('console: ' + m.text()); });
  page.on('pageerror', e => problems.push('page: ' + e.message));
  page.on('requestfailed', r => problems.push('failed: ' + r.url()));
  await page.goto('http://127.0.0.1:8140/' + (process.env.QUERY || '') + (process.env.HASH || ''), { waitUntil: 'load' });   // QUERY='?lang=ar' for the Arabic edition
  await page.waitForTimeout(900);
  for (const mark of marks) {
    const [name, where] = mark.split('=');
    const y = await page.evaluate(w => {
      if (w.startsWith('#')) { const [sel, off] = w.split('+'); return document.querySelector(sel).getBoundingClientRect().top + scrollY + (+off || 0) * innerHeight; }
      if (w.startsWith('@')) { const pile = document.querySelector('#pile'); return (pile.offsetHeight - innerHeight) * (+w.slice(1)) / 7; }   // @2.4 = carpet 3, 40% through its step
      return +w;
    }, where);
    await page.evaluate(top => scrollTo(0, top), y);
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${out}/${device}-${name}.png` });
  }
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(JSON.stringify({ device, sidewaysOverflow: wide, problems }, null, 1));
  await browser.close();
})();

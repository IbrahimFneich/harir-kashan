// The whole page, one screen at a time, top to footer: node tools/filmstrip.cjs <frames dir> <phone|desktop>
// Pinned scenes show up in successive states instead of as blank scroll length. Stitch with tools/strip.py.
const { chromium } = require(process.env.HOME + '/.nvm/versions/node/v16.20.2/lib/node_modules/playwright');
const [out, device] = process.argv.slice(2);
const size = device === 'phone' ? { width: 390, height: 844 } : { width: 1440, height: 900 };
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell' });
  const page = await (await browser.newContext({ viewport: size, isMobile: device === 'phone', hasTouch: device === 'phone' })).newPage();
  await page.goto('http://127.0.0.1:8140/' + (process.env.QUERY || ''), { waitUntil: 'load' });
  await page.waitForTimeout(2200);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  let n = 0;
  for (let y = 0; y < total; y += size.height) {
    await page.evaluate(top => scrollTo(0, top), y);
    await page.waitForTimeout(1250);
    await page.screenshot({ path: `${out}/${device}-${String(n++).padStart(3, '0')}.png` });
  }
  console.log(device, 'frames', n, 'page height', total);
  await browser.close();
})();

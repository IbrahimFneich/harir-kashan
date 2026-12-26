// The one check for this site: walks it in a hidden browser like a visitor and fails loudly.
//   python3 -m http.server 8140   (in the project folder, in another shell)
//   node tools/check.cjs
const { chromium } = require(process.env.HOME + '/.nvm/versions/node/v16.20.2/lib/node_modules/playwright');
const assert = require('assert');
const URL = 'http://127.0.0.1:8140/';
const shell = process.env.HOME + '/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell';
let passed = 0;
const ok = (what, cond, got) => { assert(cond, `FAIL ${what}${got === undefined ? '' : ' — got ' + JSON.stringify(got)}`); passed++; console.log('  ok  ' + what); };

async function visit(browser, opts, fn) {
  const page = await (await browser.newContext(opts)).newPage();
  const problems = [];
  page.on('console', m => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', e => problems.push(e.message));
  page.on('requestfailed', r => problems.push('failed ' + r.url()));
  page.on('response', r => r.status() >= 400 && problems.push(r.status() + ' ' + r.url()));
  await page.goto(URL + (opts.query || ''), { waitUntil: 'load' });
  await page.waitForTimeout(2000);
  await fn(page);
  ok(`${opts.name}: no errors, no missing files`, problems.length === 0, problems);
  ok(`${opts.name}: nothing wider than the screen`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.close();
}
const toPile = (page, step) => page.evaluate(s => { const p = document.querySelector('#pile'); scrollTo(0, (p.offsetHeight - innerHeight) * s / 7); }, step);

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: shell });

  await visit(browser, { name: 'desktop', viewport: { width: 1440, height: 900 } }, async page => {
    ok('hero shows the shop name', (await page.textContent('.hero__ar')).includes('حرير كاشان'));
    ok('the first roll is already let out', await page.evaluate(() => getComputedStyle(document.querySelector('.roller .s .s')).transform !== 'none'));
    ok('the name runs the width of the page', await page.evaluate(() => document.querySelector('.hero__ar').getBoundingClientRect().width > innerWidth * 0.75));
    // the Persian arch on the first screen
    ok('the page opens through an arch-shaped doorway that never takes a click', await page.evaluate(() => { const door = document.querySelector('.door');
      return getComputedStyle(door).pointerEvents === 'none' && /svg/.test(getComputedStyle(door.firstElementChild).webkitMaskImage || getComputedStyle(door.firstElementChild).maskImage); }));
    await page.waitForTimeout(900);
    ok('and the doorway is out of the way once it has opened', await page.evaluate(() => getComputedStyle(document.querySelector('.door')).visibility === 'hidden'));
    ok('an arch stands on the first screen, around the first carpet', await page.evaluate(() => { const a = document.querySelector('.hero__arch').getBoundingClientRect(), r = document.querySelector('.pile .roller').getBoundingClientRect();
      return a.left < r.left && a.right > r.right && a.top < r.top && a.top > 40 && a.left >= 0 && a.right <= innerWidth && document.querySelector('.hero__arch path').getBoundingClientRect().height > 100; }));
    await toPile(page, 0.45); await page.waitForTimeout(400);
    ok('the first carpet is named by mid-unroll', await page.evaluate(() => +document.querySelector('.tag').style.opacity > 0.9 && document.querySelector('.title__en').textContent === 'The Hunt, in navy'));
    const faintest = await page.evaluate(async () => {         // ink against ground, sampled through every change of carpet
      const pile = document.querySelector('#pile');
      const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => (x /= 255) <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
      let low = 99;
      for (let p = 0.02; p < 6.6; p += 0.04) {
        scrollTo(0, (pile.offsetHeight - innerHeight) * p / 7);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const a = lum(getComputedStyle(document.querySelector('.bar')).color), b = lum(getComputedStyle(document.body).backgroundColor);
        low = Math.min(low, (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05));
      }
      return low;
    });
    ok('the bar stays readable while one carpet covers another (3 to 1 at worst)', faintest >= 3, Math.round(faintest * 10) / 10);
    await toPile(page, 0.7); await page.waitForTimeout(400);
    ok('carpet 1 has no posted price of its own, so it asks', (await page.textContent('.tag .price b')) === 'Ask the price');
    ok('and it points to the shop’s video of one like it', (await page.textContent('.tag .price span')).includes('one like it is in the shop’s “Only 120$” video, 11 Dec 2026'));
    ok('its tag can be used', await page.evaluate(() => !document.querySelector('.tag').inert && +document.querySelector('.tag').style.opacity === 1));
    await toPile(page, 2.7); await page.waitForTimeout(400);
    ok('carpet 3 has no posted price, so it asks', (await page.textContent('.tag .price b')) === 'Ask the price');
    ok('the page took carpet 3’s colour', await page.evaluate(() => document.documentElement.style.getPropertyValue('--ground')), undefined);
    ok('WhatsApp message names the carpet', decodeURIComponent(await page.getAttribute('.tag .rug', 'href')).includes('نجمة فيروزية (HK-03)'));
    await toPile(page, 6.95); await page.waitForTimeout(400);
    ok('the last carpet is the tree', (await page.textContent('.title__en')) === 'The tree');

    // open a carpet from the tag, walk with the keyboard, close with Escape
    await page.click('.tag [data-open]'); await page.waitForTimeout(1500);
    ok('the carpet opens', await page.evaluate(() => document.querySelector('#view').open && location.hash === '#c/tree-of-life'));
    await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
    ok('right arrow goes to the next carpet', (await page.textContent('#view-name')) === 'Blue oval');
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    ok('Escape rolls it back', await page.evaluate(() => !document.querySelector('#view').open && !location.hash.startsWith('#c/')));

    // rounds
    await page.evaluate(() => document.querySelector('#rounds').scrollIntoView()); await page.waitForTimeout(300);
    await page.evaluate(() => { const d = document.querySelector('.disc').getBoundingClientRect(); scrollBy(0, d.top + d.height / 2 - innerHeight / 2); }); await page.waitForTimeout(300);
    ok('a round carpet stands upright when it is in the middle of the screen', await page.evaluate(() => Math.abs(parseFloat(document.querySelector('.disc').style.getPropertyValue('--spin'))) < 2));
    await page.click('[data-round="1"]'); await page.waitForTimeout(2300);
    ok('picking burgundy rolls the burgundy one in', (await page.getAttribute('.disc img', 'src')).includes('round-burgundy'));
    ok('and the section takes its colour', await page.evaluate(() => document.querySelector('#rounds').style.getPropertyValue('--ground') === '#5b0f18'));

    // the courtyard and its arches
    await page.evaluate(() => document.querySelector('#court').scrollIntoView()); await page.waitForTimeout(2700);
    ok('the courtyard lies between the light and the shelf', await page.evaluate(() => { const ids = [...document.querySelectorAll('main > section')].map(s => s.id);
      return ids.indexOf('court') === ids.indexOf('light') + 1 && ids.indexOf('shelf') === ids.indexOf('court') + 1; }));
    ok('a row of arches leads into it, and has risen', await page.evaluate(() => { const row = document.querySelector('#court .arcade'), arches = [...row.children];
      return row.classList.contains('is-up') && arches.length >= 3 && arches.every(a => getComputedStyle(a).scale === '1' && a.getBoundingClientRect().height > 60 && a.getBoundingClientRect().width > 40); }));
    ok('the arches further down wait until they are reached', await page.evaluate(() => !document.querySelector('#visit .arcade').classList.contains('is-up') && getComputedStyle(document.querySelector('#visit .arcade i')).scale === '1 0'));
    await page.evaluate(() => document.querySelector('.court__garden').scrollIntoView({ block: 'center' })); await page.waitForTimeout(1700);
    ok('the fountain plays while the garden is on screen: eight jets over a star-shaped pool, water running in four channels', await page.evaluate(() => { const g = document.querySelector('.court__garden'), drop = g.querySelector('.jet i');
      return g.classList.contains('is-live') && g.querySelectorAll('.jet').length === 8 && g.querySelectorAll('.rill').length === 4 && getComputedStyle(drop).animationName === 'spray' && getComputedStyle(drop).animationPlayState === 'running'
        && getComputedStyle(g.querySelector('.rill')).animationName === 'rill-flow' && getComputedStyle(g.querySelector('.pool__water')).clipPath.startsWith('polygon'); }));
    ok('four carpets lie beside the pool, inside the garden and clear of the water', await page.evaluate(() => { const g = document.querySelector('.court__garden').getBoundingClientRect(), pool = document.querySelector('.pool').getBoundingClientRect();
      const lying = [...document.querySelectorAll('.rest')].map(r => r.getBoundingClientRect());
      return lying.length === 4 && lying.every(r => r.width > 60 && r.left >= g.left && r.right <= g.right && r.top >= g.top && r.bottom <= g.bottom && (r.right < pool.left + pool.width * 0.15 || r.left > pool.right - pool.width * 0.15)); }));
    const pond = await page.evaluate(() => document.querySelector('.pool').getBoundingClientRect().toJSON());
    await page.mouse.move(pond.left + pond.width * 0.4, pond.top + pond.height * 0.45); await page.mouse.down(); await page.mouse.up(); await page.waitForTimeout(150);
    ok('touching the water leaves a ring where it was touched', await page.evaluate(() => { const ring = document.querySelector('.plop'); return !!ring && Math.abs(parseFloat(ring.style.left) - 38.9) < 4 && Math.abs(parseFloat(ring.style.top) - 44.5) < 4; }));
    await page.waitForTimeout(1400);
    ok('and the ring clears itself', (await page.$$('.plop')).length === 0);
    await page.click('.rest[data-open="red-panels"]'); await page.waitForTimeout(1300);
    ok('a carpet beside the pool opens like any other', await page.evaluate(() => document.querySelector('#view').open && document.querySelector('#view-name').textContent === 'Garden panels, in red'));
    await page.click('.view__close'); await page.waitForTimeout(300);
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(500);
    ok('the water rests when the garden is off screen', await page.evaluate(() => getComputedStyle(document.querySelector('.jet i')).animationPlayState === 'paused'));
    // the shelf
    await page.evaluate(() => document.querySelector('#shelf').scrollIntoView()); await page.waitForTimeout(1500);
    ok('nineteen carpets on the shelf', (await page.$$('.roll')).length === 19);
    ok('a carpet in view has let itself out', await page.evaluate(() => document.querySelector('.roll').classList.contains('is-out')));
    ok('a round carpet is round on the shelf', await page.evaluate(() => { const r = document.querySelector('.roll--round .roll__cloth').getBoundingClientRect(); return Math.abs(r.width - r.height) < 2; }));
    await page.click('.roll[data-open="round-ivory"]'); await page.waitForTimeout(1200);
    ok('a round one opens as a round one', await page.evaluate(() => document.querySelector('.view__carpet').classList.contains('is-round')));
    ok('a carpet the shop never filmed shows no clip', await page.evaluate(() => document.querySelector('.view__clip').hidden && document.querySelector('.view__clip video').paused));
    await page.click('.view__close');
    // the four carpets taken from the shop's reels
    await page.click('.roll[data-open="sun-medallion"]'); await page.waitForTimeout(1600);
    ok('a carpet from a reel opens with that reel playing beside it', await page.evaluate(() => { const f = document.querySelector('.view__clip'), v = f.querySelector('video');
      return !f.hidden && v.src.endsWith('video/loop-sun.mp4') && v.videoWidth > 0 && !v.paused && v.muted; }));
    ok('and says its picture was laid flat from one frame', (await page.textContent('.view__src')).includes('laid flat from one frame of the shop’s reel') && (await page.getAttribute('.view__src a', 'href')).includes('/reel/DfjicC_xwDr/'));
    ok('the long carpet is drawn long and still fits the screen', await page.evaluate(() => { const r = document.querySelector('.view__carpet').getBoundingClientRect();
      return Math.abs(r.height / r.width - 2.0625) < 0.02 && r.width >= 150 && r.bottom <= innerHeight + 1; }));
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(900);
    ok('stepping to the dome swaps the clip', await page.evaluate(() => document.querySelector('#view-name').textContent === 'The dome' && document.querySelector('.view__clip video').src.endsWith('video/loop-dome.mp4')));
    await page.click('.view__close'); await page.waitForTimeout(300);
    ok('closing the carpet stops its clip', await page.evaluate(() => document.querySelector('.view__clip video').paused));

    // the big catalogue and the pick list
    await page.evaluate(() => { localStorage.removeItem('hk-picks'); document.querySelector('#more').scrollIntoView(); }); await page.waitForTimeout(900);
    const all = await page.evaluate(() => FLOOR.length);
    ok('the catalogue holds many more carpets, and says how many', all >= 60 && (await page.textContent('.more__head h2')).startsWith(all + ' more'), all);
    ok('it shows 24 to begin with, and more on request', (await page.$$('.still')).length === 24);
    await page.click('.more__next'); await page.waitForTimeout(300);
    ok('"Show more" adds the next 24', (await page.$$('.still')).length === Math.min(48, all));
    await page.click('[data-family="red"]'); await page.waitForTimeout(300);
    ok('a colour keeps only that colour', await page.evaluate(() => { const ids = [...document.querySelectorAll('.still')].map(b => b.dataset.open.slice(2)); return ids.length > 0 && ids.every(id => FLOOR.find(s => s.id === id).c === 'red') && document.querySelector('.more__count').textContent === FLOOR.filter(s => s.c === 'red').length + ' carpets'; }));
    await page.click('[data-family="all"]'); await page.click('.more__priced input'); await page.waitForTimeout(300);
    ok('"only with a posted price" keeps only those, each showing its price', await page.evaluate(() => { const tiles = [...document.querySelectorAll('.still')]; return tiles.length > 5 && tiles.every(t => /^\$\d+$/.test(t.querySelector('b').textContent)); }));
    await page.click('.still'); await page.waitForTimeout(900);
    ok('a still opens as a still, with its video and its price', await page.evaluate(() => document.querySelector('.view__carpet').classList.contains('is-still') && document.querySelector('#view-name').textContent.startsWith('From the video of') && document.querySelector('.view__src a').href.includes('tiktok.com') && /^\$\d+$/.test(document.querySelector('.view__price b').textContent)));
    await page.click('.pick'); await page.waitForTimeout(200);
    ok('it can be added to the list', (await page.textContent('.pick')) === 'In my list. Take it out');
    await page.click('.view__close'); await page.click('.more__priced input');
    await page.evaluate(() => document.querySelector('#shelf').scrollIntoView()); await page.waitForTimeout(700);
    await page.click('.roll[data-open="turquoise-star"]'); await page.waitForTimeout(1300);
    await page.click('.pick'); await page.click('.view__close'); await page.waitForTimeout(200);
    ok('the bar shows the list with both', (await page.textContent('.list-open')) === 'My list (2)');
    await page.click('.list-open'); await page.waitForTimeout(300);
    const sent = decodeURIComponent(await page.getAttribute('.list__send', 'href'));
    ok('the list goes to the shop as one message naming both', (await page.$$('.list__rows li')).length === 2 && sent.includes('نجمة فيروزية (HK-03)') && sent.includes('tiktok.com/@harirkashan.lb/video/') && sent.includes('1. ') && sent.includes('2. '));
    await page.click('[data-out]'); await page.waitForTimeout(200);
    ok('one can be taken out', (await page.$$('.list__rows li')).length === 1 && (await page.textContent('.list-open')) === 'My list (1)');
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(900);
    ok('the list is still there after a reload', (await page.textContent('.list-open')) === 'My list (1)');
    await page.evaluate(() => localStorage.removeItem('hk-picks'));

    const rough = await page.evaluate(() => {       // emoji, phone numbers in running text, and the commonest dialect words
      const said = [...document.querySelectorAll('main, .bar, .end')].map(el => el.innerText).join(' ') + ' ' + NOTES.map(n => n[2][document.documentElement.lang].join(' ')).join(' ') + ' ' + [...document.querySelectorAll('a[href*="wa.me"]')].map(a => decodeURIComponent(a.href.split('text=')[1] || '')).join(' ');
      const found = said.match(/\p{Extended_Pictographic}|81876007|(^|\s)(بس|مش|شفت|قديش|بعدها|بعدو|بدي|حالكم|عم|هال\S+|عال\S+|لحقو|ماشي)(?=\s|$|[،.؟!])/gu) || [];
      return [...new Set(found.map(f => f.trim()))];
    });
    ok('English page: no emoji, no phone number in a sentence, no dialect, in what is shown or sent', rough.length === 0, rough);
    ok('the posted prices section is gone and nothing points to it', await page.evaluate(() => !document.querySelector('#prices, .rack, .leaf') && !document.querySelector('a[href="#prices"]') && [...document.querySelectorAll('.bar nav a')].map(a => a.textContent).join('|') === 'Rounds|All carpets|Visit'));
    // the version and what is new
    ok('the newest note is for the version the page shows, and the versions run on without a gap', await page.evaluate(() => document.querySelector('.ver').textContent === `Version ${VER} · What is new` && NOTES[0][0] === VER
      && NOTES.every((n, i) => n[0] === `1.0.${NOTES.length - 1 - i}` && /^\d{4}-\d\d-\d\d$/.test(n[1]) && (i === 0 || n[1] <= NOTES[i - 1][1]))));
    ok('every note is written in both languages, line for line', await page.evaluate(() => NOTES.every(n => n[2].en.length > 0 && n[2].en.length === n[2].ar.length && [...n[2].en, ...n[2].ar].every(line => line.trim().length > 20))));
    await page.evaluate(() => document.querySelector('.ver').scrollIntoView()); await page.click('.ver'); await page.waitForTimeout(400);
    ok('the version opens what is new: this version in full, the earlier ones folded', await page.evaluate(() => { const sheet = document.querySelector('#notes'), folds = [...sheet.querySelectorAll('details')];
      return sheet.open && sheet.querySelector('h2').textContent === 'What is new' && sheet.querySelector('h3').textContent.startsWith(`Version ${VER} · `) && sheet.querySelector('h3 + ul').children.length === NOTES[0][2].en.length
        && sheet.querySelector('h3 + ul li').getBoundingClientRect().height > 10 && folds.length === NOTES.length - 1 && folds.every(d => !d.open); }));
    await page.click('#notes details summary'); await page.waitForTimeout(200);
    ok('an earlier version unfolds to its own note', await page.evaluate(() => { const d = document.querySelector('#notes details'); return d.open && d.querySelector('li').textContent === NOTES[1][2].en[0] && d.querySelector('li').getBoundingClientRect().height > 10; }));
    await page.click('.notes__close'); await page.waitForTimeout(200);
    ok('and the sheet closes', await page.evaluate(() => !document.querySelector('#notes').open));

    // every picture really loaded
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(800);
    const broken = await page.evaluate(() => [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src));
    ok('no broken pictures', broken.length === 0, broken);
  });

  await visit(browser, { name: 'phone', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, async page => {
    ok('on a phone the name fills the width too', await page.evaluate(() => document.querySelector('.hero__ar').getBoundingClientRect().width > innerWidth * 0.75));
    ok('on a phone too an arch stands around the first carpet', await page.evaluate(() => { const a = document.querySelector('.hero__arch').getBoundingClientRect(), r = document.querySelector('.pile .roller').getBoundingClientRect();
      return a.left < r.left && a.right > r.right && a.top < r.top && a.top > 40 && a.left >= 0 && a.right <= innerWidth && document.querySelector('.hero__arch path').getBoundingClientRect().height > 100; }));
    await toPile(page, 0.7); await page.waitForTimeout(400);
    const [tag, cloth] = await page.evaluate(() => ['.tag', '.roller'].map(s => document.querySelector(s).getBoundingClientRect().toJSON()));
    ok('on a phone the tag sits under the carpet and its fringe, not on them', tag.top >= cloth.bottom + 8, { tagTop: tag.top, carpetBottom: cloth.bottom });
    ok('the tag fits the screen', tag.bottom <= 844 && tag.left >= 0 && tag.right <= 390, tag);
    await page.tap('.tag [data-open]'); await page.waitForTimeout(1500);
    ok('on a phone an opened carpet starts at its top, with the way back in reach', await page.evaluate(() => {
      const view = document.querySelector('#view'), close = document.querySelector('.view__close').getBoundingClientRect();
      return view.open && view.scrollTop === 0 && close.top >= 0 && close.bottom < 80;
    }));
    await page.tap('.view__close'); await page.waitForTimeout(300);
    // how smoothly the unroll draws while the page scrolls
    const worst = await page.evaluate(() => new Promise(done => {
      const gaps = []; let last = performance.now(), y = scrollY, n = 0;
      const tick = now => { gaps.push(now - last); last = now; scrollTo(0, y += 22); if (++n < 150) requestAnimationFrame(tick); else done(gaps.sort((a, b) => b - a)[7]); };
      requestAnimationFrame(tick);
    }));
    ok('the unroll keeps up while scrolling (95% of frames under 34 ms)', worst < 34, Math.round(worst));
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
    ok('on a phone every section is in the bar, on a row of its own', await page.evaluate(() => { const links = [...document.querySelectorAll('.bar nav a')], mark = document.querySelector('.mark').getBoundingClientRect();
      const seen = links.map(a => a.getBoundingClientRect()), others = [...document.querySelectorAll('.bar .lang, .bar .list-open:not([hidden])')].map(e => e.getBoundingClientRect());
      return links.length === 3 && seen.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.top >= mark.bottom - 4 && r.bottom < 100)
        && seen.every((r, i) => i === 0 || Math.abs(r.top - seen[0].top) < 2) && others.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.bottom <= seen[0].top + 4); }));
    await page.evaluate(() => localStorage.setItem('hk-picks', '["turquoise-star"]')); await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1200);
    ok('and stays there when the list button joins the bar', (await page.textContent('.list-open')) === 'My list (1)' && await page.evaluate(() => { const links = [...document.querySelectorAll('.bar nav a')], mark = document.querySelector('.mark').getBoundingClientRect();
      const seen = links.map(a => a.getBoundingClientRect()), others = [...document.querySelectorAll('.bar .lang, .bar .list-open:not([hidden])')].map(e => e.getBoundingClientRect());
      return links.length === 3 && seen.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.top >= mark.bottom - 4 && r.bottom < 100)
        && seen.every((r, i) => i === 0 || Math.abs(r.top - seen[0].top) < 2) && others.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.bottom <= seen[0].top + 4); }));
    await page.evaluate(() => document.querySelector('.court__garden').scrollIntoView({ block: 'center' })); await page.waitForTimeout(1700);
    ok('on a phone the garden fits the screen and the fountain plays', await page.evaluate(() => { const g = document.querySelector('.court__garden'), r = g.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.width > 280 && Math.abs(r.width - r.height) < 2 && g.classList.contains('is-live') && getComputedStyle(g.querySelector('.jet i')).animationPlayState === 'running'; }));
    const pond = await page.evaluate(() => document.querySelector('.pool').getBoundingClientRect().toJSON());
    await page.touchscreen.tap(pond.left + pond.width * 0.4, pond.top + pond.height * 0.55); await page.waitForTimeout(200);
    ok('a finger in the water leaves a ring', (await page.$$('.plop')).length >= 1);
    ok('on a phone each row of arches fills the width with whole arches', await page.evaluate(() => [...document.querySelectorAll('.arcade')].length === 3 && [...document.querySelectorAll('.arcade')].every(row => {
      const arches = [...row.children]; return arches.length >= 3 && arches[0].getBoundingClientRect().left < 1 && arches[arches.length - 1].getBoundingClientRect().right > innerWidth - 1 && arches.every(a => a.offsetHeight > a.offsetWidth); })));   // laid-out size: an arch that has not risen yet is still measured
    await page.evaluate(() => localStorage.removeItem('hk-picks'));
  });

  await visit(browser, { name: 'motion off', viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, async page => {
    ok('with motion off the carpets lie in a plain list', await page.evaluate(() => document.documentElement.classList.contains('calm') && document.querySelector('.pile__list').offsetHeight > 2000));
    ok('all seven are there, each with its price line', (await page.$$('.pile__list .price')).length === 7);
    ok('nothing is pinned or tilted', await page.evaluate(() => getComputedStyle(document.querySelector('.pile__stage')).position === 'static' && getComputedStyle(document.querySelector('.disc')).transform === 'none'));
    ok('with motion off there is no doorway, the arches stand and the water is a still picture', await page.evaluate(() => { const drop = document.querySelector('.jet i');
      return getComputedStyle(document.querySelector('.door')).display === 'none' && document.querySelectorAll('.arcade i').length >= 9 && [...document.querySelectorAll('.arcade i')].every(a => getComputedStyle(a).scale === '1')
        && getComputedStyle(drop).animationName === 'none' && +getComputedStyle(drop).opacity > 0.5 && getComputedStyle(document.querySelector('.rill')).animationName === 'none' && getComputedStyle(document.querySelector('.rest')).opacity === '1'; }));
  });

  // ---------- the Arabic edition ----------
  await visit(browser, { name: 'Arabic, desktop', query: '?lang=ar', viewport: { width: 1440, height: 900 } }, async page => {
    ok('Arabic reads right to left', await page.evaluate(() => document.documentElement.lang === 'ar' && document.documentElement.dir === 'rtl'));
    ok('the address is clean again, so the choice can be changed', await page.evaluate(() => !location.search));
    ok('the fixed lines are in Arabic', (await page.textContent('.rounds__text h2')) === 'رحلة الصيد، مدوّرة. أيّ واحدة؟' && (await page.textContent('.hero__say')).includes('بير حسن'));
    ok('the courtyard is in Arabic, and so are the names of the carpets in it', (await page.textContent('.court__text h2')) === 'الفناء، كما يُرى من الأعلى' && (await page.textContent('.court__text h2 + p')).includes('حديقة فين')
      && (await page.getAttribute('.rest', 'aria-label')) === 'خانات الحديقة، أحمر');
    ok('reading text is not set in the display face', await page.evaluate(() => getComputedStyle(document.querySelector('.hero__say')).fontFamily.includes('Markazi')));
    await toPile(page, 0.7); await page.waitForTimeout(400);
    ok('a carpet has its Arabic name and its price line', (await page.textContent('.title__ar')) === 'رحلة صيد، كحلي' && (await page.textContent('.tag .price b')) === 'اسألوا عن السعر');
    const [title, tag] = await page.evaluate(() => ['.title', '.tag'].map(s => document.querySelector(s).getBoundingClientRect().toJSON()));
    ok('the layout is mirrored: name on the right, price on the left', title.left > 720 && tag.right < 720, { title: title.left, tag: tag.right });
    await page.click('.tag [data-open]'); await page.waitForTimeout(1400);
    ok('the opened carpet is in Arabic', (await page.textContent('#view-name')) === 'رحلة صيد، كحلي' && (await page.textContent('.view__ask')) === 'اسألوا عن السعر على واتساب');
    await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(300);
    ok('in Arabic the left arrow goes on to the next carpet', (await page.textContent('#view-name')) === 'خانات الحديقة، أحمر');
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    await page.evaluate(() => document.querySelector('#shelf').scrollIntoView()); await page.waitForTimeout(600);
    ok('the shelf is in Arabic', (await page.textContent('.roll__name')) === 'رحلة صيد، كحلي' && (await page.textContent('.roll__price')) === 'اسألوا عن السعر');
    await page.click('.roll[data-open="pastel-dome"]'); await page.waitForTimeout(1500);
    ok('a reel carpet is in Arabic, clip and source line too', (await page.textContent('#view-name')) === 'القبّة' && (await page.textContent('.view__clip figcaption')) === 'السجادة نفسها في فيديو المحل'
      && (await page.textContent('.view__src')).includes('مفرودة من لقطة واحدة من فيديو المحل') && await page.evaluate(() => !document.querySelector('.view__clip').hidden));
    await page.click('.view__close'); await page.waitForTimeout(300);
    await page.evaluate(() => document.querySelector('#more').scrollIntoView()); await page.waitForTimeout(700);
    ok('the catalogue is in Arabic', (await page.textContent('.more__head h2')).includes('سجادة أخرى') && (await page.textContent('[data-family="red"]')).trim() === 'أحمر' && (await page.textContent('.more__next')) === 'أظهروا المزيد');
    await page.click('.still'); await page.waitForTimeout(900);
    ok('an opened still is in Arabic too', (await page.textContent('#view-name')).startsWith('من فيديو') && (await page.textContent('.pick')) === 'أضيفوها إلى قائمتي');
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    const rough = await page.evaluate(() => {       // emoji, phone numbers in running text, and the commonest dialect words
      const said = [...document.querySelectorAll('main, .bar, .end')].map(el => el.innerText).join(' ') + ' ' + NOTES.map(n => n[2][document.documentElement.lang].join(' ')).join(' ') + ' ' + [...document.querySelectorAll('a[href*="wa.me"]')].map(a => decodeURIComponent(a.href.split('text=')[1] || '')).join(' ');
      const found = said.match(/\p{Extended_Pictographic}|81876007|(^|\s)(بس|مش|شفت|قديش|بعدها|بعدو|بدي|حالكم|عم|هال\S+|عال\S+|لحقو|ماشي)(?=\s|$|[،.؟!])/gu) || [];
      return [...new Set(found.map(f => f.trim()))];
    });
    ok('Arabic page: no emoji, no phone number in a sentence, no dialect, in what is shown or sent', rough.length === 0, rough);
    const latin = await page.evaluate(() => [...document.querySelectorAll('main h2, main h2 + p, .bar nav a, .rug, .dot, .facts dt')].filter(el => el.offsetParent && /[A-Za-z]{4,}/.test(el.textContent.replace(/Harir Kashan/g, ''))).map(el => el.textContent.trim().slice(0, 40)));
    ok('no heading, button or label is left in English', latin.length === 0, latin);
    await page.evaluate(() => scrollTo(0, 0));
    await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.lang')]); await page.waitForTimeout(800);
    ok('the switch says "English" and goes back to English', await page.evaluate(() => document.documentElement.lang === 'en' && document.documentElement.dir === 'ltr' && document.querySelector('.lang').textContent === 'عربي'));
    await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.lang')]); await page.waitForTimeout(800);
    ok('and the choice is remembered on the next load', await page.evaluate(() => document.documentElement.lang === 'ar'));
  });

  await visit(browser, { name: 'Arabic, phone', query: '?lang=ar', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, async page => {
    ok('on a phone the switch is in the bar and in reach', await page.evaluate(() => { const r = document.querySelector('.lang').getBoundingClientRect(); return r.width > 30 && r.left >= 0 && r.right <= innerWidth && r.bottom < 70; }));
    await toPile(page, 0.7); await page.waitForTimeout(400);
    const [tag, cloth] = await page.evaluate(() => ['.tag', '.roller'].map(s => document.querySelector(s).getBoundingClientRect().toJSON()));
    ok('the Arabic tag sits under the carpet and fits the screen', tag.top >= cloth.bottom + 8 && tag.bottom <= 844 && tag.left >= 0 && tag.right <= 390, tag);
    ok('the phone number still reads left to right', await page.evaluate(() => getComputedStyle(document.querySelector('.visit__phone')).direction === 'ltr'));
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
    ok('in Arabic too every section is in the phone bar', (await page.textContent('.bar nav')).replace(/\s+/g, ' ').trim() === 'المدوّرة كل السجاد زورونا' && await page.evaluate(() => { const links = [...document.querySelectorAll('.bar nav a')], mark = document.querySelector('.mark').getBoundingClientRect();
      const seen = links.map(a => a.getBoundingClientRect()), others = [...document.querySelectorAll('.bar .lang, .bar .list-open:not([hidden])')].map(e => e.getBoundingClientRect());
      return links.length === 3 && seen.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.top >= mark.bottom - 4 && r.bottom < 100)
        && seen.every((r, i) => i === 0 || Math.abs(r.top - seen[0].top) < 2) && others.every(r => r.width > 20 && r.left >= 0 && r.right <= innerWidth && r.bottom <= seen[0].top + 4); }));
    await page.evaluate(() => document.querySelector('.ver').scrollIntoView()); await page.tap('.ver'); await page.waitForTimeout(400);
    ok('what is new is in Arabic', await page.evaluate(() => { const sheet = document.querySelector('#notes'); return sheet.open && document.querySelector('.ver').textContent === `الإصدار ${VER} · ما الجديد` && sheet.querySelector('h2').textContent === 'ما الجديد'
      && sheet.querySelector('h3 + ul li').textContent === NOTES[0][2].ar[0] && sheet.getBoundingClientRect().right <= innerWidth + 1; }));
    await page.tap('.notes__close'); await page.waitForTimeout(200);
  });

  // what comes from outside the page: the address, and what an earlier visit saved
  await visit(browser, { name: 'A link with a made-up language', query: '?lang=constructor', viewport: { width: 1440, height: 900 } }, async page => {
    const works = () => page.evaluate(() => ['en', 'ar'].includes(document.documentElement.lang) && document.querySelectorAll('.roll').length === 19);
    ok('a made-up language in the link is ignored: the page opens in a real one', await works());
    ok('and it is not remembered', await page.evaluate(() => localStorage.getItem('hk-lang') === null));
    await page.evaluate(() => { localStorage.setItem('hk-lang', '__proto__'); localStorage.setItem('hk-picks', '{"not":"a list"}'); });
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1200);
    ok('a damaged saved language or pick list does not break the page', await works() && (await page.textContent('.list-open')) === 'My list (0)');
    await page.evaluate(() => localStorage.setItem('hk-picks', '["turquoise-star","nonsense"]'));
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(1200);
    ok('a saved pick list keeps the carpets it knows', (await page.textContent('.list-open')) === 'My list (1)');
  });

  await browser.close();
  console.log(`\n${passed} checks passed`);
})().catch(e => { console.error('\n' + e.message); process.exit(1); });

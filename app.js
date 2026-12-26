'use strict';
/* Harir Kashan. Each motion is something the shop does with a carpet:
   the unroll (Roller), the roll-in (rounds), the turn to the light (sheen), the throw (stills).
   The house around them is Persian and moves too: arches that rise (the doorway, the frame, the arcades)
   and the courtyard's fountain. Those are drawn in style.css; this file only starts and stops them. */

const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = t => t * t * (3 - 2 * t);
const easeOut = t => 1 - Math.pow(1 - t, 4);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('calm', calm);

/* ---------- language ----------
   English or Arabic: ?lang= in the address wins, then the last choice made here, then the phone's own language.
   The page is built once in that language; the switch saves the other one and loads the page again. */
const keep = { get: () => { try { return localStorage.getItem('hk-lang'); } catch { return null; } }, set: v => { try { localStorage.setItem('hk-lang', v); } catch {} } };
const isLang = l => Object.keys(WORDS).includes(l);          // 'en' or 'ar' only: ?lang=constructor must not reach what every object inherits
const asked = new URLSearchParams(location.search).get('lang');
const lang = isLang(asked) ? asked : isLang(keep.get()) ? keep.get() : (navigator.language || '').startsWith('ar') ? 'ar' : 'en';
if (isLang(asked)) { keep.set(asked); history.replaceState(null, '', location.pathname + location.hash); }
const W = WORDS[lang], AR = WORDS.ar, rtl = W.dir === 'rtl', way = rtl ? -1 : 1;   // way: +1 reads left to right, -1 right to left
document.documentElement.lang = lang;
document.documentElement.dir = W.dir;
const tr = text => (W.terms && W.terms[text]) || text;
const nameOf = c => (W.carpets && W.carpets[c.id] ? W.carpets[c.id][0] : c.name);
const noteOf = c => (W.carpets && W.carpets[c.id] ? W.carpets[c.id][1] : c.note);
const label = c => rtl ? nameOf(c) : `${c.name} <span lang="ar">${c.ar}</span>`;      // in English the Arabic word rides along
for (const [sel, html] of W.page || []) document.querySelectorAll(sel).forEach(el => { el.innerHTML = html; });
for (const [sel, attr, text] of W.labels || []) document.querySelectorAll(sel).forEach(el => el.setAttribute(attr, text));
{ const sw = document.querySelector('.lang');
  sw.textContent = W.otherName; sw.lang = W.other; sw.dir = WORDS[W.other].dir;
  sw.addEventListener('click', () => { keep.set(W.other); location.reload(); }); }

const BASE = { ground: '#4d0d19', ink: '#f3dfb4', accent: '#e9b54a' };   // the logo's wine and gold
const PILE = CARPETS.filter(c => c.pile);
const ALL = [...CARPETS, ...ROUNDS.map(r => ({ ...r, round: true, name: W.roundName(r), note: W.roundNote, price: null, src: IG('DfmQ9YBkRKI') }))];

const dateIn = (iso, words) => new Date(iso + 'T12:00:00').toLocaleDateString(words.locale, { day: 'numeric', month: words.month, year: 'numeric' });
const day = iso => dateIn(iso, W);
const dayOnly = iso => new Date(iso + 'T12:00:00').toLocaleDateString(W.locale, { day: 'numeric', month: W.month });   // short enough for a tile
const wa = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
/* What the visitor sends the shop is always Arabic (standard, not dialect), whichever language they read the site in. */
const arName = c => (AR.carpets[c.id] || [c.name])[0];
const SAY = {
  hello: 'مرحباً حرير كاشان، زرت موقعكم وأودّ الاستفسار عن السجاد.',
  round: r => `مرحباً حرير كاشان، أودّ الاستفسار عن سجادة رحلة الصيد المدوّرة (${r.ar}، ${r.ref}). ما القياسات المتوفرة وكم سعرها؟`,
  carpet: c => `مرحباً حرير كاشان، رأيت هذه السجادة على موقعكم: ${arName(c)} (${c.ref}). هل ما زالت متوفرة؟` +
    (c.price ? ` السعر المذكور ${c.price.amount}$.` : ' وكم سعرها؟'),
  still: s => `مرحباً حرير كاشان، أودّ الاستفسار عن السجادة التي تظهر في فيديو ${dateIn(s.d, AR)} (${s.id}): ${TT(s.v)} هل ما زالت متوفرة` +
    (s.p ? `؟ السعر المذكور ${s.p}$.` : ' وكم سعرها؟'),
  list: ids => 'مرحباً حرير كاشان، أودّ الاستفسار عن هذه السجادات من موقعكم:\n' + ids.map((id, n) => {
    if (id.startsWith('f:')) { const s = still(id.slice(2)); return `${n + 1}. سجادة من فيديو ${dateIn(s.d, AR)} (${s.id}): ${TT(s.v)}`; }
    const c = ALL.find(c => c.id === id);
    return `${n + 1}. ${c.round ? AR.roundName(c) : arName(c)} (${c.ref})`;
  }).join('\n') + '\nما المتوفر منها، وكم أسعارها؟',
  size: z => `مرحباً حرير كاشان، أبحث عن سجادة ${z.round ? `مدوّرة قطرها ${z.w} سم` : `بقياس ${z.w} × ${z.h} سم`}. ما المتوفر لديكم وكم السعر؟`,
};
const money = n => `<b dir="ltr">${W.money(n)}</b>`;          // a number with its $ never turns around inside Arabic
const priceLine = (c, link) => {
  if (c.price) return `${money(c.price.amount)}<span>${W.postedIn(day(c.price.posted), tr(c.price.where))}</span>`;
  const where = c.like && (link ? `<a href="${c.like.url}" target="_blank" rel="noopener">${tr(c.like.where)}</a>` : tr(c.like.where));
  return `<b>${W.ask}</b><span>${c.like ? W.likeIt(where, day(c.like.posted)) : W.notPosted}</span>`;
};

/* ---------- colour ---------- */
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const reads = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
/* While one carpet covers another only the ground blends. Blending the ink too would pass it straight
   through the ground's own tone, so ink and accent jump to whichever set reads better on the blend. */
function dye(el, from, to, t = 1) {
  let ground = to.ground, set = to;
  if (t < 1) {
    const a = rgb(from.ground), b = rgb(to.ground), now = a.map((v, i) => Math.round(v + (b[i] - v) * t));
    ground = `rgb(${now.join(' ')})`;
    if (reads(light(rgb(from.ink)), light(now)) > reads(light(rgb(to.ink)), light(now))) set = from;
  }
  el.style.setProperty('--ground', ground);
  el.style.setProperty('--ink', set.ink);
  el.style.setProperty('--accent', set.accent);
}

/* ---------- the unroll ----------
   A carpet is cut into strips, each hinged to the one before it. Strips that are still "in the roll" turn by a
   fixed angle, so together they curl up and back over the flat part, underside out, the way a rolled carpet sits. */
const STRIPS = 30, HAND = 6.5;   // HAND: how many strips are let out before anyone scrolls
const LIGHT = [0.447, 0.894];    // the lamp sits above the floor, a little toward the viewer
class Roller {
  constructor(el) {
    this.el = el;
    el.innerHTML = '<i class="roller__shade"></i>';
    el.style.setProperty('--n', STRIPS);
    this.shade = el.firstChild;
    this.strips = [];
    let parent = el;
    for (let k = 0; k < STRIPS; k++) {
      const strip = document.createElement('div');
      strip.className = 's';
      strip.style.setProperty('--k', k);
      strip.innerHTML = '<i class="f"></i><i class="b"></i>';
      parent.appendChild(strip);
      this.strips.push(strip);
      parent = strip;
    }
    this.strips[STRIPS - 1].insertAdjacentHTML('beforeend', '<i class="fringe fringe--near"></i>');
    this.strips[0].insertAdjacentHTML('beforeend', '<i class="fringe fringe--far"></i>');
  }
  wear(carpet) {
    if (this.carpet === carpet) return;
    this.carpet = carpet;
    this.el.style.setProperty('--face', `url(img/c/${carpet.id}.webp)`);
    this.el.style.setProperty('--back', `url(img/c/${carpet.id}-b.webp)`);
    this.el.style.setProperty('--ratio', carpet.ratio || 1.5);
    this.el.classList.toggle('no-fringe', !!carpet.ownFringe);   // its photo already ends in a fringe
  }
  /* out: how many strips lie flat, 0 to STRIPS. */
  letOut(out) {
    const rolled = STRIPS - out;
    const perTurn = 8 + 5 * clamp(rolled / STRIPS);            // a fat roll at the start, a thin one at the end
    let turned = 0, before = 0;
    for (let k = 1; k < STRIPS; k++) {
      const inRoll = clamp(k - out + 1);
      const angle = inRoll * (360 / perTurn) * (1 + 0.03 * Math.max(0, k - out));    // inner turns are tighter
      turned += angle;
      // which way the side we can see is facing, and how much lamp it catches
      const rad = turned * Math.PI / 180, side = Math.cos(rad) >= 0 ? 1 : -1;
      const lit = Math.max(0, side * (-Math.sin(rad) * -LIGHT[0] + Math.cos(rad) * LIGHT[1]));
      const strip = this.strips[k];
      strip.style.transform = `rotateX(${angle.toFixed(2)}deg)`;
      const dark = clamp((LIGHT[1] - lit) / LIGHT[1]) * 0.78;
      strip.style.setProperty('--sh0', before.toFixed(3));    // each strip shades from its neighbour's tone to its own
      strip.style.setProperty('--sh', dark.toFixed(3));
      before = dark;
    }
    this.shade.style.top = `${(out / STRIPS * 100).toFixed(2)}%`;
    this.shade.style.opacity = clamp(rolled / 4).toFixed(2);
  }
  /* plays the unroll once, for the opened carpet */
  play(ms = 1100) {
    if (calm) return this.letOut(STRIPS);
    const start = performance.now();
    const step = now => {
      const t = clamp((now - start) / ms);
      this.letOut(HAND + (STRIPS - HAND) * easeOut(t));
      if (t < 1 && this.el.isConnected) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

/* ---------- 1. the pile ---------- */
const pileEl = $('#pile'), stage = $('.pile__stage'), stack = $('.stack'), tagEl = $('.tag'), heroEl = $('.hero');
const tiltEl = $('.floor__tilt'), countEl = $('.pile__count'), hintEl = $('.pile__hint'), titleEl = $('.title');
const pileRoller = new Roller($('.pile .roller'));
const LIE = [[0, 0, 0], [1.1, 5, -3], [-0.8, -6, 2], [0.7, 4, 4], [-1.2, -3, -2], [0.9, 6, 1], [-0.5, -4, 3]];   // degrees, px, px
const UNROLL = 0.55;  // share of each scroll step spent unrolling; the rest is for looking

PILE.forEach((c, i) => {
  stack.insertAdjacentHTML('beforeend',
    `<div class="cloth lie${c.ownFringe ? ' no-fringe' : ''}" hidden style="--face:url(img/c/${c.id}.webp);--ratio:${c.ratio || 1.5};--rz:${LIE[i][0]}deg;--dx:${LIE[i][1]}px;--dy:${LIE[i][2]}px"></div>`);
  $('.pile__list').insertAdjacentHTML('beforeend',
    `<li><img src="img/c/${c.id}.webp" alt="" loading="lazy" style="aspect-ratio:1/${c.ratio || 1.5}">
       <div><h3>${label(c)}</h3><p>${noteOf(c)}</p><p class="price">${priceLine(c)}</p>
       ${calm ? `<a class="rug" href="${wa(SAY.carpet(c))}">${W.askAbout}</a>` : ''}</div></li>`);
});
const lying = $$('.lie', stack);
pileEl.style.setProperty('--steps', PILE.length);

let tagFor = -1, intro = calm ? 1 : 0;
function showTag(i, opacity) {
  if (i !== tagFor) {
    tagFor = i;
    const c = PILE[i];
    tagEl.innerHTML = `<p class="tag__name">${label(c)}</p>
      <p class="price">${priceLine(c)}</p>
      <p class="tag__do"><a class="rug" href="${wa(SAY.carpet(c))}">${W.askAbout}</a>
      <button type="button" class="plain" data-open="${c.id}">${W.closer}</button></p>`;
    titleEl.innerHTML = `<p class="title__ar" lang="ar">${rtl ? nameOf(c) : c.ar}</p>${rtl ? '' : `<p class="title__en">${c.name}</p>`}<p class="title__note">${noteOf(c)}</p>`;
  }
  titleEl.style.opacity = opacity.toFixed(2);
  tagEl.style.opacity = opacity.toFixed(2);
  tagEl.style.transform = `translateY(${((1 - opacity) * 14).toFixed(1)}px)`;
  tagEl.inert = opacity < 0.5;
}

function renderPile(p) {
  const i = Math.min(PILE.length - 1, Math.floor(p)), s = p - i;
  const resting = s >= UNROLL, last = i === PILE.length - 1;
  const t = clamp(s / UNROLL);                                         // how far carpet i is unrolled
  const next = resting && !last ? smooth(clamp(((s - UNROLL) / (1 - UNROLL) - 0.62) / 0.38)) : 0;   // the next roll being set down
  const top = resting ? i : i - 1;                                      // the highest carpet already lying flat
  lying.forEach((img, k) => { img.hidden = k > top || k < top - 1; });

  const rolling = resting ? (last ? null : i + 1) : i;
  pileRoller.el.hidden = rolling === null;
  if (rolling !== null) {
    pileRoller.wear(PILE[rolling]);
    const [rz, dx, dy] = LIE[rolling];
    pileRoller.el.style.setProperty('--rz', rz + 'deg');
    pileRoller.el.style.setProperty('--dx', dx + 'px');
    pileRoller.el.style.setProperty('--dy', dy + 'px');
    pileRoller.el.style.opacity = resting ? next : 1;
    pileRoller.el.style.setProperty('--drop', resting ? `${(1 - next) * -70}px` : '0px');
    const hand = rolling === 0 ? 1.5 + (HAND - 1.5) * easeOut(intro) : HAND;
    pileRoller.letOut(resting ? hand : hand + (STRIPS - hand) * smooth(t));
  }
  // the camera leans in while a carpet is moving and stands straight over it once it lies flat
  const lean = resting ? 20 * next : 20 * (1 - smooth(clamp((t - 0.55) / 0.45))) + 7 * Math.sin(Math.PI * t);
  tiltEl.style.transform = `rotateX(${lean.toFixed(2)}deg)`;

  // the ground has finished changing before the arriving carpet's name and price fade in, so they are never read on a half-way colour
  dye(document.documentElement, i ? PILE[i - 1] : BASE, PILE[i], resting ? 1 : smooth(clamp(t / 0.4)));
  heroEl.style.opacity = i ? 0 : (1 - clamp((t - 0.25) / 0.3)).toFixed(2);   // the name stays while the carpet rolls over it
  heroEl.inert = i > 0 || t > 0.4;
  const named = i ? 0.42 : 0.55;                                            // from here on the arriving carpet has its name and price
  if (resting || t > named) showTag(i, resting ? 1 - next : clamp((t - named) / 0.18)); else if (tagFor >= 0) showTag(tagFor, 0);
  countEl.textContent = `${String(i + 1).padStart(2, '0')} / ${String(PILE.length).padStart(2, '0')}`;
  hintEl.style.opacity = p > 0.05 ? 0 : 1;
}

/* ---------- sizes: the sizes the shop named, drawn to scale beside a sofa ---------- */
const sizeCarpet = $('.sizes__carpet');
$('.sizes__text h2').textContent = W.sizesTitle;
$('.sizes__text p').textContent = W.sizesSay;
$('.sizes .rug').textContent = W.askSize;
$('.sofa span').textContent = W.sofa;
$('.sizes__tile').textContent = W.tile;
$('.sizes__pick').setAttribute('aria-label', W.sizeLabel);
$('.sizes__pick').innerHTML = SIZES.map((z, n) => `<button type="button" class="dot dot--plain" data-size="${n}"><bdi dir="ltr">${z.w} × ${z.h}</bdi></button>`).join('');
function setSize(n) {
  const z = SIZES[n], name = z.round ? W.roundSize(z.w) : W.rectSize(z.w, z.h);
  sizeCarpet.style.setProperty('--w', z.w);
  sizeCarpet.style.setProperty('--h', z.h);
  sizeCarpet.classList.toggle('is-round', !!z.round);
  $('.sizes__w').textContent = W.cm(z.w);
  $('.sizes__h').textContent = W.cm(z.h);
  $('.sizes__price').innerHTML = `<p class="price">${z.amount ? `${money(z.amount)}<span>${tr(z.kind)} · ${name} · ${W.postedShort(day(z.posted))}</span>` : `<b>${W.ask}</b><span>${name} · ${W.sizeNoPrice}</span>`}</p>`;
  $('.sizes .rug').href = wa(SAY.size(z));
  $$('[data-size]').forEach((b, k) => b.setAttribute('aria-pressed', k === n));
}
$('.sizes__pick').addEventListener('click', e => { const b = e.target.closest('[data-size]'); if (b) setSize(+b.dataset.size); });
setSize(2);

/* ---------- 3. rounds ---------- */
const roundsEl = $('#rounds'), disc = $('.disc'), discImg = $('img', disc), pickEl = $('.rounds__pick');
let round = 0, rolling = false;
ROUNDS.forEach((r, k) => pickEl.insertAdjacentHTML('beforeend',
  `<button type="button" class="dot" data-round="${k}" style="--dot:${r.ground}" aria-pressed="${k === 0}">${rtl ? r.ar : `${r.name} <span lang="ar">${r.ar}</span>`}</button>`));
$('.rounds .facts').innerHTML = W.roundFacts.map(([what, amount, iso]) =>
  `<div><dt>${what}</dt><dd>${amount ? `${money(amount)} ${W.postedShort(day(iso))}` : W.roundNoPrice}</dd></div>`).join('');
function setRound(k) {
  const r = ROUNDS[round = k];
  discImg.src = `img/c/${r.id}.webp`;
  discImg.alt = W.roundAlt(r);
  dye(roundsEl, r, r);
  $$('.dot', pickEl).forEach((b, n) => b.setAttribute('aria-pressed', n === k));
  $('[data-wa="round"]').href = wa(SAY.round(r));
}
async function rollTo(k) {
  if (k === round || rolling) return;
  if (calm) return setRound(k);
  rolling = true;
  const wheel = 'cubic-bezier(.3,.1,.2,1)';
  await disc.animate({ transform: ['none', `translateX(${-130 * way}vw) rotate(${-400 * way}deg)`] }, { duration: 620, easing: 'cubic-bezier(.5,0,.8,.4)' }).finished;
  setRound(k);
  await discImg.decode().catch(() => {});
  await disc.animate({ transform: [`translateX(${130 * way}vw) rotate(${400 * way}deg)`, 'none'] }, { duration: 1150, easing: wheel }).finished;
  rolling = false;
}
pickEl.addEventListener('click', e => { const b = e.target.closest('[data-round]'); if (b) rollTo(+b.dataset.round); });
setRound(0);

/* ---------- 4. the light ---------- */
const lightEl = $('#light'), cloth = $('.light__cloth');
let hovering = false;
const setLight = (x, y) => { cloth.style.setProperty('--lx', x.toFixed(3)); cloth.style.setProperty('--ly', y.toFixed(3)); };
cloth.addEventListener('pointermove', e => {
  if (calm) return;
  const r = cloth.getBoundingClientRect();
  hovering = true;
  setLight((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
});
for (const end of ['pointerleave', 'pointerup', 'pointercancel']) cloth.addEventListener(end, () => { hovering = false; });

/* ---------- the courtyard: four carpets beside the pool, the fountain, and water that answers a finger ---------- */
const garden = $('.court__garden'), pool = $('.pool'), water = $('.pool__water');
const REST = [['red-panels', 6, 5, -4], ['navy-hunt', 71, 6, 3], ['burgundy-crown', 5.5, 60, 2.5], ['black-rose', 71.5, 59.5, -3]];   // carpet, left %, top %, lean in degrees
garden.insertAdjacentHTML('beforeend', REST.map(([id, x, y, lean], i) =>
  `<button type="button" class="rest" data-open="${id}" aria-label="${nameOf(CARPETS.find(c => c.id === id))}" style="--face:url(img/c/${id}.webp);--x:${x}%;--y:${y}%;--rz:${lean}deg;--i:${i}"></button>`).join(''));
// three rings leaving the middle, and eight jets of three drops each with the ring they land in
water.innerHTML = [0, 1, 2].map(j => `<span class="ripple" style="--j:${j}"></span>`).join('') +
  Array.from({ length: 8 }, (_, k) => `<span class="jet" style="--k:${k}">${[0, 1, 2].map(j => `<i style="--j:${j}"></i>`).join('')}<b></b></span>`).join('');
if (calm) garden.classList.add('is-seen');
else {
  new IntersectionObserver(([e]) => { garden.classList.toggle('is-live', e.isIntersecting); if (e.isIntersecting) garden.classList.add('is-seen'); }, { threshold: 0.15 }).observe(garden);
  let wet = 0;
  const plop = e => {                                          // a finger or a pointer in the water leaves a ring where it touched
    if (e.timeStamp - wet < 110) return;
    wet = e.timeStamp;
    const r = water.getBoundingClientRect(), drop = document.createElement('span');
    drop.className = 'plop';
    drop.style.left = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`;
    drop.style.top = `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`;
    drop.addEventListener('animationend', done => { if (done.pseudoElement) drop.remove(); });   // its second ring ends last
    water.append(drop);
  };
  pool.addEventListener('pointerdown', plop);
  pool.addEventListener('pointermove', plop);
}

/* ---------- 5. the shelf ---------- */
$('.shelf__rows').innerHTML = ALL.map(c => `<li><button type="button" class="roll${c.round ? ' roll--round' : ''}" data-open="${c.id}"
    style="--face:url(img/c/${c.id}.webp);--back:url(img/c/${c.id}-b.webp);--ratio:${c.round ? 1 : c.ratio || 1.5}">
    <span class="roll__cloth">${c.round ? `<img src="img/c/${c.id}.webp" alt="" loading="lazy">` : '<i class="roll__flat"></i><i class="roll__tube"></i>'}</span>
    <span class="roll__name">${nameOf(c)}</span>
    <span class="roll__price">${c.price ? `<bdi dir="ltr">${W.money(c.price.amount)}</bdi>` : W.ask}</span>
  </button></li>`).join('');

// a rolled carpet lets itself out when it comes into view, and rolls back when it leaves
if (calm) $$('.roll').forEach(r => r.classList.add('is-out'));
else {
  const shelfWatch = new IntersectionObserver(entries => entries.forEach(e => e.target.classList.toggle('is-out', e.isIntersecting)), { threshold: 0.55 });
  $$('.roll').forEach(r => shelfWatch.observe(r));
}

/* ---------- 6. more: stills cut from the shop's videos (floor.js), by colour and by price ---------- */
const gridEl = $('.more__grid'), nextEl = $('.more__next'), pricedEl = $('.more__priced input');
const still = id => FLOOR.find(s => s.id === id);
const PAGE = 24;
let family = 'all', shown = 0, listed = FLOOR;                 // listed: the stills that pass both filters
$('.more__head h2').textContent = W.moreTitle(FLOOR.length);
$('.more__head p').textContent = W.moreSay;
$('.more__priced span').textContent = W.onlyPriced;
$('.more__colours').setAttribute('aria-label', W.colourLabel);
nextEl.textContent = W.showMore;
$('.more__colours').innerHTML = ['all', ...Object.keys(FAMILY).filter(f => FLOOR.some(s => s.c === f))].map(f =>
  `<button type="button" class="dot" data-family="${f}" aria-pressed="${f === 'all'}" style="--dot:${f === 'all' ? 'transparent' : FAMILY[f].ground}">${W.colours[f]}</button>`).join('');
// a still is thrown down and settles when it comes into view
const landWatch = calm ? null : new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-down'); landWatch.unobserve(e.target); } }), { threshold: 0.15 });
function showStills(more) {
  if (!more) { listed = FLOOR.filter(s => (family === 'all' || s.c === family) && (!pricedEl.checked || s.p)); shown = 0; gridEl.innerHTML = ''; }
  gridEl.insertAdjacentHTML('beforeend', listed.slice(shown, shown + PAGE).map((s, n) =>
    `<li><button type="button" class="still${calm ? ' is-down' : ''}" data-open="f:${s.id}" style="--lean:${(((shown + n) * 37) % 7 - 3) * 0.9}deg;--wait:${(n % 6) * 60}ms">
      <img src="img/f/${s.id}.webp" alt="${W.stillAlt(W.colours[s.c], day(s.d))}" loading="lazy" width="560" height="420">
      <span class="still__line">${s.p ? `<b dir="ltr">${W.money(s.p)}</b>${s.per ? `<i>${tr('a metre')}</i>` : ''}` : ''}<span>${dayOnly(s.d)}</span></span>
    </button></li>`).join(''));
  shown = Math.min(shown + PAGE, listed.length);
  if (landWatch) $$('.still:not(.is-down)', gridEl).forEach(el => landWatch.observe(el));
  $('.more__count').textContent = W.howMany(listed.length);
  nextEl.hidden = shown >= listed.length;
}
$('.more__colours').addEventListener('click', e => {
  const chip = e.target.closest('[data-family]');
  if (!chip) return;
  family = chip.dataset.family;
  $$('.dot', chip.parentNode).forEach(d => d.setAttribute('aria-pressed', d === chip));
  showStills();
});
pricedEl.addEventListener('change', () => showStills());
nextEl.addEventListener('click', () => showStills(true));
showStills();

/* ---------- 7. at home ---------- */
$('.home__strip').innerHTML =
  ROOMS.map(r => `<figure><img src="img/room/${r.img}.webp" alt="${tr(r.alt)}" loading="lazy"></figure>`).join('') +
  LOOPS.map(l => `<figure class="clip"><video muted loop playsinline preload="none" poster="video/${l.v}.jpg" src="video/${l.v}.mp4" aria-label="${tr(l.alt)}"></video></figure>`).join('');
if (!calm) {
  const watch = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: 0.5 });
  $$('video').forEach(v => watch.observe(v));
} else $$('video').forEach(v => { v.controls = true; });

/* ---------- a carpet, opened ---------- */
const view = $('#view'), viewRoller = new Roller($('.roller--view')), lens = $('.lens'), viewCarpet = $('.view__carpet');
const viewClip = $('.view__clip'), viewFilm = $('video', viewClip);
let walk = [], opened = -1;                                   // walk: what the arrows step through (the shelf's carpets, or the stills now listed)
function film(clip) {                                          // the shop's own reel of this carpet, beside it; none for most
  viewFilm.pause();
  viewClip.hidden = !clip;
  if (!clip) return;
  viewFilm.poster = `video/${clip}.jpg`; viewFilm.src = `video/${clip}.mp4`;
  if (!calm) viewFilm.play().catch(() => {});
}
function openStill(id, push) {
  const s = still(id.slice(2));
  if (!s) return;
  walk = listed.includes(s) ? listed.map(x => 'f:' + x.id) : [id];
  opened = walk.indexOf(id);
  dye(view, FAMILY[s.c], FAMILY[s.c]);
  viewCarpet.classList.remove('is-round');
  viewCarpet.classList.add('is-still');
  viewCarpet.style.setProperty('--ratio', 0.75);
  film();
  viewCarpet.style.setProperty('--face', `url(img/f/${s.id}.webp)`);
  const said = [...(s.k || []).map(k => W.kinds[k]), s.s && (rtl ? s.s.replace('cm', 'سم') : s.s)].filter(Boolean);   // only what the caption states
  $('#view-name').textContent = W.stillName(day(s.d));
  $('.view__ar').textContent = '';
  $('.view__note').textContent = W.stillNote + (said.length ? ` ${W.postSays}: ${said.join(' · ')}.` : '');
  $('.view__price').innerHTML = `<p class="price">${s.p ? `${money(s.p)}${s.per ? `<i>${tr('a metre')}</i>` : ''}<span>${W.postedShort(day(s.d))}</span>` : `<b>${W.ask}</b><span>${W.noPriceInPost}</span>`}</p>`;
  $('.view__ask').href = wa(SAY.still(s));
  $('.view__ask').innerHTML = s.p && !s.per ? W.askAt(`<bdi dir="ltr">${W.money(s.p)}</bdi>`) : W.askOnWa;
  $('.view__src').innerHTML = W.stillSource(`<a href="${TT(s.v)}" target="_blank" rel="noopener">${W.videoLink}</a>`);
  if (!view.open) view.showModal();
  showPicks();
  if (!calm) viewCarpet.animate({ transform: ['translateY(-46px) rotate(-3deg) scale(1.07)', 'none'], opacity: [0, 1] }, { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });   // it lands like a thrown carpet
  if (push) history.pushState({ carpet: id }, '', '#c/' + id);
}
function open(id, push = true) {
  if (id.startsWith('f:')) return openStill(id, push);
  const n = ALL.findIndex(c => c.id === id);
  if (n < 0) return;
  const c = ALL[n];
  walk = ALL.map(c => c.id);
  opened = n;
  viewCarpet.classList.remove('is-still');
  dye(view, c, c);
  viewCarpet.classList.toggle('is-round', !!c.round);
  viewCarpet.style.setProperty('--ratio', c.round ? 1 : c.ratio || 1.5);
  viewCarpet.style.setProperty('--face', `url(img/c/${c.id}.webp)`);
  if (!c.round) { viewRoller.wear(c); viewRoller.letOut(calm ? STRIPS : HAND); }
  $('#view-name').textContent = nameOf(c);
  $('.view__ar').textContent = rtl ? '' : c.ar;
  $('.view__note').innerHTML = noteOf(c);
  $('.view__price').innerHTML = `<p class="price">${priceLine(c, true)}</p>`;
  $('.view__ask').href = wa(c.round ? SAY.round(c) : SAY.carpet(c));
  $('.view__ask').innerHTML = c.price ? W.askAt(`<bdi dir="ltr">${W.money(c.price.amount)}</bdi>`) : W.askOnWa;
  $('.view__src').innerHTML = (c.reel ? W.sourceReel : W.source)(c.ref, `<a href="${c.src}" target="_blank" rel="noopener">${c.reel ? W.reelLink : W.sourceLink}</a>`);
  film(c.clip);
  if (!view.open) view.showModal();
  showPicks();
  if (!c.round) viewRoller.play();
  else if (!calm) viewCarpet.animate({ transform: [`translateX(${60 * way}vw) rotate(${200 * way}deg)`, 'none'] }, { duration: 900, easing: 'cubic-bezier(.3,.1,.2,1)' });
  if (push) history.pushState({ carpet: id }, '', '#c/' + id);
}
function shut() { if (view.open) view.close(); }
view.addEventListener('close', () => { if (location.hash.startsWith('#c/')) history.pushState(null, '', location.pathname + location.search); });
view.addEventListener('click', e => {
  if (e.target === view || e.target.closest('.view__close')) return shut();
  const step = e.target.closest('[data-step]');
  if (step) open(walk[(opened + +step.dataset.step + walk.length) % walk.length]);
});
view.addEventListener('keydown', e => {
  if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) open(walk[(opened + 1) % walk.length]);       // "next" lies in the reading direction
  if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) open(walk[(opened - 1 + walk.length) % walk.length]);
});
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open); });
addEventListener('popstate', () => { const m = location.hash.match(/^#c\/(.+)/); m ? open(m[1], false) : shut(); });

// a glass over the carpet, for a mouse; fingers can pinch the page instead
viewCarpet.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  const r = viewCarpet.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  lens.style.cssText = `opacity:1;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;background-size:${Math.round(r.width * 2.4)}px auto;background-position:${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`;
});
viewCarpet.addEventListener('pointerleave', () => { lens.style.opacity = 0; });

/* ---------- the pick list: carpets chosen anywhere, sent to the shop in one message ---------- */
const listEl = $('#list'), listBtn = $('.list-open'), pickBtn = $('.pick');
const known = id => id.startsWith('f:') ? !!still(id.slice(2)) : ALL.some(c => c.id === id);
let picks = (() => { try { const kept = JSON.parse(localStorage.getItem('hk-picks')); return Array.isArray(kept) ? kept : []; } catch { return []; } })().filter(known);
const picture = id => id.startsWith('f:') ? `img/f/${id.slice(2)}.webp` : `img/c/${id}.webp`;
const titleOf = id => id.startsWith('f:') ? W.stillName(day(still(id.slice(2)).d)) : nameOf(ALL.find(c => c.id === id));
$('#list-name').textContent = W.listTitle;
$('.list__say').textContent = W.listSay;
$('.list__send').textContent = W.listSend;
$('.list__clear').textContent = W.listClear;
$('.list__close').textContent = W.close;
function showPicks() {
  try { localStorage.setItem('hk-picks', JSON.stringify(picks)); } catch {}
  listBtn.hidden = !picks.length;
  listBtn.textContent = W.listOpen(picks.length);
  $('.list__rows').innerHTML = picks.map(id => `<li><img src="${picture(id)}" alt=""><span>${titleOf(id)}</span><button type="button" class="plain" data-out="${id}">${W.takeOut}</button></li>`).join('')
    || `<li class="list__none">${W.listEmpty}</li>`;
  $('.list__send').href = wa(SAY.list(picks));
  $('.list__send').hidden = $('.list__clear').hidden = !picks.length;
  if (view.open) pickBtn.textContent = picks.includes(walk[opened]) ? W.pickOut : W.pickAdd;
}
pickBtn.addEventListener('click', () => { const id = walk[opened]; picks = picks.includes(id) ? picks.filter(p => p !== id) : [...picks, id]; showPicks(); });
listBtn.addEventListener('click', () => listEl.showModal());
listEl.addEventListener('click', e => {
  if (e.target === listEl || e.target.closest('.list__close')) return listEl.close();
  const out = e.target.closest('[data-out]');
  if (out) picks = picks.filter(p => p !== out.dataset.out);
  if (e.target.closest('.list__clear')) picks = [];
  if (out || e.target.closest('.list__clear')) showPicks();
});
showPicks();

/* ---------- WhatsApp links that only say hello ---------- */
/* ---------- what is new: the version at the foot of the page opens every version's note ---------- */
const notesEl = $('#notes'), verBtn = $('.ver');
verBtn.textContent = `${W.version(VER)} · ${W.whatsNew}`;
$('#notes-name').textContent = W.whatsNew;
$('.notes__close').textContent = W.close;
// this version in full, the earlier ones folded
$('.notes__body').innerHTML = NOTES.map(([version, date, lines], n) => {
  const head = `${W.version(`<bdi dir="ltr">${version}</bdi>`)} · ${day(date)}`, list = `<ul>${lines[lang].map(line => `<li>${line}</li>`).join('')}</ul>`;
  return n ? `<details><summary>${head}</summary>${list}</details>` : `<h3>${head}</h3>${list}`;
}).join('');
verBtn.addEventListener('click', () => notesEl.showModal());
notesEl.addEventListener('click', e => { if (e.target === notesEl || e.target.closest('.notes__close')) notesEl.close(); });

$$('[data-wa="hello"]').forEach(a => { a.href = wa(SAY.hello); });

/* ---------- the arcades: a row of arches leads into a section and rises when it comes into view ---------- */
const arcades = $$('.arcade');
function archRows() {                                          // as many arches as stand comfortably across the page
  arcades.forEach(row => {
    const n = Math.max(3, Math.round(row.clientWidth / (row.clientHeight * 0.66)));
    if (row.childElementCount !== n) row.innerHTML = Array.from({ length: n }, (_, i) => `<i style="--i:${i}"></i>`).join('');
  });
}
archRows();
addEventListener('resize', archRows);
if (!calm) {
  const rise = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-up'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -18% 0px' });
  arcades.forEach(row => rise.observe(row));
}

/* ---------- one scroll loop drives every scene ---------- */
const bar = $('.bar'), sections = $$('main > section');
function frame() {
  const vh = innerHeight;
  if (!calm) {
    const pr = pileEl.getBoundingClientRect();
    if (pr.bottom > 0) renderPile(clamp(-pr.top / (pr.height - vh)) * (PILE.length - 0.001));
    const dr = disc.getBoundingClientRect();
    disc.style.setProperty('--spin', `${(clamp((dr.top + dr.height / 2 - vh / 2) / vh, -1, 1) * 55).toFixed(1)}deg`);
  }
  const lr = lightEl.getBoundingClientRect();
  if (!calm && !hovering && lr.top < vh && lr.bottom > 0) setLight(clamp((vh - lr.top) / (vh + lr.height)), 0.5);
  // the bar takes the colours of whatever lies under it
  const under = sections.find(s => { const r = s.getBoundingClientRect(); return r.top <= 30 && r.bottom > 30; });
  const from = under && under !== pileEl ? under : document.documentElement;
  bar.style.setProperty('--bar-ink', getComputedStyle(from).getPropertyValue('--ink'));
  bar.style.setProperty('--bar-ground', getComputedStyle(from).getPropertyValue('--ground'));
  bar.classList.toggle('is-down', scrollY > 40);
}
let queued = false;
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); }); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
dye(document.documentElement, BASE, BASE);
frame();
if (!calm) {
  const began = performance.now();
  const open1 = now => { intro = clamp((now - began - 250) / 1500); frame(); if (intro < 1) requestAnimationFrame(open1); };
  requestAnimationFrame(open1);
}
{ const m = location.hash.match(/^#c\/(.+)/); if (m) open(m[1], false); }

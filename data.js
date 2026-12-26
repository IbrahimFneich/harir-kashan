/* Everything the page says about the shop lives here.
   A price appears only where the shop posted it; `price: null` shows "Ask the price".
   Arabic on the site is standard Arabic: no dialect and no emoji, also where the shop's own posts use them. */

const SHOP = {
  name: 'Harir Kashan',
  nameAr: 'حرير كاشان',
  line: 'لكل سجادة حكاية',
  phone: '+961 81 876 007',
  whatsapp: '96181876007',
  address: ['Bir Hassan, behind the Ministry of Agriculture', 'Al-Abdallah building, Beirut'],
  addressAr: 'بير حسن، خلف وزارة الزراعة، بناية العبدالله',
  instagram: 'https://www.instagram.com/harirkashan.lb/',
  tiktok: 'https://www.tiktok.com/@harirkashan.lb',
};

const TT = id => `https://www.tiktok.com/@harirkashan.lb/video/${id}`;
const IG = code => `https://www.instagram.com/p/${code}/`;

/* The shop's video of 11 Dec 2026 ("Only 120$") shows a navy hunt and a red garden-panel carpet. They are the same kind,
   not provably the same piece (see source/evidence), so the site says "one like it", never "this one costs". */
const ONLY_120 = { amount: 120, posted: '2026-12-11', where: 'the shop’s “Only 120$” video', url: TT('7718006813924347156') };

/* ground / ink / accent: the colours the page takes while this carpet is on top. `ratio` is height ÷ width. */
const CARPETS = [
  { id: 'navy-hunt', ref: 'HK-01', name: 'The Hunt, in navy', ar: 'رحلة صيد', note: 'Riders, deer and lions on a night-blue field, inside a gold border.',
    ground: '#0b1238', ink: '#f3e4bf', accent: '#e0aa3e', price: null, like: ONLY_120, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'red-panels', ref: 'HK-02', name: 'Garden panels, in red', ar: 'خانات', note: 'A garden cut into small beds, each with its own tree, bird or vase.',
    ground: '#6a121b', ink: '#f6e7cf', accent: '#f0b99a', price: null, like: ONLY_120, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'turquoise-star', ref: 'HK-03', name: 'Turquoise star', ar: 'فيروزي', note: 'An eight-point star on turquoise, with stepped corners.',
    ground: '#17737d', ink: '#fbefd7', accent: '#f6c39d', price: null, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'ivory-garden', ref: 'HK-04', name: 'Ivory, all flowers', ar: 'عاجي', note: 'No centre and no corners: small flowers from edge to edge.',
    ground: '#eadcc0', ink: '#3a2117', accent: '#99392a', price: null, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'black-rose', ref: 'HK-05', name: 'Black, with roses', ar: 'أسود', note: 'A black centre inside a wide band of pink roses.',
    ground: '#14100f', ink: '#f5dccb', accent: '#ee98a0', price: null, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'gold-diamond', ref: 'HK-06', name: 'Gold diamond', ar: 'ذهبي', note: 'A honey-gold field, a diamond in the middle, a turquoise guard around it.',
    ground: '#c4933f', ink: '#27170d', accent: '#083843', price: null, src: IG('DgM5PA3kZmX'), pile: true },
  { id: 'tree-of-life', ref: 'HK-07', name: 'The tree', ar: 'شجرة الحياة', note: 'The shop’s own words: “Where roots tell stories and branches carry dreams.”',
    ground: '#17566f', ink: '#f7e8c4', accent: '#e9b03d', price: null, src: 'https://www.instagram.com/reel/DhAdiCcxYI_/', ratio: 1.3575, ownFringe: true, pile: true, clip: 'loop-tree' },
  { id: 'blue-oval', ref: 'HK-08', name: 'Blue oval', ar: 'أزرق', note: 'A sky-blue oval with a sunburst centre, framed in walnut.',
    ground: '#125a7a', ink: '#f7ead0', accent: '#e6b65c', price: null, src: IG('DgM5PA3kZmX') },
  { id: 'burgundy-crown', ref: 'HK-09', name: 'Burgundy on cobalt', ar: 'بوردو', note: 'A wine-red centre with a white-blue medallion, inside a cobalt border.',
    ground: '#18338f', ink: '#f4e8d4', accent: '#f0bf6c', price: null, src: IG('DgM5PA3kZmX') },
  { id: 'ivory-hunt', ref: 'HK-10', name: 'The Hunt, in ivory', ar: 'رحلة صيد', note: 'The same hunt by daylight, with navy and rose side panels.',
    ground: '#efe1c2', ink: '#18214e', accent: '#b34d2c', price: null, src: IG('DgM5PA3kZmX') },
  { id: 'walnut-moon', ref: 'HK-11', name: 'Walnut and almond', ar: 'جوزي', note: 'An almond-coloured medallion on dark walnut.',
    ground: '#3c271e', ink: '#f0dab2', accent: '#dfae70', price: null, src: IG('DgM5PA3kZmX') },
  { id: 'pearl-medallion', ref: 'HK-12', name: 'Pearl medallion', ar: 'لؤلؤي', note: 'The shop’s own words: “A touch of luxury that transforms any space.”',
    ground: '#d8d2c5', ink: '#243248', accent: '#2f6a8c', price: null, src: IG('DgkEc2tiF3X'), room: 'room-pearl' },
  /* Four more, laid flat from one frame each of the shop's reels (tools/flatten.py). `reel` says so on the page;
     `clip` is a stretch of that same reel (tools/media.py), played beside the opened carpet. */
  { id: 'ivory-sage', ref: 'HK-16', name: 'Ivory, sage border', ar: 'عاجي وأخضر', note: 'Scrolling stems and paisleys on ivory, inside a sage-green border. In the shop’s reel a round one and a runner with the same drawing are laid on top of it.',
    ground: '#dde2d4', ink: '#27352b', accent: '#7a3b2e', price: null, src: 'https://www.instagram.com/reel/DgPe-BHRE6y/', reel: true, clip: 'loop-sage' },
  { id: 'ivory-rows', ref: 'HK-17', name: 'Ivory, in rows', ar: 'عاجي ورمادي', note: 'Small flowers in even rows on ivory, inside a wide grey border.',
    ground: '#4a4743', ink: '#f2ead9', accent: '#e8a99a', price: null, src: 'https://www.instagram.com/reel/DhSh8Ztxqtb/', reel: true, clip: 'loop-rows' },
  { id: 'pastel-dome', ref: 'HK-18', name: 'The dome', ar: 'القبّة', note: 'Rings of small leaves open from the middle, the way a tiled dome looks from below. Turquoise, lilac and pale yellow.',
    ground: '#4a3a63', ink: '#f1ecf4', accent: '#9fe0d6', price: null, src: 'https://www.instagram.com/reel/DgutkdrOWvp/', ratio: 1.575, reel: true, clip: 'loop-dome' },
  { id: 'sun-medallion', ref: 'HK-19', name: 'The long sun', ar: 'شمسة', note: 'A long carpet: one round sun in the middle, a tall ornament toward each end, a dense rose-brown border.',
    ground: '#274a44', ink: '#f4ead3', accent: '#eac56b', price: null, src: 'https://www.instagram.com/reel/DfjicC_xwDr/', ratio: 2.0625, reel: true, clip: 'loop-sun' },
];

/* "which one?" asked the shop, under these three. */
const ROUNDS = [
  { id: 'round-navy', ref: 'HK-13', name: 'navy', ar: 'كحلي', ground: '#0a1030', ink: '#f3e4bf', accent: '#e0aa3e', room: 'room-round-navy' },
  { id: 'round-burgundy', ref: 'HK-14', name: 'burgundy', ar: 'بوردو', ground: '#5b0f18', ink: '#f6e7cf', accent: '#f0b99a', room: 'room-round-burgundy' },
  { id: 'round-ivory', ref: 'HK-15', name: 'ivory', ar: 'عاجي', ground: '#eadcc0', ink: '#3a2117', accent: '#99392a', room: 'room-round-ivory' },
];

/* Sizes the shop named in its posts (cm). A price is there only where a post gave one for that size. */
const SIZES = [
  { w: 80, h: 120 },
  { w: 100, h: 100, round: true, kind: 'Silk', amount: 70, posted: '2026-12-14' },
  { w: 100, h: 150, kind: 'Silk', amount: 120, posted: '2026-11-15' },
  { w: 120, h: 180 },
  { w: 150, h: 150, round: true, kind: 'Wool and silk', amount: 120, posted: '2026-12-23' },
  { w: 150, h: 225 },
  { w: 200, h: 300, kind: 'Iranian Ajami wool', amount: 270, posted: '2025-10-06' },
  { w: 250, h: 350 },
];

const ROOMS = [
  { img: 'room-salon', alt: 'A burgundy medallion carpet under a cream sofa set' },
  { img: 'room-bedroom', alt: 'A round carpet at the foot of a bed' },
  { img: 'room-runner', alt: 'A long runner beside a bed' },
  { img: 'room-hung', alt: 'The pearl medallion carpet hung on a wall under a brass lamp' },
  { img: 'room-sofa', alt: 'The burgundy carpet under a round coffee table' },
  { img: 'room-pearl', alt: 'The pearl medallion carpet on a bedroom floor' },
];

const LOOPS = [
  { v: 'loop-tree', alt: 'The camera moves slowly over the tree carpet' },
  { v: 'loop-dome', alt: 'The camera moves over a carpet patterned like a tiled dome' },
  { v: 'loop-birds', alt: 'The camera moves over a carpet full of birds' },
];

/* The colours the page takes for a still of each colour family (the big catalogue made by tools/floor.py). */
const FAMILY = {
  red: { ground: '#5b0f18', ink: '#f6e7cf', accent: '#f0b99a' }, blue: { ground: '#0b1238', ink: '#f3e4bf', accent: '#e0aa3e' },
  turquoise: { ground: '#17737d', ink: '#fbefd7', accent: '#f6c39d' }, green: { ground: '#1f4d34', ink: '#f3ead2', accent: '#f2c46b' },
  gold: { ground: '#c4933f', ink: '#27170d', accent: '#083843' }, black: { ground: '#14100f', ink: '#f5dccb', accent: '#ee98a0' },
  light: { ground: '#eadcc0', ink: '#3a2117', accent: '#99392a' },
};

/* The version of the site, and what changed in each one, newest first: [version, date, { en: lines, ar: lines }].
   Every change that goes live raises VER by one and puts its note on top, in both languages, written for the people
   who use the site: what they can now do or see, in plain words, with no names in it. tools/check.cjs keeps the two in step. */
const VER = '1.0.3';
const NOTES = [
  ['1.0.3', '2026-12-26', {
    en: ['The page now opens through a Persian arch. The arch stays on the first screen, standing where the first carpet unrolls.',
      'New: a courtyard seen from above, with a star-shaped pool, a fountain, four channels of running water and four carpets beside it. Touch the water and it ripples; open a carpet from there.',
      'Rows of arches now lead into the courtyard, the shelf and the Visit section, and rise as you reach them.'],
    ar: ['تُفتح الصفحة الآن من خلال قوس فارسي. ويبقى القوس في الشاشة الأولى، في المكان الذي تنفرد فيه السجادة الأولى.',
      'جديد: فناء يُرى من الأعلى، فيه حوض على شكل نجمة ونافورة وأربع سواقٍ يجري فيها الماء وأربع سجادات مفروشة بجانبه. المسوا الماء فيتموّج، وافتحوا أي سجادة من هناك.',
      'صفوف من الأقواس تقود الآن إلى الفناء وإلى الرف وإلى قسم «زورونا»، وترتفع عند الوصول إليها.'] }],
  ['1.0.2', '2026-12-26', {
    en: ['The section of posted prices is gone. A price the shop posted still shows on the catalogue pictures and in the size guide.',
      'On a phone the bar shows every section: Rounds, All carpets, Visit.',
      'New: this list of what changed, opened from the version number at the foot of the page.'],
    ar: ['أُزيل قسم الأسعار المعلنة. السعر الذي أعلنه المحل ما زال يظهر على صور السجاد الأخرى وفي دليل القياسات.',
      'على الهاتف يعرض الشريط كل الأقسام: المدوّرة، كل السجاد، زورونا.',
      'جديد: هذه القائمة بما تغيّر، تُفتح من رقم الإصدار في أسفل الصفحة.'] }],
  ['1.0.1', '2026-12-25', {
    en: ['A link with a mistaken language in it no longer stops the page from opening.'],
    ar: ['رابط فيه لغة خاطئة لم يعد يمنع الصفحة من أن تُفتح.'] }],
  ['1.0.0', '2026-12-24', {
    en: ['The first version: carpets that unroll as you scroll, the prices the shop posted, a shelf of 19 carpets, 119 more with colour and price filters, a size guide, and a pick list sent to the shop on WhatsApp. In English and Arabic.'],
    ar: ['الإصدار الأول: سجاد ينفرد مع تمرير الصفحة، الأسعار التي أعلنها المحل، رفّ عليه 19 سجادة، 119 سجادة أخرى مع فرز باللون والسعر، دليل للقياسات، وقائمة اختيار تُرسل إلى المحل على واتساب. بالعربية والإنجليزية.'] }],
];

/* ---------- the two languages ----------
   `en` and `ar` hold every phrase the script builds. The fixed lines of index.html are written there in English;
   when Arabic is on, `page` (selector -> text) and `labels` (selector, attribute, text) replace them, `carpets`
   gives each carpet its Arabic name and note, and `terms` turns the English bits of the lists above into Arabic.
   */
const WORDS = {
  en: {
    dir: 'ltr', locale: 'en-GB', month: 'short', other: 'ar', otherName: 'عربي',
    money: n => `$${n}`,
    ask: 'Ask the price',
    notPosted: 'the shop has not posted one for this carpet',
    likeIt: (where, date) => `not posted; one like it is in ${where}, ${date}`,
    postedIn: (date, where) => `posted ${date}, in ${where}`,
    askAbout: 'Ask about this one', closer: 'See it closer',
    roundName: r => `The Hunt, round, in ${r.name}`,
    roundNote: 'One of the three the shop posted together, asking “which one?”',
    roundAlt: r => `The round hunting carpet in ${r.name}, seen from above`,
    roundFacts: [['Round silk, 1 metre across', 70, '2026-12-14'], ['Round wool and silk, 1.5 metres', 120, '2026-12-23'], ['This hunting design']],
    postedShort: date => `posted ${date}`, roundNoPrice: 'not posted with a price',
    askOnWa: 'Ask the price on WhatsApp', askAt: price => `Ask for it at ${price}`,
    source: (ref, link) => `Say ${ref} when you write. Photo: ${link}.`, sourceLink: 'the shop’s Instagram',
    sourceReel: (ref, link) => `Say ${ref} when you write. This picture is laid flat from one frame of ${link}, so small details can differ.`, reelLink: 'the shop’s reel',
    // the size guide
    sizesTitle: 'How big is that?',
    sizesSay: 'Eight sizes the shop has named in its posts, drawn to scale on a floor of 50 cm tiles, in front of a three-seat sofa.',
    sizeLabel: 'Size', cm: n => `${n} cm`, rectSize: (w, h) => `${w} × ${h} cm`, roundSize: w => `round, ${w} cm across`,
    sizeNoPrice: 'no price posted for this size', askSize: 'Ask for this size', sofa: 'sofa, 2.2 m', tile: 'each tile is 50 cm',
    // the big catalogue and the pick list
    moreTitle: n => `${n} more, straight from the shop floor`,
    moreSay: 'Stills from the shop’s own videos, newest first, each with the day it was posted. A price shows only where the post gave one. Pick the ones you like and send them to the shop in one message.',
    colours: { all: 'All', red: 'Red', blue: 'Blue', turquoise: 'Turquoise', green: 'Green', gold: 'Gold', black: 'Black', light: 'Light' },
    colourLabel: 'Colour', onlyPriced: 'Only with a posted price', howMany: n => `${n} carpets`, showMore: 'Show more',
    stillAlt: (colour, date) => `A ${colour.toLowerCase()} carpet on the shop floor, from its video of ${date}`,
    stillName: date => `From the video of ${date}`,
    stillNote: 'A frame from one of the shop’s own videos. The video may show other carpets too.',
    postSays: 'The post says', kinds: { silk: 'silk', wool: 'wool', panel: 'wall panel', kilim: 'kilim', hunt: 'hunting scene' },
    noPriceInPost: 'the post gave no price', videoLink: 'the shop’s video', stillSource: link => `Picture: a frame from ${link}.`,
    pickAdd: 'Add to my list', pickOut: 'In my list. Take it out',
    listOpen: n => `My list (${n})`, listTitle: 'My list', listSay: 'Send these to the shop in one message and ask what is still there.',
    listSend: 'Send the list on WhatsApp', listEmpty: 'Nothing picked yet. Open a carpet and add it.', takeOut: 'Take out', listClear: 'Empty the list', close: 'Close',
    version: v => `Version ${v}`, whatsNew: 'What is new',
  },
  ar: {
    dir: 'rtl', locale: 'ar-LB-u-nu-latn', month: 'long', other: 'en', otherName: 'English',
    money: n => `${n}$`,                                   // the way the shop writes it on its stickers
    ask: 'اسألوا عن السعر',
    notPosted: 'لم يعلن المحل سعراً لهذه السجادة',
    likeIt: (where, date) => `لم يُعلن سعرها؛ واحدة تشبهها في ${where}، ${date}`,
    postedIn: (date, where) => `أُعلن في ${date}، في ${where}`,
    askAbout: 'اسألوا عن هذه', closer: 'شاهدوها عن قرب',
    roundName: r => `رحلة صيد مدوّرة، ${r.ar}`,
    roundNote: 'واحدة من الثلاث التي نشرها المحل معاً وسأل: <span dir="ltr" lang="en">“which one?”</span>',
    roundAlt: r => `سجادة رحلة الصيد المدوّرة، ${r.ar}، كما تُرى من فوق`,
    roundFacts: [['حرير مدوّرة، قطرها متر', 70, '2026-12-14'], ['صوف وحرير مدوّرة، قطرها متر ونصف', 120, '2026-12-23'], ['نقشة رحلة الصيد هذه']],
    postedShort: date => `أُعلن في ${date}`, roundNoPrice: 'لم يُعلن لها سعر',
    askOnWa: 'اسألوا عن السعر على واتساب', askAt: price => `اطلبوها بـ ${price}`,
    source: (ref, link) => `اذكروا الرمز ${ref} عند المراسلة. الصورة: ${link}.`, sourceLink: 'إنستغرام المحل',
    sourceReel: (ref, link) => `اذكروا الرمز ${ref} عند المراسلة. هذه الصورة مفرودة من لقطة واحدة من ${link}، وقد تختلف تفاصيل صغيرة.`, reelLink: 'فيديو المحل',
    sizesTitle: 'كم يبلغ قياسها؟',
    sizesSay: 'ثمانية قياسات ذكرها المحل في منشوراته، مرسومة بمقياسها على أرض من بلاط 50 سم، أمام كنبة بثلاثة مقاعد.',
    sizeLabel: 'القياس', cm: n => `${n} سم`, rectSize: (w, h) => `${w} × ${h} سم`, roundSize: w => `مدوّرة، قطرها ${w} سم`,
    sizeNoPrice: 'لم يُعلن سعر لهذا القياس', askSize: 'اسألوا عن هذا القياس', sofa: 'كنبة، 2.2 م', tile: 'كل بلاطة 50 سم',
    moreTitle: n => `${n} سجادة أخرى، من أرض المحل مباشرة`,
    moreSay: 'لقطات من فيديوهات المحل، الأحدث أولاً، ومع كل لقطة يوم نشرها. يظهر السعر فقط حيث ذكره المنشور. اختاروا ما يعجبكم وأرسلوه إلى المحل في رسالة واحدة.',
    colours: { all: 'الكل', red: 'أحمر', blue: 'أزرق', turquoise: 'فيروزي', green: 'أخضر', gold: 'ذهبي', black: 'أسود', light: 'فاتح' },
    colourLabel: 'اللون', onlyPriced: 'ما له سعر معلن فقط', howMany: n => `${n} سجادة`, showMore: 'أظهروا المزيد',
    stillAlt: (colour, date) => `سجادة بلون ${colour} على أرض المحل، من فيديو ${date}`,
    stillName: date => `من فيديو ${date}`,
    stillNote: 'لقطة من أحد فيديوهات المحل. قد يعرض الفيديو سجادات أخرى أيضاً.',
    postSays: 'يذكر المنشور', kinds: { silk: 'حرير', wool: 'صوف', panel: 'لوحة فنية', kilim: 'بساط', hunt: 'رحلة صيد' },
    noPriceInPost: 'لم يذكر المنشور سعراً', videoLink: 'فيديو المحل', stillSource: link => `الصورة: لقطة من ${link}.`,
    pickAdd: 'أضيفوها إلى قائمتي', pickOut: 'في قائمتي. أزيلوها',
    listOpen: n => `قائمتي (${n})`, listTitle: 'قائمتي', listSay: 'أرسلوا هذه السجادات إلى المحل في رسالة واحدة واسألوا عمّا بقي منها.',
    listSend: 'أرسلوا القائمة على واتساب', listEmpty: 'لم تختاروا شيئاً بعد. افتحوا سجادة وأضيفوها.', takeOut: 'إزالة', listClear: 'أفرغوا القائمة', close: 'إغلاق',
    version: v => `الإصدار ${v}`, whatsNew: 'ما الجديد',

    carpets: {
      'navy-hunt': ['رحلة صيد، كحلي', 'فرسان وغزلان وأسود على أرضية كحلية كالليل، داخل إطار ذهبي.'],
      'red-panels': ['خانات الحديقة، أحمر', 'حديقة مقسّمة إلى أحواض صغيرة، في كل حوض شجرة أو طير أو مزهرية.'],
      'turquoise-star': ['نجمة فيروزية', 'نجمة ثمانية على أرضية فيروزية، بزوايا مدرّجة.'],
      'ivory-garden': ['عاجي، كلّه زهور', 'بلا وسط وبلا زوايا: زهور صغيرة من الطرف إلى الطرف.'],
      'black-rose': ['أسود بالورد', 'وسط أسود داخل شريط عريض من الورد الزهري.'],
      'gold-diamond': ['معيّن ذهبي', 'أرضية بلون العسل، معيّن في الوسط، وحوله إطار فيروزي.'],
      'tree-of-life': ['الشجرة', 'كما كتب المحل: <span dir="ltr" lang="en">“Where roots tell stories and branches carry dreams.”</span>'],
      'blue-oval': ['بيضاوي أزرق', 'بيضاوي بلون السماء في وسطه شمس، داخل إطار جوزي.'],
      'burgundy-crown': ['بوردو على كوبالت', 'وسط بوردو فيه ميدالية بيضاء وزرقاء، داخل إطار أزرق كوبالت.'],
      'ivory-hunt': ['رحلة صيد، عاجي', 'الرحلة نفسها في ضوء النهار، مع ألواح جانبية كحلية ووردية.'],
      'walnut-moon': ['جوزي ولوزي', 'ميدالية بلون اللوز على أرضية جوزية داكنة.'],
      'pearl-medallion': ['ميدالية لؤلؤية', 'كما كتب المحل: <span dir="ltr" lang="en">“A touch of luxury that transforms any space.”</span>'],
      'ivory-sage': ['عاجية بإطار أخضر', 'سيقان ملتفّة وزخارف لوزية على أرضية عاجية، داخل إطار أخضر هادئ. في فيديو المحل تُفرد فوقها سجادة مدوّرة وأخرى طويلة بالرسم نفسه.'],
      'ivory-rows': ['عاجية بصفوف الزهور', 'زهور صغيرة في صفوف متساوية على أرضية عاجية، داخل إطار رمادي عريض.'],
      'pastel-dome': ['القبّة', 'حلقات من أوراق صغيرة تتفتّح من الوسط، كما تبدو القبّة المزخرفة لمن ينظر إليها من تحتها. فيروزي وبنفسجي فاتح وأصفر هادئ.'],
      'sun-medallion': ['الشمسة الطويلة', 'سجادة طويلة: شمسة مستديرة في الوسط، وزخرفة ممدودة نحو كل طرف، وإطار كثيف بلون وردي بنّي.'],
    },

    terms: {
      'Wool and silk, round': 'صوف وحرير، مدوّرة', 'Silk, round': 'حرير، مدوّرة', 'Every carpet in this video': 'كل سجادة في هذا الفيديو',
      'Wool and silk, large': 'صوف وحرير، قياس كبير', 'Wool and silk': 'صوف وحرير', 'Silk': 'حرير', 'Wool': 'صوف', 'Wall panel': 'لوحة فنية', 'Iranian Ajami wool': 'سجاد إيراني عجمي، صوف',
      '150 × 150 cm': '150 × 150 سم', '100 × 100 cm': '100 × 100 سم', '100 × 150 cm': '100 × 150 سم', 'size not stated': 'القياس غير مذكور',
      'priced by the metre, not the piece': 'السعر للمتر، لا للسجادة كاملة', '2 × 3 m, by the sticker': '2 × 3 م، بحسب الملصق', 'a metre': 'للمتر',
      'the shop’s “Only 120$” video': 'فيديو المحل <span class="nb" dir="ltr" lang="en">“Only 120$”</span>',
      'A burgundy medallion carpet under a cream sofa set': 'سجادة بوردو بميدالية، تحت طقم كنبات كريمي',
      'A round carpet at the foot of a bed': 'سجادة مدوّرة عند طرف السرير',
      'A long runner beside a bed': 'سجادة ممرّ طويلة بجانب السرير',
      'The pearl medallion carpet hung on a wall under a brass lamp': 'سجادة الميدالية اللؤلؤية معلّقة على الحائط تحت مصباح نحاسي',
      'The burgundy carpet under a round coffee table': 'السجادة البوردو تحت طاولة قهوة مدوّرة',
      'The pearl medallion carpet on a bedroom floor': 'سجادة الميدالية اللؤلؤية على أرض غرفة نوم',
      'The camera moves slowly over the tree carpet': 'الكاميرا تمرّ ببطء فوق سجادة الشجرة',
      'The camera moves over a carpet patterned like a tiled dome': 'الكاميرا تمرّ فوق سجادة بنقشة قبّة مبلّطة',
      'The camera moves over a carpet full of birds': 'الكاميرا تمرّ فوق سجادة مليئة بالطيور',
    },

    page: [
      ['.skip', 'انتقلوا إلى السجاد'],
      ['.bar nav a[href="#rounds"]', 'المدوّرة'], ['.bar nav a[href="#shelf"]', 'كل السجاد'], ['.bar nav a[href="#visit"]', 'زورونا'],
      ['.bar .rug', 'واتساب'],
      ['.hero__say', 'سجاد إيراني من الحرير والصوف، من محل في بير حسن، بيروت. مرّروا الصفحة فتنفرد سجادة فوق الاسم.'],
      ['.hero .rug', 'واتساب <bdi dir="ltr">+961 81 876 007</bdi>'],
      ['.pile__hint', 'مرّروا الصفحة لتنفرد السجادة'],
      ['.rounds__text h2', 'رحلة الصيد، مدوّرة. أيّ واحدة؟'],
      ['.rounds__text h2 + p', 'نشر المحل هذه الثلاث معاً وسأل السؤال نفسه. اختاروا لوناً فتتدحرج السجادة إليكم.'],
      ['.rounds__text > .rug', 'اسألوا عن المدوّرة'],
      ['.light__text h2', 'أديروها نحو الضوء'],
      ['.light__text h2 + p', 'وبر السجادة يميل في اتجاه واحد، فتبدو فاتحة من طرف الغرفة وغامقة من الطرف الآخر. اسحبوا فوق هذه السجادة، أو مرّوا بها نزولاً، وراقبوا كيف تتغيّر.'],
      ['.court__text h2', 'الفناء، كما يُرى من الأعلى'],
      ['.court__text h2 + p', 'هكذا يرسم السجاد الإيراني القديم الحديقة: ماء في الوسط وأربع سواقٍ تخرج منه. وفي كاشان، المدينة التي يحمل المحل اسمها، حديقة من هذا النوع ما زالت قائمة: حديقة فين. المسوا الماء، أو افتحوا سجادة مفروشة بجانبه.'],
      ['.shelf__head h2', 'كل ما على الرف'],
      ['.view__clip figcaption', 'السجادة نفسها في فيديو المحل'],
      ['.shelf__head p', 'تسع عشرة سجادة من صور المحل ومقاطع الفيديو التي نشرها. افتحوا واحدة لتروها مفرودة، واقرأوا ما يُعرف عنها، وراسلوا المحل عنها بالذات.'],
      ['.home__head h2', 'على الأرض، وعلى الحائط'],
      ['.home__head p', 'صور غرف من إنستغرام المحل، وثلاثة مقاطع لكاميرته وهي تمرّ فوق سجادة.'],
      ['.visit h2', 'رسالة واحدة، وتصبح لكم'],
      ['.visit > .rug', 'راسلوا المحل على واتساب'],
      ['.visit .facts > div:nth-child(1) dt', 'المحل'], ['.visit .facts > div:nth-child(1) dd', 'بير حسن، خلف وزارة الزراعة، بناية العبدالله، بيروت'],
      ['.visit .facts > div:nth-child(2) dt', 'التوصيل'], ['.visit .facts > div:nth-child(2) dd', 'إلى كل أنحاء العالم'],
      ['.visit .facts > div:nth-child(3) dt', 'البيع'], ['.visit .facts > div:nth-child(3) dd', 'بالجملة والتجزئة'],
      ['.visit .facts > div:nth-child(4) dt', 'تابعونا'],
      ['.visit .facts > div:nth-child(4) dd', '<a href="https://www.instagram.com/harirkashan.lb/">إنستغرام</a> · <a href="https://www.tiktok.com/@harirkashan.lb">تيك توك</a>'],
      ['.end p', 'نسخة أولى من الموقع، أُعدّت لحرير كاشان. كل صورة ومقطع وسعر مأخوذ من منشورات المحل على إنستغرام وتيك توك؛ وحيث لم يعلن المحل سعراً، تسأل الصفحة.'],
      ['.view__close', 'اطووها'],
    ],
    labels: [
      ['.view__clip video', 'aria-label', 'فيديو المحل لهذه السجادة'],
      ['.mark', 'aria-label', 'حرير كاشان، العودة إلى أعلى الصفحة'], ['.bar nav', 'aria-label', 'الأقسام'], ['#pile', 'aria-label', 'السجاد، واحدة واحدة'],
      ['.rounds__pick', 'aria-label', 'اللون'],
      ['.light__cloth img', 'alt', 'لقطة قريبة لسجادة بوردو: كل زهرة فيها بعرض عقد قليلة'], ['.home__strip', 'aria-label', 'صور الغرف والمقاطع'],
      ['[data-step="-1"]', 'aria-label', 'السجادة السابقة'], ['[data-step="1"]', 'aria-label', 'السجادة التالية'],
    ],
  },
};

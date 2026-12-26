# Harir Kashan — حرير كاشان

A first version of a website for the carpet shop Harir Kashan (Bir Hassan, Beirut). One page, no build step.

## See it

Live: https://ibrahimfneich.github.io/harir-kashan/ (Arabic: add `?lang=ar`).

On your own machine, from this folder:

```
python3 -m http.server 8140
```

Then open http://127.0.0.1:8140/

## Two languages

The site is in English and Arabic. The button in the bar names the other language ("عربي" or "English").

- First visit: it follows the phone's own language. After that it remembers the last choice.
- To send someone a link in one language: add `?lang=ar` or `?lang=en` to the address.
- In Arabic the whole layout is mirrored: name on the right, price on the left, arrows point the other way.
- Every Arabic line is in `data.js`, in `WORDS.ar`: `page` (the fixed lines), `carpets` (names and notes), `terms` (kinds, sizes, picture descriptions).
- Arabic on the site is standard Arabic: no dialect, no emoji. The shop's captions are not shown as typed. The captions as the shop typed them are kept in `source/tiktok-captions.json`.
- Messages sent to the shop on WhatsApp are always in standard Arabic.

## The big catalogue, the size guide and the pick list

- **The catalogue** ("more, straight from the shop floor"): stills cut from the shop's TikTok videos (most from the last twelve months, the oldest from November 2024), newest first, with a colour filter and an "only with a posted price" filter. A still shows a price, a size or a kind only where the video's caption states it. `floor.js` holds the list and is made by a script; do not edit it by hand.
- **Where it stands:** 119 stills from 82 videos. 149 of the shop's newest 201 videos were fetched (fetching is slow, about 15 seconds a video, so it was stopped there); 32 stills were taken out by eye (people, rolled or wrapped carpets, stickers). The videos themselves are not kept in this folder.
- **To rebuild or extend it:** fetch videos with `python3 tools/fetch_videos.py <file of video ids> <folder>/tt/v` (ids and captions are in `source/tiktok_all.json`), put `tiktok_all.json` in `<folder>/tt/`, run `python3 tools/floor.py <folder> <review folder>`, look at the numbered sheets it writes, and add the id of every still that shows a person, a sticker or no carpet to `tools/floor_drop.txt`. Run it again. The script keeps the lower part of the frame, where faces and the shop's stickers are not.
- **The size guide:** eight sizes the shop named in its posts (`SIZES` in `data.js`), drawn to scale on a floor of 50 cm tiles beside a 2.2 m sofa. A price shows only for a size a post priced.
- **The pick list:** "Add to my list" in any opened carpet or still. The bar then shows "My list (n)"; the list is kept on the visitor's device and goes to the shop as one WhatsApp message, in standard Arabic, with each carpet's code or its video link.

## Change a price, a name or a carpet

Everything the page says is in `data.js`.

- `CARPETS`: one line per carpet. `price: null` shows "Ask the price". To give a carpet a price, write
  `price: { amount: 150, posted: '2026-12-24', where: 'the shop', url: '' }`.
- `SHOP`: phone, WhatsApp number, address, links.

## What is real and what is not

| On the page | Where it comes from |
|:--|:--|
| The catalogue stills | Frames of the shop's own TikTok videos (lower part of the frame). Date, price, size and kind come from the video's caption and nowhere else; the colour family is worked out from the picture |
| 15 of the 19 carpets | The shop's Instagram photos (4 posts and 1 reel cover), flattened by `tools/flatten.py` |
| The other 4 carpets (HK-16 to HK-19) | One frame each of the shop's reels. In a reel somebody is always holding, folding or standing on the carpet, so the picture is rebuilt: the quarter that lies clear is laid flat and mirrored into the whole carpet, the way the weaving repeats. On the dome, the corner no quarter shows is drawn the way a border turns. The opened carpet says so ("laid flat from one frame of the shop's reel, so small details can differ") and plays a face-free stretch of that reel beside it |
| "Ask the price" on all 19 carpets | No price for these photographed and filmed carpets was found in what was read: the captions of the shop's 611 TikTok videos and of 16 Instagram posts. Two of them (the navy Hunt and the red garden panels) add "one like it is in the shop's 'Only 120$' video of 11 Dec 2026": same kind of carpet, not provably the same piece. The frames I compared are in `source/evidence` |
| Carpet names and one-line notes | Written for this site from what the photo shows. Two notes quote the shop's captions and say so |
| Codes HK-01 to HK-19 | Made up for this site, so a WhatsApp message can name a carpet |
| Address, phone, "delivery worldwide", "wholesale and retail" | The shop's Instagram bio and its TikTok post of 24 Aug 2026 |

Not on the page because it was not found in those posts: opening hours, a map pin, stock, knot counts, which carpets are silk and which are wool (except where a caption says so).

## Files

- `index.html`, `style.css`, `app.js`, `data.js`: the site.
- `img/c`: flat carpets (`-b` is the underside). `img/room`: rooms and close-ups. `video`: six loops, no face in any (three in the room strip, four beside an opened carpet; the dome's is in both).
- `source/`: the Instagram photos as downloaded, the post captions, and all 611 TikTok captions.
- `tools/flatten.py source/instagram`: rebuilds `img/c` from the photos and from the four reel frames kept beside them (`reel-*.jpg`). Six more reel carpets were tried and left out: filmed held up, bent or wrinkled, they came out distorted.
  To add one: pick a frame where a quarter of the carpet lies flat and clear, read its corners off a grid, add a `sym` or `quarter` line, and look at the result before keeping it.
- `tools/media.py <folder>`: rebuilds the room photos and the loops; it needs the shop's reels downloaded again (their links are in `data.js`).
- `tools/floor.py`, `tools/floor_drop.txt`, `floor.js`, `img/f`: the big catalogue (see above).
- `tools/check.cjs`: walks the site in a hidden browser in both languages, 112 checks (one of them fails on any emoji or dialect word). Run it with Node 20 while the server above is running.
- `tools/shots.cjs`: screenshots at chosen scroll points (`QUERY='?lang=ar'` in front of the command for Arabic). `tools/filmstrip.cjs` + `tools/strip.py`: the whole page, one screen at a time, on one sheet.
- `PRODUCT.md`, `DESIGN.md`, `.impeccable/`: the brief and the design record.

## Versions and release notes

- The foot of the page shows the version ("Version 1.0.3 · What is new"). It opens a sheet with this version's note in full and every earlier one folded.
- `VER` and `NOTES` in `data.js` hold them. **Every change that goes live raises `VER` by one and puts its note on top of `NOTES`, in English and Arabic,** in the same pull request. A note says what a visitor can now do or see, in plain words, with no names in it.
- `tools/check.cjs` fails when the newest note is not for `VER`, when a version is skipped, or when a note is missing a language.
- Version 1.0.2 took out the rack of twelve posted prices, at the owner's request. A price the shop posted still shows on catalogue stills and in the size guide. The rack and its twelve pictures are in the git history before 1.0.2.
- Version 1.0.3 added the Persian arch (the doorway the page opens through, the arch on the first screen, three rows of arches) and the courtyard with its fountain, at the owner's request: "since it's persian style, add some persian arch and persian fountain". The courtyard's two sentences about garden carpets and the Fin Garden in Kashan are general knowledge, not something the shop posted.

## Credits

- **Pictures and videos:** the shop's own posts on Instagram and TikTok (@harirkashan.lb). They belong to the shop. This repository gives nobody a right to reuse them, and it carries no licence file for that reason.
- **Typefaces:** Lalezar and Markazi Text, both by Borna Izadpanah and contributors, under the SIL Open Font License 1.1. The licence texts are beside the font files: `assets/fonts/OFL-Lalezar.txt` and `assets/fonts/OFL-MarkaziText.txt`.
- **`source/`** holds the shop's posts as downloaded. Four of its pictures show a member of the shop's staff, as the shop published them. The site itself shows no face and links to nothing in that folder.

## Privacy

- The page keeps two things in the visitor's own browser: the chosen language (`hk-lang`) and the pick list (`hk-picks`). It sets no cookie and sends nothing anywhere.
- "Ask on WhatsApp" opens WhatsApp with a written message only when the visitor taps it. From there on WhatsApp's own terms apply.
- The page is hosted on GitHub Pages, which logs the IP address of every visitor for security purposes.

## The motions

1. **The unroll.** Each carpet is cut into 30 strips hinged to each other; the ones still "in the roll" curl up and back, underside out (`Roller` in `app.js`).
2. **The roll-in.** A round carpet arrives rolling like a wheel.
3. **The turn to the light.** The close-up gets paler or deeper as the pointer (or the scroll) crosses it.

4. **The throw.** A catalogue still lands a little crooked and settles straight.

The house around the carpets moves too. These two are drawn in `style.css`; `app.js` only starts and stops them.

5. **The arch that rises.** One four-centred Persian arch in three places. The page opens seen through it (`.door`: a wall with the arch cut out, which grows until the opening is wider than the screen). It stays on the first screen where the first carpet unrolls (`.hero__arch`). Rows of it (`.arcade`) lead into the courtyard, the shelf and Visit, each arch rising from its feet as the row comes into view.
6. **The fountain.** The courtyard (`#court`) is a garden drawn from above: a star-shaped pool, eight jets whose drops swell as they rise toward the eye, rings where they land, four channels with glints drifting outward. A pointer or a finger in the pool leaves a ring. It runs only while the garden is on screen.

With "reduce motion" on, all of them are off and the same content lies in plain lists: no doorway, the arches standing, the fountain a still picture.

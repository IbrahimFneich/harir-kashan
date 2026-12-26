---
name: Harir Kashan
description: A Beirut carpet shop's floor seen from above; the page takes the dye of the carpet on top.
colors:
  ground: "#4d0d19"
  ink: "#f3dfb4"
  accent: "#e9b54a"
  thread: "#f1ead9"
  linen: "#dccfae"
  light-ground: "#2a0a10"
  light-ink: "#f6e3cf"
  light-accent: "#f0b99a"
typography:
  display:
    fontFamily: "Lalezar, Arial Black, sans-serif"
    fontSize: "min(36vw, 16.5svh)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Lalezar, Arial Black, sans-serif"
    fontSize: "clamp(2.2rem, 1.5rem + 3.4vw, 4.2rem)"
    fontWeight: 400
    lineHeight: 1
  price:
    fontFamily: "Lalezar, Arial Black, sans-serif"
    fontSize: "clamp(2.4rem, 1.9rem + 2vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 0.95
    fontFeature: "tnum"
  title:
    fontFamily: "Lalezar, Arial Black, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.05
  body:
    fontFamily: "Markazi Text, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.12rem + 0.5vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "Lalezar, Arial Black, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  round: "50%"
spacing:
  pad: "clamp(1.25rem, 6vw, 5rem)"
components:
  rug:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    padding: "0.74em 1.2em 0.6em"
  turn:
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "2.9rem"
  turn-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  dot:
    textColor: "{colors.ink}"
    padding: "0.4rem 0.9rem 0.3rem 0.5rem"
  dot-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  tag:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    padding: "0.85rem 1.1rem 1rem"
    width: "min(90vw, 25rem)"
  view-close:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    padding: "0.5rem 0.9rem 0.38rem"
  view-close-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
---

# Design System: Harir Kashan

## Overview

**Creative North Star: "The Shop Floor, Seen From Above"**

One carpet lies on top at a time, and the page takes its dye. The visitor looks down at the shop's pile: a carpet unrolls over the last one, and the ground, the lettering and the price all change colour with it. The carpets are large and flat to the eye; everything else is thin line and lettering.

The interface is made from parts of a carpet. Frames are guard stripes, the thin doubled lines of a carpet's border. Primary actions, and the tag beside each carpet, are small rugs with a fringe at both ends. Lalezar shouts names and prices like a shop poster, in Arabic and Latin alike, and Markazi Text does the quiet talking.

Movement copies the shop's hands: unroll, roll in a round one, turn the pile to the light, throw one on the pile. The build is not dark-only or cream-only. Its ground is whatever the carpet, or the section, calls for.

**Key Characteristics:**
- Colour arrives as a set of three (ground, ink, accent), chosen per carpet.
- Flat dyed grounds; depth belongs to carpets and other physical objects.
- Doubled thin lines and thread fringes in place of ordinary borders and buttons.
- Poster-weight Lalezar against small, warm Markazi Text.
- Four motions, each one something the shop does with a carpet.

## Colors

Saturated carpet dyes with cream or dark-brown lettering and one warm or contrasting thread for the price.

The three working names are `--ground`, `--ink` and `--accent`. Their values change by scope. The frontmatter holds the starting set and the two section sets that match no carpet; the per-carpet sets live in `data.js`.

### Primary
- **Logo Wine** (#4d0d19): the starting ground, from the shop's logo. Also the visit section, the footer and the browser theme colour.

### Secondary
- **Logo Gold** (#e9b54a): the starting accent. Accent is for prices, the large Arabic names, the phone number and focus rings.

### Neutral
- **Gold Cream** (#f3dfb4): the starting ink, for all text, lines and rug fills on wine.
- **Fringe Thread** (#f1ead9): the carpets' own fringe. It does not change with the dye.

### Section sets

| Section | Ground | Ink | Accent | Source |
|:--|:--|:--|:--|:--|
| Rounds (start) | #0a1030 | #f3e4bf | #e0aa3e | round-navy |
| Light | #2a0a10 | #f6e3cf | #f0b99a | its own |
| Courtyard | #12325a | #f4ead3 | #7fdccf | tile blue and pool turquoise (1.0.3) |
| Shelf | #3c271e | #f0dab2 | #dfae70 | walnut-moon |
| Home | #d8d2c5 | #243248 | #2f6a8c | pearl-medallion |
| Visit | #4d0d19 | #f3dfb4 | #e9b54a | starting set |

### Carpet sets

From `data.js`. The first seven are the pile, in order.

| Carpet | Ground | Ink | Accent |
|:--|:--|:--|:--|
| navy-hunt | #0b1238 | #f3e4bf | #e0aa3e |
| red-panels | #6a121b | #f6e7cf | #f0b99a |
| turquoise-star | #17737d | #fbefd7 | #f6c39d |
| ivory-garden | #eadcc0 | #3a2117 | #99392a |
| black-rose | #14100f | #f5dccb | #ee98a0 |
| gold-diamond | #c4933f | #27170d | #083843 |
| tree-of-life | #17566f | #f7e8c4 | #e9b03d |
| blue-oval | #125a7a | #f7ead0 | #e6b65c |
| burgundy-crown | #18338f | #f4e8d4 | #f0bf6c |
| ivory-hunt | #efe1c2 | #18214e | #b34d2c |
| walnut-moon | #3c271e | #f0dab2 | #dfae70 |
| pearl-medallion | #d8d2c5 | #243248 | #2f6a8c |
| round-navy | #0a1030 | #f3e4bf | #e0aa3e |
| round-burgundy | #5b0f18 | #f6e7cf | #f0b99a |
| round-ivory | #eadcc0 | #3a2117 | #99392a |

### Where the dye changes

- **Pile:** `dye()` blends the ground on the root element from the last carpet to the next, in sRGB, over the first 40% of the unroll. Ink and accent do not blend; they jump together to whichever carpet's ink reads better on the ground of that moment. The arriving carpet's title and tag fade in from 42% (55% for the first carpet), once the ground has settled.
- **Rounds:** the section takes the picked round's set, over 1s.
- **Opened carpet:** the dialog takes that carpet's set at once.
- **Bar:** it copies the ink and ground of whatever section lies under it.
- Light, shelf, home, visit and footer keep fixed sets.

### Named Rules

**The One Dye Rule.** Ground, ink and accent travel together. A new carpet brings all three to `data.js`; never mix the ground of one with the accent of another.

**The Jumping Ink Rule.** Only the ground blends. Ink and accent switch as a pair, because blended ink would pass through the ground's own tone and vanish. A carpet's name and price appear only after the blend has finished.

**The Large Accent Rule.** Accent on ground is for large lettering. Several carpet accents fall below 4.5:1, so small text uses ink unless that set's accent reaches 4.5:1. A new accent needs at least 3:1 on its ground.

## Typography

**Display Font:** Lalezar (fallback Arial Black, sans-serif)
**Body Font:** Markazi Text (fallback Georgia, serif)

Lalezar is Iranian poster lettering with one weight, drawn for Arabic and Latin together. Markazi Text is a compact reading serif that runs small, so body size starts at 1.25rem. Both are self-hosted in `assets/fonts`, split into Arabic, Latin and Latin Extended files. `font-synthesis` is off and everything renders at weight 400.

### Hierarchy

- **Display** (400, min(36vw, 16.5svh), 1): the shop's Arabic name in the first view, in accent, as two stacked words. In the wide pile layout it is one line across the page (min(21vw, 34svh), 1.05). It is sized by the screen and has no rem ceiling; no other lettering passes 6rem. A carpet's Arabic name there is clamp(3rem, 5vw, 5.5rem), 1.15.
- **Headline** (400, clamp(2.2rem, 1.5rem + 3.4vw, 4.2rem), 1): section headings, balanced. The light and opened-carpet headings run slightly smaller.
- **Price** (400, clamp(2.4rem, 1.9rem + 2vw, 3.4rem), 0.95, tabular figures): the amount, or "Ask the price", in accent.
- **Title** (400, 1.5rem, 1.05): the carpet's name on its tag; shelf names are 1.3rem.
- **Body** (400, clamp(1.25rem, 1.12rem + 0.5vw, 1.45rem), 1.3): reading text. The paragraph under a heading stops at 34em; the first view's sentence stops at 24em and an opened carpet's note at 30em.
- **Label** (400, 1.15rem, 1): rug text. The small rug is 1rem; the big rug is clamp(1.25rem, 1rem + 1vw, 1.7rem).

### Named Rules

**The Two Voices Rule.** Lalezar carries names, prices and the shop's captions; Markazi Text explains. No third face.

**The Arabic Is Lalezar Rule.** Every element marked `lang="ar"` is set in Lalezar, including short lines and the address. Mark it `dir="rtl"` as well; a caption that mixes scripts takes `dir="auto"`.

## Layout

The page is one column of full-width scenes with a shared side margin (`--pad`, clamp(1.25rem, 6vw, 5rem)). There is no maximum page width; text blocks carry their own limits.

- **Pinned scene:** the pile holds a full-height stage (100svh) while the page scrolls, and gives each carpet 130svh of scroll.
- **First view:** the name runs the width of the page right under the roll, and the first carpet unrolls down over it. The shop's line, one sentence and the WhatsApp rug sit at the foot.
- **Pile, wide (`(min-width: 1240px) and (min-aspect-ratio: 3/2)`):** three columns: the title left, the carpet centred, the tag right. `--side` is the room left on each side of the carpet and sets both text widths (the tag stops at 23rem).
- **Pile, anything narrower or taller:** the carpet lies above and the tag is centred at the bottom.
- **Other scenes, 900px and up:** they split in two. The light is 1.2 to 0.8, the opened carpet 1.15 to 0.85.
- **720px and up:** the bar shows its WhatsApp rug.
- **Shelf:** an auto-filled grid with columns of at least min(40vw, 11.5rem), aligned at the bottom, 3rem between rows.
- **Home:** a sideways strip of pictures, min(64svh, 34rem) high, with 1rem gaps.
- **Vertical rhythm:** sections open with 6.5rem to 7rem and close with 5rem to 6rem. The light's text block uses 4rem and 5rem.

Carpet size follows both the screen and the carpet's own proportion (`--ratio`, height over width, 1.5 unless `data.js` says otherwise).

## Elevation & Depth

Grounds are flat. Depth comes from real perspective (1500px over the floor) and from soft shadows under things that would cast one: a carpet, a roll, a round and the magnifying glass. Rugs, tags and dots cast none.

### Shadow Vocabulary

- **Carpet lying** (`0 22px 44px -14px rgb(0 0 0 / .55)`): flat carpets in the pile.
- **Small roll** (`0 12px 14px -5px rgb(0 0 0 / .55)`): rolls on the shelf.
- **Round** (`drop-shadow(0 26px 28px rgb(0 0 0 / .5))`): the large round carpet.
- **Glass** (`0 18px 30px rgb(0 0 0 / .5)`): the magnifying glass, with its guard stripe.


### Motion

The four motions share one settling curve in CSS (`--out`, cubic-bezier(.16, 1, .3, 1)) or are tied directly to scroll.

- **The unroll:** class `Roller` in `app.js` cuts a carpet into 30 hinged strips that curl with the underside out. Each strip shades from its neighbour's tone to its own, so the roll reads as round. Strips overlap by 1.2px, but each places its picture from its own unpadded box, so the carpet's face has no jumps at the joints. About 6.5 strips are let out at rest. In the pile, scroll drives it for 55% of each step and the rest is for looking. An opened carpet plays it once in 1.1s.
- **The roll-in:** the round leaves to the left in 0.62s and the new one rolls in from the right in 1.15s. While the page scrolls, the round turns with its place on screen, up to 55 degrees, and stands straight when centred.
- **The turn to the light:** brightness and a soft-light sheen follow a mouse or a dragging finger, and otherwise the scroll position. Up and down swipes still scroll the page.

With `prefers-reduced-motion`, `app.js` puts `.calm` on the root element: the pile becomes a plain list, shelf carpets lie open, rounds swap in place, the light stands still, and clips wait for their controls. A media query cuts every transition and animation to .01ms.

### Named Rules

**The Shop's Hands Rule.** A carpet moves only as the shop moves it: unrolled, turned, rolled in, or tilted to the light.

**The Still Form Rule.** Every new scene ships with a `.calm` form that shows the same carpets and prices.

## Shapes

Rectangles have square corners, like a woven edge. Circles are true circles (50%) and belong to round things: round carpets, their colour swatches, the arrow buttons and the glass. The only softened ends are on the rolls.

- **Guard stripe:** a 1px line, a 3px gap, a second 1px line. Tags and home pictures use a border plus an offset outline; rugs draw the line inside; arrow buttons, the close button and the glass draw it with rings.
- **Fringe:** repeating threads made with a CSS gradient. Carpets use 1px threads with 2px gaps in Fringe Thread, in whole pixels so the threads do not bunch; rugs and tags use 1.5px every 4.5px in ink; the footer uses 2px every 6px, fading out. A carpet whose photo already ends in a fringe is marked `ownFringe` in `data.js` and gets none drawn.
- **Hairline:** a single line of the text colour at 34% (`color-mix(in srgb, currentColor 34%, transparent)`) between facts and under shelf items.

### Named Rules

**The Guard Stripe Rule.** A frame is two thin lines with ground showing between them, never one thick line.

## Components

### Rugs (buttons)

A small rug laid on the floor: solid ink with a guard stripe inside and a fringe at both ends.

- **Shape:** square corners; fringes 0.55rem wide outside the left and right edges, so it keeps a 0.75rem side margin.
- **Colour:** ink fill, ground text. It follows the dye by itself.
- **Hover and focus:** the fringe grows to 1rem over 0.5s; focus adds the accent ring.
- **Active:** drops 2px.
- **Sizes:** small in the bar, regular in scenes, big in the visit section and the opened carpet.

### Plain links and text buttons

Underlined text in ink (1px line, 0.18em offset). Used for the quieter second action beside a rug, such as "See it closer".

### Arrow buttons

A 2.9rem circle with a guard stripe and a drawn 2px arrow. Hover fills it with ink. The focus ring sits 7px out, clear of the stripe.

### Colour picks

A square 1px outlined chip with a round swatch of the carpet's ground and its name in both scripts. The pressed one fills with ink.

### Price

Large accent Lalezar with a line of small text under it. For a priced carpet it is the amount, then when and where the shop posted it. Otherwise it reads "Ask the price" in the same size, and for a carpet with `like` in `data.js`, the note says it is not posted and that one like it is in the shop's video, with the date. No photographed carpet has its own price today.

### Tag

The label beside the top carpet, itself a small rug: ground fill, guard stripe, a 0.6rem ink fringe at both ends, then name, price, one rug and one plain link. It has no shadow. In the wide pile layout the name moves out to the large title.

### Shelf roll

A carpet shown 38% unrolled above its name and price. It lets itself out when it scrolls into view, over 1s, and lifts 6px on hover. Round carpets take a 1 to 1 space and spin open instead.

### Facts

Rows of term and value between hairlines, with any price in accent Lalezar.

### Navigation bar

A fixed bar with the Arabic name on the left, four plain links and a small rug. It is clear at the top and takes the ground of the section under it after 40px of scroll. Links underline on hover and scroll sideways if they do not fit.

### Opened carpet

A full-screen dialog in the carpet's own dye. The carpet unrolls once, a mouse gets an 11rem magnifying glass, and a big rug names the carpet to the shop. The carpet's code sits in the small source line at the end of the text.

### Close button

"Roll it back", fixed at the top right of the opened carpet: ground fill, guard stripe, Lalezar at 1.05rem. Hover fills it with ink; the focus ring sits 7px out.

### Focus

A 2px accent ring, 4px out, on everything that can be reached by keyboard (6px on shelf rolls, 7px on arrow and close buttons).

### Named Rules

**The Posted Price Rule.** A photographed carpet shows a price only when the shop priced that carpet. Otherwise it says "Ask the price", at most adding that one like it is in the shop's video.

## Do's and Don'ts

### Do:

- **Do** give every new carpet its own ground, ink and accent in `data.js`, lifted from the carpet.
- **Do** write colours as `var(--ground)`, `var(--ink)` and `var(--accent)`, so a part follows the dye.
- **Do** make the main action a rug, with ink fill, inner stripe and fringe at both ends.
- **Do** frame with the guard stripe: 1px line, 3px gap, 1px line.
- **Do** show a price with its date and source, or the words "Ask the price".
- **Do** use `currentColor` for hairlines, so they follow the section they sit in.
- **Do** give every moving scene a still form under `.calm`.

### Don't:

- **Don't** put soft shadows under rugs, tags or chips; shadows belong to carpets, rolls and the glass.
- **Don't** use a gradient as decoration. Gradients here draw thread, woven linen, the round of a roll, a shadow on the floor and light on silk.
- **Don't** put the price of a similar carpet on a photographed one.
- **Don't** blend ink or accent between two carpets.
- **Don't** round the corners of rectangles.
- **Don't** set small text in accent unless it reaches 4.5:1 on that ground; use ink.
- **Don't** add a third typeface or a faked bold.
- **Don't** let an icon or a drawn pattern stand in for a photographed carpet.

## Arabic edition (added 2026-12-24, after the design record above)

The page exists twice in the same world: English, left to right, and Arabic, right to left. Nothing about colour, type faces, frames or motion changes; these rules are what the second direction adds.

- **Mirror by direction, not by hand.** Positions use logical insets, grids and flex, so `dir="rtl"` moves the title to the right and the price tag to the left without a second layout.
- **Motion follows the reading direction.** In Arabic round carpets roll in from the left (`way` in `app.js`), and "next" is the left arrow, on screen and on the keyboard.
- **Carpets never flip.** Photos, the unroll and the light are the same in both directions.
- **Two Arabic voices.** A phrase marked `lang="ar"` (names, the shop's lines) is Lalezar in both editions; Arabic reading text is Markazi Text at a line height of 1.6.
- **Numbers keep their order.** Prices are written the shop's way in Arabic (`120$`) and, like the phone number and the counter, are held left to right. Dates use Levantine month names with Western digits.
- **Plain Arabic only.** Standard Arabic, no dialect, no emoji, no phone number inside a sentence. The shop's social captions are not shown as typed: each posted price carries one plain line saying what the post announced. A picture whose sticker has emoji or dialect is cut from a part of the frame without it. An English quotation inside an Arabic line is isolated so its punctuation stays put.

## Catalogue, sizes and pick list (added 2026-12-24)

- **A fifth motion, the throw.** A still in the big catalogue arrives the way the shop throws a carpet on the pile: a little crooked (`--lean`), from above, and settles straight (`.still`, `.is-down`). The opened still lands the same way. Stills never unroll: they are photographs of a carpet, not a flat carpet.
- **Colour families are sections' dyes.** A still's family (red, blue, turquoise, green, gold, black, light; `FAMILY` in `data.js`) gives the opened view its ground, ink and accent, the way a carpet does on the pile.
- **Filters are small rugs too.** Colour chips and size chips are `.dot` buttons; the one checkbox is a guard-striped square.
- **The size guide is a drawing, to scale.** A tiled floor (50 cm tiles, 5.2 m across), a sofa in ink, the carpet sized by `--w` and `--h` in centimetres. It grows and shrinks; nothing else moves.
- **The pick list is the wine and gold of the logo**, whatever section it opens over: it is the shop's counter, not a carpet.

## Carpets from the reels (added 2026-12-24)

- **Same carpet, same roll.** The four carpets rebuilt from reel frames (HK-16 to HK-19) behave like the other fifteen: rolled on the shelf, unrolled when opened. Two are not 2 to 3: the dome is 1.575, the long sun 2.0625 (`ratio` in `data.js`); the opened carpet shrinks its width so the whole length stays on screen.
- **The reel beside the carpet.** Where the shop filmed a carpet, a small upright clip (`.view__clip`, 6.6rem wide, 9 to 16) sits under the note with one line, "The same carpet in the shop's reel". It wears the guard stripe of the room photos, plays muted in a loop while the carpet is open, stops when it is rolled back, and shows controls instead of playing when motion is off.
- **Said plainly.** A rebuilt picture carries its own source line: "laid flat from one frame of the shop's reel, so small details can differ".

## Version 1.0.2 (26 December 2026)

- **The rack is gone.** The owner disliked the section of posted prices on hinged leaves, so it was removed with its colours, its leaf component and the rack turn. Four motions remain: the unroll, the roll-in, the turn to the light, the throw.
- **The phone bar has two rows.** Under 480px the name and the language switch (and the list button, when there is one) share the first row; the sections (Rounds, All carpets, Visit) take a row of their own, so none is hidden. The pile's counter sits below that row.
- **What is new.** The foot of the page ends with one plain button, "Version 1.0.2 · What is new". It opens the same sheet as the pick list (wine and gold, from the reading side's far edge): this version's note as a short list under a Lalezar line with the version and its date, earlier versions folded under a hairline each. Nothing in it moves.

## Version 1.0.3 (26 December 2026): the Persian arch and the courtyard

The owner asked for "some persian arch and persian fountain, for styling and creativity purposes, with some motions". The floor seen from above stays the world; what was added is the house around it.

- **One arch.** A four-centred arch: a round haunch (radius 55 of a 200 span, 40 degrees), then a long flat arc (radius 351) to a point, rise 110. It is never stretched; its width comes from the first carpet (`--arch-w`), so a phone and a wide screen show the same arch.
- **The doorway.** On load a wall (#33070f, a shade under Logo Wine) covers the screen with that arch cut out of it, so the first thing seen is a rolled carpet in a doorway. After 0.8 s the wall grows from the threshold for 1.6 s until the opening is wider than the screen, then it is gone. It never takes a click. Off with reduced motion.
- **The frame.** The same arch stays on the first screen as two 1px lines 5px apart (the guard stripe), at 70% strength, drawn from the feet up in 1.5 s. Its legs fade out toward the floor so they never cross the lines of text at the foot. It fades with the name as the first carpet unrolls.
- **Arcades.** A row of small arches at the top of the courtyard, the shelf and Visit. The row is painted in the colour of the section being left, so it reads as that room's wall with the next room showing through. Each bay has a hairline round its opening, two frieze lines above and a small diamond in each spandrel. A bay is about two thirds as wide as it is tall; the count follows the width (5 on a phone, 13 at 1440px). Each arch rises from its feet (1.3 s, 70 ms apart) when the row comes into view, once.
- **The courtyard.** Between the light and the shelf. Ground #12325a (tile blue), ink #f4ead3, accent #7fdccf. The garden is a square in guard stripes on brick paving (#e5d6b4): four channels (water #23a39f, stone #f7efdc), an eight-point star pool where they meet, cypresses along one channel, and four of the shop's carpets lying in the quarters. Everything inside is sized in `cqw`, so it is one drawing at every size.
- **The fountain.** Seen from above: three rings leave the middle, eight jets throw three drops each (a drop grows to 1.55 times as it rises toward the eye, then shrinks and lands in a ring), glints drift outward along the channels and two small jets bubble in each. A pointer or finger in the pool leaves a double ring that clears itself. The carpets are thrown down (the catalogue's throw) the first time the garden is seen. Everything pauses while the garden is off screen; with reduced motion it is a still picture.
- **Carpets there are buttons.** Each opens the carpet like the shelf does, and carries the carpet's name for a screen reader. Focus is a 3px ring in the section's blue, because the turquoise accent does not read on the paving.
- **Copy.** Two sentences of general knowledge (garden carpets draw a garden from above; Kashan has the Fin Garden). Nothing is claimed about the shop.


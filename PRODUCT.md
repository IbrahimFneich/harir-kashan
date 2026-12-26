# Product

<!-- impeccable:product-schema 1 -->

Source of every fact below: the shop's public Instagram and TikTok pages read on 2026-12-24, and Ibrahim's request. Lines marked **(inferred)** were not confirmed by Ibrahim or the shop.

## Platform

web

## Stack

delegated: static HTML, CSS and JavaScript with no build step, so it opens from a folder and can be hosted anywhere (GitHub Pages like the other FL sites).

## Users

- People in Lebanon furnishing a home who already follow the shop on Instagram or TikTok and want to see the carpets properly, with a price, before they message. Mostly on a phone. **(inferred)**
- Shop owners buying wholesale ("مبيع جملة ومفرق"). Secondary.
- First reader of this prototype: the shop owner, deciding whether to take the site.

## Product Purpose

A website for Harir Kashan (حرير كاشان), a carpet shop in Beirut, that shows its carpets with their prices and sends the visitor to WhatsApp to buy. Ibrahim's words: "showcase the carpets with price", "sooooo creative and beautiful", "motions and transitions, carpets transitions". Success: the owner sees his own carpets looking better than on his feed, and a visitor reaches WhatsApp already naming a carpet.

## Positioning

The shop sells by showing: in every video someone unrolls, flips or lifts a carpet in front of the camera and names the price out loud or in a tag. The site keeps that gesture. Its own line: "لكل سجادة حكاية" (every carpet has a story).

## Operating Context

- Instagram @harirkashan.lb: 22.5K followers, 710 posts. TikTok @harirkashan.lb: 611 videos since 2022.
- Orders by phone and WhatsApp: +961 81 876 007. Delivery worldwide. Wholesale and retail.
- Shop: Bir Hassan, behind the Ministry of Agriculture, Al-Abdallah building (posted 2026-08-24 as the new shop).
- Goods named by the shop: silk carpets (حرير), wool carpets (صوف), wool and silk, Iranian Ajami wool, hand-stitched silk, hunting-scene carpets (رحلة صيد), wall panels (لوحات فنية / تابلو), kilims (بساط), round carpets.

## Capabilities and Constraints

- No cart and no payment: every action ends in a WhatsApp message that names the carpet. **(inferred default)** A visitor can collect several carpets in a pick list and send them in one message.
- Two depths of catalogue: 19 carpets that unroll, and a large set of stills cut from the shop's own videos (colour and price filters). A size guide draws the sizes the shop named to scale. The rack of twelve posted prices was removed in version 1.0.2 (26 December 2026) at the owner's request: he disliked the section.
- Prices are shown only where the shop itself posted them, with the date; every other carpet says "Ask the price". No price is invented.
- Two languages, English and Arabic, each complete; Arabic is laid out right to left. First visit follows the device language **(inferred default)**, then the visitor's last choice.
- Arabic on the site is standard Arabic, with no dialect and no emoji (Ibrahim, 2026-12-24: "i don't want these kind of words and emojies, make the phrases in arabic (not lebanese)"). The shop's captions are not shown as typed; what a post announced is said plainly.
- No staff or customer faces on the site. **(inferred default)**
- Undecided: opening hours, a map pin, which carpets are in stock today, the shop's agreement to its name and photos on a public link.

## Brand Commitments

- Name in both scripts: حرير كاشان / Harir Kashan.
- Logo: a burgundy disc with the Arabic name in gold and "HARIR KASHAN" under it (Instagram profile picture, 150 px copy only).
- Voice in its captions: warm, short, Lebanese Arabic with English mixed in.

## Evidence on Hand

- `source/instagram/` : 22 carpet photos from four Instagram posts and 12 reel covers, as downloaded. `img/c/` holds the 15 carpets flattened from them, and 4 more rebuilt from single reel frames (`reel-*.jpg` in the same folder; the page says so on each).
- `video/` : six face-free loops cut from the shop's public reels; four of them play beside the opened carpet they show.
- The twelve prices the shop posted in TikTok captions are no longer listed in `data.js` (the rack that showed them was removed in version 1.0.2; they are in the git history). `source/tiktok-captions.json` holds all 611 captions.
- Absent, not to be fabricated: per-carpet prices for the Instagram photos, knot counts, origins of single pieces, reviews, opening hours.

## Product Principles

1. The carpet is the page; everything else gets out of its way.
2. A price is a fact with a date, or it is a question to the shop.
3. Every path ends in one message to the shop.
4. Move the way the shop moves a carpet: unroll, flip, lift, turn to the light.
5. The house around the carpets is Persian: pointed arches at its thresholds and a courtyard with a pool (added in 1.0.3, at the owner's request). It dresses the page; it never stands between a visitor and a carpet.

## Accessibility & Inclusion

Works with motion turned off (every scene has a still form), readable on a phone in daylight, keyboard reachable.

# Kenish & Palak — Royal Udaipur invitation

Run `npm run dev` and visit http://localhost:3000. No dependencies or build step are required. Deployable files are in `dist/`; Site identity remains in `.openai/hosting.json`.

## Reference-based rebuild

The recording was inspected at one-second intervals. The rebuilt invitation follows its continuous mobile sequence: monogram and pleated curtains, couple reveal above an illustrated palace, floral/swan welcome, ornamental countdown, family introductions, framed ceremony information, dress code and illustrated guests, floral story arch, pictorial vertical timeline, venue/travel panel, gifts, and closing.

Curtain position is driven by scroll progress, including reverse scrolling. The opening stays pinned while the curtains part; the invitation then continues vertically. Botanical artwork moves subtly with scroll, text reveals on entry, and the timeline fills as guests scroll. Reduced-motion preferences remove the opening's pinned sequence and decorative movement. The layout works from 320px mobile through desktop; desktop retains a stationery-shaped reading column.

The countdown targets 24 February 2027 in India time. Calendar download covers 24–25 February; directions search for Udaipur Marriott Hotel. Romantic ambient music (Kesariya flute cover, matching https://kaushikhitanshi.online/) autostarts when opening the invitation with seamless fallback on first interaction, and can be toggled via the sound control.

The refined palette uses warm ivory paper, emerald curtains and typography, and antique gold accents. `dist/royal.css` applies the palette and layout refinements, including safe text margins within botanical frames, consistent section spacing, a shared timeline grid, and compact opening typography on shorter phone screens. Botanical artwork receives an antique color treatment through CSS; original illustrations remain intact.

The current sapphire edition (`dist/vibrant.css`) replaces the emerald theme with vibrant royal blue, saffron gold and warm ivory. Full-length photographic fabric panels replace gradient curtains, with gentle fabric movement, subtle displacement, and scroll-controlled gathering. Slender jharokha arches and peacocks replace all displayed floral frames and sprigs. The fort artwork is preserved. Body text is enlarged to approximately 20–21px, with larger supporting text and controls.

The latest design uses one active stylesheet, `dist/palace.css`, instead of layered palette overrides. A new unpatterned ivory silk opening replaces the blue velvet. Its gathering animation no longer uses polygon clipping or displacement filters. Custom SVG jharokha and jaali linework replaces the peacock illustrations. `dist/scroll-scenes.js` adds reversible scroll-driven frame drawing, rotating ornaments, staggered countdown rings, opposite-entry names, date and guest movement, timeline icon entrances, fort parallax, water-line expansion, and closing details. Reduced-motion preferences disable these movements.

The current reference revision restores the original pleated curtain and upper swag design in saffron gold. The second recording (`Recording 2026-10-21 153323.mp4`) inspired a sage carved portal, initial crest, fort/garden/pond depth layers, and scenic footers. The celebration flow now contains four named events: Haldi, Mehendi, Sangeet, and Wedding. Event-specific dates and times remain explicitly unconfirmed rather than invented.

`dist/cloth-motion.js` replaces rigid curtain translation with spring-damped, curved fabric gathering. The lower edge trails the pull, folds compress as the curtain gathers, and left/right panels have slightly different responses. Animation stops when the opening is offscreen or the curtains settle at either endpoint, and reduced-motion settings disable the effect.

The current curtain implementation renders ivory silk onto a deforming WebGL mesh rather than clipping a flat repeating gradient. It supports a simple unmasked DOM fallback when WebGL is unavailable, pauses offscreen, and respects reduced motion. The welcome and family scenes now include visible carved portals, enlarged garden illustrations, and ceremonial elephant accents; the countdown adds jaali artwork and an illustrated palace base.

The garden swans are independent sprites in `dist/swans.js`. They glide from opposite shores toward the pond centre as the opening or each garden footer scrolls into view, and reverse when scrolling back. The clean pond background removes the original baked-in birds, so there is only one moving pair. Reduced-motion mode places both swans together without travel. Browser verification records start, middle, meeting and reverse positions in `outputs/reference-inspection/swan-results.json`.

## Content and assets

Names, dates, venue and Rajasthani theme come from the user. Family names, event times, confirmed attire requirements, accommodation details and personal history were not supplied. Corresponding sections retain their visual place with general invitation copy and “details to follow” notices. No 26 February recovery event is claimed.

Original illustrated assets were generated using the built-in image-generation tool and saved under `dist/assets/`. The palace is decorative and does not depict the Marriott property. Source prompts are in `asset-prompts.md`.

The recording provides visual evidence, not source assets or animation code. This is a reconstruction of its composition, sequence and visible motifs with a Rajasthani adaptation; it is not a claim of pixel-identical source reproduction.

## Verification

Browser checks and screenshots are stored in ignored `outputs/reference-inspection/`. Checks cover phone and desktop overflow, scroll-controlled curtain states, artwork loading, countdown, timeline, calendar output, and reduced motion. Run `npm run check` for JavaScript syntax validation.
"# weddinginvitation" 

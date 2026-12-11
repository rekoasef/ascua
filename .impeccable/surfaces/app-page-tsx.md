---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/panel/page.tsx"]
---

# Surface: home (app/page.tsx) + staff panel (app/panel/page.tsx)

Scope: one-page site for Ascua (fictional fire-cooking restaurant, Rosario) with a working reservation flow, plus `/panel` for staff. Home mode: Persuade. Panel mode: Operate (same world, quieter).

Audience and job: diners from Instagram deciding where to eat tonight or this week, on the phone; they must feel the place and book in under a minute. Staff check the night and update statuses.

Proof/content: free stock photos (fire, plates, bar, room), authored sample menu and prices (labeled as sample), house rules, hours. No reviews, press or ratings.

Memorable moment: writing your own name into tonight's page of the house book.

## Direction contract

THESIS: The site is the maître's reservation book. You book by writing on tonight's free line, not by filling a widget under a hero photo. It refuses the category default: full-bleed dining room photo, centered serif title, a detached booking bar below.

OWN-WORLD: bottle-green bookcloth (#13261d family) frames black album pages (#0d0f0c); gold-ink rules and printed column heads; white-pencil handwriting for names; photos pasted on with paper corners. Ember orange marks only what needs attention now: the active line or state, today, errors and full/destructive flags. Bodoni Moda display for words (Gloock was swapped out because the sibling sample Cabana already uses it; recorded 2026-12-11), Spectral text and every count/date figure in lining tabular numerals (Bodoni's hairline 1 reads as a rule), La Belle Aurore for handwriting. Controls are square-cornered stamped labels; only icon buttons are round.

STORY: below the spread the site stays in the book: pasted photos with pencil captions, ledger carta and barra, hours framed in cloth, and the close is a final spread (cómo llegar ruled on the left, back to tonight's page on the right). Visitor sees the open book (the house on the left, tonight on the right), understands fire cooking + bar in Rosario, sees free seats per time slot, picks party size, taps a free line, writes name and phone, watches the name get written and receives a code. Then reads carta, barra, hours/rules, how to get there. Staff open /panel, see the same book by night, change statuses.

FIRST VIEWPORT (revised 2026-12-11, client feedback: show the restaurant first, minimal premium, follow the reference screenshots): desktop 1440x900: transparent nav over bottle-green bookcloth; left column "Pichincha · Rosario" small caps, "Ascua" ~9rem Bodoni Moda, "fuegos y barra de autor" in handwriting, one sentence, a solid gold "Reservar una mesa" stamp (scrolls to #reservar) and a "Ver la carta" link; right column a top-down round plate masked to a circle inside a thin gold ring that draws once, plate turning very slowly (off under reduced motion); a ruled four-cell hours row closes the viewport. Mobile 390: plate on top, then wordmark, line, sentence, button. Page order: portada, La casa, the reservation book (#reservar; left page titled "Reservá tu mesa" with a pasted photo of the dining room), Carta, Barra, Horarios, Cómo llegar. Carta and barra carry names and descriptions only: no prices (client decision).

FORM: assigned candidate 6 of 7 (the maître's reservation ledger), seed:46897407c1c8d5b7. Raises: nixie (fixed-position seat numerals that cross-fade on change), zine (handwritten name drawn on with a clip reveal), accretion disk (single ember accent for active only).

Signature interaction: tap a free line → it opens in place into pen-ruled fields → "Anotar en el libro" → name written on the line, code stamped. Motion grammar: ink and pages; exponential ease-out; nothing bounces; reduced motion shows the written state.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

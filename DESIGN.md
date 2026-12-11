---
name: Ascua
description: A fire-cooking restaurant in Rosario whose site is the maître's reservation book, bottle-green cloth around black album pages.
colors:
  tela: "#0b2017"
  tela-2: "#143026"
  tela-3: "#1c3d31"
  hoja: "#090a08"
  hoja-2: "#121410"
  hoja-3: "#1b1d18"
  oro: "#c9a45c"
  oro-claro: "#e3c78c"
  oro-oscuro: "#8a6f3c"
  tiza: "#ece4d2"
  tiza-2: "#bdb4a1"
  tiza-3: "#8f8879"
  brasa: "#e2622b"
  brasa-claro: "#f2894f"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "3.8rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1.2
  title-sm:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.375
  body-lg:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.18rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.375
    fontFeature: "\"kern\", \"liga\", \"onum\""
  figures:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "\"lnum\", \"tnum\""
  label:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "0.85rem"
    fontWeight: 400
    letterSpacing: "0.08em"
  hand:
    fontFamily: "La Belle Aurore, cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  page: "4px"
  stamp: "3px"
  icon: "9999px"
spacing:
  binding: "28px"
  page-inset: "48px"
  line: "62px"
  section: "128px"
components:
  button-primary:
    backgroundColor: "{colors.oro}"
    textColor: "{colors.hoja}"
    rounded: "{rounded.stamp}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.oro-claro}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.oro-claro}"
    rounded: "{rounded.stamp}"
    padding: "8px 16px"
  button-outline-hover:
    backgroundColor: "{colors.oro}"
    textColor: "{colors.hoja}"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.oro-claro}"
    rounded: "{rounded.icon}"
    size: "40px"
  chip-choice:
    backgroundColor: "transparent"
    textColor: "{colors.tiza-2}"
    rounded: "{rounded.stamp}"
    padding: "6px 14px"
  chip-choice-selected:
    backgroundColor: "{colors.oro}"
    textColor: "{colors.hoja}"
  input-ruled:
    backgroundColor: "transparent"
    textColor: "{colors.tiza}"
    typography: "{typography.body}"
    rounded: "0px"
    padding: "4px 0 8px"
  slot-line:
    backgroundColor: "transparent"
    textColor: "{colors.tiza}"
    height: "62px"
  stamp-code:
    backgroundColor: "transparent"
    textColor: "{colors.oro-claro}"
    rounded: "{rounded.stamp}"
    padding: "12px 20px"
---

# Design System: Ascua

## Overview

**Creative North Star: "The Maître's Book"**

Every surface is a page of the house's reservation book. Bottle-green bookcloth (the tela) is the cover and binding; black album pages (the hoja) carry the content; gold ink rules the columns and prints the heads; white pencil writes the names; photographs are pasted in with paper corners. The reader books by writing on tonight's free line, and the staff panel is the same book read by night. Nothing floats above the book: no cards, no hero overlay, no detached widgets. The one exception is the cover (portada): before the book opens, the first viewport is the bare bookcloth with the wordmark, one plate and the hours, so the visitor meets the house before the reservation book (#reservar), which comes after La casa.

The density is that of a working ledger: ruled lines at a steady interval, tabular numerals, short italic notes in the margin. Display type is a high-contrast Didone used large and sparingly; text is a bookish serif; handwriting appears only where a person would actually write. Color is almost entirely black, green and gold. One ember orange, the brasa, marks what is live right now.

Motion is ink and pages: exponential ease-out, nothing bounces. Names are drawn on with a clip reveal, numerals cross-fade in place, the code lands like a stamp. With reduced motion the written state is shown directly.

**Key Characteristics:**
- Cloth frames page: green tela at the edges, black hoja inside, a shaded gutter on two-page spreads.
- Gold rules, not boxes: single hairlines between rows, a double rule under column heads.
- Three voices of type: Didone for words, Spectral for reading and figures, handwriting for names and captions.
- Lining tabular figures for every time, count, price and code.
- Square-cornered stamped controls; only icon buttons are round.
- Ember for the active state only.

## Colors

A near-black album page inside bottle-green cloth, lit by gold ink and one ember.

### Primary
- **Gold Ink** (oro): column heads, small-caps labels, primary button fill, selected chips, rules (as 30% and 62% mixes). The voice of the house's printing.
- **Pale Gold** (oro-claro): free-seat numerals, prices, section titles in italic Didone, icon strokes, focus outline, hover fill for the primary button.
- **Dark Gold** (oro-oscuro): disabled/busy primary button and scrollbar thumb only.

### Secondary
- **Ember** (brasa / brasa-claro): the line being written on, today's day in the hours table, the "completo" flag, error text and destructive confirmations, the input caret. Pale ember carries text; full ember tints active rows (9-10% mix) and destructive hover borders.

### Neutral
- **Bookcloth Green** (tela, tela-2, tela-3): page background, nav band of the panel, the binding border around every spread, the footer. Carries a fine woven texture plus grain.
- **Album Black** (hoja, hoja-2, hoja-3): every content page. hoja-2 is the only inset surface (panel's walk-in form).
- **White Pencil** (tiza): primary text and display type. **tiza-2**: body copy, secondary text, handwritten captions. **tiza-3**: notes, disabled states, past slots, sample-data disclaimers, placeholders.
- **Rules** (`--regla`, `--regla-fuerte`): gold at 30% and 62% over transparent. Every divider in the system is one of these two.

### Named Rules
**The Ember Rule.** Brasa means "this is live or needs attention now": the open line, today, a full turn, an error, a destructive confirmation. It never decorates, never fills a button at rest, never appears in imagery-adjacent ornament.

**The Two-Rule Rule.** Lines are gold at 30% (regla) or 62% (regla-fuerte). Column and section heads sit on a 3px double rule of regla-fuerte; rows are separated by a 1px regla. No grey borders.

## Typography

**Display Font:** Bodoni Moda (with Georgia, serif), optical-size axis on
**Body Font:** Spectral (with Georgia, serif), weights 300/400/500, roman and italic
**Hand Font:** La Belle Aurore (with cursive)

**Character:** a printed Didone masthead, a literary text face, and a maître's pencil. Spectral sets old-style figures in prose (`onum` on body) and switches to lining tabular figures wherever a number is data.

### Hierarchy
- **Display** (400, 5rem mobile / 6.5rem sm / 9rem desktop, 0.85, -0.03em): the "Ascua" wordmark on the cover only.
- **Headline** (400, 2.6rem mobile / 3.8rem desktop, 1 to 1.02, -0.015em): section titles; the day name on tonight's page (2.4rem / 3.25rem). Sentence case, balanced, max about 14ch for sentence headlines.
- **Title** (400, 1.6rem): ledger section heads (carta courses, barra, panel turns), set italic in pale gold over the double rule; dish names at 1.3-1.4rem in tiza; house rules at 1.3rem in pale gold.
- **Body** (400, 1.05-1.18rem, 1.375-1.65): prose at 1.18rem/1.65 capped at 44-52ch; dish details italic 1.02rem capped at 56ch; notes 0.9-0.95rem in tiza-3.
- **Figures** (Spectral lining tabular, `.cifras`): slot times (in Bodoni at 1.5-1.7rem), free-seat numerals (1.45-1.6rem), party size (1.9rem), prices, phone numbers, codes.
- **Label** (400, 0.8-0.9rem, all-small-caps, 0.08em tracking, `.versalitas`): column heads (Turno, Anotados, Lugares), field labels, definition terms, the stamp's "Reserva". Always gold.
- **Hand** (La Belle Aurore, 1.1-1.5rem): guest names on lines, photo captions, the "fuegos y barra de autor" line on the cover (1.6-2rem, pale gold), the note on the book's house page, and the closing "anotate en el libro de esta noche" link.

### Named Rules
**The Ledger Figure Rule.** Any number a reader compares or copies (time, seats, price, phone, code, count) is set with lining tabular figures. Bodoni's hairline 1 is never used for counts.

**The Pencil Rule.** Handwriting is for what a person writes: names in the book, captions under pasted photos, one marginal note per page. Never for headings, labels or buttons (the one closing link is written as an invitation in the book).

## Layout

The page is a book on a cloth ground. The opening spread is two hoja pages in a grid of `1fr / 1.08fr` inside a max width of 1400px, held by a tela border of 10px mobile, 16px sm, 28px desktop, with the left page sticky on desktop. A 64px gutter shadow (black gradient peaking at 85%) sits on the fold; the page edges carry stacked 1px offsets that read as the book's thickness, only when two pages are open (768px and up). On mobile the pages stack: the house page compressed above, tonight's page below.

Below the spread, content sections are full-width hoja with gold hairline separators, a 12-column grid at 1280px max, padding 96-144px vertical. Hours are framed in cloth as a single page; the close is a second two-page spread. Nav is a fixed 56/64px band, transparent over the cloth until scrolled, then hoja at 95% with a regla hairline.

Ledger rows hold a fixed three-column grid (time 4.2rem/5.5rem, names flexible, seats 4.5rem/6.5rem) at 3.6-3.9rem minimum row height. Forms open in place under their line, indented to the names column (6.25rem) on desktop. The staff panel uses the same page and rules, at 1280px, with a six-column row on desktop that reflows to two columns on mobile.

Breakpoints are Tailwind defaults: sm 640, md 768 (spread opens), lg 1024 (nav links, 12-col grids, 7-day hours).

## Elevation & Depth

The book is flat; depth is physical and limited to three things. Pasted photographs lift slightly off the page with a soft contact shadow and four dark paper corners, each photo rotated between -2.5 and 2.5 degrees. Page edges show stacked hairline offsets. The fold carries a dark gradient. Everything else (rows, forms, controls) is flat on the page and separated by gold rules and tonal tints, never shadows.

### Shadow Vocabulary
- **Pasted photo** (`box-shadow: 0 1px 1px rgb(0 0 0 / 0.5), 0 10px 24px -8px rgb(0 0 0 / 0.75)`): every photograph, always with four esquineros.
- **Paper corner** (`filter: drop-shadow(0 1px 1.5px rgb(0 0 0 / 0.7))`): the triangular corners only.
- **Page edge** (`box-shadow: ±1px 0 0 #2a2b23, ±3px 0 0 #0c0d0b, ±4px 0 0 #25261f, ±6px 0 0 #0c0d0b, ±7px 0 0 #20211a`): outer edge of each page of an open spread, md and up.
- **Nav hairline** (`box-shadow: 0 1px 0 var(--regla)`): the scrolled nav band.

### Named Rules
**The Pasted-In Rule.** Photographs are always pasted: soft lift, four corners, a slight tilt, an optional pencil caption. No full-bleed images, no rounded image cards, no image overlays with text.

## Shapes

Corners are nearly square. Pages round to 4px on their outer corners only (the fold side stays square); stamped controls and chips use 3px; the panel's inset form uses 4px. Icon-only buttons are the single exception: 40px circles with a regla-fuerte stroke. Inputs have no box at all, only a ruled underline. The reservation code is a 2px gold-bordered stamp, rotated -4 degrees. Full turns are struck through with a single regla-fuerte line across the names.

## Components

### Buttons
- **Shape:** square-cornered stamps (3px).
- **Primary:** gold fill, black text, Spectral 500 at 1rem-1.05rem, 12px 24px ("Anotar en el libro", panel "Anotar"). Hover pale gold, press scales to 0.98, busy state dark gold with progress cursor. Transitions 300ms on the ink ease.
- **Outline:** 1px gold stroke, pale-gold text, 6-8px 16px ("Reservar" in the nav, "Agregar al calendario"). Hover fills gold with black text.
- **Icon (round):** 40px circle, regla-fuerte stroke, pale-gold 1.5px-stroke line icon. Hover fills gold; disabled drops to regla stroke and tiza-3.
- **Text link:** tiza-2 text with a regla-fuerte 1px underline at 0.22em offset; hover to tiza. Destructive variants use pale ember.

### Chips
- **Style:** 3px stamps with a regla stroke, tiza-2 text, 6px 14px (occasion picker, panel status filters).
- **State:** selected fills gold with black text; hover strokes gold; keyboard focus draws the pale-gold outline on the label.

### Inputs / Fields
- **Style:** pen-ruled line. No box, no fill, regla-fuerte 1px bottom border, tiza text at 1.1rem, gold small-caps label above.
- **Focus:** underline turns pale gold and doubles with a 1px shadow line beneath. Caret is pale ember.
- **Error:** underline turns pale ember; message below in pale ember at 0.95rem, in plain sentences that say what to do.

### Navigation
- Fixed band, wordmark in Bodoni at 1.6rem left, five Spectral links (tiza-2, hover pale gold) from lg, the outline "Reservar" stamp right. Under lg a line-icon menu opens a ruled list of Bodoni 1.5rem links. Transparent over cloth, hoja 95% with a blur and hairline once scrolled.

### Cover Plate
A top-down round plate masked to a circle (soft drop shadow, no border) inside a 1px gold ring set 5% outside it. The ring draws once on load (1.8s, ink ease); the plate turns one revolution every 240s. Both are off under reduced motion. Beside it, the wordmark column; beneath, a ruled four-cell hours row (small-caps day, lining-figure hours, regla dividers).

### Slot Line (signature)
The reservation row. Time in Bodoni lining figures, guest names in handwriting with their party size in small tiza-3 figures, free seats in pale gold with a small italic state ("anotarme", "completo", "ya pasó", "no entran 3"). Free lines are buttons: hover tints with 6% gold and nudges the arrow; the open line turns its time and state pale ember on a 9% ember tint and expands in place (500ms, ink ease) into the ruled form. Lines that cannot take the party are plain text in tiza-3.

### Seat Numeral
Fixed-position numerals that change by cross-fade: the old digit blurs out upward, the new one blurs in from below (380ms, ink ease). Used for free seats and party size.

### Written Name and Stamp
A newly booked name is drawn on left to right with a clip reveal (1.4s, after 350ms). The confirmation stamp lands 1.6s later: 2px gold frame, small-caps "Reserva", code in lining figures, rotated -4 degrees, settling from 1.35x scale and blur.

### Ledger Entry (carta / barra)
Dish name in Bodoni, optional italic gold note, italic detail beneath, a regla hairline under each entry. No prices (client decision): the carta shows what each dish is, not what it costs. Course heads are italic pale-gold titles on the double rule.

## Do's and Don'ts

### Do:
- **Do** frame every page in tela and set content on hoja; open spreads get the gutter shadow and page-edge offsets from 768px up.
- **Do** separate rows with regla hairlines and head columns with a 3px double regla-fuerte rule.
- **Do** set every time, count, price, phone and code with lining tabular figures (`.cifras`).
- **Do** paste photographs with four corners, the soft lift shadow and a tilt between -2.5 and 2.5 degrees, captioned in pencil when a caption is needed.
- **Do** keep controls at 3px corners and reserve circles for icon-only buttons.
- **Do** use the ink ease (cubic-bezier(0.16, 1, 0.3, 1)) for state changes, and show the finished state directly under reduced motion.

### Don't:
- **Don't** use brasa for anything that is not active, today, full, an error or destructive.
- **Don't** put content in floating cards, rounded image tiles or boxed inputs; the book has rules, not containers.
- **Don't** set headings, labels or buttons in the handwriting face (the closing "anotate en el libro" invitation is the one written link).
- **Don't** set data figures in Bodoni's default numerals or in old-style figures.
- **Don't** run photographs full-bleed or lay text over them.
- **Don't** add grey borders or neutral shadows to rows, fields or sections.
- **Don't** let anything bounce or overshoot.

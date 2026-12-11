# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 + React 19 + Tailwind 4 + Motion, same as Cabana and Constructora (user's standing choice for PaginasPrueba).

## Users

- **Primary reader of this sample:** Renzo, who builds these pages as a portfolio of demo sites to show to prospective clients (restaurant owners).
- **End visitors (simulated):** adults in Rosario planning a dinner out (date night, celebration, friends, work dinner), usually on the phone, often from a link in Instagram or a chat. They want to know what the place is like, what they will eat and drink, and to book a table without calling.
- **Restaurant staff (simulated):** the host who checks the night's reservations and marks guests as seated, no-show or cancelled.

## Product Purpose

A website for a fictional premium restaurant that makes dinner there desirable and turns the visit into a confirmed reservation. It doubles as a showcase that a restaurant site can carry a real reservation flow and a staff panel, not just a "book" button.

## Positioning

Ascua (fictional): a fire-cooking restaurant and author's bar in Rosario. Everything leaves through the embers: wood-fired grill, clay oven and coals; a short menu that changes with the season and a cocktail bar with its own list. The tone follows La Josefa (Rosario), whose motto is "No es para entender, es para sentir": dark, intimate, sensory.

## Operating Context

- Visitors browse on mobile at night or the day before, compare with other places on Instagram, and decide fast: mood, menu, price level, availability.
- Reservation flow: party size, date, time slot, then name and contact, then a confirmation with a code. Availability per slot is simulated.
- Staff panel at `/panel`: the night's list by time slot, guest count, status changes. Data lives in the browser (localStorage); there is no server.

## Capabilities and Constraints

- Fictional restaurant; name, menu, prices, hours and address are authored for the demo and must read as plausible, never as a real business.
- Do not use La Josefa's name, logo, address or photos. It is a mood reference only.
- Reservations are a front-end demo: no real emails, SMS or payments. The page must say so discreetly where a visitor could think a booking is real (panel and confirmation).
- Photography: free-license stock (Unsplash), chosen for the dark, warm mood.
- Undecided: exact party-size limit for online booking (default 1–8, larger groups by contact), deposit policy (none in demo).

## Brand Commitments

- Name: Ascua. Tagline direction from the user's reference: sensory, intimate.
- Visual references provided by the user (binding mood): (1) a dark bottle-green page with plated dishes shot from above on green ground and a script accent; (2) "Bridge", a black cocktail-bar site with full-bleed drink photography, an inline booking bar (people · date · time · book), open hours and "this week's specials" list; (3) "F&B Restaurant", black and warm gold, serif display, a row of working hours per weekday, booking rules ("limited to 2 hours", "no parties over 6"), round dish photo with a gold ring.
- Instagram reference: @lajosefabar (Rosario), highlights "Platos", "Fuegos", "Texturas", "Estética", candles and bottles in posts.
- Voice: Rioplatense Spanish (vos), short, sensory, confident; no luxury clichés.

## Evidence on Hand

- No real photos, reviews, press or awards. Do not invent testimonials, ratings, press quotes or prizes.
- Menu items and prices are authored demo content (ARS), labeled as sample where it matters.

## Product Principles

1. Booking is always one tap away and finishes in under a minute.
2. Show the fire and the food; let photography and sensory copy carry the mood.
3. State the house rules up front (time limit per table, large groups) so bookings arrive right.
4. The staff side is as considered as the guest side.
5. Nothing claims to be real that isn't.

## Accessibility & Inclusion

Dark UI must keep text at WCAG AA contrast; the booking flow works by keyboard and screen reader; motion respects `prefers-reduced-motion`.

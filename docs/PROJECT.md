# Ubuntu Stays — Project Brief

## Vision

Ubuntu Stays is a hotel and accommodation platform for handpicked lodges, villas and city hideaways across Africa. It should feel like a recommendation from a well-travelled friend: small, considered and honest — not an endless directory.

The name comes from the Nguni phrase _umuntu ngumuntu ngabantu_ — a person is a person through other people.

## Audience

- **Travellers** looking for characterful stays, direct relationships with hosts and fair prices.
- **Hosts** with small, design-led properties who want a thoughtful listing without high platform fees.

## Experience principles

1. **A place, not a listing.** Lead with atmosphere and story, then details.
2. **Fewer, better.** Keep the collection curated and the filters meaningful.
3. **Human at every step.** Prices, policies and contact routes should be clear.
4. **Calm interface.** Generous space, warm neutrals, editorial typography.

## Frontend scope (current phase)

- [x] Responsive editorial homepage with featured stays, amenities and guest stories
- [x] Collection page with destination, type, price and sort filters
- [x] Stay detail page with gallery, amenities, location, house rules and booking panel
- [x] Wishlist persisted in `localStorage`
- [x] About and contact pages
- [x] 404 handling and per-page document titles
- [x] Frontend-only booking request and contact form flows

## Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Editorial landing page and collection entry point |
| `/location` | Explore Musanze, nearby destinations, and arrival information |
| `/stays` | Browse and filter the collection |
| `/stays/:slug` | Stay details and booking request |
| `/wishlist` | Saved stays |
| `/about` | Brand story and values |
| `/contact` | Contact form, details and FAQs |

## Design language

- **Typography:** Inter for interface text, with Playfair Display for editorial headings and italic accents.
- **Palette**
  - Cream `#f9f5f3`
  - Sand `#efe9e2`
  - Forest `#22231b`
  - Pine `#2f2f24`
  - Clay `#724d31`
  - Sage `#87826e`
  - Gold `#c5a059`
- **Layout:** an atmospheric full-bleed hero with an overlapping booking search, destination and stay cards, experience features, booking benefits, guest stories and editorial links.
- **Motifs:** mixed sans/serif headlines, thin grid rules, rounded clay booking actions and generous white space.
- **Interaction:** responsive navigation, date and guest search, soft scroll reveals, image zoom on hover and the existing wishlist and booking flows.
- The landing page visual direction is inspired by the Luvora hotel booking concept on Behance, adapted with Ubuntu Residence branding, copy, routes and photography.

## Prototype notes

- Stay and destination data live in `frontend/src/data/stays.js` and will move to the API.
- Booking and contact forms stop before any network request. No payment or email is sent.
- The wishlist is local to the browser.
- Imagery is loaded from Unsplash for the prototype and should be replaced by owned/property photography.
- The location panel is illustrative; a real map provider will be wired in later.

## Next steps

1. **Backend foundation** — API, database schema and authentication.
2. **Host onboarding** — property profiles, photo management, availability calendar.
3. **Bookings** — availability, requests, confirmation emails.
4. **Payments** — deposits and secure checkout.
5. **Admin dashboard** — moderation, payouts and support tooling.
6. **Replace mock content** — real stays, photography, copy and pricing.

## Conventions

- React function components and hooks; no class components.
- One component per file in `src/components`, page-level components in `src/pages`.
- Route-level pages own data fetching/filtering; shared visual pieces stay in components.
- Tailwind utility classes for layout; shared patterns live in `src/index.css` under `@layer components`.
- Colour and type tokens are defined once in `src/index.css` under `@theme`.
- Keep user-facing copy warm, specific and short.

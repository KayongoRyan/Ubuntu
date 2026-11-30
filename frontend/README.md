# Ubuntu Stays — Frontend

The React + Tailwind CSS app for Ubuntu Stays, a hotel and accommodation platform for handpicked stays across Africa.

## Stack

- **React 19** with Vite
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router** for page routing
- **Lucide React** for icons
- Local storage for the wishlist

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer, Layout, Logo
│   ├── BookingCard.jsx
│   ├── PageHeader.jsx
│   ├── Reveal.jsx
│   ├── SearchBar.jsx
│   ├── SectionHeading.jsx
│   └── StayCard.jsx
├── context/           # Wishlist state (localStorage)
├── data/              # Stays and destinations (temporary mock data)
├── lib/               # Formatting and amenity icon helpers
├── pages/             # Home, Stays, StayDetail, Wishlist, About, Contact, NotFound
├── App.jsx
├── index.css          # Tailwind theme and base styles
└── main.jsx
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Editorial hero, photo collage, featured stays, amenities, marquee, guest stories, image reel, hosts and destinations |
| `/stays` | Collection with destination, type, price and sort filters |
| `/stays/:slug` | Gallery, amenities, map, booking panel and related stays |
| `/wishlist` | Saved stays, persisted in `localStorage` |
| `/about` | Brand story, values and stats |
| `/contact` | Contact form, contact details and FAQs |

## Design system

- **Font:** Poppins for headings and body copy
- **Palette:** cream `#f9f5f3`, forest `#22231b`, pine `#2f2f24`, clay `#724d31` and sage `#87826e`
- **Layout language:** full-bleed sections, collage grids, uppercase editorial headings and staggered cards
- Tokens live in `src/index.css` under `@theme`
- The landing page follows the section rhythm and grid ideas from Hidden Pines, rebuilt around Ubuntu Stays content.

## Notes

- Stay data in `src/data/stays.js` is mock data and will be replaced by the backend API.
- Booking and contact forms are frontend-only for now; no payments or emails are sent.
- Imagery is loaded from Unsplash for the prototype.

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
| `/` | Hero search, featured stays, destinations, benefits, testimonials |
| `/stays` | Collection with destination, type, price and sort filters |
| `/stays/:slug` | Gallery, amenities, map, booking panel and related stays |
| `/wishlist` | Saved stays, persisted in `localStorage` |
| `/about` | Brand story, values and stats |
| `/contact` | Contact form, contact details and FAQs |

## Design system

- **Display font:** Fraunces
- **Body font:** Manrope
- **Palette:** cream, sand, forest green, clay and muted gold
- Tokens live in `src/index.css` under `@theme`

## Notes

- Stay data in `src/data/stays.js` is mock data and will be replaced by the backend API.
- Booking and contact forms are frontend-only for now; no payments or emails are sent.
- Imagery is loaded from Unsplash for the prototype.

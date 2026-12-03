# Ubuntu Residence — Frontend

The React app for the Ubuntu Residence guest website and frontend-only admin portal.

## Stack

- **React 19** with Vite
- **Tailwind CSS v4** via `@tailwindcss/vite`
- **React Router** for page routing
- **Lucide React** for icons
- Browser local storage for wishlist, admin demo session, and admin demo data

## Getting started

```bash
npm install
npm run dev
```

Vite prints the development URL (normally `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Structure

```text
src/
├── components/
│   ├── admin/         # Admin layout, shared UI, and route protection
│   ├── layout/        # Navbar, Footer, Layout, Logo
│   ├── BookingCard.jsx
│   ├── PageHeader.jsx
│   ├── Reveal.jsx
│   ├── SearchBar.jsx
│   ├── SectionHeading.jsx
│   └── StayCard.jsx
├── context/           # Wishlist and admin state
├── data/              # Stay, guest, booking, and other demo data
├── lib/               # Formatting and amenity icon helpers
├── pages/             # Guest and admin pages
├── App.jsx
├── index.css          # Tailwind theme and base styles
└── main.jsx
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Ubuntu Residence welcome page, features, photos, and booking search |
| `/location` | Explore Musanze, nearby destinations, and arrival information |
| `/stays` | Check availability and view the Musanze chalet |
| `/stays/:slug` | Stay details, gallery, amenities, map, and booking panel |
| `/experience` | Explore the guest experience |
| `/gallery` | Photo gallery with category filters and a full-screen viewer |
| `/wishlist` | Saved stays, persisted in `localStorage` |
| `/about` | Residence overview, amenities, and house rules |
| `/contact` | Contact form, contact details, and FAQs |
| `/admin/login` | Demo staff sign-in |
| `/admin` | Admin overview |
| `/admin/bookings` | Manage demo bookings |
| `/admin/stays` | Manage demo stay listings |
| `/admin/guests` | Browse guest records |
| `/admin/messages` | Review and reply to demo messages |
| `/admin/settings` | Update demo profile and preferences |

## Design system

- **Body:** Open Sans
- **Headings:** Merriweather
- **Buttons:** Nunito
- **Palette:** white `#ffffff`, charcoal `#1a1a1a`, body gray `#333333`, terracotta `#b75e45`, and teal `#52898a`, with light gray surfaces and borders
- Design tokens live in `src/index.css` under `@theme`; both the public site and admin portal use the shared fonts and palette.
- Public page layouts are responsive across mobile, tablet, and desktop breakpoints.

## Notes

- The public chalet details and photographs are based on Ubuntu Residence’s official website. Admin records remain demo data in `src/data/`; no backend API is connected.
- Admin sign-in and admin data are client-side demos persisted in `localStorage`. Replace them with server-side authentication and storage before production use.
- Contact and booking forms are frontend-only; they do not send emails or create real reservations.
- Official Ubuntu Residence photos and logo are stored in `public/images/ubuntu-residence`; maps use OpenStreetMap.

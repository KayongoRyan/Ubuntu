# Ubuntu Stays

A hotel & accommodation platform for handpicked stays across Africa. This repository is organised as a full-stack project, starting with the React + Tailwind CSS frontend.

> **Status:** Frontend foundation complete — backend next.

## Repository structure

```
Ubuntu/
├── frontend/          # React + Vite + Tailwind CSS app
├── docs/              # Product brief and design decisions
│   └── PROJECT.md
├── .editorconfig
├── .gitignore
└── README.md
```

The backend will live in `backend/` once the frontend experience is in place.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Frontend

Built with:

- React 19
- Vite
- Tailwind CSS v4
- React Router
- Lucide icons

Pages included:

- `/` — Editorial landing page with featured stays, amenities, guest stories and destinations
- `/stays` — Filterable collection of stays
- `/stays/:slug` — Stay details, gallery and booking panel
- `/wishlist` — Saved stays (persisted in localStorage)
- `/about` — Brand story and values
- `/contact` — Contact form and FAQs

See [`frontend/README.md`](frontend/README.md) for more details.

## Roadmap

- [x] Organise repository
- [x] Frontend foundation (React + Tailwind CSS)
- [x] Browse, filter and view stays
- [x] Save stays to a wishlist
- [ ] Backend API and database
- [ ] Host onboarding
- [ ] Authentication and bookings
- [ ] Payments
- [ ] Admin dashboard

## License

Private project. All rights reserved.

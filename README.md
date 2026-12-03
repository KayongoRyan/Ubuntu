# Ubuntu Residence

A responsive guest-facing website and demo admin portal for Ubuntu Residence. The frontend is built with React, Vite, and Tailwind CSS; backend services are not connected yet.

## Repository structure

```text
Ubuntu/
├── frontend/          # React + Vite + Tailwind CSS app
├── docs/              # Product brief and design decisions
│   └── PROJECT.md
├── .editorconfig
├── .gitignore
└── README.md
```

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local URL when the development server starts (normally `http://localhost:5173`).

## Frontend

The app uses React 19, Vite, Tailwind CSS v4, React Router, and Lucide icons.

Guest-facing routes include the landing page, location, stays, stay details, experience, gallery, wishlist, about, and contact pages. The admin portal provides an overview, booking, stay, guest, message, and settings screens under `/admin`.

The admin portal is a frontend demo: authentication and data are stored in the browser, and are not suitable for production use. Guest and admin data are currently local/mock data rather than a backend API.

See [`frontend/README.md`](frontend/README.md) for routes, design tokens, and development details.

## Roadmap

- [x] Guest-facing website and stay browsing
- [x] Responsive gallery, experience, wishlist, and contact pages
- [x] Admin dashboard prototype
- [ ] Backend API and database
- [ ] Production authentication and authorization
- [ ] Booking, payment, and host onboarding services

## License

Private project. All rights reserved.

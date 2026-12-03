import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  { label: "Home", to: "/" },
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Experience", to: "/experience" },
  { label: "Location", to: "/location" },
  { label: "Book Now", to: "/stays" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white text-pine">
      <div className="container-page grid gap-10 py-10 sm:grid-cols-2 sm:py-12 lg:grid-cols-[1fr_1fr_1.2fr] lg:gap-16">
        <div>
          <Logo tone="dark" className="h-16 w-16" />
          <p className="mt-4 flex items-center gap-2 text-sm text-pine/75">
            <MapPin size={15} className="text-brand" />
            Musanze, Rwanda.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-forest">
            Explore
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
            {links.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="text-sm text-pine/75 transition hover:text-brand"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-forest">
            Contact
          </h2>
          <a
            href="tel:+250783833360"
            className="mt-4 block text-sm text-pine/75 transition hover:text-brand"
          >
            250783833360
          </a>
          <a
            href="mailto:ubunturesidenceltd@gmail.com"
            className="mt-2 block break-all text-sm text-pine/75 transition hover:text-brand"
          >
            ubunturesidenceltd@gmail.com
          </a>
          <div className="mt-4 flex flex-wrap gap-5">
            {[
              {
                label: "Instagram",
                href: "https://www.instagram.com/ubunturesidencerwanda",
              },
              { label: "Pinterest", href: "https://pin.it/6D4uTtIE6" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand transition hover:text-clay-dark"
              >
                {label} <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-5 text-[11px] text-pine/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ubuntu Residence Rwanda All rights reserved</p>
          <Link
            to="/admin/login"
            className="w-fit transition hover:text-brand"
          >
            Staff login
          </Link>
        </div>
      </div>
    </footer>
  );
}

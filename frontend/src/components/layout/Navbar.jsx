import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";

const links = [
  { label: "Home", to: "/" },
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Experience", to: "/experience" },
  { label: "Location", to: "/location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const transparentHome = isHome && !scrolled;
  const navTone = transparentHome ? "text-white" : "text-forest";

  return (
    <header
      className={`sticky top-0 z-50 h-[76px] transition-colors duration-300 ${
        isHome ? "-mb-[76px]" : ""
      } ${
        transparentHome ? "bg-transparent" : "bg-cream shadow-sm"
      } ${navTone}`}
    >
      <div className="container-page flex h-full items-center justify-between border-b border-current/20">
        <Logo
          tone={transparentHome ? "light" : "dark"}
          className="h-14 w-14"
        />

        <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="reference-nav-link text-current after:bg-clay"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/stays"
            className="reference-book-btn"
          >
            Book Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid h-10 w-10 place-items-center rounded-full border border-current/40 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full border-b border-pine/10 bg-cream px-5 py-4 text-forest shadow-lg sm:px-8 lg:hidden"
        >
          <ul className="mx-auto flex max-w-[1400px] flex-col">
            {links.map((link) => (
              <li key={link.label} className="border-b border-pine/10 last:border-b-0">
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-display text-xl"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

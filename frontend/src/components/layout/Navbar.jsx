import { useEffect, useState } from "react";
import {
  ArrowRight,
  Heart,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext.jsx";
import Logo from "./Logo.jsx";

const links = [
  { label: "Stays", to: "/stays" },
  { label: "Destinations", to: "/#destinations", hash: true },
  { label: "Our story", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useWishlist();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <div className="bg-forest text-cream/75">
        <div className="container-page flex h-9 items-center justify-center gap-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px]">
          <Sparkles size={12} className="hidden text-gold sm:block" />
          <span>Book direct — our best rate, always</span>
          <span className="hidden text-cream/30 sm:inline">·</span>
          <span className="hidden sm:inline">Free cancellation on most stays</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/95 backdrop-blur-md">
        <div className="container-page flex h-[76px] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {links.map((link) =>
              link.hash ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm font-medium text-forest/65 transition hover:text-forest"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition hover:text-forest ${
                      isActive ? "text-forest" : "text-forest/65"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <Link
              to="/wishlist"
              aria-label={`Wishlist${count ? `, ${count} saved` : ""}`}
              className="relative grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-sand"
            >
              <Heart size={19} />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-clay px-1 text-[10px] font-bold leading-none text-cream">
                  {count}
                </span>
              )}
            </Link>
            <Link
              to="/stays"
              className="btn btn-primary hidden h-10 px-5 py-0 sm:inline-flex"
            >
              Book a stay
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-sand lg:hidden"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-cream lg:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center rounded-full text-forest transition hover:bg-sand"
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-center px-5 sm:px-8">
            {links.map((link, index) => (
              <Link
                key={link.label}
                to={link.to}
                className="group flex items-baseline gap-4 border-b border-line/70 py-4"
              >
                <span className="text-[10px] font-bold tracking-[0.18em] text-clay">
                  0{index + 1}
                </span>
                <span className="font-display text-[2rem] leading-tight text-forest transition group-hover:text-clay">
                  {link.label}
                </span>
              </Link>
            ))}
            <Link
              to="/wishlist"
              className="group flex items-baseline gap-4 border-b border-line/70 py-4"
            >
              <span className="text-[10px] font-bold tracking-[0.18em] text-clay">05</span>
              <span className="font-display text-[2rem] leading-tight text-forest transition group-hover:text-clay">
                Wishlist{count > 0 ? ` (${count})` : ""}
              </span>
            </Link>
          </nav>

          <div className="shrink-0 px-5 pb-8 sm:px-8">
            <Link to="/stays" className="btn btn-primary w-full">
              Find your stay <ArrowRight size={16} />
            </Link>
            <p className="mt-4 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-forest/40">
              Nairobi · Cape Town · Zanzibar
            </p>
          </div>
        </div>
      )}
    </>
  );
}

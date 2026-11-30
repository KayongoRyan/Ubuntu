import { useEffect, useState } from "react";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const { count } = useWishlist();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const headerClasses = [
    "sticky top-0 z-40 w-full text-cream transition-colors duration-300",
    isHome ? "-mb-[90px]" : "bg-forest",
    scrolled ? "bg-forest/95 backdrop-blur-md" : isHome ? "bg-transparent" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClasses}>
        <div className="mx-auto flex h-[90px] w-full max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-[58px]">
          <Logo tone="light" />

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 lg:flex xl:gap-10"
          >
            {links.map((link) =>
              link.hash ? (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-[11px] font-medium uppercase tracking-[0.16em] text-cream/80 transition hover:text-cream"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-[11px] font-medium uppercase tracking-[0.16em] transition hover:text-cream ${
                      isActive ? "text-cream" : "text-cream/80"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              to="/wishlist"
              aria-label={`Wishlist${count ? `, ${count} saved` : ""}`}
              className="relative grid h-10 w-10 place-items-center text-cream/85 transition hover:text-cream"
            >
              <Heart size={18} />
              {count > 0 && (
                <span className="absolute -right-0.5 top-0 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-clay px-1 text-[9px] font-semibold leading-none text-cream">
                  {count}
                </span>
              )}
            </Link>
            <Link
              to="/stays"
              className="hidden border border-cream/75 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-cream transition hover:bg-cream hover:text-forest sm:inline-flex"
            >
              Book now
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center text-cream lg:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex flex-col bg-forest text-cream lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="flex h-[90px] shrink-0 items-center justify-between border-b border-cream/15 px-5 sm:px-8">
            <Logo tone="light" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 place-items-center text-cream"
            >
              <X size={24} />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-center px-5 sm:px-8"
          >
            {links.map((link, index) => (
              <Link
                key={link.label}
                to={link.to}
                className="group flex items-baseline gap-4 border-b border-cream/15 py-4"
              >
                <span className="text-[10px] font-medium tracking-[0.18em] text-moss">
                  0{index + 1}
                </span>
                <span className="text-[2rem] font-light uppercase tracking-tight transition group-hover:text-moss">
                  {link.label}
                </span>
              </Link>
            ))}
            <Link
              to="/wishlist"
              className="group flex items-baseline gap-4 border-b border-cream/15 py-4"
            >
              <span className="text-[10px] font-medium tracking-[0.18em] text-moss">
                05
              </span>
              <span className="text-[2rem] font-light uppercase tracking-tight transition group-hover:text-moss">
                Wishlist{count > 0 ? ` (${count})` : ""}
              </span>
            </Link>
          </nav>

          <div className="shrink-0 px-5 pb-8 sm:px-8">
            <Link to="/stays" className="btn btn-primary w-full">
              Find your stay <ArrowRight size={16} />
            </Link>
            <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-cream/40">
              Nairobi · Cape Town · Zanzibar
            </p>
          </div>
        </div>
      )}
    </>
  );
}

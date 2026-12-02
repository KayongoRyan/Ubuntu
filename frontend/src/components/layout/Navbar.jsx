import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/#destinations", hash: "#destinations" },
  { label: "Experience", to: "/experience" },
  { label: "Location", to: "/#map", hash: "#map" },
];

function isLinkActive(link, location) {
  const basePath = link.to.split("#")[0] || "/";

  if (link.hash) {
    return location.pathname === basePath && location.hash === link.hash;
  }

  if (link.end) {
    return location.pathname === basePath;
  }

  return (
    location.pathname === basePath ||
    location.pathname.startsWith(`${basePath === "/" ? "/" : `${basePath}/`}`)
  );
}

function NavItems({ links, location, onNavigate }) {
  return links.map((link) => {
    const active = isLinkActive(link, location);

    return (
      <li key={link.label}>
        <Link
          to={link.to}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={`haven-menu-link${active ? " active" : ""}`}
        >
          {link.label}
        </Link>
      </li>
    );
  });
}

function BrandLogo() {
  return (
    <Link to="/" aria-label="Ubuntu Residence home" className="block">
      <img
        src="/ubuntu-residence-logo.png"
        alt="Ubuntu Residence Rwanda"
        className="h-[88px] w-[88px] object-contain"
        style={{ filter: "brightness(0) drop-shadow(0 0 2px rgba(255,255,255,0.95))" }}
      />
    </Link>
  );
}

function BookNow({ className = "" }) {
  return (
    <Link to="/stays" className={`reference-book-btn ${className}`}>
      Book Now
    </Link>
  );
}

function MenuButton({ open, onClick, scrolled, className = "" }) {
  const surface = scrolled
    ? "bg-[#f6f6f6] hover:bg-[#ededed]"
    : "bg-transparent hover:opacity-70";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="site-menu"
      className={`flex items-center justify-between font-sans text-[14px] text-[#252320] transition-[background-color,opacity] duration-200 ${surface} ${className}`}
    >
      <span className="pl-3 md:pl-5">Menu</span>
      <span className="mr-3 flex w-[18px] flex-col gap-[6px] md:mr-5 md:w-[60px] md:gap-[7px]" aria-hidden="true">
        <span className="block h-px w-full bg-current" />
        <span className="block h-px w-full bg-current" />
      </span>
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const toggle = () => setOpen((current) => !current);

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex h-[104px] items-center justify-between px-6">
        <div className="pointer-events-auto">
          <BrandLogo />
        </div>
        <div className="pointer-events-auto hidden md:block">
          <BookNow />
        </div>
      </div>

      <header className="fixed inset-x-0 top-0 z-40 w-full bg-transparent text-[#252320]">
        <div className="relative flex h-[104px] w-full items-center justify-center px-6">
          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <MenuButton open={open} onClick={toggle} scrolled={scrolled} className="h-[64px] w-[420px]" />
          </div>

          <div className="ml-auto md:hidden">
            <MenuButton open={open} onClick={toggle} scrolled={scrolled} className="h-[64px] w-[92px]" />
          </div>
        </div>

        <div
          id="site-menu"
          aria-label="Site menu"
          aria-hidden={!open}
          className={`absolute right-6 top-[104px] z-[60] w-[calc(100vw-48px)] max-w-[420px] bg-[#f6f6f6] text-[#252320] shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-[opacity,transform] duration-300 ease-out md:left-1/2 md:right-auto md:-translate-x-1/2 ${
            open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <nav aria-label="Menu navigation" className="px-6 pb-6 pt-2">
            <ul className="flex flex-col">
              <NavItems links={links} location={location} onNavigate={() => setOpen(false)} />
            </ul>
          </nav>

          <div className="px-6 pb-8">
            <BookNow className="!px-8 !py-2.5 !text-[14px]" />
          </div>
        </div>
      </header>

      <div className="h-[104px]" aria-hidden="true" />
    </>
  );
}

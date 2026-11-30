import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/#destinations", hash: "#destinations" },
  { label: "Experience", to: "/stays" },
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

function NavItems({ links, location, variant = "nav", onNavigate }) {
  const className =
    variant === "menu"
      ? "haven-menu-link"
      : variant === "mobile"
        ? "reference-mobile-link"
        : "reference-nav-link";

  return links.map((link) => {
    const active = isLinkActive(link, location);

    return (
      <li key={link.label}>
        <Link
          to={link.to}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={`${className}${active ? " active" : ""}`}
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

function MenuButton({ open, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className={`flex items-center justify-between font-sans text-[14px] transition-colors duration-200 ${
        open ? "bg-[#0c388d] text-white" : "bg-[#f6f6f6] text-[#252320]"
      } ${className}`}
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

  const toggle = () => setOpen((current) => !current);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#2e2e2e] text-white">
        <div className="relative flex h-[104px] w-full items-center justify-between px-6">
          <BrandLogo />

          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <MenuButton open={open} onClick={toggle} className="h-[64px] w-[420px]" />
          </div>

          <div className="ml-auto flex items-center gap-4">
            <div className="hidden md:block">
              <BookNow />
            </div>
            <MenuButton open={open} onClick={toggle} className="h-[64px] w-[92px] md:hidden" />
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-[104px] z-[60] overflow-y-auto bg-[#0c388d] text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav aria-label="Menu navigation" className="mx-auto w-full max-w-[420px] px-6 pt-2">
            <ul className="flex flex-col">
              <NavItems links={links} location={location} variant="menu" onNavigate={() => setOpen(false)} />
            </ul>
          </nav>

          <div className="mx-auto w-full max-w-[420px] px-6 pb-12 pt-8">
            <BookNow className="!bg-white !px-8 !py-2.5 !text-[14px] !text-[#0c388d]" />
          </div>
        </div>
      )}
    </>
  );
}

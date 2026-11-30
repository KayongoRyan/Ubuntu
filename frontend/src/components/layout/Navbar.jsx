import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const leftLinks = [
  { label: "Home", to: "/", end: true },
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/#destinations", hash: "#destinations" },
];

const rightLinks = [
  { label: "Experiences", to: "/stays" },
  { label: "Location", to: "/#map", hash: "#map" },
];

const allLinks = [...leftLinks, ...rightLinks];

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

function NavItems({ links, location, mobile, onNavigate }) {
  return links.map((link) => {
    const active = isLinkActive(link, location);
    const className = mobile ? "reference-mobile-link" : "reference-nav-link";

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

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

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
      <header
        className={`z-40 w-full text-white transition-colors duration-300 ${
          isHome ? "absolute top-0 bg-transparent" : "sticky top-0 bg-[#2e2e2e]"
        }`}
      >
        <div className="relative flex h-[104px] w-full items-center px-6">
          <nav
            aria-label="Main navigation"
            className="hidden w-full items-center justify-between md:flex"
          >
            <ul className="flex items-center gap-6">
              <NavItems links={leftLinks} location={location} />
            </ul>
            <ul className="flex items-center gap-6">
              <NavItems links={rightLinks} location={location} />
              <li>
                <BookNow />
              </li>
            </ul>
          </nav>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <BrandLogo />
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="ml-auto grid h-10 w-10 place-items-center text-[#b75e45] md:hidden"
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-[104px] z-[60] flex flex-col bg-white text-[#b75e45] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav aria-label="Mobile navigation" className="flex flex-1 items-center justify-center px-8">
            <ul className="flex flex-col gap-7 text-center">
              <NavItems links={allLinks} location={location} mobile onNavigate={() => setOpen(false)} />
            </ul>
          </nav>

          <div className="flex flex-col items-center pb-8">
            <BookNow className="!px-8 !py-2.5 !text-[14px]" />
          </div>
        </div>
      )}
    </>
  );
}

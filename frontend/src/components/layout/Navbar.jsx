import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "Overview", to: "/about" },
  { label: "Availability", to: "/stays" },
  { label: "Gallery", to: "/#destinations", hash: "#destinations" },
  { label: "Rates", to: "/contact#rates", hash: "#rates" },
  { label: "Map", to: "/#map", hash: "#map" },
  { label: "Contact", to: "/contact" },
  { label: "Reviews", to: "/#reviews", hash: "#reviews" },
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

function NavItems({ location, mobile, onNavigate }) {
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

function LanguageCurrency({ mobile = false }) {
  return (
    <div
      className={`flex items-center ${
        mobile ? "gap-6 text-[#b75e45]" : "gap-1 text-white"
      }`}
    >
      <button
        type="button"
        aria-label="Change Language"
        className="font-sans text-[16px] leading-5 transition hover:underline"
      >
        {mobile ? "English" : "EN"}
      </button>
      <button
        type="button"
        aria-label="Change Currency"
        className="font-sans text-[16px] leading-5 transition hover:underline"
      >
        EUR
      </button>
    </div>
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
        <div className="flex h-[117px] w-full items-center justify-between px-8 pt-2">
          <Link to="/" aria-label="Ubuntu Residence home" className="shrink-0">
            <img
              src="/ubuntu-residence-logo.png"
              alt="Ubuntu Residence Rwanda"
              className="h-[109px] w-[109px] object-contain"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden xl:block">
            <ul className="flex items-baseline gap-8">
              <NavItems location={location} />
              <li>
                <LanguageCurrency />
              </li>
              <li>
                <BookNow />
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center text-[#b75e45] xl:hidden"
          >
            {open ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-x-0 bottom-0 top-[113px] z-[60] flex flex-col bg-white text-[#b75e45] xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <nav aria-label="Mobile navigation" className="flex flex-1 items-center justify-center px-8">
            <ul className="flex flex-col gap-[31px] text-center">
              <NavItems location={location} mobile onNavigate={() => setOpen(false)} />
            </ul>
          </nav>

          <div className="flex flex-col items-center gap-4 pb-10">
            <LanguageCurrency mobile />
            <BookNow className="!px-9 !py-2.5 !text-[14px]" />
          </div>
        </div>
      )}
    </>
  );
}

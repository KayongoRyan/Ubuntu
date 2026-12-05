import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const navigation = [
  { label: "The Residence", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Experience", to: "/experience" },
  { label: "Location", to: "/location" },
  { label: "Book Now", to: "/stays" },
];

const social = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/ubunturesidencerwanda",
  },
  { label: "Pinterest", href: "https://pin.it/6D4uTtIE6" },
];

const contact = [
  { label: "Email us", href: "mailto:ubunturesidenceltd@gmail.com" },
  { label: "Call us", href: "tel:+250783833360" },
];

const linkClass =
  "group inline-flex w-fit items-center gap-[0.3em] font-sans text-[16px] font-semibold leading-[1.1] tracking-[-0.035em] text-forest transition-colors duration-300 hover:text-clay sm:text-[24px] lg:text-[32px]";

function FooterColumn({ label, children }) {
  return (
    <div className="flex flex-col gap-6 sm:gap-8 lg:gap-12">
      <p className="font-mono text-[10px] uppercase tracking-[-0.02em] text-pine/60 sm:text-[11px] lg:text-xs">
        {label}
      </p>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      strokeWidth={2}
      className="h-[0.45em] w-[0.45em] shrink-0 transition-transform duration-300 group-hover:-translate-y-[0.08em] group-hover:translate-x-[0.08em]"
    />
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream text-pine">
      <div className="container-page flex flex-col gap-16 py-12 lg:gap-[120px] lg:py-10">
        <div className="grid grid-cols-3 gap-x-3 gap-y-10 sm:gap-x-4">
          <nav aria-label="Footer navigation">
            <FooterColumn label="Navigation">
              {navigation.map(({ label, to }) => (
                <Link key={label} to={to} className={linkClass}>
                  {label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() =>
                  window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
                }
                className={`${linkClass} text-left`}
              >
                Back to top
                <ArrowUp
                  aria-hidden="true"
                  strokeWidth={2}
                  className="h-[0.45em] w-[0.45em] shrink-0 transition-transform duration-300 group-hover:-translate-y-[0.08em]"
                />
              </button>
            </FooterColumn>
          </nav>

          <FooterColumn label="Social">
            {social.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {label}
                <ArrowIcon />
              </a>
            ))}
          </FooterColumn>

          <FooterColumn label="Contact">
            {contact.map(({ label, href }) => (
              <a key={label} href={href} className={linkClass}>
                {label}
                <ArrowIcon />
              </a>
            ))}
          </FooterColumn>
        </div>

        <div>
          <div className="grid grid-cols-1 gap-2 font-mono text-[10px] uppercase tracking-[0.06em] text-pine/55 sm:grid-cols-3 sm:gap-4 sm:text-[11px] lg:text-xs">
            <p>©2026 Ubuntu Residence</p>
            <p className="sm:text-center">Musanze, Rwanda</p>
            <Link
              to="/admin/login"
              className="w-fit transition-colors duration-300 hover:text-clay sm:ml-auto"
            >
              Staff login
            </Link>
          </div>

          <div className="mt-4 mb-10 h-px bg-line" />

          <div className="relative">
            <div className="absolute bottom-0 left-0 z-10 hidden lg:block">
              <Logo />
            </div>
            <Link
              to="/"
              aria-label="Ubuntu Residence home"
              className="group flex w-full items-end justify-between gap-4 overflow-hidden lg:pl-[84px]"
            >
              <span
                aria-hidden="true"
                className="font-display text-[clamp(1.5rem,10.5vw,9.5rem)] leading-[0.8] tracking-[-0.04em] text-forest transition-colors duration-300 group-hover:text-clay"
              >
                Ubuntu
              </span>
              <span
                aria-hidden="true"
                className="font-display text-[clamp(1.5rem,10.5vw,9.5rem)] italic leading-[0.8] tracking-[-0.04em] text-forest transition-colors duration-300 group-hover:text-clay"
              >
                Residence
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

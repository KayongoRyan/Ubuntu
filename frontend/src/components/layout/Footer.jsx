import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const explore = [
  { label: "Availability", to: "/stays" },
  { label: "Overview", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
];

const destinationLinks = [
  { label: "Mountain", to: "/stays" },
  { label: "River", to: "/stays" },
  { label: "Village", to: "/stays" },
  { label: "Musanze, Rwanda.", to: "/stays" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="bg-forest text-cream">
      <div className="h-2 bg-brand" aria-hidden="true" />
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-[58px]">
        <div className="grid gap-x-8 gap-y-10 border-b border-cream/15 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10 lg:py-16">
          <div className="sm:col-span-2 lg:col-span-2">
            <Logo tone="light" className="h-[72px] w-[72px]" />
            <p className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-cream/65">
              <MapPin size={13} className="text-gold" />
              Musanze, Rwanda
            </p>
            <p className="mt-2 text-[10px] text-cream/55">
              @ubunturesidencerwanda
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {explore.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block text-[11px] text-cream/75 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              Discover
            </h2>
            <ul className="mt-4 space-y-2.5">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="inline-block text-[11px] text-cream/75 transition hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              Connect
            </h2>
            <a
              href="mailto:ubunturesidenceltd@gmail.com"
              className="mt-4 inline-block text-[11px] text-cream/75 transition hover:text-gold"
            >
              ubunturesidenceltd@gmail.com
            </a>
            <div className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
              {[
                { label: "Instagram", href: "https://instagram.com/ubunturesidencerwanda" },
                { label: "Pinterest", href: "https://pin.it/6D4uTtIE6" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-cream/60 transition hover:text-gold"
                >
                  {label} <ArrowUpRight size={10} />
                </a>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="font-display text-[20px] leading-tight sm:text-[22px]">
              Join our story
            </h2>
            <p className="mt-2 text-[11px] leading-5 text-cream/65">
              A thoughtful note from Musanze, now and then.
            </p>

            {subscribed ? (
              <p className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold">
                <Check size={14} /> You&apos;re on the list. Karibu.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex h-11 max-w-[430px] items-center rounded-full border border-cream/35 bg-white/10 p-1 transition focus-within:border-gold"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-3 text-[11px] text-cream placeholder:text-cream/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white transition hover:bg-clay-dark"
                >
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-8 py-8 sm:flex-row sm:items-end lg:py-10">
          <div className="space-y-3 text-[8px] font-medium uppercase tracking-[0.12em] text-cream/55">
            <p>© 2026 Ubuntu Residence Rwanda. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>Musanze, Rwanda</span>
              <span aria-hidden="true">·</span>
              <Link
                to="/admin/login"
                className="transition hover:text-gold"
              >
                Staff login
              </Link>
              <span aria-hidden="true">·</span>
              <span>Powered by Lodgify</span>
            </div>
          </div>

          <Link
            to="/"
            aria-label="Ubuntu Residence home"
            className="font-display font-bold uppercase leading-[0.78] tracking-[-0.075em] text-cream transition hover:text-gold"
          >
            <span className="block text-[clamp(3.1rem,8vw,7.5rem)]">
              Ubuntu
            </span>
            <span className="mt-2 block text-[clamp(2.85rem,7.3vw,6.8rem)]">
              Residence
            </span>
          </Link>
        </div>
      </div>
      <div className="h-2 bg-brand" aria-hidden="true" />
    </footer>
  );
}

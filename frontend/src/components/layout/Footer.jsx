import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const explore = [
  { label: "All stays", to: "/stays" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Our story", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const destinationLinks = [
  { label: "Maasai Mara", to: "/stays?destination=Maasai%20Mara" },
  { label: "Zanzibar", to: "/stays?destination=Zanzibar" },
  { label: "Cape Town", to: "/stays?destination=Cape%20Town" },
  { label: "Lamu", to: "/stays?destination=Lamu" },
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
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1.2fr] lg:gap-10">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
              Handpicked lodges, villas and city hideaways across Africa.
              Booked direct with the people who know them best.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-xs font-medium text-cream/50 transition hover:text-cream"
                >
                  {label}
                  <ArrowUpRight
                    size={12}
                    className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {explore.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              Destinations
            </h3>
            <ul className="mt-5 space-y-3">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-2xl leading-tight text-cream">
              The Ubuntu list
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/55">
              New stays, quiet corners and the occasional good story. Once a
              month, never more.
            </p>
            {subscribed ? (
              <p className="mt-5 rounded-xl border border-gold/30 bg-cream/5 px-4 py-3 text-sm text-gold">
                You're on the list. Karibu.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-5">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 p-1 focus-within:border-cream/40">
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-cream placeholder:text-cream/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-clay text-cream transition hover:bg-clay-dark"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </form>
            )}
            <p className="mt-4 text-[11px] text-cream/35">
              No noise. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-7 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ubuntu Stays. All rights reserved.</p>
          <p>Handpicked stays, honest hospitality.</p>
        </div>
      </div>
    </footer>
  );
}

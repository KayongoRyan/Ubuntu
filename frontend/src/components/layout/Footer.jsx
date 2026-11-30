import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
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
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-8 pt-14 sm:px-8 lg:px-[58px] lg:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_0.7fr_0.8fr] lg:gap-16">
          <div>
            <Logo tone="light" />
            <h2 className="mt-9 text-[clamp(1.4rem,2vw,1.75rem)] font-light uppercase tracking-[-0.01em]">
              Join our mailing list
            </h2>
            <p className="mt-3 max-w-[430px] text-[11px] leading-[1.9] text-cream/60">
              Be the first to hear about new stays, quiet corners and the
              occasional good story.
            </p>

            {subscribed ? (
              <p className="mt-7 inline-flex items-center gap-2 border-b border-cream/40 pb-2 text-[11px] font-medium uppercase tracking-[0.16em]">
                <Check size={14} /> You&apos;re on the list. Karibu.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-7 flex max-w-[420px] items-center gap-4">
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email address"
                  className="min-w-0 flex-1 border-b border-cream/35 bg-transparent pb-3 text-[12px] text-cream placeholder:text-cream/35 focus:border-cream focus:outline-none"
                />
                <button
                  type="submit"
                  className="border-b border-cream/70 pb-3 text-[11px] font-medium uppercase tracking-[0.16em] text-cream transition hover:border-cream"
                >
                  Sign up
                </button>
              </form>
            )}
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss">
              Explore
            </h3>
            <ul className="mt-6 space-y-3">
              {explore.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[12px] uppercase tracking-[0.06em] text-cream/70 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-moss">
              Destinations
            </h3>
            <ul className="mt-6 space-y-3">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[12px] uppercase tracking-[0.06em] text-cream/70 transition hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-4">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-cream/50 transition hover:text-cream"
                >
                  {label} <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-6 text-[10px] font-medium uppercase tracking-[0.14em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ubuntu Stays. All rights reserved.</p>
          <p>Handpicked stays, honest hospitality.</p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const faqs = [
  {
    question: "Payment schedule",
    answer:
      "50% of the total amount is due at time of reservation. The remaining amount is to be paid 1 day(s) before arrival.",
  },
  {
    question: "Cancellation Policy",
    answer: "All paid prepayments are non-refundable.",
  },
  {
    question: "Security deposit",
    answer: "No security deposit is due.",
  },
  {
    question: "Check-in / Check-out",
    answer: "Check-in 03:00 PM — Check-out 11:00 AM.",
  },
];

export default function Contact() {
  useDocumentTitle("Contact");
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "A booking question",
    message: "",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setStatus("sent");
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact us"
        description="Email: ubunturesidenceltd@gmail.com · Phone: +250783833360 · Website: ubunturesidencerwanda.com"
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="min-w-0 rounded-[1.6rem] border border-line bg-white p-6 sm:p-9">
            {status === "sent" ? (
              <div className="flex min-h-[26rem] flex-col items-start justify-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-pine/10 text-pine">
                  <Check size={24} />
                </span>
                <h2 className="mt-6 font-display text-3xl">
                  Message received, {form.name.trim().split(/\s+/)[0]}.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-forest/55">
                  Thanks for writing. Our home is your home. Feel free, feel at peace, and truly feel at home.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setForm({
                        name: "",
                        email: "",
                        subject: "A booking question",
                        message: "",
                      });
                    }}
                    className="btn btn-outline"
                  >
                    Send another
                  </button>
                  <Link to="/stays" className="btn btn-primary">
                    Browse stays
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-display text-3xl">Send a note</h2>
                <p className="mt-2 text-sm text-forest/50">
                  Fields marked with * are required.
                </p>
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-semibold text-forest/65"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        required
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="Amina Kimani"
                        className="mt-1.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:border-clay focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-semibold text-forest/65"
                      >
                        Email address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:border-clay focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="text-xs font-semibold text-forest/65"
                    >
                      What's it about?
                    </label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={(event) =>
                        updateField("subject", event.target.value)
                      }
                      className="mt-1.5 w-full cursor-pointer rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-forest focus:border-clay focus:outline-none"
                    >
                      <option>A booking question</option>
                      <option>Hosting with Ubuntu</option>
                      <option>A special request</option>
                      <option>Press & partnerships</option>
                      <option>Something else</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-semibold text-forest/65"
                    >
                      Your message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows="6"
                      value={form.message}
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                      placeholder="Tell us a little about your trip…"
                      className="mt-1.5 w-full resize-none rounded-xl border border-line bg-cream/50 px-4 py-3 text-sm text-forest placeholder:text-forest/30 focus:border-clay focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="break-words text-xs text-forest/40">
                      Email: ubunturesidenceltd@gmail.com
                    </p>
                    <button type="submit" className="btn btn-primary">
                      Send
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          <div className="min-w-0 space-y-4">
            {[
              {
                icon: Mail,
                title: "Email",
                lines: ["ubunturesidenceltd@gmail.com"],
                href: "mailto:ubunturesidenceltd@gmail.com",
              },
              {
                icon: MessageCircle,
                title: "Phone",
                lines: ["+250783833360"],
                href: "tel:+250783833360",
              },
              {
                icon: MapPin,
                title: "Find us",
                lines: ["Musanze, Rwanda."],
              },
              {
                icon: Clock,
                title: "Website",
                lines: ["ubunturesidencerwanda.com"],
                href: "https://ubunturesidencerwanda.com/",
              },
            ].map(({ icon: Icon, title, lines, href }) => (
              <div
                key={title}
                className="flex min-w-0 gap-4 rounded-[1.3rem] border border-line bg-white px-5 py-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-clay">
                  <Icon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/40">
                    {title}
                  </p>
                  {lines.map((line) =>
                    href ? (
                      <a
                        key={line}
                        href={href}
                        className="mt-1 block break-words text-sm font-medium text-forest transition hover:text-clay"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="mt-1 text-sm text-forest/70">
                        {line}
                      </p>
                    ),
                  )}
                </div>
              </div>
            ))}

            <div className="rounded-[1.3rem] bg-forest p-6 text-cream">
              <p className="font-display text-xl">About host</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/55">
                Ubuntu management
              </p>
              <a
                href="mailto:ubunturesidenceltd@gmail.com"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-cream"
              >
                Contact us
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="rates" className="scroll-mt-[104px] border-t border-line bg-sand/40 py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <p className="eyebrow">Policy and notes</p>
          <h2 className="mt-3 text-3xl sm:text-4xl">Standard price</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-forest [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-forest/15 text-forest/60 transition group-open:rotate-45">
                    <Plus size={14} />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-forest/55">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  HeartHandshake,
  KeyRound,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import StayCard from "../components/StayCard.jsx";
import { destinations, stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const heroImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80";
const ctaImage =
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2200&q=80";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Book direct, pay less",
    text: "No platform mark-ups. The rate you see is the rate the host set.",
  },
  {
    icon: HeartHandshake,
    title: "Hosts, not call centres",
    text: "Message the people who actually live there. They usually reply in minutes.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible by default",
    text: "Free cancellation up to 48 hours before check-in on most stays.",
  },
  {
    icon: KeyRound,
    title: "Every stay, visited",
    text: "We tour, photograph and approve each property ourselves. No surprises.",
  },
];

const testimonials = [
  {
    quote:
      "We booked for two nights and stayed for five. The team knew every bird, every trail — and exactly when to leave us alone.",
    name: "Amina K.",
    trip: "Stayed at Mara River Lodge",
    initials: "AK",
  },
  {
    quote:
      "The kind of place where breakfast turns into lunch and nobody minds. Our villa felt like it had been waiting for us.",
    name: "Daniel & Wanjiru",
    trip: "Stayed at Swahili Sands Villa",
    initials: "DW",
  },
  {
    quote:
      "I've stayed in a lot of city hotels. This one got the small things right — the light, the coffee, the quiet.",
    name: "Thandi M.",
    trip: "Stayed at Table Mountain Retreat",
    initials: "TM",
  },
];

export default function Home() {
  useDocumentTitle("Handpicked stays across Africa");
  const featuredStays = stays.filter((stay) => stay.featured).slice(0, 3);
  const lodge = stays.find((stay) => stay.slug === "mara-river-lodge");
  const lodgeImage = lodge?.gallery?.[1] ?? lodge?.image;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest">
        <img
          src={heroImage}
          alt="A palm-lined pool at a boutique resort"
          fetchPriority="high"
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/45 to-forest/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-forest/20" />

        <div className="container-page relative flex min-h-[calc(100svh-7rem)] flex-col justify-center py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">Handpicked stays across Africa</p>
            <h1 className="mt-5 text-balance text-5xl leading-[0.98] text-cream sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              Stay somewhere worth{" "}
              <em className="font-light italic text-gold">writing home</em>{" "}
              about.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              From river lodges in the Mara to quiet riads by the sea — we find
              the stays that make the trip.
            </p>
          </div>

          <div className="mt-10 sm:mt-12">
            <SearchBar />
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-cream/15 pt-6 text-sm text-cream/65">
            <span className="flex items-center gap-2">
              <Star size={14} className="fill-gold text-gold" />
              4.9 average guest rating
            </span>
            <span className="hidden h-4 w-px bg-cream/20 sm:block" />
            <span>9 destinations, one standard</span>
            <span className="hidden h-4 w-px bg-cream/20 sm:block" />
            <span>120+ handpicked stays</span>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="The collection"
              title="Handpicked for slow mornings"
              description="Small places with big character, chosen for the way they feel — not the number of rooms."
              action={
                <Link
                  to="/stays"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  Explore all stays
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featuredStays.map((stay, index) => (
              <Reveal key={stay.id} delay={index * 90}>
                <StayCard stay={stay} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="destinations" className="scroll-mt-20 bg-forest py-20 text-cream sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Go somewhere"
              title="Places with a pulse"
              description="Mountains, coastlines, old towns and open plains. Start with a place, and we'll find the door."
              action={
                <Link
                  to="/stays"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-cream/80 transition hover:text-cream"
                >
                  All destinations
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {destinations.map((destination, index) => (
              <Reveal
                key={destination.name}
                delay={index * 80}
                className={index % 2 === 1 ? "lg:mt-12" : ""}
              >
                <Link
                  to={`/stays?destination=${encodeURIComponent(destination.name)}`}
                  className="group relative block overflow-hidden rounded-[1.5rem]"
                >
                  <img
                    src={destination.image}
                    alt={`${destination.name}, ${destination.country}`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/25 to-transparent" />
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-cream/10 text-cream opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <ArrowUpRight size={16} />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                      {destination.country}
                    </p>
                    <h3 className="mt-1 font-display text-2xl leading-tight">
                      {destination.name}
                    </h3>
                    <p className="mt-1 text-xs text-cream/55">
                      {destination.stays} stays
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-sand/60 py-14">
        <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 60}>
              <div className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-forest/10 bg-cream text-clay">
                  <Icon size={18} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-forest">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-forest/55">
                    {text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {lodge && (
        <section className="py-20 sm:py-28">
          <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <div className="overflow-hidden rounded-b-[2rem] rounded-t-[8rem] bg-sand sm:rounded-t-[11rem]">
                <img
                  src={lodgeImage}
                  alt={lodge.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-6 right-4 rounded-2xl bg-cream px-5 py-4 shadow-xl shadow-forest/15 sm:right-6">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={12}
                      className="fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-forest">
                  4.9 from {lodge.reviews} guests
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow">Stay of the season</p>
              <h2 className="mt-4 text-balance text-4xl leading-[1.05] sm:text-5xl">
                The Mara, from your{" "}
                <em className="italic text-clay">veranda</em>.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-forest/60">
                {lodge.description}
              </p>
              <blockquote className="mt-8 border-l-2 border-clay pl-5 font-display text-xl italic leading-relaxed text-forest/75">
                “We came for the migration and stayed for the mornings —
                coffee, elephants, and absolutely nothing on the agenda.”
              </blockquote>
              <div className="mt-8 grid grid-cols-1 gap-3 text-sm text-forest/70 sm:grid-cols-2">
                {[
                  "Private river deck",
                  "Twice-daily game drives",
                  "All meals included",
                  "Guide-led walks",
                ].map((item) => (
                  <p key={item} className="flex items-center gap-2.5">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-pine/10 text-pine">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {item}
                  </p>
                ))}
              </div>
              <Link
                to={`/stays/${lodge.slug}`}
                className="btn btn-primary group mt-9"
              >
                Explore the lodge
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      <section className="bg-sand/50 py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Guest stories"
              title="The kind of place you tell people about"
              description="A few notes from guests who found their way home."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 90}>
                <figure className="flex h-full flex-col rounded-[1.5rem] border border-line bg-cream p-7">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={13}
                        className="fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-relaxed text-forest/85">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sand text-xs font-bold text-forest/70">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-forest/45">
                        {testimonial.trip}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest">
        <img
          src={ctaImage}
          alt="A quiet beach at golden hour"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" />
        <div className="container-page relative py-24 text-center sm:py-32">
          <p className="eyebrow text-gold">Pack light, stay long</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-6xl">
            Your next good story starts with a stay.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-cream/75">
            Tell us how you like to travel. We'll point you to the right door.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link
              to="/stays"
              className="btn bg-cream text-forest hover:bg-sand"
            >
              Find your stay
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="btn border border-cream/30 text-cream hover:bg-cream/10"
            >
              Talk to a human
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

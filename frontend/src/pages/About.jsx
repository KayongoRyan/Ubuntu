import { ArrowRight, Compass, HeartHandshake, Leaf, Star } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import { stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const values = [
  {
    icon: HeartHandshake,
    title: "Small by design",
    text: "We'd rather know 120 places deeply than list 12,000. Every stay is visited by our team before it makes the collection.",
  },
  {
    icon: Compass,
    title: "Hosts at the centre",
    text: "Direct relationships, fair rates and no middlemen between you and the people who make the place feel like home.",
  },
  {
    icon: Leaf,
    title: "Lighter footprints",
    text: "We favour locally owned, low-impact properties that keep money and decisions in the places you visit.",
  },
];

const stats = [
  { value: "120+", label: "Handpicked stays" },
  { value: "9", label: "Destinations" },
  { value: "3,400+", label: "Guests hosted" },
  { value: "4.9", label: "Average rating" },
];

export default function About() {
  useDocumentTitle("Our story");
  const storyImage =
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1400&q=80";
  const lodge = stays.find((stay) => stay.slug === "mara-river-lodge");

  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Hospitality, the Ubuntu way."
        description="A person is a person through other people. It's how we travel, how we choose our stays, and how we host."
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-b-[2rem] rounded-t-[8rem] bg-sand sm:rounded-t-[11rem]">
              <img
                src={storyImage}
                alt="A quiet pool at a garden resort"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-4 max-w-[15rem] rounded-2xl bg-cream px-5 py-4 shadow-xl shadow-forest/15 sm:left-6">
              <p className="font-display text-lg italic leading-snug text-forest/80">
                “The best stays are the ones that feel lived in.”
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-clay">
                The Ubuntu team
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Why we started</p>
            <h2 className="mt-4 text-balance text-4xl leading-[1.05] sm:text-5xl">
              We were tired of stays that all looked the{" "}
              <em className="italic text-clay">same</em>.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-forest/60">
              <p>
                Ubuntu Stays began with a simple frustration: the places we
                loved were hard to find, and the places that were easy to find
                all looked identical. Somewhere along the way, character got
                traded for consistency.
              </p>
              <p>
                So we started visiting, photographing and staying in every
                property ourselves. We look for character, not star ratings.
                Hosts who care. Breakfasts worth waking up for. Rooms with a
                point of view.
              </p>
              <p>
                We keep the collection small on purpose. That way, every
                recommendation is one we'd make to a friend — because usually,
                we are.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2.5 rounded-xl border border-line bg-sand/50 px-4 py-3 text-sm text-forest/60">
              <Star size={15} className="shrink-0 fill-gold text-gold" />
              4.9 average rating across 3,400+ guest stays
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest py-16 text-cream sm:py-20">
        <div className="container-page grid grid-cols-2 gap-y-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-l border-cream/15 pl-5">
              <p className="font-display text-4xl text-cream sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/45">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">What we believe</p>
              <h2 className="mt-3 text-balance text-4xl leading-[1.05] sm:text-5xl">
                Three things we won't compromise on
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 90}>
                <div className="h-full rounded-[1.5rem] border border-line bg-white p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sand text-clay">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest/55">
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lodge && (
        <section className="border-t border-line bg-sand/40 py-20 sm:py-24">
          <div className="container-page flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
            <div>
              <p className="eyebrow">See for yourself</p>
              <h2 className="mt-3 max-w-2xl text-balance text-3xl leading-tight sm:text-4xl">
                The best introduction is a good night's sleep.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest/55">
                Start with the Mara, or let us point you somewhere quieter.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to={`/stays/${lodge.slug}`} className="btn btn-primary">
                Explore the lodge
                <ArrowRight size={16} />
              </Link>
              <Link to="/stays" className="btn btn-outline">
                All stays
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

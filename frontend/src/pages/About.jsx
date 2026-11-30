import { ArrowRight, Compass, HeartHandshake, Leaf, Star } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import { stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const values = [
  {
    icon: HeartHandshake,
    title: "Exclusivity",
    text: "Ubuntu Residence values serenity, spaciousness, and holistic living.",
  },
  {
    icon: Compass,
    title: "Wellness",
    text: "Unwind in our private outdoor jacuzzi or cozy up by the fire after your gorilla trekking adventure.",
  },
  {
    icon: Leaf,
    title: "Hospitality",
    text: "Dedicated local staff at your service to ensure every meal and moment feels like home.",
  },
];

const stats = [
  { value: "8", label: "Guests" },
  { value: "4", label: "Bedrooms" },
  { value: "4", label: "Beds" },
  { value: "7", label: "Bathrooms" },
];

export default function About() {
  useDocumentTitle("Overview");
  const storyImage =
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1400&q=80";
  const lodge = stays.find((stay) => stay.slug === "mara-river-lodge");

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Ubuntu Residence"
        description="Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR sanctuary."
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
                “Our home is your home. Feel free, feel at peace, and truly feel at home.”
              </p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-clay">
                Ubuntu Residence
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Overview</p>
            <h2 className="mt-4 text-balance text-4xl leading-[1.05] sm:text-5xl">
              Experience holistic living
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-forest/60">
              <p>
                Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR sanctuary. Ideal for leisure, work, or long-term guests, it features two sunlit courtyards, a relaxing jacuzzi, cozy fireplace, fully equipped kitchen, and reliable Wi-Fi.
              </p>
              <p>
                Perfect for families, friends &amp; professionals seeking serenity, modern comfort, &amp; cultural warmth near Volcanoes.
              </p>
              <p>
                Experience holistic living, personalized service, and the authentic spirit of “Ubuntu” — a stay where cultural warmth meets contemporary ease...
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2.5 rounded-xl border border-line bg-sand/50 px-4 py-3 text-sm text-forest/60">
              <Star size={15} className="shrink-0 fill-gold text-gold" />
              5 ★★★★★ from €456 per night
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
              <p className="eyebrow">Highlights</p>
              <h2 className="mt-3 text-balance text-4xl leading-[1.05] sm:text-5xl">
                Amenities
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
              <p className="eyebrow">Gallery</p>
              <h2 className="mt-3 max-w-2xl text-balance text-3xl leading-tight sm:text-4xl">
                View more pictures
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-forest/55">
                Musanze, Rwanda.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to={`/stays/${lodge.slug}`} className="btn btn-primary">
                VIEW MORE
                <ArrowRight size={16} />
              </Link>
              <Link to="/stays" className="btn btn-outline">
                Availability
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

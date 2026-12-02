import { useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Flame,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const image = (id, width = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

const CREAM = "#f9f5f3";
const DARK = "#2f2f24";
const OLIVE = "#87826e";

const heroImage = image("1566073771259-6a8506099945", 2400);

const stripImages = [
  {
    src: image("1584132967334-10e028bd69f7", 1400),
    alt: "The garden pool at Ubuntu Residence",
    width: "w-[300px] sm:w-[400px] lg:w-[520px]",
  },
  {
    src: image("1505691938895-1758d7feb511", 1200),
    alt: "A calm, considered bedroom",
    width: "w-[250px] sm:w-[340px] lg:w-[460px]",
  },
  {
    src: image("1566073771259-6a8506099945", 1800),
    alt: "The residence framed by palms",
    width: "w-[420px] sm:w-[620px] lg:w-[900px]",
  },
  {
    src: image("1590490360182-c33d57733427", 1400),
    alt: "A sunlit living space",
    width: "w-[360px] sm:w-[520px] lg:w-[720px]",
  },
  {
    src: image("1520250497591-112f2f40a3f4", 1200),
    alt: "A private pool and terrace",
    width: "w-[320px] sm:w-[460px] lg:w-[620px]",
  },
  {
    src: image("1578683010236-d716f9a3f461", 1200),
    alt: "Quiet interiors opening to the garden",
    width: "w-[300px] sm:w-[430px] lg:w-[580px]",
  },
  {
    src: image("1618773928121-c32242e63f39", 1000),
    alt: "A guest room with warm light",
    width: "w-[260px] sm:w-[380px] lg:w-[500px]",
  },
];

const gridImages = [
  { src: image("1590490360182-c33d57733427", 900), alt: "Sunlit living room" },
  { src: image("1520250497591-112f2f40a3f4", 900), alt: "Pool and terrace" },
  { src: image("1505691938895-1758d7feb511", 900), alt: "Main bedroom" },
  { src: image("1551882547-ff40c63fe5fa", 900), alt: "Guest bedroom detail" },
  { src: image("1618773928121-c32242e63f39", 900), alt: "A quiet guest room" },
  { src: image("1600607687939-ce8a6c25118c", 900), alt: "Kitchen and dining" },
  { src: image("1600566753086-00f18fb6b3ea", 900), alt: "Interior seating" },
  { src: image("1582719508461-905c673771fd", 900), alt: "Outdoor lounge" },
  { src: image("1578683010236-d716f9a3f461", 900), alt: "Garden view" },
];

const features = [
  {
    icon: Flame,
    text: "Relax and reconnect in your own private outdoor retreat, with two sunlit courtyards, a jacuzzi and a fire pit beneath the volcanoes.",
  },
  {
    icon: BedDouble,
    text: "With four generous bedrooms, high-end linens and considered design, every night at the residence is made for deep, unhurried rest.",
  },
  {
    icon: Wifi,
    text: "Stay connected with fast Wi-Fi, a smart TV and a fully equipped kitchen, so everyday comforts are never far away.",
  },
  {
    icon: ShieldCheck,
    text: "Enjoy a quiet, gated home with dedicated local staff, giving families, friends and long-stay guests a truly private base in Musanze.",
  },
];

const otherStays = ["mara-river-lodge", "kigali-hillside-suite"]
  .map((slug) => stays.find((stay) => stay.slug === slug))
  .filter(Boolean);

function OliveButton({ to, children }) {
  return (
    <Link
      to={to}
      className="inline-flex h-[58px] items-center justify-center gap-2 bg-[#87826e] px-10 text-[12px] font-medium uppercase tracking-[0.14em] text-cream transition-colors duration-300 hover:bg-[#6f6a5a]"
    >
      {children}
    </Link>
  );
}

function GalleryStrip() {
  const stripRef = useRef(null);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    const slides = el.querySelectorAll("[data-slide]");
    const target = slides[2] ?? slides[0];
    if (target) {
      el.scrollLeft =
        target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
    }
  }, []);

  const scroll = (direction) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.62,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div
        ref={stripRef}
        aria-label="Photographs of Ubuntu Residence"
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {stripImages.map((photo) => (
          <div
            key={photo.src}
            data-slide
            className={`shrink-0 snap-center ${photo.width}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="h-[400px] w-full object-cover sm:h-[520px] lg:h-[635px]"
            />
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2 sm:bottom-5 sm:right-5">
        <button
          type="button"
          aria-label="Previous photographs"
          onClick={() => scroll(-1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-pine/20 bg-white/80 text-pine backdrop-blur transition hover:bg-pine hover:text-cream"
        >
          <ArrowLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next photographs"
          onClick={() => scroll(1)}
          className="grid h-10 w-10 place-items-center rounded-full border border-pine/20 bg-white/80 text-pine backdrop-blur transition hover:bg-pine hover:text-cream"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function About() {
  useDocumentTitle("The Residence");

  return (
    <div style={{ backgroundColor: CREAM }}>
      {/* Full-bleed hero with the reference's lower-left editorial stack */}
      <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-[#3a352b] sm:min-h-[600px] lg:min-h-[660px]">
        <img
          src={heroImage}
          alt="The residence framed by palms at dusk"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/10" />

        <div className="container-page relative z-10 pb-12 text-cream sm:pb-16">
          <Reveal>
            <h1 className="font-display text-[38px] leading-none uppercase sm:text-[48px] lg:text-[54px]">
              The Residence
            </h1>
            <div className="mt-7 flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/stays"
                className="inline-flex h-[56px] items-center justify-center rounded-[10px] border border-white/85 px-7 text-[12px] font-medium uppercase tracking-[0.08em] text-cream transition hover:bg-cream hover:text-[#2f2f24] sm:h-[64px] sm:px-9"
              >
                Book direct
              </Link>
              <Link
                to="/experience"
                className="inline-flex h-[56px] items-center justify-center rounded-[10px] border border-white/85 px-7 text-[12px] font-medium uppercase tracking-[0.08em] text-cream transition hover:bg-cream hover:text-[#2f2f24] sm:h-[64px] sm:px-9"
              >
                Explore Musanze
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filmstrip gallery */}
      <section className="bg-white py-10 sm:py-12 lg:py-[58px]">
        <GalleryStrip />
      </section>

      {/* Dark "The Full Experience" section */}
      <section style={{ backgroundColor: DARK }} className="text-cream">
        <div className="container-page py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_323px] lg:items-start lg:gap-16">
            <Reveal className="order-2 lg:order-none">
              <h2
                className="font-display uppercase leading-[0.95] tracking-[-0.01em]"
                style={{ color: OLIVE }}
              >
                <span className="block text-[46px] sm:text-[62px] lg:text-[77px]">
                  The full
                </span>
                <span className="block text-[34px] sm:text-[46px] lg:text-[58px]">
                  Experience
                </span>
              </h2>

              <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-24 lg:gap-y-14">
                {features.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-5">
                    <span className="grid h-[72px] w-[72px] shrink-0 place-items-center text-cream sm:h-[88px] sm:w-[88px] lg:h-[100px] lg:w-[100px]">
                      <Icon size={46} strokeWidth={0.9} />
                    </span>
                    <p className="max-w-[267px] text-[11px] uppercase leading-[1.8] tracking-[0.05em] text-cream/85">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={120}
              className="order-1 mx-auto w-full max-w-[323px] lg:order-none lg:mx-0"
            >
              <div className="aspect-[323/574] overflow-hidden bg-[#4a493a]">
                <img
                  src={image("1600566753086-00f18fb6b3ea", 900)}
                  alt="A quiet corner inside the residence"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-cream/50">
                Musanze · Rwanda
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Photo grid */}
      <section
        id="gallery"
        className="scroll-mt-[104px] bg-white py-10 sm:py-12 lg:py-[58px]"
      >
        <div className="container-page">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {gridImages.map((photo, index) => (
              <Reveal
                key={photo.src}
                delay={(index % 3) * 70}
                className={index === 8 ? "hidden lg:block" : ""}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#ece7dd]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Staggered "Our Other Stays" section */}
      <section style={{ backgroundColor: DARK }} className="text-cream">
        <div className="container-page py-14 lg:py-16">
          {/* Phone and tablet */}
          <div className="lg:hidden">
            <Reveal>
              <h2 className="font-display uppercase leading-[0.95]">
                <span className="block text-[34px]">Our other</span>
                <span className="block text-[64px]">Stays</span>
              </h2>
            </Reveal>
            {otherStays.map((stay, index) => (
              <Reveal key={stay.slug} delay={index * 90} className="mt-12">
                <div className="aspect-[601/305] overflow-hidden bg-[#4a493a]">
                  <img
                    src={stay.image}
                    alt={stay.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-6">
                  <OliveButton to={`/stays/${stay.slug}`}>{stay.name}</OliveButton>
                </div>
                <p className="mt-5 max-w-[601px] text-[11px] uppercase leading-[1.8] tracking-[0.05em] text-cream/80">
                  {stay.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Desktop staggered composition */}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-x-8">
            <div className="flex flex-col">
              <p className="max-w-[601px] pt-8 text-[11px] uppercase leading-[1.8] tracking-[0.05em] text-cream/80">
                {otherStays[0].description}
              </p>
              <div className="mt-16 aspect-[601/305] overflow-hidden bg-[#4a493a]">
                <img
                  src={otherStays[0].image}
                  alt={otherStays[0].name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-9 flex justify-center">
                <OliveButton to={`/stays/${otherStays[0].slug}`}>
                  {otherStays[0].name}
                </OliveButton>
              </div>
            </div>

            <div className="flex flex-col">
              <h2 className="self-end text-right font-display uppercase leading-[0.9]">
                <span className="block text-[44px]">Our other</span>
                <span className="block text-[84px]">Stays</span>
              </h2>
              <div className="mt-12 flex justify-center">
                <OliveButton to={`/stays/${otherStays[1].slug}`}>
                  {otherStays[1].name}
                </OliveButton>
              </div>
              <div className="mt-8 aspect-[601/305] overflow-hidden bg-[#4a493a]">
                <img
                  src={otherStays[1].image}
                  alt={otherStays[1].name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-8 max-w-[601px] text-[11px] uppercase leading-[1.8] tracking-[0.05em] text-cream/80">
                {otherStays[1].description}
              </p>
            </div>
          </div>

          <div className="mt-14 flex justify-center border-t border-cream/15 pt-10">
            <Link
              to="/stays"
              className="inline-flex items-center gap-2 border-b border-cream/40 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:border-cream"
            >
              See all stays <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

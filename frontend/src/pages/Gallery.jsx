import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const image = (id, width = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

const categories = ["All", "Interiors", "Outdoors", "Details", "Musanze"];

const photos = [
  {
    number: "01",
    src: image("1590490360182-c33d57733427", 1500),
    alt: "Sunlit living room with soft neutral seating",
    title: "The long room",
    note: "Where the day slows down",
    category: "Interiors",
  },
  {
    number: "02",
    src: image("1505691938895-1758d7feb511", 1200),
    alt: "A calm bedroom in warm, natural light",
    title: "A bed for slow mornings",
    note: "Linen, light and no alarm",
    category: "Interiors",
  },
  {
    number: "03",
    src: image("1584132967334-10e028bd69f7", 1200),
    alt: "A quiet garden pool surrounded by greenery",
    title: "The pool at rest",
    note: "Before the first swim of the day",
    category: "Outdoors",
  },
  {
    number: "04",
    src: image("1600566753086-00f18fb6b3ea", 1200),
    alt: "A considered seating corner inside the residence",
    title: "A corner to settle into",
    note: "A book, a chair, a little silence",
    category: "Interiors",
  },
  {
    number: "05",
    src: image("1618773928121-c32242e63f39", 1200),
    alt: "A guest room with warm evening light",
    title: "Room to breathe",
    note: "The quietest room in the house",
    category: "Interiors",
  },
  {
    number: "06",
    src: image("1578683010236-d716f9a3f461", 1200),
    alt: "Garden greenery and soft outdoor shadows",
    title: "Garden shadows",
    note: "The shapes the afternoon makes",
    category: "Outdoors",
  },
  {
    number: "07",
    src: image("1551882547-ff40c63fe5fa", 1200),
    alt: "Close detail of soft linen and bedroom textures",
    title: "Small comforts",
    note: "Details you feel before you notice",
    category: "Details",
  },
  {
    number: "08",
    src: image("1600210492486-724fe5c67fb0", 1200),
    alt: "Warm interior textures and natural materials",
    title: "Stone and timber",
    note: "The house in its natural colours",
    category: "Details",
  },
  {
    number: "09",
    src: image("1596394516093-501ba68a0ba6", 1200),
    alt: "A quiet interior vignette with thoughtful objects",
    title: "A place for everything",
    note: "Nothing extra, nothing missing",
    category: "Details",
  },
  {
    number: "10",
    src: image("1600607687920-4e2a09cf159d", 1200),
    alt: "Sunlight falling across a calm interior",
    title: "Sun across the floor",
    note: "The house at its warmest hour",
    category: "Interiors",
  },
  {
    number: "11",
    src: image("1611892440504-42a792e24d32", 1200),
    alt: "Open outdoor space framed by trees",
    title: "The view beyond",
    note: "Open sky, green hills, deep air",
    category: "Outdoors",
  },
  {
    number: "12",
    src: image("1516426122078-c23e76319801", 1200),
    alt: "A wide African landscape at golden hour",
    title: "Hills at golden hour",
    note: "Musanze, turning violet",
    category: "Musanze",
  },
  {
    number: "13",
    src: image("1507525428034-b723cf961d3e", 1200),
    alt: "Still water catching the last of the light",
    title: "Still water",
    note: "The lakes beyond the town",
    category: "Musanze",
  },
  {
    number: "14",
    src: image("1547471080-7cc2caa01a7e", 1200),
    alt: "Wildlife in the green landscape around Musanze",
    title: "Wild company",
    note: "A reminder of where you are",
    category: "Musanze",
  },
  {
    number: "15",
    src: image("1582719508461-905c673771fd", 1200),
    alt: "An outdoor lounge made for long evenings",
    title: "After the sun goes",
    note: "Firelight and unhurried conversation",
    category: "Outdoors",
  },
];

const gridLayouts = [
  "lg:col-span-7 lg:row-span-6",
  "lg:col-span-5 lg:row-span-4",
  "lg:col-span-5 lg:row-span-4",
  "lg:col-span-4 lg:row-span-5",
  "lg:col-span-4 lg:row-span-5",
  "lg:col-span-4 lg:row-span-5",
  "lg:col-span-6 lg:row-span-5",
  "lg:col-span-6 lg:row-span-5",
];

function Lightbox({ collection, index, onClose, onSelect, onStep, closeRef }) {
  const photo = collection[index];
  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ubuntu Residence photo gallery"
      className="fixed inset-0 z-[100] flex flex-col bg-forest/95 text-cream backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-cream/10 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-display text-sm italic text-gold">Ubuntu</span>
          <span className="h-4 w-px bg-cream/20" aria-hidden="true" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/55">
            Visual journal
          </p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-[11px] tabular-nums text-cream/70" aria-live="polite">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(collection.length).padStart(2, "0")}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 transition hover:border-gold hover:text-gold"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 py-5 sm:px-24">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous photo"
          className="absolute left-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-forest/40 text-cream transition hover:border-gold hover:text-gold sm:left-7 sm:h-12 sm:w-12"
        >
          <ChevronLeft size={22} />
        </button>
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-full max-w-full object-contain shadow-2xl"
        />
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next photo"
          className="absolute right-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-forest/40 text-cream transition hover:border-gold hover:text-gold sm:right-7 sm:h-12 sm:w-12"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="shrink-0 border-t border-cream/10 px-5 py-4 sm:px-8">
        <div className="flex items-end justify-between gap-5">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              {photo.category}
            </p>
            <h2 className="mt-1 truncate font-display text-xl italic sm:text-2xl">
              {photo.title}
            </h2>
            <p className="mt-1 truncate text-[11px] text-cream/55">{photo.note}</p>
          </div>
          <p className="hidden shrink-0 text-[9px] uppercase tracking-[0.14em] text-cream/40 sm:block">
            Use ← → to browse · Esc to close
          </p>
        </div>
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {collection.map((item, itemIndex) => (
            <button
              key={item.number}
              type="button"
              onClick={() => onSelect(itemIndex)}
              aria-label={`View ${item.title}`}
              aria-current={itemIndex === index ? "true" : undefined}
              className={`h-11 w-16 shrink-0 overflow-hidden transition sm:h-12 sm:w-[72px] ${
                itemIndex === index
                  ? "opacity-100 ring-1 ring-gold ring-offset-2 ring-offset-forest"
                  : "opacity-40 hover:opacity-80"
              }`}
            >
              <img src={item.src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  useDocumentTitle("Gallery");

  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const filteredPhotos = useMemo(
    () =>
      activeCategory === "All"
        ? photos
        : photos.filter((photo) => photo.category === activeCategory),
    [activeCategory],
  );

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((category) => [
          category,
          category === "All"
            ? photos.length
            : photos.filter((photo) => photo.category === category).length,
        ]),
      ),
    [],
  );

  useEffect(() => {
    if (lightboxIndex === null) {
      lastTriggerRef.current?.focus();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((current) =>
          current === null ? current : (current + 1) % filteredPhotos.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((current) =>
          current === null
            ? current
            : (current - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filteredPhotos.length, lightboxIndex]);

  function stepLightbox(direction) {
    setLightboxIndex((current) => {
      if (current === null) return current;
      return (current + direction + filteredPhotos.length) % filteredPhotos.length;
    });
  }

  return (
    <div className="gallery-page bg-cream text-forest">
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute -right-36 -top-32 h-[620px] w-[620px] rounded-full border border-gold/15 sm:-right-20"
          aria-hidden="true"
        />
        <div className="container-page relative pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-16">
          <div className="mb-9 flex items-center justify-between border-b border-forest/15 pb-4">
            <p className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-forest/55 sm:text-[10px]">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              The Ubuntu visual journal
            </p>
            <p className="hidden items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-forest/45 sm:flex">
              <MapPin size={12} className="text-brand" />
              Musanze, Rwanda · 01°29′S
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="relative z-10 lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand">
                A home among the hills
              </p>
              <h1 className="mt-5 max-w-[650px] font-display text-[clamp(3.6rem,8vw,7.8rem)] leading-[0.91] tracking-[-0.06em] text-forest">
                Stay
                <br />
                <span className="pl-[0.24em] italic text-brand">awhile.</span>
              </h1>
              <p className="mt-7 max-w-[390px] text-[14px] leading-7 text-forest/65 sm:text-[15px]">
                A glimpse into life at Ubuntu Residence — slow mornings, open
                doors, warm light and the little moments in between.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#collection"
                  className="group inline-flex items-center gap-3 border-b border-forest/35 pb-2 text-[10px] font-semibold uppercase tracking-[0.17em] transition hover:border-brand hover:text-brand"
                >
                  Step inside
                  <ArrowDown
                    size={14}
                    className="transition-transform group-hover:translate-y-1"
                  />
                </a>
                <span className="text-[10px] uppercase tracking-[0.14em] text-forest/45">
                  {photos.length} moments, one home
                </span>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-forest/15 pt-5">
                <div className="flex -space-x-2" aria-hidden="true">
                  <span className="h-8 w-8 rounded-full border-2 border-cream bg-sand" />
                  <span className="h-8 w-8 rounded-full border-2 border-cream bg-gold/50" />
                  <span className="h-8 w-8 rounded-full border-2 border-cream bg-brand/40" />
                </div>
                <p className="max-w-[230px] text-[10px] leading-5 text-forest/55">
                  A residence made for gathering, resting and feeling at home.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120} className="relative mx-auto w-full max-w-[690px] lg:col-span-7">
              <div className="relative ml-auto w-[86%] sm:w-[82%]">
                <div className="absolute -bottom-5 -left-5 h-[78%] w-[86%] bg-sand sm:-bottom-7 sm:-left-7" />
                <div className="relative overflow-hidden bg-sand">
                  <img
                    src={image("1566073771259-6a8506099945", 1800)}
                    alt="Ubuntu Residence framed by palms in the late afternoon"
                    fetchPriority="high"
                    className="hero-image aspect-[4/4.5] w-full object-cover sm:aspect-[5/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-cream sm:bottom-7 sm:left-7">
                    A place to find your own pace
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-7 left-0 w-[42%] border-[7px] border-cream bg-cream shadow-xl sm:-bottom-9 sm:left-2 sm:w-[36%] sm:border-[9px]">
                <img
                  src={image("1520250497591-112f2f40a3f4", 800)}
                  alt="A quiet pool framed by green garden foliage"
                  className="aspect-[1/1] w-full object-cover"
                />
              </div>

              <div className="absolute -right-1 top-5 flex items-center gap-2 [writing-mode:vertical-rl] sm:right-0 sm:top-8">
                <span className="h-8 w-px bg-brand" aria-hidden="true" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-forest/65">
                  Musanze · Rwanda
                </span>
              </div>
              <span className="absolute -right-2 -top-7 font-display text-[10px] italic text-brand sm:-right-4 sm:-top-9 sm:text-xs">
                Vol. 01 — slow living
              </span>
            </Reveal>
          </div>
        </div>

        <div className="overflow-hidden border-t border-forest/10 py-3">
          <div className="marquee-track whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-forest/45 sm:text-[10px]">
            <span>
              Make room to breathe · Find a softer rhythm · Stay awhile ·
              &nbsp;
            </span>
            <span aria-hidden="true">
              Make room to breathe · Find a softer rhythm · Stay awhile ·
              &nbsp;
            </span>
          </div>
        </div>
      </section>

      <section id="collection" className="scroll-mt-[104px] py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="grid gap-6 border-b border-forest/15 pb-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                The photo journal · 01—15
              </p>
              <h2 className="mt-3 max-w-[600px] font-display text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.03] tracking-[-0.04em]">
                Little things, <span className="italic text-brand">beautifully</span>
                <br className="hidden sm:block" /> lived.
              </h2>
            </div>
            <p className="max-w-[390px] text-[12px] leading-6 text-forest/60 md:justify-self-end md:text-[13px]">
              Wander from the quiet corners of the house to the wild places
              just beyond. Open any photograph to take a closer look.
            </p>
          </Reveal>
        </div>

        <div className="mt-6 border-y border-forest/10 bg-cream/95 py-3">
          <div className="container-page flex items-center gap-4">
            <div
              className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto"
              role="group"
              aria-label="Filter photos by category"
            >
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full border px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.13em] transition sm:px-4 sm:text-[10px] ${
                      active
                        ? "border-forest bg-forest text-cream"
                        : "border-forest/15 text-forest/60 hover:border-brand/50 hover:text-brand"
                    }`}
                  >
                    {category}
                    <span className={`ml-2 tabular-nums ${active ? "text-gold" : "text-forest/35"}`}>
                      {String(counts[category]).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="hidden shrink-0 text-[9px] uppercase tracking-[0.15em] text-forest/45 sm:block">
              {filteredPhotos.length} photographs
            </p>
          </div>
        </div>

        <div className="container-page">
          <div className="mt-6 grid auto-rows-[230px] grid-cols-1 gap-4 sm:auto-rows-[210px] sm:grid-cols-2 sm:gap-5 lg:auto-rows-[58px] lg:grid-cols-12 lg:gap-5">
            {filteredPhotos.map((photo, index) => (
              <Reveal
                key={photo.number}
                delay={(index % 3) * 50}
                className={`min-h-0 ${gridLayouts[index % gridLayouts.length]}`}
              >
                <button
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setLightboxIndex(index);
                  }}
                  aria-label={`Open ${photo.title} in the gallery viewer`}
                  className="group relative h-full w-full overflow-hidden bg-sand text-left"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-forest/75 via-forest/5 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-4 top-4 text-[9px] font-semibold tracking-[0.16em] text-cream/90 sm:left-5 sm:top-5">
                    {photo.number} <span className="text-cream/55">/ 15</span>
                  </span>
                  <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-cream/55 text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:right-5 sm:top-5">
                    <ArrowUpRight size={15} />
                  </span>
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
                    <span>
                      <span className="block text-[8px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-[9px]">
                        {photo.category}
                      </span>
                      <span className="mt-1 block font-display text-lg leading-tight text-cream sm:text-[21px]">
                        {photo.title}
                      </span>
                      <span className="mt-1 block text-[10px] text-cream/70 sm:text-[11px]">
                        {photo.note}
                      </span>
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest text-cream">
        <div className="container-page py-14 sm:py-18 lg:py-20">
          <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                A day at Ubuntu
              </p>
              <h2 className="mt-3 max-w-[430px] font-display text-[clamp(2.1rem,4.2vw,3.8rem)] leading-[1.02] tracking-[-0.04em]">
                Nothing on the <span className="italic text-gold">agenda.</span>
              </h2>
            </div>
            <div className="grid gap-5 border-t border-cream/20 pt-6 sm:grid-cols-3 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              {[
                ["Morning", "Coffee while the hills are still wrapped in mist."],
                ["Afternoon", "A long lunch, a cool swim, one more chapter."],
                ["Evening", "The fire catches. Nobody checks the time."],
              ].map(([time, moment], index) => (
                <div key={time} className="border-b border-cream/15 pb-4 sm:border-b-0 sm:pb-0">
                  <p className="font-display text-xl italic text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-[10px] font-semibold uppercase tracking-[0.17em]">
                    {time}
                  </h3>
                  <p className="mt-2 text-[11px] leading-5 text-cream/60">
                    {moment}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="overflow-hidden bg-sand">
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative mx-auto w-full max-w-[480px]">
              <div className="absolute -bottom-4 -right-4 h-full w-full border border-brand/35 sm:-bottom-6 sm:-right-6" />
              <img
                src={image("1566073771259-6a8506099945", 1100)}
                alt="The residence waiting in the late afternoon light"
                loading="lazy"
                className="relative aspect-[4/3] w-full object-cover"
              />
              <p className="absolute bottom-4 left-4 flex items-center gap-2 bg-cream px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-forest">
                <MapPin size={12} className="text-brand" />
                Musanze, Rwanda
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                This could be your view
              </p>
              <h2 className="mt-4 max-w-[560px] font-display text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98] tracking-[-0.05em]">
                The best moments happen <span className="italic text-brand">in person.</span>
              </h2>
              <p className="mt-6 max-w-[430px] text-[13px] leading-7 text-forest/65">
                Come find your own quiet corner, gather the people you love and
                make a little room for what matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/stays"
                  className="group inline-flex min-h-12 items-center justify-center gap-3 bg-brand px-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-clay-dark"
                >
                  Find your stay
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex min-h-12 items-center justify-center border border-forest/25 px-6 text-[10px] font-semibold uppercase tracking-[0.15em] text-forest transition hover:border-forest hover:bg-cream"
                >
                  Meet the residence
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          collection={filteredPhotos}
          index={lightboxIndex}
          closeRef={closeButtonRef}
          onClose={() => setLightboxIndex(null)}
          onSelect={setLightboxIndex}
          onStep={stepLightbox}
        />
      )}
    </div>
  );
}

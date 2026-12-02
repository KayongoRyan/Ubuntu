import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const image = (id, width = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

const CREAM = "#f9f5f3";
const INK = "#2f2f24";
const OLIVE = "#87826e";
const STONE = "#e7dfd3";
const NIGHT = "#22231b";

const heroImage = image("1566073771259-6a8506099945", 1800);
const heroDetail = image("1520250497591-112f2f40a3f4", 1000);

const categories = ["All", "Interiors", "Outdoors", "Details", "Musanze"];

const photos = [
  {
    number: "01",
    src: image("1590490360182-c33d57733427", 1200),
    alt: "Sunlit living room with soft neutral seating",
    title: "The long room",
    note: "Where the day slows down",
    category: "Interiors",
    aspect: "aspect-[4/5]",
  },
  {
    number: "02",
    src: image("1505691938895-1758d7feb511", 1200),
    alt: "A calm bedroom in warm, natural light",
    title: "A bed for slow mornings",
    note: "Linen, light and no alarm",
    category: "Interiors",
    aspect: "aspect-[3/2]",
  },
  {
    number: "03",
    src: image("1584132967334-10e028bd69f7", 1200),
    alt: "A quiet garden pool surrounded by greenery",
    title: "The pool at rest",
    note: "Before the first swim of the day",
    category: "Outdoors",
    aspect: "aspect-[4/5]",
  },
  {
    number: "04",
    src: image("1600566753086-00f18fb6b3ea", 1200),
    alt: "A considered seating corner inside the residence",
    title: "A corner to settle into",
    note: "A book, a chair, a little silence",
    category: "Interiors",
    aspect: "aspect-square",
  },
  {
    number: "05",
    src: image("1618773928121-c32242e63f39", 1200),
    alt: "A guest room with warm evening light",
    title: "Room to breathe",
    note: "The quietest room in the house",
    category: "Interiors",
    aspect: "aspect-[3/2]",
  },
  {
    number: "06",
    src: image("1578683010236-d716f9a3f461", 1200),
    alt: "Garden greenery and soft outdoor shadows",
    title: "Garden shadows",
    note: "The shapes the afternoon makes",
    category: "Outdoors",
    aspect: "aspect-[4/5]",
  },
  {
    number: "07",
    src: image("1551882547-ff40c63fe5fa", 1200),
    alt: "Close detail of soft linen and bedroom textures",
    title: "Small comforts",
    note: "Details you feel before you notice",
    category: "Details",
    aspect: "aspect-[4/3]",
  },
  {
    number: "08",
    src: image("1600210492486-724fe5c67fb0", 1200),
    alt: "Warm interior textures and natural materials",
    title: "Stone and timber",
    note: "The house in its natural colours",
    category: "Details",
    aspect: "aspect-[4/5]",
  },
  {
    number: "09",
    src: image("1596394516093-501ba68a0ba6", 1200),
    alt: "A quiet interior vignette with thoughtful objects",
    title: "A place for everything",
    note: "Nothing extra, nothing missing",
    category: "Details",
    aspect: "aspect-[3/2]",
  },
  {
    number: "10",
    src: image("1600607687920-4e2a09cf159d", 1200),
    alt: "Sunlight falling across a calm interior",
    title: "Sun across the floor",
    note: "The house at its warmest hour",
    category: "Interiors",
    aspect: "aspect-[4/5]",
  },
  {
    number: "11",
    src: image("1611892440504-42a792e24d32", 1200),
    alt: "Open outdoor space framed by trees",
    title: "The view beyond",
    note: "Open sky, green hills, deep air",
    category: "Outdoors",
    aspect: "aspect-[3/2]",
  },
  {
    number: "12",
    src: image("1516426122078-c23e76319801", 1200),
    alt: "A wide African landscape at golden hour",
    title: "Hills at golden hour",
    note: "Musanze, turning violet",
    category: "Musanze",
    aspect: "aspect-[4/5]",
  },
  {
    number: "13",
    src: image("1507525428034-b723cf961d3e", 1200),
    alt: "Still water catching the last of the light",
    title: "Still water",
    note: "The lakes beyond the town",
    category: "Musanze",
    aspect: "aspect-[4/3]",
  },
  {
    number: "14",
    src: image("1547471080-7cc2caa01a7e", 1200),
    alt: "Wildlife in the green landscape around Musanze",
    title: "Wild company",
    note: "A reminder of where you are",
    category: "Musanze",
    aspect: "aspect-[4/5]",
  },
  {
    number: "15",
    src: image("1582719508461-905c673771fd", 1200),
    alt: "An outdoor lounge made for long evenings",
    title: "After the sun goes",
    note: "Firelight and unhurried conversation",
    category: "Outdoors",
    aspect: "aspect-[3/2]",
  },
];

const chapters = [
  {
    time: "06:45",
    title: "First light",
    text: "Coffee on the veranda while the hills hold on to the mist.",
    src: image("1445019980597-93fa8acb246c", 1000),
    alt: "A quiet morning scene in warm light",
  },
  {
    time: "13:20",
    title: "The long afternoon",
    text: "The pool, a book and absolutely nowhere else to be.",
    src: image("1542314831-068cd1dbfeeb", 1000),
    alt: "A peaceful afternoon beside the water",
  },
  {
    time: "19:05",
    title: "Embers",
    text: "The fire pit takes over as the sky turns from gold to violet.",
    src: image("1571896349842-33c89424de2d", 1000),
    alt: "A warm evening scene at the residence",
  },
];

function JournalSeal({ className = "" }) {
  return (
    <div
      className={`relative grid h-[112px] w-[112px] place-items-center rounded-full border border-[#2f2f24]/15 bg-[#f9f5f3] shadow-[0_16px_40px_rgba(47,47,36,0.14)] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full animate-[spin_34s_linear_infinite] motion-reduce:animate-none"
      >
        <defs>
          <path
            id="gallery-seal-path"
            d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
          />
        </defs>
        <text className="fill-[#2f2f24] text-[7.6px] uppercase tracking-[0.24em]">
          <textPath href="#gallery-seal-path" startOffset="0">
            Ubuntu Residence · Visual journal · Musanze ·
          </textPath>
        </text>
      </svg>
      <div className="text-center">
        <p className="font-display text-[20px] italic leading-none text-[#87826e]">
          est.
        </p>
        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#2f2f24]">
          2026
        </p>
      </div>
    </div>
  );
}

function Lightbox({
  photos: collection,
  index,
  onClose,
  onSelect,
  onStep,
  closeRef,
}) {
  const photo = collection[index];
  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ubuntu Residence photo gallery"
      className="fixed inset-0 z-[100] flex flex-col bg-[#16170f]/95 text-cream backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex shrink-0 items-center justify-between gap-4 border-b border-cream/10 px-5 py-4 sm:px-8">
        <div className="flex items-baseline gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/55">
            Visual journal
          </p>
          <p className="text-[11px] tabular-nums text-cream/80" aria-live="polite">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(collection.length).padStart(2, "0")}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-cream/50 hover:bg-cream/10"
        >
          <X size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-20">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous photo"
          className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/15 bg-[#16170f]/50 text-cream backdrop-blur transition hover:border-cream/45 hover:bg-cream/10 sm:left-6"
        >
          <ChevronLeft size={22} />
        </button>

        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[calc(100dvh-260px)] max-w-full object-contain shadow-[0_24px_80px_rgba(0,0,0,0.35)]"
        />

        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next photo"
          className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/15 bg-[#16170f]/50 text-cream backdrop-blur transition hover:border-cream/45 hover:bg-cream/10 sm:right-6"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="shrink-0 border-t border-cream/10 px-5 py-4 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b8b09a]">
              {photo.category}
            </p>
            <p className="mt-1 font-display text-[24px] italic leading-none text-cream sm:text-[28px]">
              {photo.title}
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-cream/50">
              {photo.note}
            </p>
          </div>

          <p className="hidden text-[10px] uppercase tracking-[0.16em] text-cream/40 sm:block">
            Use ← → to wander · Esc to close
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
              className={`h-12 w-[68px] shrink-0 overflow-hidden transition sm:h-14 sm:w-[84px] ${
                itemIndex === index
                  ? "opacity-100 ring-1 ring-cream/80 ring-offset-2 ring-offset-[#16170f]"
                  : "opacity-35 hover:opacity-75"
              }`}
            >
              <img
                src={item.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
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
  const [menuPinned, setMenuPinned] = useState(false);
  const [menuHeight, setMenuHeight] = useState(0);
  const [menuTop, setMenuTop] = useState(0);
  const closeButtonRef = useRef(null);
  const collectionRef = useRef(null);
  const menuSlotRef = useRef(null);
  const menuRef = useRef(null);

  const filteredPhotos = useMemo(
    () =>
      activeCategory === "All"
        ? photos
        : photos.filter((photo) => photo.category === activeCategory),
    [activeCategory],
  );

  const counts = useMemo(
    () =>
      categories.reduce((result, category) => {
        result[category] =
          category === "All"
            ? photos.length
            : photos.filter((photo) => photo.category === category).length;
        return result;
      }, {}),
    [],
  );

  useEffect(() => {
    const collection = collectionRef.current;
    const slot = menuSlotRef.current;
    const menu = menuRef.current;
    if (!collection || !slot || !menu) return undefined;

    const NAV_OFFSET = 104;
    const footer = document.querySelector("footer");
    let frame = 0;
    let cancelled = false;

    const apply = () => {
      frame = 0;
      if (cancelled) return;

      const height = menu.offsetHeight;
      if (height > 0) {
        setMenuHeight((current) => (current === height ? current : height));
      }

      const shouldPin = slot.getBoundingClientRect().top <= NAV_OFFSET;
      const boundary = footer
        ? footer.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY;
      const clampedTop = Math.round(
        Math.min(NAV_OFFSET, boundary - height),
      );

      setMenuPinned((current) => (current === shouldPin ? current : shouldPin));
      setMenuTop((current) => (current === clampedTop ? current : clampedTop));
    };

    const schedule = () => {
      if (frame || cancelled) return;
      frame = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("scroll", schedule, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", schedule);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;
    observer?.observe(menu);
    observer?.observe(collection);
    if (footer) observer?.observe(footer);

    document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      cancelled = true;
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("scroll", schedule, { capture: true });
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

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
  }, [lightboxIndex, filteredPhotos.length]);

  function chooseCategory(category) {
    setActiveCategory(category);
    setLightboxIndex(null);
  }

  function stepLightbox(direction) {
    setLightboxIndex((current) => {
      if (current === null) return current;
      return (
        (current + direction + filteredPhotos.length) % filteredPhotos.length
      );
    });
  }

  return (
    <div className="gallery-page" style={{ backgroundColor: CREAM }}>
      {/* Light editorial cover */}
      <section className="relative isolate overflow-hidden">
        <div
          className="pointer-events-none absolute -right-40 top-8 h-[520px] w-[520px] rounded-full border border-[#2f2f24]/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 top-36 h-[330px] w-[330px] rounded-full border border-[#87826e]/20"
          aria-hidden="true"
        />

        <div className="container-page relative pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-16">
          <div className="grid gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-10">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="h-px w-12 bg-[#2f2f24]/30" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#2f2f24]/55">
                  Gallery · Vol. 01
                </p>
              </div>

              <h1 className="mt-8 max-w-[780px] font-display text-[clamp(3.7rem,8.3vw,8.2rem)] leading-[0.86] tracking-[-0.055em] text-[#2f2f24]">
                <span className="block">The quiet</span>
                <span className="mt-2 block pl-[0.16em] italic text-[#87826e]">
                  frames.
                </span>
              </h1>

              <p className="mt-8 max-w-[470px] text-[14px] leading-[1.9] text-[#2f2f24]/65 sm:text-[15px]">
                Not a room tour — a visual diary. Soft mornings, warm stone,
                open skies and the little in-between moments that make the
                residence feel like home.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  href="#collection"
                  className="group inline-flex items-center gap-3 border-b border-[#2f2f24]/35 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2f2f24] transition hover:border-[#2f2f24]"
                >
                  Wander the collection
                  <ArrowDown
                    size={14}
                    className="transition group-hover:translate-y-0.5"
                  />
                </a>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#2f2f24]/45">
                  {photos.length} photographs · Musanze, Rwanda
                </p>
              </div>

              <dl className="mt-12 grid max-w-[500px] grid-cols-3 gap-5 border-t border-[#2f2f24]/12 pt-6">
                {[
                  ["Place", "Musanze"],
                  ["Light", "All day"],
                  ["Mood", "Unhurried"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#2f2f24]/40">
                      {label}
                    </dt>
                    <dd className="mt-2 font-display text-[18px] italic text-[#2f2f24]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="relative mx-auto w-full max-w-[520px] pb-12 pl-3 sm:pl-10">
                <div
                  className="absolute -left-2 top-10 h-[72%] w-[78%] bg-[#ded5c7] sm:-left-6"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden bg-[#cec5b5]">
                  <img
                    src={heroImage}
                    alt="The residence framed by palms"
                    fetchPriority="high"
                    className="hero-image aspect-[4/5] w-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
                </div>

                <div className="absolute -bottom-2 right-0 w-[48%] border-[9px] border-[#f9f5f3] bg-[#f9f5f3] shadow-[0_20px_50px_rgba(47,47,36,0.16)] sm:-right-7">
                  <img
                    src={heroDetail}
                    alt="The still pool at the residence"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <JournalSeal className="absolute -bottom-8 left-0 z-20 sm:-left-10" />

                <p className="absolute right-3 top-5 [writing-mode:vertical-rl] text-[9px] font-semibold uppercase tracking-[0.28em] text-cream/90 sm:right-6">
                  Musanze · Rwanda
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="overflow-hidden border-y border-[#2f2f24]/10 py-3">
          <div className="marquee-track whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2f2f24]/45">
            <span>
              Soft light · Warm stone · Linen mornings · Open skies · Quiet
              corners · Slow afternoons · &nbsp;
            </span>
            <span aria-hidden="true">
              Soft light · Warm stone · Linen mornings · Open skies · Quiet
              corners · Slow afternoons · &nbsp;
            </span>
          </div>
        </div>
      </section>

      {/* Filterable photo wall */}
      <section
        id="collection"
        ref={collectionRef}
        className="scroll-mt-[104px] pb-20 pt-14 sm:pt-16 lg:pb-28 lg:pt-20"
      >
        <div className="container-page">
          <Reveal className="flex flex-col gap-6 border-b border-[#2f2f24]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#87826e]">
                The collection
              </p>
              <h2 className="mt-3 font-display text-[34px] leading-[1.03] tracking-[-0.03em] text-[#2f2f24] sm:text-[44px]">
                A house told in{" "}
                <span className="italic text-[#87826e]">fragments.</span>
              </h2>
            </div>
            <p className="max-w-[370px] text-[12px] leading-[1.8] text-[#2f2f24]/55 sm:text-[13px]">
              Choose a chapter, or let the whole collection unfold. Every frame
              can be opened for a closer look.
            </p>
          </Reveal>
        </div>

        <div
          ref={menuSlotRef}
          style={menuPinned ? { height: `${menuHeight}px` } : undefined}
          className="mt-6"
        >
          <div
            ref={menuRef}
            role="region"
            aria-label="Gallery collection menu"
            style={menuPinned ? { top: `${menuTop}px` } : undefined}
            className={`z-30 border-y border-[#2f2f24]/10 bg-[#f9f5f3]/95 py-3 shadow-[0_18px_30px_-30px_rgba(47,47,36,0.65)] backdrop-blur-md ${
              menuPinned ? "fixed inset-x-0 top-[104px]" : "relative"
            }`}
          >
            <div className="mx-auto flex w-full max-w-[1400px] items-center gap-4 px-5 sm:px-8 lg:px-[58px]">
              <p className="hidden shrink-0 font-display text-[17px] italic leading-none text-[#87826e] md:block">
                A house told in fragments.
              </p>
              <span
                className="hidden h-6 w-px shrink-0 bg-[#2f2f24]/12 md:block"
                aria-hidden="true"
              />

              <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2 overflow-x-auto">
                {categories.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => chooseCategory(category)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full border px-4 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] transition sm:py-2 ${
                        active
                          ? "border-[#2f2f24] bg-[#2f2f24] text-[#f9f5f3]"
                          : "border-[#2f2f24]/15 text-[#2f2f24]/60 hover:border-[#2f2f24]/35 hover:text-[#2f2f24]"
                      }`}
                    >
                      {category}
                      <span
                        className={`ml-2 text-[9px] tabular-nums ${
                          active ? "text-[#f9f5f3]/50" : "text-[#2f2f24]/30"
                        }`}
                      >
                        {String(counts[category]).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
                <p className="ml-auto hidden shrink-0 pl-4 font-sans text-[10px] uppercase tracking-[0.14em] text-[#2f2f24]/40 lg:block">
                  Showing {String(filteredPhotos.length).padStart(2, "0")} frames
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container-page">
          <div className="mt-7 columns-2 gap-3 sm:gap-5 lg:columns-3 lg:gap-6">
            {filteredPhotos.map((photo, index) => (
              <Reveal
                key={photo.number}
                delay={(index % 3) * 60}
                className="mb-5 break-inside-avoid lg:mb-7"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${photo.title} in the gallery viewer`}
                  className="group block w-full cursor-zoom-in text-left"
                >
                  <div className="relative overflow-hidden bg-[#ded5c7]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`${photo.aspect} w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.035]`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16170f]/65 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute left-3 top-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-cream/85 mix-blend-difference sm:left-4 sm:top-4">
                      {photo.number}
                    </span>
                    <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:inset-x-4 sm:bottom-4">
                      <p className="font-display text-[15px] italic leading-none text-cream sm:text-[18px]">
                        {photo.note}
                      </p>
                      <p className="mt-2 hidden text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/60 sm:block">
                        {photo.category}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[15px] leading-[1.15] text-[#2f2f24] sm:text-[18px]">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#2f2f24]/40 sm:text-[9px]">
                        {photo.category}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 text-[#2f2f24]/30 transition group-hover:text-[#2f2f24]"
                    />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Three-frame photo essay */}
      <section style={{ backgroundColor: NIGHT }} className="text-cream">
        <div className="container-page py-16 lg:py-24">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#b8b09a]">
                Photo essay · 01
              </p>
              <h2 className="mt-3 max-w-[650px] font-display text-[36px] leading-[1] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
                A day, in{" "}
                <span className="italic text-[#b8b09a]">three frames.</span>
              </h2>
            </div>
            <p className="max-w-[330px] text-[11px] uppercase leading-[1.8] tracking-[0.08em] text-cream/55">
              The residence changes character with the light. These are the
              hours we look forward to most.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-5 lg:mt-16 lg:gap-7">
            {chapters.map((chapter, index) => (
              <Reveal
                key={chapter.time}
                delay={index * 90}
                className={index === 1 ? "md:translate-y-8" : ""}
              >
                <article className="group">
                  <div className="flex items-baseline justify-between border-b border-cream/15 pb-3">
                    <p className="font-display text-[28px] italic leading-none text-[#b8b09a]">
                      {chapter.time}
                    </p>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/35">
                      0{index + 1}
                    </p>
                  </div>
                  <div className="mt-4 overflow-hidden bg-[#3b3b2f]">
                    <img
                      src={chapter.src}
                      alt={chapter.alt}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-[25px] italic leading-none text-cream">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 max-w-[300px] text-[10px] uppercase leading-[1.8] tracking-[0.08em] text-cream/55">
                    {chapter.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Warm closing invitation */}
      <section style={{ backgroundColor: STONE }} className="overflow-hidden">
        <div className="container-page py-16 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
            <Reveal>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#2f2f24]/50">
                A standing invitation
              </p>
              <h2 className="mt-4 max-w-[620px] font-display text-[40px] leading-[0.98] tracking-[-0.035em] text-[#2f2f24] sm:text-[52px] lg:text-[64px]">
                The best frame is the one{" "}
                <span className="italic text-[#87826e]">you step into.</span>
              </h2>
              <p className="mt-7 max-w-[450px] text-[13px] leading-[1.9] text-[#2f2f24]/60 sm:text-[14px]">
                Photographs only take you so far. Come feel the cool stone
                underfoot, hear the garden in the evening, and make a few
                unhurried memories of your own.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/stays"
                  className="inline-flex h-[54px] items-center justify-center gap-2 bg-[#2f2f24] px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f9f5f3] transition hover:bg-[#87826e]"
                >
                  Check availability <ArrowUpRight size={14} />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex h-[54px] items-center justify-center border border-[#2f2f24]/30 px-7 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2f2f24] transition hover:border-[#2f2f24] hover:bg-[#f9f5f3]"
                >
                  Explore the residence
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100} className="relative">
              <div
                className="absolute -right-8 -top-8 hidden h-full w-full bg-[#f9f5f3] sm:block"
                aria-hidden="true"
              />
              <div className="relative mx-auto max-w-[460px]">
                <img
                  src={image("1566073771259-6a8506099945", 1400)}
                  alt="The residence at golden hour"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute -bottom-6 -left-5 max-w-[220px] bg-[#f9f5f3] p-5 shadow-[0_20px_50px_rgba(47,47,36,0.16)] sm:-left-8">
                  <p className="font-display text-[23px] italic leading-none text-[#2f2f24]">
                    Musanze, Rwanda
                  </p>
                  <p className="mt-3 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#2f2f24]/40">
                    1°29′S · 29°38′E
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          photos={filteredPhotos}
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

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Images,
  MapPin,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import BookingCard from "../components/BookingCard.jsx";
import LocationMap from "../components/LocationMap.jsx";
import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import StayCard from "../components/StayCard.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { stays } from "../data/stays.js";
import { getAmenityIcon } from "../lib/amenities.js";
import { pluralize } from "../lib/format.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const houseRules = [
  { label: "Check-in", value: "From 2:00 PM" },
  { label: "Check-out", value: "Before 11:00 AM" },
  { label: "Smoking", value: "Not allowed indoors" },
  { label: "Pets", value: "On request" },
];

export default function StayDetail() {
  const { slug } = useParams();
  const stay = stays.find((item) => item.slug === slug);
  const galleryImages = stay?.gallery ?? [];
  const [lightbox, setLightbox] = useState(null);
  const { isSaved, toggle } = useWishlist();

  useDocumentTitle(
    stay ? `${stay.name}, ${stay.location}` : "Stay not found",
  );

  useEffect(() => {
    setLightbox(null);
  }, [slug]);

  useEffect(() => {
    if (lightbox === null) return undefined;

    function onKeyDown(event) {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") {
        setLightbox((current) => (current + 1) % galleryImages.length);
      }
      if (event.key === "ArrowLeft") {
        setLightbox(
          (current) =>
            (current - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, galleryImages.length]);

  if (!stay) {
    return (
      <div className="container-page py-28 text-center sm:py-36">
        <p className="eyebrow">404 · Stay not found</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-balance text-5xl leading-tight">
          This one seems to have checked out.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-forest/55">
          The stay you're looking for may have moved, or the link is a little
          old. There are plenty more doors to try.
        </p>
        <Link to="/stays" className="btn btn-primary mt-8">
          Browse all stays
        </Link>
      </div>
    );
  }

  const saved = isSaved(stay.id);
  const relatedStays = stays.filter(
    (item) =>
      item.id !== stay.id &&
      (item.region === stay.region || item.type === stay.type),
  );
  const relatedIds = new Set(relatedStays.map((item) => item.id));
  const suggestions = [
    ...relatedStays,
    ...stays.filter(
      (item) => item.id !== stay.id && !relatedIds.has(item.id),
    ),
  ].slice(0, 3);

  return (
    <>
      <section className="pb-6 pt-7">
        <div className="container-page">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-forest/40"
          >
            <Link to="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link to="/stays" className="transition hover:text-forest">
              Stays
            </Link>
            <ChevronRight size={12} />
            <span className="text-forest/70">{stay.location}</span>
          </nav>

          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">
                {stay.type} · {stay.region}
              </p>
              <h1 className="mt-2 text-balance text-4xl leading-[1.05] sm:text-5xl">
                {stay.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-forest/55">
                <span className="flex items-center gap-1">
                  <Star size={14} className="fill-gold text-gold" />
                  <span className="font-semibold text-forest">
                    {stay.rating.toFixed(1)}
                  </span>
                  <span>· {stay.reviews} reviews</span>
                </span>
                <span className="hidden h-3.5 w-px bg-forest/15 sm:block" />
                <span className="flex items-center gap-1">
                  <MapPin size={14} />
                  {stay.location}
                </span>
                {stay.superhost && (
                  <span className="rounded-full bg-sand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-pine">
                    Superhost
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggle(stay.id)}
              aria-pressed={saved}
              className="btn btn-outline self-start lg:self-auto"
            >
              <Heart size={16} className={saved ? "fill-clay text-clay" : ""} />
              {saved ? "Saved to wishlist" : "Save to wishlist"}
            </button>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="container-page">
          <div className="relative grid gap-2.5 md:h-[480px] md:grid-cols-4 md:grid-rows-2">
            <button
              type="button"
              onClick={() => setLightbox(0)}
              aria-label={`Open photo gallery (${galleryImages.length} photos)`}
              className="group overflow-hidden rounded-[1.3rem] md:col-span-2 md:row-span-2"
            >
              <img
                src={galleryImages[0]}
                alt={`${stay.name} — main view`}
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.03] md:h-full"
              />
            </button>

            {galleryImages.slice(1, 5).map((photo, index) => (
              <button
                key={photo}
                type="button"
                onClick={() => setLightbox(index + 1)}
                aria-label={`Open photo ${index + 2}`}
                className="group hidden overflow-hidden rounded-[1.3rem] md:block"
              >
                <img
                  src={photo}
                  alt={`${stay.name} — view ${index + 2}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </button>
            ))}

            <button
              type="button"
              onClick={() => setLightbox(0)}
              className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-xs font-semibold text-forest shadow-lg backdrop-blur transition hover:bg-cream md:bottom-4 md:right-4"
            >
              <Images size={14} />
              All {galleryImages.length} photos
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="border-b border-line pb-8">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="font-display text-3xl leading-tight">
                    Hosted by a local
                  </h2>
                  <p className="mt-1.5 text-sm text-forest/55">
                    {pluralize(stay.guests, "guest")} ·{" "}
                    {pluralize(stay.bedrooms, "bedroom")} ·{" "}
                    {pluralize(stay.beds, "bed")} ·{" "}
                    {pluralize(stay.baths, "bath")}
                  </p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sand font-display text-lg text-forest/70">
                  U
                </span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-forest/65">
                {stay.description}
              </p>
              <p className="mt-4 font-display text-xl italic leading-relaxed text-forest/75">
                {stay.tagline}
              </p>
            </div>

            <div className="border-b border-line py-8">
              <h2 className="font-display text-2xl">What this place offers</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {stay.amenities.map((amenity) => {
                  const Icon = getAmenityIcon(amenity);
                  return (
                    <div
                      key={amenity}
                      className="flex items-center gap-3 text-sm text-forest/70"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand text-pine">
                        <Icon size={16} />
                      </span>
                      {amenity}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-b border-line py-8">
              <h2 className="font-display text-2xl">Good to know</h2>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                {houseRules.map((rule) => (
                  <div
                    key={rule.label}
                    className="rounded-xl border border-line bg-white px-4 py-3"
                  >
                    <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/40">
                      {rule.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-forest/75">
                      {rule.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 flex items-center gap-2 text-xs text-forest/45">
                <ShieldCheck size={14} className="text-pine" />
                Free cancellation up to 48 hours before check-in.
              </p>
            </div>

            <div className="py-8">
              <h2 className="font-display text-2xl">Where you'll be</h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-forest/55">
                <MapPin size={14} />
                {stay.location}
              </p>
              <div className="mt-4 overflow-hidden rounded-[1.4rem] border border-line bg-white">
                <LocationMap location={stay.location} />
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <p className="text-xs text-forest/45">
                    Exact address shared after booking.
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      stay.location,
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest transition hover:text-clay"
                  >
                    Get directions
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <aside
            id="book"
            className="order-1 scroll-mt-28 lg:order-2 lg:sticky lg:top-28 lg:self-start"
          >
            <BookingCard stay={stay} />
            <div className="mt-4 flex items-center gap-2.5 rounded-[1.2rem] bg-sand/50 px-4 py-3 text-xs leading-relaxed text-forest/50">
              <Clock size={15} className="shrink-0 text-pine" />
              Most guests book 3–6 weeks ahead for this stay.
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-sand/40 py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Keep looking"
              title="You might also like"
              action={
                <Link
                  to="/stays"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  All stays
                  <ArrowUpRight size={15} />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {suggestions.map((suggestion, index) => (
              <Reveal key={suggestion.id} delay={index * 80}>
                <StayCard stay={suggestion} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photos of ${stay.name}`}
          className="fixed inset-0 z-[70] flex flex-col bg-forest/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-cream">
            <p className="text-sm font-medium">
              {stay.name}
              <span className="ml-2 text-cream/50">
                {lightbox + 1} / {galleryImages.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close gallery"
              className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream transition hover:bg-cream/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
            <button
              type="button"
              onClick={() =>
                setLightbox(
                  (current) =>
                    (current - 1 + galleryImages.length) %
                    galleryImages.length,
                )
              }
              aria-label="Previous photo"
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition hover:bg-cream/20 sm:left-6"
            >
              <ChevronLeft size={22} />
            </button>
            <img
              src={galleryImages[lightbox]}
              alt={`${stay.name} — view ${lightbox + 1}`}
              className="max-h-full max-w-full rounded-xl object-contain"
            />
            <button
              type="button"
              onClick={() =>
                setLightbox((current) => (current + 1) % galleryImages.length)
              }
              aria-label="Next photo"
              className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream backdrop-blur transition hover:bg-cream/20 sm:right-6"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

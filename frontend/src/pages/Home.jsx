import { useRef } from "react";
import {
  ArrowRight,
  BedDouble,
  ChefHat,
  ChevronLeft,
  ChevronRight,
  Flame,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SearchBar from "../components/SearchBar.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const photos = [
  {
    src: "/images/ubuntu-residence/photo-01.jpg",
    alt: "Living room at Ubuntu Residence",
  },
  {
    src: "/images/ubuntu-residence/photo-02.jpg",
    alt: "Ubuntu Residence interior",
  },
  {
    src: "/images/ubuntu-residence/photo-03.jpg",
    alt: "Ubuntu Residence interior",
  },
  {
    src: "/images/ubuntu-residence/photo-04.jpg",
    alt: "Ubuntu Residence in Musanze, Rwanda",
  },
  {
    src: "/images/ubuntu-residence/photo-05.jpg",
    alt: "Ubuntu Residence in Musanze, Rwanda",
  },
];

const testimonials = [
  {
    quote: "The welcoming was perfect and the whole service was amazing.",
    name: "David",
    initials: "D",
    guestType: "Group",
    profileImage: "/images/testimonials/guest-david.jpg",
    avatarClass: "bg-brand/15 text-forest",
  },
  {
    quote:
      "The atmosphere evokes a sense of freedom, calmness, and complete ease.",
    name: "Fred Rwigema",
    initials: "FR",
    guestType: "Guest",
    profileImage: "/images/testimonials/guest-fred.jpg",
    avatarClass: "bg-teal/15 text-forest",
  },
  {
    quote: "The service, the food, and the hospitality were all 10/10.",
    name: "David Kwizera",
    initials: "DK",
    guestType: "Guest",
    profileImage: "/images/testimonials/guest-david-kwizera.jpg",
    avatarClass: "bg-brand text-forest",
  },
  {
    quote:
      "Spending time with my friends in such a quiet and peaceful place made it even more special.",
    name: "Sandra",
    initials: "S",
    guestType: "Group",
    profileImage: "/images/testimonials/guest-sandra.jpg",
    avatarClass: "bg-teal text-white",
  },
  {
    quote:
      "The staff were warm, professional, and always willing to assist whenever needed.",
    name: "Louange",
    initials: "L",
    guestType: "Young couple",
    profileImage: "/images/testimonials/guest-louange.jpg",
    avatarClass: "bg-forest/10 text-forest",
  },
  {
    quote: "Every moment felt thoughtful, comfortable, and welcoming.",
    name: "Joxie",
    initials: "J",
    guestType: "Group",
    profileImage: "/images/testimonials/guest-joxie.jpg",
    avatarClass: "bg-brand/80 text-white",
  },
];

const features = [
  {
    title: "Exclusivity",
    icon: BedDouble,
    details: ["4 KING BED", "7 BATH"],
    description:
      "Ubuntu Residence values serenity, spaciousness, and holistic living.",
  },
  {
    title: "Wellness",
    icon: Flame,
    details: ["HOT TUB", "FIREPLACE"],
    description:
      "Unwind in our private outdoor jacuzzi or cozy up by the fire after your gorilla trekking adventure.",
  },
  {
    title: "Hospitality",
    icon: ChefHat,
    details: ["CHEF", "CLEANING"],
    description:
      "Dedicated local staff at your service to ensure every meal and moment feels like home.",
  },
  {
    title: "Safe & Secure",
    icon: ShieldCheck,
    details: ["24/7 STAFF", "GATED"],
    description:
      "Rest easy with professional round-the-clock security and secure gated parking.",
  },
];

export default function Home() {
  const testimonialTrackRef = useRef(null);
  useDocumentTitle("Luxury 4BR Chalet in Musanze | Ubuntu Residence");

  function moveTestimonial(direction) {
    const track = testimonialTrackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction > 0) {
      track.scrollTo({
        left:
          track.scrollLeft >= maxScroll - 2
            ? 0
            : Math.min(maxScroll, track.scrollLeft + step),
        behavior: "smooth",
      });
      return;
    }

    track.scrollTo({
      left:
        track.scrollLeft <= 2
          ? maxScroll
          : Math.max(0, track.scrollLeft - step),
      behavior: "smooth",
    });
  }

  return (
    <div className="bg-cream text-pine">
      <section className="relative isolate min-h-[720px] overflow-visible bg-forest text-white lg:min-h-[780px]">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/images/ubuntu-residence/home-hero.jpg"
            alt="Ubuntu Residence in Musanze, Rwanda"
            fetchPriority="high"
            className="hero-image h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />
        </div>

        <div className="container-page relative z-10 flex min-h-[720px] items-center pb-32 pt-32 lg:min-h-[780px]">
          <Reveal className="max-w-[740px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/85">
              Musanze, Rwanda
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.8rem,6.8vw,5.6rem)] leading-[1.08] text-white">
              Ikaze - Welcome
            </h1>
            <p className="mt-6 max-w-[650px] text-sm leading-7 text-white/90 sm:text-base">
              Experience the majesty of Musanze with an exclusive stay at
              Ubuntu Residence. Unlike a hotel, you enjoy the entire house to
              yourself, offering total privacy and uninterrupted views of the
              volcanoes. Whether you&apos;re here for the gorillas or a quiet
              retreat, our doors are open.
            </p>
            <Link
              to="/stays"
              className="mt-8 inline-flex min-h-12 items-center gap-3 bg-brand px-6 text-sm font-semibold text-forest transition hover:bg-clay-dark"
            >
              Book your stay <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 translate-y-1/2 px-5 sm:px-8 lg:px-[58px]">
          <div className="mx-auto max-w-[1100px]">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="container-page pb-16 pt-36 sm:pb-20 sm:pt-40 lg:pb-24">
        <Reveal className="mx-auto max-w-[880px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Welcome to Ubuntu Residence
          </p>
          <p className="mt-5 font-display text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.35] text-forest">
            &ldquo;Our home is your home. Feel free, feel at peace, and truly
            feel at home.&rdquo;
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 border-y border-line sm:grid-cols-4">
          {[
            ["8", "Guests"],
            ["4", "Bedrooms"],
            ["4", "King beds"],
            ["7", "Bathrooms"],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-b border-r border-line px-5 py-6 last:border-r-0 odd:border-r sm:border-b-0 sm:py-8"
            >
              <p className="font-display text-3xl text-forest sm:text-4xl">
                {value}
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-pine/60">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              The residence
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-forest sm:text-4xl">
              A stay shaped around you
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, icon: Icon, details, description }, index) => (
              <Reveal key={title} delay={index * 65}>
                <article className="h-full border border-line bg-white p-6 sm:p-7">
                  <Icon size={25} strokeWidth={1.5} className="text-brand" />
                  <h3 className="mt-5 font-display text-xl text-forest">
                    {title}
                  </h3>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
                    {details.join(" · ")}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-pine/75">
                    {description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-clay-dark"
            >
              Discover the residence <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              A closer look
            </p>
            <h2 className="mt-3 font-display text-3xl text-forest sm:text-4xl">
              Pictures of Ubuntu Residence
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:text-clay-dark"
          >
            View all pictures <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid auto-rows-[135px] grid-cols-2 gap-3 sm:auto-rows-[190px] lg:auto-rows-[220px]">
          {photos.map((photo, index) => (
            <Link
              key={photo.src}
              to="/gallery"
              className={`group overflow-hidden bg-sand ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-sand py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Guest testimonials
            </p>
            <h2 className="mt-3 font-display text-3xl text-forest sm:text-4xl">
              We care about your experience, too
            </h2>
          </div>

          <div
            ref={testimonialTrackRef}
            role="region"
            aria-label="Guest testimonials"
            className="no-scrollbar grid auto-cols-[86%] grid-flow-col gap-4 overflow-x-auto snap-x snap-mandatory md:auto-cols-[calc((100%_-_1rem)/2)] lg:auto-cols-[calc((100%_-_2rem)/3)]"
          >
            {testimonials.map(
              ({
                quote,
                name,
                initials,
                guestType,
                profileImage,
                avatarClass,
              }) => (
                <article key={name} className="relative mt-6 snap-start pt-6">
                  <div
                    aria-hidden="true"
                    className={`absolute left-6 top-0 z-10 grid h-14 w-14 place-items-center overflow-hidden rounded-full border-[3px] border-white font-display text-lg shadow-sm ${avatarClass}`}
                  >
                    {initials}
                    <img
                      src={profileImage}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex h-full min-h-[230px] flex-col rounded-2xl border border-line/60 bg-white px-5 pb-5 pt-10 shadow-[0_12px_30px_-20px_rgba(20,37,28,0.3)] sm:px-6">
                    <blockquote className="flex-1 text-sm leading-6 text-pine/75">
                      &ldquo;{quote}&rdquo;
                    </blockquote>
                    <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
                      <div>
                        <p className="text-xs font-semibold text-forest">
                          {name}
                        </p>
                        <p className="mt-1 text-[10px] text-pine/50">
                          {guestType}
                        </p>
                      </div>
                      <div
                        role="img"
                        aria-label="5 out of 5 stars"
                        className="flex shrink-0 gap-0.5 text-brand"
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <Star
                            key={index}
                            size={12}
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => moveTestimonial(-1)}
              aria-label="Previous testimonials"
              className="grid h-10 w-10 place-items-center rounded-full border border-forest/20 text-forest transition hover:border-brand hover:bg-brand hover:text-forest"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => moveTestimonial(1)}
              aria-label="Next testimonials"
              className="grid h-10 w-10 place-items-center rounded-full border border-forest/20 text-forest transition hover:border-brand hover:bg-brand hover:text-forest"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="container-page grid gap-8 py-14 sm:py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Follow Our Story
            </p>
            <a
              href="https://www.instagram.com/ubunturesidencerwanda"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-display text-2xl text-white transition hover:text-brand"
            >
              @ubunturesidencerwanda <ArrowRight size={19} />
            </a>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 bg-brand px-6 text-sm font-semibold text-forest transition hover:bg-clay-dark"
          >
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

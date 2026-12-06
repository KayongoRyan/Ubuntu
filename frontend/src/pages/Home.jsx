import { useEffect, useRef, useState } from "react";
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

const barrioPhotoOffsets = [
  "lg:mt-8",
  "lg:mt-0",
  "lg:mt-6",
  "lg:mt-14",
  "lg:mt-2",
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

const philosophies = [
  {
    title: "Design",
    details: "Lived-in, not staged",
    description:
      "A chalet of quiet materials and carefully chosen details — comfort that feels found, not built.",
  },
  {
    title: "Warmth",
    details: "Soft light, personal touch",
    description:
      "Fireplace, courtyard, and slow evenings turn a stay into a feeling of home.",
  },
  {
    title: "Landscape",
    details: "The hills, always",
    description:
      "The residence is shaped by the hills of Musanze — stay, breathe, belong.",
  },
];

const rooms = [
  {
    name: "The Living Hall",
    guests: "8 guests",
    image: "/images/ubuntu-residence/photo-01.jpg",
    imageAlt: "Living room at Ubuntu Residence",
  },
  {
    name: "The Courtyard",
    guests: "8 guests",
    image: "/images/ubuntu-residence/photo-04.jpg",
    imageAlt: "Private courtyard at Ubuntu Residence",
  },
  {
    name: "The Fireplace",
    guests: "8 guests",
    image: "/images/ubuntu-residence/photo-03.jpg",
    imageAlt: "Fireplace at Ubuntu Residence",
  },
];

export default function Home() {
  const testimonialTrackRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  useDocumentTitle("Luxury 4BR Chalet in Musanze | Ubuntu Residence");

  useEffect(() => {
    if (carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % rooms.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  function moveSlide(direction) {
    setActiveSlide(
      (current) =>
        (current + direction + rooms.length) % rooms.length,
    );
  }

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
      <section
        className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#2f4f3e] text-[#eee5d7]"
        aria-label="Welcome to Ubuntu Residence"
      >
        <div className="absolute inset-0 -z-20">
          <img
            src="/images/ubuntu-residence/home-hero.jpg"
            alt=""
            fetchPriority="high"
            className="hero-image h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-black/40" />

        <div className="relative z-10 flex w-full max-w-[1180px] flex-col items-center px-5 pb-24 pt-[124px] text-center sm:px-8 lg:pb-28 lg:pt-[164px]">
          <div className="w-full max-w-[1040px]">
            <h1 className="font-display text-[clamp(3.4rem,15vw,11.25rem)] leading-[0.92] tracking-[-0.045em]">
              <span>Your</span>{" "}
              <span className="italic">home,</span>
            </h1>

            <div className="mt-9 flex w-full items-start justify-center gap-8 sm:mt-12 sm:justify-around sm:gap-12">
              <p className="font-display text-[clamp(1.9rem,4.6vw,4rem)] italic leading-none text-[#eee5d7]/85">
                Ikaze.
              </p>
              <ul className="flex flex-col gap-1 text-left">
                {[
                  { label: "In the hills.", to: "/location" },
                  { label: "By the fire.", to: "/experience" },
                  { label: "In every room.", to: "/about" },
                  { label: "With us.", to: "/stays" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="group inline-block text-[clamp(1.05rem,2.2vw,1.55rem)] leading-tight text-[#eee5d7] transition hover:text-white"
                    >
                      <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-current">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative isolate flex min-h-[78vh] items-center justify-center overflow-hidden bg-forest text-white"
        aria-label="Boutique N°3 Living Room"
      >
        <img
          src="/images/ubuntu-residence/photo-01.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 flex w-full max-w-[1180px] flex-col items-center px-5 py-24 text-center sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
            Living room
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.01em] text-white">
            The Living Room
          </h2>
          <p className="mt-6 max-w-[620px] text-[15px] leading-8 text-white/85 sm:text-base">
            A quiet corner of the hills where comfort meets stillness — the room where the day slows down and the house exhales.
          </p>
          <Link to="/stays" className="btn btn-primary mt-10">
            Book your stay
          </Link>
        </div>
      </section>

      <section className="bg-[#f5f2ef] py-16 sm:py-20 lg:py-24" aria-label="Apartments">
        <div className="container-page">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Apartments
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-forest sm:text-4xl">
              Nine ways to stay
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, index) => (
              <Reveal key={room.name} delay={index * 65}>
                <article className="group relative flex min-h-[260px] items-center justify-center overflow-hidden border border-line bg-white">
                  <img
                    src={room.image}
                    alt={room.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <p className="relative z-10 px-6 py-10 text-center font-display text-[clamp(1.8rem,3vw,2.6rem)] italic leading-[1.05] text-white">
                    {room.name}
                  </p>
                  <p className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                    {room.guests}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20 lg:py-24">
        <Reveal className="mx-auto max-w-[880px] text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Hi, I&apos;m the host
          </p>
          <blockquote className="mt-5 font-display text-[clamp(1.7rem,3.8vw,3rem)] leading-[1.35] text-forest">
            &ldquo;I believe a temporary home deserves just as much care as your
            own home.&rdquo;
          </blockquote>
          <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-8 text-pine/75 sm:text-base">
            Every stay at Ubuntu Residence is hosted slowly and personally — before,
            during, and after your visit, as if it were our own home.
          </p>
          <Link to="/stays" className="btn btn-primary mt-8">
            Book your stay
          </Link>
        </Reveal>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-page">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              The philosophy
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-forest sm:text-4xl">
              Designed to be lived in
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {philosophies.map(({ title, details, description }, index) => (
              <Reveal key={title} delay={index * 65}>
                <article className="h-full border border-line bg-white p-6 text-center sm:p-7">
                  <h3 className="font-display text-xl text-forest">{title}</h3>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
                    {details}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-pine/75">
                    {description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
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

      <section
        className="relative overflow-hidden bg-forest text-white"
        aria-label="Rooms and suites"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocusCapture={() => setCarouselPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setCarouselPaused(false);
          }
        }}
      >
        <div className="container-page py-16 sm:py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-16">
            <div className="max-w-[1180px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
                Rooms &amp; suites
              </p>
              <h2
                id="rooms-suites-heading"
                className="mt-6 font-display text-[clamp(3.2rem,10vw,10rem)] font-normal leading-[0.92] tracking-[-0.01em] text-white uppercase"
              >
                <span className="block">Rooms &amp;</span>
                <span className="block pl-10">{" Suites"}</span>
              </h2>
            </div>
            <Reveal className="max-w-[560px]">
              <p className="text-[15px] leading-8 text-white/70 sm:text-base">
                The residence is arranged as a sequence of quiet rooms and open
                skies: the living hall, the sleeping quarters, and the private
                courtyards that frame the hills. Whether you gather for slow
                mornings, sleep off the fireplace, or let the courtyard host
                your evenings, the rooms at Ubuntu Residence are shaped around
                comfort, privacy, and the landscape.
              </p>
            </Reveal>
          </div>
        </div>

        <div>
          <div className="relative overflow-hidden">
            <div
              className="flex w-full transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {Array.from({ length: rooms.length * 2 }, (_, index) => {
                const room = rooms[index % rooms.length];
                return (
                  <div
                    key={`${room.name}-${index}`}
                    className="relative aspect-[16/9] w-full max-w-[1056px] shrink-0 overflow-hidden rounded-[8px]"
                  >
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/60" />

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                      <h3 className="max-w-[560px] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-normal uppercase leading-[0.95] text-white">
                        {room.name}
                      </h3>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                        {room.guests}
                      </p>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6 sm:pb-8">
                      <Link
                        to="/stays"
                        className="inline-flex min-h-[44px] items-center justify-center bg-white px-6 text-[11px] font-bold uppercase tracking-[0.16em] text-forest transition hover:bg-white/90"
                      >
                        View rooms
                      </Link>
                    </div>

                    <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => moveSlide(-1)}
                        aria-label="Previous room"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/55 text-white transition hover:bg-white hover:text-forest"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSlide(1)}
                        aria-label="Next room"
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/55 text-white transition hover:bg-white hover:text-forest"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>


      <section className="overflow-hidden bg-cream py-20 sm:py-24 lg:py-[120px]" aria-labelledby="welcome-ubuntu">
        <div className="container-page">
          <h2
            id="welcome-ubuntu"
            className="mx-auto max-w-[940px] text-center font-display text-[clamp(3.4rem,10.5vw,9.75rem)] italic leading-[0.88] text-forest"
          >
            Welcome to{" "}
            <span className="block text-brand">Ubuntu</span>
          </h2>

          <div className="no-scrollbar -mx-5 mt-8 overflow-x-auto pb-4 sm:-mx-8 lg:-mt-12 lg:-mx-10">
            <div className="flex min-w-max items-start gap-4 px-5 sm:gap-6 sm:px-8 lg:gap-8 lg:px-10">
              {photos.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`w-[72vw] shrink-0 sm:w-[44vw] lg:w-[300px] ${barrioPhotoOffsets[index]}`}
                >
                  <div className="aspect-square overflow-hidden bg-sand">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-[820px] text-center lg:mt-16">
            <h3 className="font-sans text-[clamp(1.65rem,3.5vw,3rem)] font-semibold uppercase leading-[1.05] tracking-[0.01em] text-forest">
              A private home in Musanze. Musanze in every direction.
            </h3>
            <p className="mx-auto mt-6 max-w-[620px] text-[15px] leading-8 text-pine/70 sm:text-base">
              A stay here only makes sense if you feel part of the place. Ubuntu
              Residence is built around our commitment to guests, neighbours, and
              the landscape — a slower, more thoughtful way of living, closely
              tied to the hills and people of Musanze.
            </p>
            <Link
              to="/location"
              className="mt-10 inline-flex min-h-12 items-center justify-center bg-brand px-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest transition hover:bg-clay-dark hover:text-cream"
            >
              Explore the neighbourhood
            </Link>
          </div>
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

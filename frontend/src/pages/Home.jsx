import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Flame,
  Pause,
  Play,
  ShowerHead,
  Sparkles,
  Star,
  Waves,
} from "lucide-react";
import { Link } from "react-router-dom";
import MusanzeMap from "../components/MusanzeMap.jsx";
import Reveal from "../components/Reveal.jsx";
import { stays } from "../data/stays.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const heroImage =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80";

const natureImages = [
  {
    src: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=80",
    alt: "Wildlife in the African bush",
    className:
      "col-span-2 aspect-[276/205] sm:col-span-1 lg:absolute lg:left-[7.85%] lg:top-[4.6%] lg:z-0 lg:h-[32.4%] lg:w-[19.17%]",
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
    alt: "A quiet pool at a private villa",
    className:
      "col-span-2 aspect-[386/205] sm:col-span-1 lg:absolute lg:left-[69.2%] lg:top-[9%] lg:z-0 lg:h-[32.4%] lg:w-[26.8%]",
  },
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
    alt: "A calm, considered bedroom",
    className:
      "col-span-2 aspect-[221/285] sm:col-span-1 lg:absolute lg:left-[4%] lg:top-[50.5%] lg:z-20 lg:h-[45.1%] lg:w-[15.3%]",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
    alt: "An open living space at a stay",
    className:
      "col-span-2 aspect-[221/285] sm:col-span-1 lg:absolute lg:left-[76.8%] lg:top-[37%] lg:z-20 lg:h-[45.1%] lg:w-[15.3%]",
  },
];

const collageImages = [
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    alt: "Softly lit lounge framed by tall windows",
    className:
      "col-span-2 aspect-[4/3] sm:col-span-2 sm:aspect-[16/10] lg:absolute lg:left-[46%] lg:top-[6%] lg:h-[38%] lg:w-[27%]",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=80",
    alt: "Guest bedroom with a tufted sofa",
    className:
      "col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-square lg:absolute lg:left-[71%] lg:top-[58%] lg:h-[42%] lg:w-[29%]",
  },
  {
    src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80",
    alt: "Whitewashed steps above the water",
    className:
      "aspect-[4/5] sm:aspect-[3/4] lg:absolute lg:left-[75%] lg:top-0 lg:h-[52%] lg:w-[25%]",
  },
  {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    alt: "Warm light over calm water",
    className:
      "aspect-[4/5] sm:col-span-2 sm:aspect-[16/10] lg:absolute lg:left-[46%] lg:top-[46%] lg:h-[30%] lg:w-[23%]",
  },
];

const amenities = [
  { icon: Waves, label: "Hot tub" },
  { icon: Flame, label: "Fireplace" },
  { icon: BedDouble, label: "4 king bed" },
  { icon: ShowerHead, label: "7 bath" },
  { icon: Sparkles, label: "Chef" },
];

const locationHighlights = [
  "Mountain",
  "River",
  "Rural",
  "Village",
  "Gated community",
  "Private garden",
];

const testimonials = [
  {
    quote:
      "Our home is your home. Feel free, feel at peace, and truly feel at home.",
    name: "Ubuntu Residence",
    stay: "Musanze, Rwanda",
  },
  {
    quote:
      "Experience holistic living, personalized service, and the authentic spirit of “Ubuntu” — a stay where cultural warmth meets contemporary ease...",
    name: "Ubuntu Residence",
    stay: "Musanze, Rwanda",
  },
  {
    quote:
      "Perfect for families, friends & professionals seeking serenity, modern comfort, & cultural warmth near Volcanoes.",
    name: "Ubuntu Residence",
    stay: "Musanze, Rwanda",
  },
  {
    quote:
      "Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR sanctuary.",
    name: "Ubuntu Residence",
    stay: "Musanze, Rwanda",
  },
  {
    quote:
      "Ubuntu Residence values serenity, spaciousness, and holistic living.",
    name: "Ubuntu Residence",
    stay: "Musanze, Rwanda",
  },
];

const hostImages = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
];

const reelVideoSources = [
  {
    src: "https://assets.mixkit.co/active_storage/video_items/100174/1721166924/100174-video-360.mp4",
    poster:
      "https://assets.mixkit.co/active_storage/video_items/100174/1721166924/100174-video-thumb-360-0.jpg",
  },
  {
    src: "https://assets.mixkit.co/videos/40657/40657-360.mp4",
    poster: "https://assets.mixkit.co/videos/40657/40657-thumb-360-0.jpg",
  },
  {
    src: "https://assets.mixkit.co/videos/51501/51501-360.mp4",
    poster: "https://assets.mixkit.co/videos/51501/51501-thumb-360-0.jpg",
  },
  {
    src: "https://assets.mixkit.co/videos/51791/51791-360.mp4",
    poster: "https://assets.mixkit.co/videos/51791/51791-thumb-360-0.jpg",
  },
  {
    src: "https://assets.mixkit.co/videos/51502/51502-360.mp4",
    poster: "https://assets.mixkit.co/videos/51502/51502-thumb-360-0.jpg",
  },
  {
    src: "https://assets.mixkit.co/videos/26112/26112-360.mp4",
    poster: "https://assets.mixkit.co/videos/26112/26112-thumb-360-0.jpg",
  },
];

function Marquee() {
  const line = "SERENITY ↟ SPACIOUSNESS ↟ HOLISTIC LIVING ↟ ";
  return (
    <div className="overflow-hidden bg-clay py-2 text-cream" aria-hidden="true">
      <div className="marquee-track whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.22em]">
        <span>{line.repeat(4)}</span>
        <span>{line.repeat(4)}</span>
      </div>
    </div>
  );
}

function ReelVideoCard({ reel }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <article className="group relative aspect-[383/680] w-[230px] shrink-0 overflow-hidden sm:w-[300px] lg:w-[383px]">
      <video
        ref={videoRef}
        src={reel.src}
        poster={reel.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={`${playing ? "Pause" : "Play"} video for ${reel.name}`}
        className="absolute inset-0 z-10 flex items-center justify-center transition hover:bg-forest/20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cream"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cream/60 bg-forest/50 text-cream backdrop-blur-sm transition group-hover:scale-105">
          {playing ? (
            <Pause size={20} className="fill-current" />
          ) : (
            <Play size={20} className="ml-0.5 fill-current" />
          )}
        </span>
      </button>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100" />
      <Link
        to={`/stays/${reel.slug}`}
        className="absolute bottom-6 left-6 z-20 translate-y-2 text-[11px] font-medium uppercase tracking-[0.18em] text-cream opacity-0 transition hover:text-white focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
      >
        {reel.name}
      </Link>
    </article>
  );
}

export default function Home() {
  useDocumentTitle("Luxury 4BR Chalet in Musanze | Ubuntu Residence");

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const activeTestimonial = testimonials[testimonialIndex];

  const reelVideos = stays.slice(0, 6).map((stay, index) => ({
    ...reelVideoSources[index],
    name: stay.name,
    slug: stay.slug,
  }));

  return (
    <>
      {/* Full-bleed hero with the reference site's centred editorial stack */}
      <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-clay lg:min-h-[738px]">
        <img
          src={heroImage}
          alt="A quiet lodge framed by palms"
          fetchPriority="high"
          className="hero-image absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-clay/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25" />

        <div className="container-page relative z-10 flex flex-col items-center py-28 text-center text-cream sm:py-32">
          <h1 className="display-title max-w-[1120px] text-[clamp(2.6rem,6.2vw,4.6rem)]">
            Ikaze - Welcome
          </h1>
          <p className="mt-7 max-w-[900px] text-[clamp(1rem,2.3vw,2.1rem)] font-light leading-snug tracking-[0.01em]">
            Experience the majesty of Musanze with an exclusive stay at Ubuntu Residence.
          </p>
          <Link to="/stays" className="outline-btn mt-10 border-cream/80 text-cream hover:bg-cream hover:text-forest">
            Book Now
          </Link>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/65">
            <span className="inline-flex items-center gap-2">
              <Star size={12} className="fill-gold text-gold" /> 8 Guests
            </span>
            <span>4 Bedrooms</span>
            <span>7 Bathrooms</span>
          </div>
        </div>
      </section>

      {/* Recharge section: a full-width editorial collage with centred copy */}
      <section className="bg-forest py-16 text-cream lg:py-0">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-0">
          <div className="relative grid grid-cols-2 gap-6 lg:block lg:h-[632px] lg:gap-0">
            <div className="col-span-2 lg:absolute lg:left-[23.2%] lg:top-[13.6%] lg:z-10 lg:w-[34.5%]">
              <h2 className="display-title text-[clamp(2rem,3.4vw,2.6rem)] lg:text-[40px] lg:leading-[1.05]">
                The entire house to yourself
              </h2>
            </div>

            <div className="hidden text-cream lg:absolute lg:left-[67%] lg:top-[4.6%] lg:z-10 lg:block lg:h-[13.4%] lg:w-[4.3%]">
              <svg viewBox="0 0 60 85" className="h-full w-full" aria-hidden="true">
                <path
                  d="M30 84V34M30 34 8 60M30 34l22 26M30 34 14 20M30 34 46 20M30 34V8"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="none"
                />
                <circle cx="30" cy="8" r="6" stroke="currentColor" strokeWidth="1" fill="none" />
              </svg>
            </div>

            {natureImages.map((image) => (
              <div key={image.src} className={image.className}>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}

            <div className="col-span-2 lg:absolute lg:left-[27%] lg:top-[46%] lg:z-10 lg:w-[38.3%]">
              <p className="text-[11px] leading-[1.85] tracking-[0.05em] text-cream/75">
                Unlike a hotel, you enjoy the entire house to yourself, offering total privacy and uninterrupted views of the volcanoes. Whether you&apos;re here for the gorillas or a quiet retreat, our doors are open.
              </p>
            </div>

            <div className="col-span-2 lg:absolute lg:left-[27%] lg:top-[68.5%] lg:z-10 lg:w-[46%]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-cream/20 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-cream/55">
                <span>Entire house</span>
                <span>Volcano views</span>
                <span>Gorilla trekking</span>
                <span>Quiet retreat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial collage: bold statement, story notes and a black-and-white image wall */}
      <section
        id="destinations"
        className="scroll-mt-[104px] min-h-screen bg-cream py-20 lg:h-screen lg:overflow-hidden lg:py-0"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:max-w-none lg:px-0">
          <div className="relative lg:h-screen">
            <Reveal className="max-w-[560px] lg:absolute lg:left-[5.4%] lg:top-[16%] lg:z-30 lg:w-[38%]">
              <h2 className="font-sans text-[clamp(2.8rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-pine">
                Beyond Stays.
                <br />
                Pure Ubuntu.
              </h2>
              <p className="mt-6 max-w-[320px] text-[15px] leading-[1.65] text-pine/75">
                Timeless black and white moments from the residence, framed by volcanoes and quiet.
              </p>
              <Link
                to="/#reviews"
                className="mt-8 inline-flex items-center rounded-full bg-[#1f1f1f] px-6 py-3 text-[13px] font-medium text-cream transition-colors duration-300 hover:bg-clay"
              >
                See the Stories
              </Link>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:absolute lg:inset-0 lg:z-0 lg:mt-0 lg:block">
              {collageImages.map((image) => (
                <div
                  key={image.src}
                  className={`overflow-hidden rounded-[8px] bg-forest/10 ${image.className}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split feature: half-bleed photograph on the left, amenity row on the right */}
      <section className="grid bg-pine text-cream lg:grid-cols-2">
        <div className="relative min-h-[380px] overflow-hidden lg:min-h-[502px]">
          <img
            src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80"
            alt="Guests unwinding after a day outdoors"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
          <Reveal>
            <p className="font-subtitle text-[clamp(1rem,1.7vw,1.5rem)] font-bold uppercase tracking-[0.04em] text-cream">
              Highlights
            </p>
            <h2 className="display-title mt-4 max-w-[560px] text-[clamp(2rem,3vw,2.5rem)]">
              Amenities
            </h2>
            <div className="mt-12 grid grid-cols-3 gap-x-4 gap-y-9 sm:grid-cols-5">
              {amenities.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center">
                  <Icon size={46} strokeWidth={0.9} className="text-cream/85" />
                  <span className="mt-4 text-[9px] font-medium uppercase leading-relaxed tracking-[0.13em] text-cream/70">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Testimonials: editorial quote carousel with progress rule and arrows */}
      <section id="reviews" className="scroll-mt-[104px] bg-[#f1f1f1] py-20 lg:py-28">
        <div className="container-page">
          <div className="border-t border-pine/15" />
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-pine/60">
            /Testimonials
          </p>

          <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[200px_minmax(0,1fr)]">
            <div
              aria-hidden="true"
              className="hidden select-none font-display text-[120px] leading-[0.62] text-pine/10 lg:block"
            >
              “
            </div>

            <div className="min-w-0">
              <span
                aria-hidden="true"
                className="mb-2 block select-none font-display text-[64px] leading-[0.5] text-pine/10 lg:hidden"
              >
                “
              </span>

              <div className="min-h-[155px] max-w-[840px] sm:min-h-[100px] lg:min-h-[132px]">
                <blockquote
                  key={testimonialIndex}
                  aria-live="polite"
                  className="quote-swap text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.32] tracking-[-0.015em] text-pine"
                >
                  {activeTestimonial.quote}
                </blockquote>
              </div>

              <div className="mt-12 max-w-[840px]">
                <div
                  className="relative h-[3px] w-full bg-pine/15"
                  role="group"
                  aria-label="Testimonial progress"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 bg-pine transition-[width] duration-500 ease-out"
                    style={{
                      width: `${((testimonialIndex + 1) / testimonials.length) * 100}%`,
                    }}
                  />
                  {testimonials.map((testimonial, index) => (
                    <button
                      key={testimonial.quote}
                      type="button"
                      onClick={() => setTestimonialIndex(index)}
                      aria-label={`Show testimonial ${index + 1}`}
                      aria-current={index === testimonialIndex ? "true" : undefined}
                      className="absolute inset-y-0 after:absolute after:-inset-y-5 after:left-0 after:right-0 after:content-['']"
                      style={{
                        left: `${(index / testimonials.length) * 100}%`,
                        width: `${100 / testimonials.length}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div
                      data-testimonial-avatar
                      className="flex h-[46px] w-[46px] shrink-0 items-center justify-center bg-pine"
                    >
                      <span className="font-display text-[22px] leading-none text-cream">U</span>
                    </div>
                    <div>
                      <p className="text-[17px] font-semibold leading-none text-pine">
                        {activeTestimonial.name}
                      </p>
                      <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-pine/45">
                        {activeTestimonial.stay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTestimonialIndex((index) => Math.max(0, index - 1))}
                      disabled={testimonialIndex === 0}
                      aria-label="Previous testimonial"
                      className="flex h-10 w-10 items-center justify-center bg-[#e4e4e4] text-pine transition-colors duration-300 hover:bg-[#d8d8d8] disabled:cursor-not-allowed disabled:text-pine/25 disabled:hover:bg-[#e4e4e4]"
                    >
                      <ArrowLeft size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIndex((index) =>
                          Math.min(testimonials.length - 1, index + 1),
                        )
                      }
                      disabled={testimonialIndex === testimonials.length - 1}
                      aria-label="Next testimonial"
                      className="flex h-10 w-10 items-center justify-center bg-[#e4e4e4] text-pine transition-colors duration-300 hover:bg-pine hover:text-cream disabled:cursor-not-allowed disabled:text-pine/25 disabled:hover:bg-[#e4e4e4] disabled:hover:text-pine/25"
                    >
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tall social-style reel: a horizontally scrolling filmstrip */}
      <section className="bg-forest py-16 text-cream lg:py-20">
        <div className="text-center">
          <h2 className="display-title text-[clamp(1.7rem,2.8vw,2.5rem)] text-cream">
            Follow Our Story
          </h2>
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/70">
            @ubunturesidencerwanda
          </p>
        </div>
        <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto px-5 sm:px-8 lg:px-[58px]">
          {reelVideos.map((reel, index) => (
            <ReelVideoCard key={`${reel.slug}-${index}`} reel={reel} />
          ))}
        </div>
      </section>

      {/* Hosts: oversized stacked title beside copy and a paired photo composition */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h1 className="display-title text-[clamp(3.5rem,7vw,5.1rem)] text-pine">
              About host
            </h1>
            <div className="relative mt-10 flex items-end gap-4">
              <img
                src={hostImages[0]}
                alt="Ubuntu management"
                loading="lazy"
                className="aspect-[490/348] w-[66%] object-cover"
              />
              <img
                src={hostImages[1]}
                alt="Ubuntu management outdoors"
                loading="lazy"
                className="aspect-[267/388] w-[32%] object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-center">
            <p className="max-w-[420px] text-[13px] font-bold uppercase leading-[1.9] tracking-[0.02em] text-pine">
              Ubuntu management
            </p>
            <p className="mt-7 max-w-[420px] text-[13px] leading-[1.9] text-pine/65">
              Contact us — Email: ubunturesidenceltd@gmail.com · Phone: +250783833360 · Website: ubunturesidencerwanda.com
            </p>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-pine/55">
              Musanze, Rwanda.
            </p>
            <Link to="/about" className="btn btn-primary mt-8 w-fit">
              Contact us <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Location: circular map illustration on the left, travel notes on the right */}
      <section id="map" className="scroll-mt-[104px] bg-sand/50 py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="mx-auto aspect-square w-full max-w-[601px] overflow-hidden rounded-full border border-clay/20">
              <MusanzeMap className="h-full min-h-0" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="display-title text-[clamp(2rem,3.2vw,2.5rem)] text-pine">
              Map
            </h2>
            <p className="mt-6 max-w-[460px] text-[13px] leading-[1.9] text-pine/65">
              Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR sanctuary. Ideal for leisure, work, or long-term guests, it features two sunlit courtyards, a relaxing jacuzzi, cozy fireplace, fully equipped kitchen, and reliable Wi-Fi.
            </p>
            <div className="mt-9 grid max-w-[520px] gap-x-10 gap-y-5 sm:grid-cols-2">
              {locationHighlights.map((highlight) => (
                <Link
                  key={highlight}
                  to="/stays"
                  className="group border-b border-pine/15 pb-3"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-pine transition group-hover:text-clay">
                    {highlight}
                  </p>
                  <p className="mt-1 text-[11px] text-pine/50">
                    Musanze, Rwanda
                  </p>
                </Link>
              ))}
            </div>
            <Link to="/stays" className="btn btn-primary mt-10 w-fit">
              View more pictures <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

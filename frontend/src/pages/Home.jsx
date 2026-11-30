import { useRef, useState } from "react";
import {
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
import LocationMap from "../components/LocationMap.jsx";
import Reveal from "../components/Reveal.jsx";
import { destinations, stays } from "../data/stays.js";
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

const stayCardOffsets = ["lg:mt-[39px]", "lg:mt-0", "lg:mt-[39px]"];

const amenities = [
  { icon: Waves, label: "Private pool" },
  { icon: Flame, label: "Fire pit" },
  { icon: BedDouble, label: "Luxury king bed" },
  { icon: ShowerHead, label: "Outdoor shower" },
  { icon: Sparkles, label: "Daily housekeeping" },
];

const testimonials = [
  {
    quote:
      "We came for two nights and stayed for five. The team knew every trail — and exactly when to leave us alone.",
    name: "Amina K.",
    stay: "Mara River Lodge",
  },
  {
    quote:
      "The kind of place where breakfast turns into lunch and nobody minds. Our villa felt like it had been waiting for us.",
    name: "Daniel & Wanjiru",
    stay: "Swahili Sands Villa",
  },
  {
    quote:
      "I've stayed in a lot of city hotels. This one got the small things right — the light, the coffee, the quiet.",
    name: "Thandi M.",
    stay: "Table Mountain Retreat",
  },
  {
    quote:
      "Our host sent a dinner recommendation that turned into the best evening of the trip. That's the difference here.",
    name: "Colin R.",
    stay: "The Arusha House",
  },
  {
    quote:
      "Quiet, beautiful and completely unhurried. We have already picked our next stay from the same collection.",
    name: "Leila & Tom",
    stay: "Stone Town Loft",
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
  const line = "LOVED BY TRAVELLERS ↟ HUNDREDS OF 5-STAR REVIEWS ↟ ";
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
  useDocumentTitle("Handpicked stays across Africa");

  const featured = stays.filter((stay) => stay.featured).slice(0, 3);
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
            Stay somewhere worth writing home about
          </h1>
          <p className="mt-7 max-w-[900px] text-[clamp(1rem,2.3vw,2.1rem)] font-light uppercase leading-snug tracking-[0.01em]">
            Handpicked lodges, villas and city hideaways across Africa
          </p>
          <Link to="/stays" className="outline-btn mt-10 border-cream/80 text-cream hover:bg-cream hover:text-forest">
            Book your stay
          </Link>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[10px] font-medium uppercase tracking-[0.18em] text-cream/65">
            <span className="inline-flex items-center gap-2">
              <Star size={12} className="fill-gold text-gold" /> 4.9 average rating
            </span>
            <span>9 destinations</span>
            <span>One considered collection</span>
          </div>
        </div>
      </section>

      {/* Recharge section: a full-width editorial collage with centred copy */}
      <section className="bg-forest py-16 text-cream lg:py-0">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-0">
          <div className="relative grid grid-cols-2 gap-6 lg:block lg:h-[632px] lg:gap-0">
            <div className="col-span-2 lg:absolute lg:left-[23.2%] lg:top-[13.6%] lg:z-10 lg:w-[34.5%]">
              <h2 className="display-title text-[clamp(2rem,3.4vw,2.6rem)] lg:text-[40px] lg:leading-[1.05]">
                Everything you need to recharge in nature
              </h2>
            </div>

            <div className="hidden text-moss lg:absolute lg:left-[67%] lg:top-[4.6%] lg:z-10 lg:block lg:h-[13.4%] lg:w-[4.3%]">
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
              <p className="text-[11px] uppercase leading-[1.85] tracking-[0.05em] text-cream/75">
                Three considered collections, one promise: a place with soul.
                Lodges near the wild, villas by the water and quiet city
                hideaways — each one chosen by us, and worth the journey.
              </p>
            </div>

            <div className="col-span-2 lg:absolute lg:left-[27%] lg:top-[68.5%] lg:z-10 lg:w-[46%]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-cream/20 py-4 text-[10px] font-medium uppercase tracking-[0.16em] text-cream/55">
                <span>Private pools</span>
                <span>Outdoor showers</span>
                <span>Slow mornings</span>
                <span>Room to reconnect</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three stays: title above each image, button below it */}
      <section id="destinations" className="scroll-mt-20 bg-cream py-[52px] lg:py-[39px]">
        <div className="mx-auto grid w-full max-w-[1324px] grid-cols-1 gap-[46px] pl-[23px] pr-[24px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[11px] lg:px-0">
          {featured.map((stay, index) => {
            const shortName = stay.name.split(" ")[0];
            return (
              <Reveal key={stay.id} delay={index * 80} className={stayCardOffsets[index]}>
                <Link
                  to={`/stays/${stay.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <h2
                    aria-label={stay.name}
                    className="display-title text-[22px] font-normal leading-[27.104px] text-pine lg:text-[40px] lg:leading-[49.28px]"
                  >
                    {shortName}
                  </h2>

                  <div className="relative mt-[8px] aspect-[343/374] w-full overflow-hidden rounded-[10px] lg:sticky lg:top-[238px] lg:z-10 lg:mt-[14px] lg:aspect-[434/423]">
                    <img
                      src={stay.image}
                      alt={stay.location}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[rgba(47,47,36,0.18)]"
                    />
                  </div>

                  <span className="relative z-20 mt-[24px] flex h-[59px] w-[166px] items-center justify-center rounded-[10px] border border-forest bg-cream text-center text-[17px] font-medium leading-normal tracking-[0.02em] text-forest transition group-hover:bg-forest group-hover:text-cream lg:mt-[28px] lg:h-[68px] lg:w-[212px] lg:text-[18.7px]">
                    Learn more
                  </span>
                </Link>
              </Reveal>
            );
          })}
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
            <p className="text-[clamp(1rem,1.7vw,1.5rem)] font-light uppercase tracking-[0.04em] text-moss">
              Featured amenities
            </p>
            <h2 className="display-title mt-4 max-w-[560px] text-[clamp(2rem,3vw,2.5rem)]">
              For travellers seeking a slower escape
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

      {/* Guest stories: a staggered three-column wall of review cards */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="container-page">
          <h2 className="display-title text-center text-[clamp(2rem,3.2vw,2.9rem)] text-pine">
            What guests <br /> are saying
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal
                key={testimonial.name}
                delay={index * 70}
                className={index % 2 === 0 ? "md:mt-16" : ""}
              >
                <figure className="flex h-full flex-col border-t border-pine/25 pt-6">
                  <div className="flex gap-1 text-clay">
                    {Array.from({ length: 5 }).map((_, star) => (
                      <Star key={star} size={12} className="fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-[13px] leading-[1.9] text-pine/80">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-7 text-[10px] font-medium uppercase tracking-[0.16em] text-pine/55">
                    {testimonial.name} <span className="mx-1 text-moss">·</span>{" "}
                    {testimonial.stay}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tall social-style reel: a horizontally scrolling filmstrip */}
      <section className="bg-forest py-16 text-cream lg:py-20">
        <div className="text-center">
          <h2 className="display-title text-[clamp(1.7rem,2.8vw,2.5rem)] text-moss">
            Real experiences
          </h2>
          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.2em] text-moss/70">
            At Ubuntu Stays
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
              Meet your <br /> hosts
            </h1>
            <div className="relative mt-10 flex items-end gap-4">
              <img
                src={hostImages[0]}
                alt="A Ubuntu Stays host"
                loading="lazy"
                className="aspect-[490/348] w-[68%] object-cover"
              />
              <img
                src={hostImages[1]}
                alt="A Ubuntu Stays host outdoors"
                loading="lazy"
                className="aspect-[267/388] w-[34%] object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-center">
            <p className="max-w-[420px] text-[13px] font-medium uppercase leading-[1.9] tracking-[0.02em] text-pine">
              We are the people behind Ubuntu Stays — travellers who kept
              coming home with the same story: the best places were always the
              ones somebody took the time to recommend.
            </p>
            <p className="mt-7 max-w-[420px] text-[13px] leading-[1.9] text-pine/65">
              So we started visiting every stay ourselves. We look for hosts
              who care about the small things, houses with a point of view, and
              the kind of welcome that stays with you long after you leave.
            </p>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.16em] text-pine/55">
              We can&apos;t wait to host you
            </p>
            <Link to="/about" className="btn btn-primary mt-8 w-fit">
              Contact us <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Location: circular map illustration on the left, travel notes on the right */}
      <section className="bg-sand/50 py-20 lg:py-24">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="mx-auto aspect-square w-full max-w-[601px] overflow-hidden rounded-full border border-clay/20">
              <LocationMap location="Across Africa" className="h-full min-h-0" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="display-title text-[clamp(2rem,3.2vw,2.5rem)] text-pine">
              Our location
            </h2>
            <p className="mt-6 max-w-[460px] text-[13px] leading-[1.9] text-pine/65">
              Our stays sit near the places worth travelling for — old towns,
              empty beaches, national parks and the quiet in between. Here is
              where to begin.
            </p>
            <div className="mt-9 grid max-w-[520px] gap-x-10 gap-y-5 sm:grid-cols-2">
              {destinations.slice(0, 6).map((destination) => (
                <Link
                  key={destination.name}
                  to={`/stays?destination=${encodeURIComponent(destination.name)}`}
                  className="group border-b border-pine/15 pb-3"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-pine transition group-hover:text-clay">
                    {destination.name}
                  </p>
                  <p className="mt-1 text-[11px] text-pine/50">
                    {destination.country} · {destination.stays} stays
                  </p>
                </Link>
              ))}
            </div>
            <Link to="/stays" className="btn btn-primary mt-10 w-fit">
              Explore stays <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

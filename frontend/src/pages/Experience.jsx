import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ExperienceMap from "../components/ExperienceMap.jsx";
import MusanzeMap from "../components/MusanzeMap.jsx";
import Reveal from "../components/Reveal.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const image = (id, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

const CREAM = "#f9f5f3";
const OLIVE = "#22231b";
const LOCATION = "#2f2f24";
const MUTED = "#87826e";

const nearby = [
  {
    name: "Volcanoes National Park",
    detail: "Mountain gorillas, 20 minutes away",
  },
  {
    name: "Twin Lakes Burera & Ruhondo",
    detail: "Quiet water below the volcanoes, 25 minutes away",
  },
  {
    name: "Lake Kivu",
    detail: "Golden-hour shoreline, 1 hour 20 minutes away",
  },
  {
    name: "Musanze town",
    detail: "Markets, cafés and everyday life, 10 minutes away",
  },
  {
    name: "Iby’Iwacu Cultural Village",
    detail: "Music, craft and local stories, 20 minutes away",
  },
];

const moments = [
  {
    src: image("1547471080-7cc2caa01a7e", 1000),
    alt: "Wildlife in the African bush",
    title: "Safari days",
    text: "Set out early, return with stories worth retelling over dinner.",
    className:
      "col-span-1 lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:row-span-3",
  },
  {
    src: image("1516426122078-c23e76319801", 1000),
    alt: "African landscape at golden hour",
    title: "Volcanic trails",
    text: "A landscape of forested slopes, crater lakes and open sky.",
    className:
      "col-span-1 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:row-span-3 lg:translate-y-8",
  },
  {
    src: image("1505691938895-1758d7feb511", 900),
    alt: "A calm, considered bedroom",
    title: "Slow mornings",
    text: "Unhurried time at the residence, with coffee and mountain air.",
    className:
      "col-span-1 lg:col-span-4 lg:col-start-1 lg:row-start-4 lg:row-span-3 lg:-translate-y-6",
  },
  {
    src: image("1590490360182-c33d57733427", 1000),
    alt: "Sunlit modern interior",
    title: "Evenings in",
    text: "A warm, quiet place to gather after a day out in Musanze.",
    className:
      "col-span-1 lg:col-span-4 lg:col-start-9 lg:row-start-4 lg:row-span-3 lg:translate-y-2",
  },
];

const foodScenes = [
  {
    src: image("1505691938895-1758d7feb511", 800),
    alt: "Warm morning light inside the residence",
    eyebrow: "Morning",
    title: "Musanze Market",
    text: "A kaleidoscope of produce, baskets and the day’s first cup of coffee.",
    subheading: "Market notes",
    items: [
      "Pyrethrum fields and terraced hills",
      "Fresh banana, avocado and papaya",
      "Local honey and mountain coffee",
    ],
  },
  {
    src: image("1520250497591-112f2f40a3f4", 800),
    alt: "Still water at a quiet retreat",
    eyebrow: "Afternoon",
    title: "Twin Lakes",
    text: "A quiet shoreline between Burera and Ruhondo, with the volcanoes as a backdrop.",
    subheading: "Lakeside notes",
    items: [
      "Boat rides on still water",
      "Village walks and birdwatching",
      "Golden hour over the ridges",
    ],
  },
  {
    src: image("1516426122078-c23e76319801", 800),
    alt: "Landscape lit by late afternoon sun",
    eyebrow: "Evening",
    title: "Iby’Iwacu",
    text: "Stories, song and craft shared by the community beside the park boundary.",
    subheading: "Cultural notes",
    items: [
      "Traditional dance and drumming",
      "Local guides and family stories",
      "Handmade baskets and beadwork",
    ],
  },
];

const driveTimes = [
  ["Volcanoes National Park", "20 min"],
  ["Musanze town", "10 min"],
  ["Twin Lakes Burera & Ruhondo", "25 min"],
  ["Lake Kivu", "1 hr 20 min"],
  ["Kigali International Airport", "2 hr 15 min"],
];

function Label({ children, className = "", style }) {
  return (
    <p
      className={`text-[11px] font-semibold uppercase leading-[1.7] tracking-[0.14em] ${className}`}
      style={style}
    >
      {children}
    </p>
  );
}

function BodyText({ children, className = "" }) {
  return (
    <p
      className={`text-[12px] uppercase leading-[1.8] tracking-[0.06em] sm:text-[13px] ${className}`}
    >
      {children}
    </p>
  );
}

function DisplayHeading({ children, className = "" }) {
  return (
    <h2
      className={`font-display text-[34px] leading-[1.08] uppercase sm:text-[43px] ${className}`}
    >
      {children}
    </h2>
  );
}

export default function Experience() {
  useDocumentTitle("Experience");

  return (
    <div style={{ backgroundColor: CREAM }}>
      {/* Dark editorial hero — guide on the left, nearby list on the right */}
      <section style={{ backgroundColor: OLIVE }} className="text-cream">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-[7%] lg:py-24">
          <Reveal className="flex flex-col">
            <h1 className="font-display text-[46px] leading-none uppercase sm:text-[58px]">
              Explore
            </h1>
            <BodyText className="mt-8 max-w-[440px] text-cream/85">
              Our residence sits in the heart of Musanze, surrounded by volcanic
              peaks, mountain forests and lakes. Use this as your guide to the
              places we return to again and again.
            </BodyText>
            <BodyText className="mt-6 max-w-[380px] text-cream/85">
              Looking for more recommendations? Ask us — we are always happy to
              share a favourite corner of Rwanda.
            </BodyText>

            <div className="mt-10 border-t border-cream/15 pt-6">
              <Label className="text-cream/60">Close by</Label>
              <p className="mt-2 text-[12px] uppercase leading-[1.9] tracking-[0.08em] text-cream/80">
                Kinigi trailhead · Musanze market · Twin Lakes · Iby’Iwacu
              </p>
            </div>

            <div className="mt-auto hidden pt-12 lg:block">
              <Link
                to="/stays"
                className="inline-flex items-center gap-2 border-b border-cream/40 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:border-cream"
              >
                Plan your stay <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <DisplayHeading className="mb-6 text-cream">What’s nearby</DisplayHeading>
            <div>
              {nearby.map((place, index) => (
                <div
                  key={place.name}
                  className={`flex flex-col gap-1 border-cream/15 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 ${
                    index === 0 ? "border-t" : ""
                  } border-b last:border-b-0`}
                >
                  <p className="font-display text-[22px] leading-[1.15] uppercase text-cream sm:text-[24px]">
                    {place.name}
                  </p>
                  <p className="max-w-[230px] text-[11px] uppercase leading-[1.7] tracking-[0.1em] text-cream/70 sm:text-right">
                    {place.detail}
                  </p>
                </div>
              ))}
            </div>
            <Link
              to="/stays"
              className="mt-8 inline-flex items-center gap-2 border-b border-cream/40 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:border-cream lg:hidden"
            >
              Plan your stay <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="container-page pb-16 lg:pb-24">
          <Reveal delay={180}>
            <div className="mx-auto max-w-[760px] border border-cream/15 bg-[#2a2b21] p-3 sm:p-5">
              <ExperienceMap className="w-full" />
            </div>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-cream/50">
              An illustrated guide to Musanze and the surrounding highlands
            </p>
          </Reveal>
        </div>
      </section>

      {/* Short cream transition copy */}
      <section style={{ backgroundColor: CREAM }}>
        <div className="container-page py-14 lg:py-20">
          <Reveal className="mx-auto max-w-[820px]">
            <BodyText className="text-center text-pine/75">
              While Musanze may feel a little off the usual route, it is the
              gateway to some of Rwanda’s most remarkable landscapes — and a
              wonderful place to come home to at the end of the day.
            </BodyText>
          </Reveal>
        </div>
      </section>

      {/* Asymmetric editorial collage */}
      <section style={{ backgroundColor: CREAM }} className="pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal className="mx-auto mb-12 max-w-[720px] text-center">
            <Label className="text-pine/60">Field notes</Label>
            <h2
              className="mt-4 font-display text-[34px] leading-[1.05] uppercase sm:text-[44px]"
              style={{ color: LOCATION }}
            >
              A few moments from the region
            </h2>
            <p className="mt-5 text-[13px] leading-[1.8] text-pine/65">
              Small scenes and everyday details that make this corner of
              northern Rwanda feel memorable.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:h-[820px] lg:grid-cols-12 lg:grid-rows-6 lg:gap-5">
            {moments.map((moment, index) => (
              <Reveal
                key={moment.title}
                delay={index * 80}
                className={moment.className}
              >
                <div className="group relative h-full w-full min-h-[210px] overflow-hidden bg-[#5b5a49] lg:min-h-0">
                  <img
                    src={moment.src}
                    alt={moment.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22231b]/80 via-[#22231b]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-cream sm:p-5">
                    <p className="font-display text-[20px] uppercase leading-none sm:text-[24px]">
                      {moment.title}
                    </p>
                    <p className="mt-2 max-w-[260px] text-[10px] uppercase leading-[1.7] tracking-[0.08em] text-cream/80 sm:text-[11px]">
                      {moment.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal
              delay={200}
              className="col-span-2 flex flex-col justify-center py-6 text-center lg:col-span-4 lg:col-start-5 lg:row-span-4 lg:row-start-2 lg:py-0"
            >
              <h3
                className="font-display text-[28px] leading-[1.08] uppercase sm:text-[34px]"
                style={{ color: LOCATION }}
              >
                Close to everything,
                <br />
                a world away
              </h3>
              <p className="mx-auto mt-5 max-w-[340px] text-[11px] uppercase leading-[1.8] tracking-[0.06em] text-pine/60 sm:text-[12px]">
                Gorilla forests, twin lakes and highland trails — all within a
                short drive of the residence.
              </p>
              <p
                className="mt-6 font-display text-[22px] uppercase sm:text-[26px]"
                style={{ color: MUTED }}
              >
                Musanze, Rwanda
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Three-column food / scene guide */}
      <section style={{ backgroundColor: CREAM }} className="pb-20 lg:pb-28">
        <div className="container-page">
          <Reveal className="mb-12 flex flex-col gap-5 border-t border-[#2f2f24]/15 pt-10 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="font-display text-[36px] leading-[1.05] uppercase sm:text-[44px]"
              style={{ color: LOCATION }}
            >
              A taste of
              <br />
              Northern Rwanda
            </h2>
            <p className="max-w-[330px] text-[13px] leading-[1.8] text-pine/65">
              Three simple scenes to make room for when you stay with us — from
              market morning to a cultural evening.
            </p>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {foodScenes.map((scene, index) => (
              <Reveal key={scene.title} delay={index * 90}>
                <div className="aspect-[4/3] overflow-hidden bg-[#5b5a49]">
                  <img
                    src={scene.src}
                    alt={scene.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <p
                  className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: MUTED }}
                >
                  {scene.eyebrow}
                </p>
                <h3
                  className="mt-3 font-display text-[24px] leading-[1.1] uppercase sm:text-[26px]"
                  style={{ color: LOCATION }}
                >
                  {scene.title}
                </h3>
                <p className="mt-4 max-w-[330px] text-[13px] leading-[1.8] text-pine/70">
                  {scene.text}
                </p>
                <Label className="mt-8" style={{ color: MUTED }}>
                  {scene.subheading}
                </Label>
                <ul className="mt-3 space-y-2">
                  {scene.items.map((item) => (
                    <li
                      key={item}
                      className="text-[12px] uppercase leading-[1.8] tracking-[0.04em] text-pine/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark location section with drive times and map */}
      <section style={{ backgroundColor: LOCATION }} className="text-cream">
        <div className="container-page py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[8%]">
            <Reveal>
              <Label className="text-cream/55">Our location</Label>
              <DisplayHeading className="mt-5 text-cream">Musanze, Rwanda</DisplayHeading>
              <BodyText className="mt-7 max-w-[420px] text-cream/85">
                Ubuntu Residence is tucked into a quiet neighbourhood, close to
                the road toward Kinigi and the national park. The times below are
                approximate drives from our front door.
              </BodyText>
              <div className="mt-10 border-t border-cream/15">
                {driveTimes.map(([place, time]) => (
                  <div
                    key={place}
                    className="flex items-baseline justify-between gap-6 border-b border-cream/15 py-3"
                  >
                    <p className="text-[12px] uppercase leading-[1.7] tracking-[0.08em] text-cream/80">
                      {place}
                    </p>
                    <p className="shrink-0 font-display text-[16px] uppercase text-cream/70">
                      {time}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-[340px] overflow-hidden sm:h-[440px] lg:h-full lg:min-h-[520px]">
                <MusanzeMap className="h-full w-full" />
              </div>
              <p className="mt-5 text-[11px] uppercase leading-[1.8] tracking-[0.12em] text-cream/55">
                Kinigi · Musanze · Rwanda
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: CREAM }}>
        <div className="container-page flex flex-col items-start justify-between gap-6 py-14 sm:flex-row sm:items-center">
          <div>
            <Label className="text-pine/60">Ready to visit?</Label>
            <h2
              className="mt-3 font-display text-[30px] uppercase leading-[1.1] sm:text-[38px]"
              style={{ color: LOCATION }}
            >
              Make Musanze your base
            </h2>
          </div>
          <Link to="/stays" className="btn btn-primary">
            Check availability <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}

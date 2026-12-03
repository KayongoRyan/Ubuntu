import { ArrowRight, ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import MusanzeMap from "../components/MusanzeMap.jsx";
import MusanzeRegionalMap from "../components/MusanzeRegionalMap.jsx";
import Reveal from "../components/Reveal.jsx";
import { driveTimes, nearby } from "../data/location.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const travelTimeByPlace = new Map(driveTimes);

export default function Location() {
  useDocumentTitle("Location | Musanze, Rwanda");

  return (
    <div className="bg-cream text-pine">
      <section className="relative isolate overflow-hidden bg-forest text-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-56 h-[620px] w-[620px] rounded-full border border-cream/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-36 h-[460px] w-[460px] rounded-full border border-cream/10"
        />

        <div className="container-page grid min-h-[calc(100dvh-76px)] items-center gap-12 py-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:py-24">
          <Reveal className="relative z-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sage">
              Northern Province · Rwanda
            </p>
            <h1 className="mt-6 max-w-[650px] font-sans text-[clamp(3.2rem,6.6vw,6rem)] font-medium leading-[0.98] tracking-[-0.055em]">
              Close to the wild.
              <br />
              <em className="font-display font-normal tracking-[-0.04em]">
                At home in Musanze.
              </em>
            </h1>
            <p className="mt-7 max-w-[440px] text-sm leading-7 text-cream/75">
              A thoughtful base for Volcanoes National Park, quiet lakeside
              afternoons and the everyday rhythm of northern Rwanda.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#nearby"
                className="inline-flex items-center gap-2 rounded-full bg-clay px-6 py-3.5 text-xs font-semibold text-cream transition hover:bg-clay-dark"
              >
                Explore nearby <ArrowRight size={15} />
              </a>
              <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-cream/65">
                <MapPin size={14} className="text-gold" />
                Musanze, Rwanda
              </p>
            </div>
          </Reveal>

          <Reveal delay={130} className="relative">
            <div className="relative mx-auto max-w-[600px] rotate-[1deg] border border-cream/20 bg-cream p-2 shadow-[0_35px_80px_-40px_rgba(0,0,0,0.7)] sm:p-4">
              <MusanzeRegionalMap className="w-full" />
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 bg-cream px-4 py-3 text-forest shadow-lg sm:bottom-5 sm:left-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-clay">
                  <MapPin size={17} />
                </span>
                <span>
                  <span className="block text-[9px] uppercase tracking-[0.16em] text-pine/55">
                    Your starting point
                  </span>
                  <span className="mt-1 block font-display text-lg leading-none">
                    Musanze
                  </span>
                </span>
              </div>
            </div>
            <p className="mt-10 text-right text-[9px] uppercase tracking-[0.17em] text-cream/45">
              Illustrated regional guide · not to scale
            </p>
          </Reveal>
        </div>
      </section>

      <section id="nearby" className="scroll-mt-8 py-20 sm:py-24 lg:py-28">
        <div className="container-page">
          <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
                The region, within reach
              </p>
              <h2 className="mt-4 max-w-[720px] font-display text-[clamp(2.7rem,5vw,4.7rem)] leading-[1.02] text-forest">
                Make room for a little wonder.
              </h2>
            </div>
            <p className="max-w-[420px] text-sm leading-7 text-pine/70 lg:justify-self-end">
              From a forest morning to a slow afternoon in town, Musanze makes
              it easy to choose your own pace. Drive times are approximate.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((place, index) => {
              const time = travelTimeByPlace.get(place.name) ?? place.travelTime;

              return (
                <Reveal key={place.name} delay={index * 65}>
                  <article
                    className={`group relative flex min-h-[250px] flex-col justify-between overflow-hidden border border-pine/10 p-6 sm:min-h-[280px] sm:p-8 ${
                      index === 0
                        ? "bg-sand"
                        : index === 2
                          ? "bg-forest text-cream"
                          : "bg-cream"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -right-4 -top-10 font-display text-[130px] leading-none transition duration-500 group-hover:-translate-y-2 ${
                        index === 2 ? "text-cream/5" : "text-clay/5"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div className="relative flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-clay">
                        {time ? "A short journey" : "Local culture"}
                      </span>
                      {time && (
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] ${
                            index === 2 ? "text-cream/65" : "text-pine/55"
                          }`}
                        >
                          <Clock size={12} />
                          {time}
                        </span>
                      )}
                    </div>
                    <div className="relative mt-12">
                      <h3
                        className={`max-w-[300px] font-display text-[27px] leading-[1.05] sm:text-[30px] ${
                          index === 2 ? "text-cream" : "text-forest"
                        }`}
                      >
                        {place.name}
                      </h3>
                      <p
                        className={`mt-3 max-w-[320px] text-xs leading-6 ${
                          index === 2 ? "text-cream/70" : "text-pine/65"
                        }`}
                      >
                        {place.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-sand py-20 sm:py-24 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
              Getting here
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.7rem,4.5vw,4.2rem)] leading-[1.04] text-forest">
              A scenic road north.
            </h2>
            <p className="mt-6 max-w-[430px] text-sm leading-7 text-pine/70">
              Most guests arrive by road from Kigali. Once you’re in Musanze,
              the town and the region’s best-known sights are close by.
            </p>

            <div className="mt-9 border-t border-pine/15">
              {driveTimes.map(([place, time], index) => (
                <div
                  key={place}
                  className="flex items-center justify-between gap-5 border-b border-pine/15 py-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-display text-sm italic text-clay">
                      0{index + 1}
                    </span>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-pine/80">
                      {place}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-lg text-forest">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden border border-cream bg-cream p-2 shadow-[0_28px_70px_-45px_rgba(34,35,27,0.45)] sm:p-3">
              <MusanzeMap className="h-[360px] w-full sm:h-[480px]" />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[360px] text-[10px] uppercase leading-[1.8] tracking-[0.12em] text-pine/55">
                Use the map to orient yourself in Musanze. Contact us for
                detailed arrival guidance.
              </p>
              <a
                href="https://www.openstreetmap.org/search?query=Musanze%2C%20Rwanda"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-clay transition hover:text-forest"
              >
                Open map <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-forest px-5 py-20 text-center text-cream sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/10"
        />
        <Reveal className="container-page relative">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage">
            Your home in the highlands
          </p>
          <h2 className="mx-auto mt-5 max-w-[760px] font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[1.04]">
            Let the journey bring you here.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/stays"
              className="inline-flex items-center gap-3 rounded-full bg-clay px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-cream transition hover:bg-clay-dark"
            >
              Book your stay <ArrowRight size={15} />
            </Link>
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-cream/75 transition hover:text-cream"
            >
              Explore Musanze <ArrowRight size={15} />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

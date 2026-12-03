import { ArrowRight, BedDouble, MapPin, ShieldCheck, Wifi } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const photos = Array.from(
  { length: 6 },
  (_, index) =>
    `/images/ubuntu-residence/photo-${String(index + 1).padStart(2, "0")}.jpg`,
);

const amenityGroups = [
  { title: "Pool & spa facilities", items: ["Outdoor hot tub"] },
  {
    title: "Parking & facilities",
    items: [
      "Gated community",
      "Parking",
      "Parking option included",
      "Private garden",
      "Private porch",
      "Shared garden",
    ],
  },
  {
    title: "Services",
    items: ["Breakfast included", "Housekeeper included", "Laundry service included"],
  },
  {
    title: "Policies",
    items: [
      "Accessible 24/7",
      "Children welcome",
      "Low allergen environment",
      "Suitable for events",
      "Pets allowed only after arrangement",
      "Smoking not allowed",
      "Suitable for seniors or individuals with limited mobility",
      "Wheelchair accessible",
    ],
  },
  {
    title: "Location features",
    items: ["Mountain", "River", "Rural", "Village"],
  },
  {
    title: "Bathroom & laundry",
    items: [
      "Bathroom and laundry room",
      "Bed linen",
      "Blow dryer",
      "Clothes dryer",
      "Essentials",
      "Iron and board",
      "Shower",
      "Towel set",
      "Washing machine",
    ],
  },
  { title: "Heating & cooling", items: ["Fireplace"] },
  { title: "Entertainment", items: ["Stereo system", "TV satellite"] },
  { title: "Internet & office", items: ["Wireless Broadband Internet"] },
  {
    title: "Kitchen & dining",
    items: [
      "Blender",
      "Coffee machine",
      "Cooking utensils",
      "Grill",
      "Kitchen stove",
      "Oven",
      "Refrigerator",
      "Spices",
      "Water cooler",
      "Water purifier",
    ],
  },
  {
    title: "Home Safety",
    items: [
      "Buzzer",
      "Doorman",
      "Fire extinguisher",
      "First aid kit",
      "Security system",
      "Smoke detector",
    ],
  },
];

const houseRules = [
  "Pets allowed only after arrangement",
  "Events allowed",
  "Smoking not allowed",
  "Children welcome",
  "Housekeeper included",
  "Low allergen environment",
  "Suitable for seniors or individuals with limited mobility",
  "Wheelchair accessible",
];

export default function About() {
  useDocumentTitle("Overview | Ubuntu Residence");

  return (
    <div className="bg-white text-pine">
      <section className="relative isolate flex min-h-[480px] items-end overflow-hidden bg-forest text-white sm:min-h-[560px]">
        <img
          src={photos[0]}
          alt="Ubuntu Residence in Musanze, Rwanda"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
        <div className="container-page relative z-10 pb-10 pt-28 sm:pb-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
            Chalet · Musanze, Rwanda
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.8rem,6vw,5rem)] leading-tight">
            Ubuntu Residence
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/stays" className="btn btn-primary">
              Check availability <ArrowRight size={15} />
            </Link>
            <Link
              to="/gallery"
              className="btn border border-white/75 text-white transition hover:bg-white hover:text-forest"
            >
              View pictures
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <Reveal>
            <div className="flex flex-wrap gap-x-7 gap-y-3 border-b border-line pb-6 text-sm text-pine/75">
              <span>8 Guests</span>
              <span>4 Bedrooms</span>
              <span>4 Beds</span>
              <span>7 Bathrooms</span>
            </div>
            <div className="mt-7 max-w-[760px] space-y-4 text-[15px] leading-7 text-pine/80">
              <p>
                Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR
                sanctuary. Ideal for leisure, work, or long-term guests, it
                features two sunlit courtyards, a relaxing jacuzzi, cozy
                fireplace, fully equipped kitchen, and reliable Wi-Fi.
              </p>
              <p>
                Perfect for families, friends &amp; professionals seeking
                serenity, modern comfort, &amp; cultural warmth near Volcanoes.
              </p>
              <p>
                Experience holistic living, personalized service, and the
                authentic spirit of “Ubuntu”— a stay where cultural warmth
                meets contemporary ease.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="border border-line p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand">
                Highlights
              </p>
              <ul className="mt-5 space-y-4">
                {[
                  [MapPin, "Parking"],
                  [ShieldCheck, "Pets welcome"],
                  [Wifi, "Wireless Broadband Internet"],
                ].map(([Icon, label]) => (
                  <li key={label} className="flex items-center gap-3 text-sm">
                    <Icon size={17} className="text-brand" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-12 sm:py-16">
        <div className="container-page">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Ubuntu Residence
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">
                Pictures
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-clay-dark"
            >
              Explore all pictures <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {photos.slice(0, 3).map((photo, index) => (
              <Link
                key={photo}
                to="/gallery"
                className={`group overflow-hidden bg-white ${
                  index === 0 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <img
                  src={photo}
                  alt={
                    index === 0
                      ? "Living room at Ubuntu Residence"
                      : "Ubuntu Residence, Musanze"
                  }
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12 sm:py-16">
        <Reveal className="border-b border-line pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Sleeping Arrangements
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            4 King-size beds
          </h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-pine/65">
            <BedDouble size={17} className="text-brand" />
            Four bedrooms · Four beds
          </p>
        </Reveal>
      </section>

      <section className="bg-sand py-12 sm:py-16">
        <div className="container-page">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              The residence
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">
              Amenities
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenityGroups.map(({ title, items }, index) => (
              <Reveal key={title} delay={(index % 3) * 55}>
                <article className="h-full border border-line bg-white p-5 sm:p-6">
                  <h3 className="font-display text-lg text-forest">{title}</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-pine/70">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            House Rules
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">
            Before you arrive
          </h2>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {houseRules.map((rule) => (
              <li key={rule} className="py-3 text-sm text-pine/75">
                {rule}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
            Policy and notes
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest">Your stay</h2>
          <div className="mt-5 space-y-5 border-y border-line py-5 text-sm leading-6 text-pine/75">
            <div>
              <h3 className="font-semibold text-forest">Check-in</h3>
              <p>03:00 PM</p>
            </div>
            <div>
              <h3 className="font-semibold text-forest">Check-out</h3>
              <p>11:00 AM</p>
            </div>
            <div>
              <h3 className="font-semibold text-forest">Payment schedule</h3>
              <p>50% of the total amount is due at time of reservation.</p>
              <p>The remaining amount is to be paid 1 day(s) before arrival.</p>
            </div>
            <div>
              <h3 className="font-semibold text-forest">Cancellation Policy</h3>
              <p>All paid prepayments are non-refundable.</p>
            </div>
            <div>
              <h3 className="font-semibold text-forest">Security deposit</h3>
              <p>No security deposit is due.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

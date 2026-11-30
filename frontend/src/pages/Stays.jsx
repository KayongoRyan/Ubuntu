import { useEffect, useMemo, useState } from "react";
import { RotateCcw, SearchX } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import Reveal from "../components/Reveal.jsx";
import StayCard from "../components/StayCard.jsx";
import { stayDestinations, stayTypes, stays } from "../data/stays.js";
import { formatDate } from "../lib/format.js";
import { useDocumentTitle } from "../lib/useDocumentTitle.js";

const DEFAULT_MAX_PRICE = 450;

export default function Stays() {
  useDocumentTitle("Find your stay");
  const [searchParams, setSearchParams] = useSearchParams();
  const destinationParam = searchParams.get("destination") ?? "";
  const guestsParam = Number(searchParams.get("guests")) || 0;
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const dateLabel =
    checkIn && checkOut
      ? `${formatDate(checkIn)} – ${formatDate(checkOut)}`
      : null;

  const [destination, setDestination] = useState(destinationParam);
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(DEFAULT_MAX_PRICE);
  const [sort, setSort] = useState("recommended");

  useEffect(() => {
    setDestination(destinationParam);
  }, [destinationParam]);

  function handleDestination(value) {
    setDestination(value);
    const next = new URLSearchParams(searchParams);
    if (value) next.set("destination", value);
    else next.delete("destination");
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setDestination("");
    setType("All");
    setMaxPrice(DEFAULT_MAX_PRICE);
    setSort("recommended");
    setSearchParams({}, { replace: true });
  }

  const filteredStays = useMemo(() => {
    const list = stays.filter(
      (stay) =>
        (!destination || stay.destination === destination) &&
        (type === "All" || stay.type === type) &&
        stay.price <= maxPrice &&
        (!guestsParam || stay.guests >= guestsParam),
    );

    switch (sort) {
      case "price-asc":
        return list.sort((a, b) => a.price - b.price);
      case "price-desc":
        return list.sort((a, b) => b.price - a.price);
      case "rating":
        return list.sort((a, b) => b.rating - a.rating);
      default:
        return list.sort(
          (a, b) =>
            Number(b.featured) - Number(a.featured) || b.rating - a.rating,
        );
    }
  }, [destination, type, maxPrice, sort, guestsParam]);

  const heading = destination
    ? `Stays in ${destination}`
    : "Every stay in the collection";

  return (
    <>
      <PageHeader
        eyebrow="The collection"
        title="Find your kind of stay"
        description="Nine small places with big character. Filter by place, style and budget — then take your time."
      >
        <div className="mt-10 grid gap-4 rounded-[1.5rem] border border-line bg-cream p-5 shadow-lg shadow-forest/5 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.2fr_0.9fr_auto] lg:items-stretch">
          <div className="rounded-xl border border-line bg-white px-4 py-3">
            <label htmlFor="filter-destination" className="field-label block">
              Destination
            </label>
            <select
              id="filter-destination"
              value={destination}
              onChange={(event) => handleDestination(event.target.value)}
              className="field mt-1 w-full cursor-pointer"
            >
              <option value="">All destinations</option>
              {stayDestinations.map((place) => (
                <option key={place} value={place}>
                  {place}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-line bg-white px-4 py-3">
            <label htmlFor="filter-type" className="field-label block">
              Stay type
            </label>
            <select
              id="filter-type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="field mt-1 w-full cursor-pointer"
            >
              {stayTypes.map((stayType) => (
                <option key={stayType} value={stayType}>
                  {stayType === "All" ? "All types" : stayType}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl border border-line bg-white px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="filter-price" className="field-label">
                Max price
              </label>
              <span className="text-xs font-semibold text-forest">
                ${maxPrice} / night
              </span>
            </div>
            <input
              id="filter-price"
              type="range"
              min="100"
              max={DEFAULT_MAX_PRICE}
              step="10"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="mt-3 w-full cursor-pointer accent-clay"
            />
          </div>

          <div className="rounded-xl border border-line bg-white px-4 py-3">
            <label htmlFor="filter-sort" className="field-label block">
              Sort by
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="field mt-1 w-full cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-forest/60 transition hover:border-forest/25 hover:text-forest"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </PageHeader>

      <section className="py-12 sm:py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-forest/45">
                {filteredStays.length}{" "}
                {filteredStays.length === 1 ? "stay" : "stays"}
                {guestsParam
                  ? ` for ${guestsParam} ${guestsParam === 1 ? "guest" : "guests"}`
                  : ""}
              </p>
              <h2 className="mt-1 font-display text-3xl sm:text-4xl">
                {heading}
              </h2>
            </div>
            <p className="text-xs text-forest/40">
              {dateLabel ? `${dateLabel} · ` : ""}Availability confirmed at
              booking
            </p>
          </div>

          {filteredStays.length > 0 ? (
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStays.map((stay, index) => (
                <Reveal key={stay.id} delay={(index % 3) * 70}>
                  <StayCard stay={stay} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-[1.6rem] border border-dashed border-forest/15 bg-sand/40 px-6 py-16 text-center">
              <SearchX size={30} className="mx-auto text-forest/30" />
              <h3 className="mt-4 font-display text-2xl">
                No stays match those filters
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-forest/55">
                Try widening the price range or choosing another destination.
                We add new places every month.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-primary mt-6"
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-[1.5rem] bg-forest px-7 py-8 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-display text-2xl text-cream">
                Not sure which one is right?
              </p>
              <p className="mt-1 text-sm text-cream/55">
                Tell us how you travel and we'll narrow it down.
              </p>
            </div>
            <Link
              to="/contact"
              className="btn bg-cream text-forest hover:bg-sand"
            >
              Talk to a human
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

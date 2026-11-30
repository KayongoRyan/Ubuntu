import { useState } from "react";
import { CalendarDays, Check, ShieldCheck, Star, Users } from "lucide-react";
import {
  formatDate,
  formatPrice,
  getNights,
  todayISO,
} from "../lib/format.js";

export default function BookingCard({ stay }) {
  const today = todayISO();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState("");
  const [reserved, setReserved] = useState(false);

  const nights = getNights(checkIn, checkOut);
  const subtotal = nights * stay.price;
  const serviceFee = nights ? Math.round(subtotal * 0.08) : 0;
  const total = subtotal + serviceFee;

  function handleCheckIn(value) {
    setCheckIn(value);
    setError("");
    if (checkOut && value && checkOut <= value) setCheckOut("");
  }

  function handleCheckOut(value) {
    setCheckOut(value);
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!checkIn || !checkOut || nights <= 0) {
      setError("Choose valid check-in and check-out dates.");
      return;
    }
    setError("");
    setReserved(true);
  }

  if (reserved) {
    return (
      <div className="rounded-[1.6rem] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,37,28,0.35)]">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-pine/10 text-pine">
          <Check size={22} />
        </div>
        <h3 className="mt-5 font-display text-2xl">Request received</h3>
        <p className="mt-2 text-sm leading-relaxed text-forest/60">
          We've held {stay.name} for 24 hours. This is a frontend demo, so no
          payment has been taken.
        </p>
        <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-forest/55">Check-in</dt>
            <dd className="font-medium">
              {formatDate(checkIn, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-forest/55">Check-out</dt>
            <dd className="font-medium">
              {formatDate(checkOut, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-forest/55">Guests</dt>
            <dd className="font-medium">
              {guests} {guests === 1 ? "guest" : "guests"} · {nights}{" "}
              {nights === 1 ? "night" : "nights"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setReserved(false)}
          className="btn btn-outline mt-6 w-full"
        >
          Edit request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[1.6rem] border border-line bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,37,28,0.35)]">
      <div className="flex items-end justify-between gap-4">
        <p className="text-2xl font-semibold">
          {formatPrice(stay.price)}
          <span className="ml-1 text-sm font-normal text-forest/45">
            / night
          </span>
        </p>
        <p className="flex items-center gap-1 text-sm font-medium">
          <Star size={14} className="fill-gold text-gold" />
          {stay.rating.toFixed(1)}
          <span className="font-normal text-forest/40">({stay.reviews})</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-5">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-line bg-cream/60 p-3">
            <label htmlFor="booking-checkin" className="field-label block">
              Check-in
            </label>
            <input
              id="booking-checkin"
              type="date"
              min={today}
              value={checkIn}
              onChange={(event) => handleCheckIn(event.target.value)}
              className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-forest focus:outline-none"
            />
          </div>
          <div className="rounded-xl border border-line bg-cream/60 p-3">
            <label htmlFor="booking-checkout" className="field-label block">
              Check-out
            </label>
            <input
              id="booking-checkout"
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(event) => handleCheckOut(event.target.value)}
              className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-forest focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-2.5 rounded-xl border border-line bg-cream/60 p-3">
          <label htmlFor="booking-guests" className="field-label block">
            Guests
          </label>
          <div className="mt-1 flex items-center gap-2">
            <Users size={14} className="text-forest/40" />
            <select
              id="booking-guests"
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className="w-full cursor-pointer bg-transparent text-sm font-medium text-forest focus:outline-none"
            >
              {Array.from({ length: stay.guests }, (_, index) => index + 1).map(
                (count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ),
              )}
            </select>
          </div>
        </div>

        {error && (
          <p className="mt-3 text-sm font-medium text-clay">{error}</p>
        )}

        {nights > 0 && (
          <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            <div className="flex justify-between gap-4 text-forest/60">
              <dt>
                {formatPrice(stay.price)} × {nights}{" "}
                {nights === 1 ? "night" : "nights"}
              </dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4 text-forest/60">
              <dt>Service fee</dt>
              <dd>{formatPrice(serviceFee)}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-line pt-2.5 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        )}

        <button type="submit" className="btn btn-clay mt-4 w-full">
          <CalendarDays size={16} />
          Reserve
        </button>
        <p className="mt-3 text-center text-xs text-forest/40">
          You won't be charged yet
        </p>
      </form>

      <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-sand/60 px-4 py-3 text-xs leading-relaxed text-forest/60">
        <ShieldCheck size={16} className="shrink-0 text-pine" />
        Free cancellation up to 48 hours before check-in
      </div>
    </div>
  );
}

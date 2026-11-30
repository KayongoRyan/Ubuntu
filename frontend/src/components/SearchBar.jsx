import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { stayDestinations } from "../data/stays.js";
import { todayISO } from "../lib/format.js";

export default function SearchBar() {
  const navigate = useNavigate();
  const today = todayISO();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [error, setError] = useState("");

  function handleCheckIn(value) {
    setCheckIn(value);
    if (checkOut && value && checkOut <= value) setCheckOut("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (checkIn && checkOut && checkOut <= checkIn) {
      setError("Check-out needs to be after check-in.");
      return;
    }

    setError("");
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (guests) params.set("guests", guests);

    const query = params.toString();
    navigate(`/stays${query ? `?${query}` : ""}`);
  }

  return (
    <div className="max-w-5xl">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-[1.6rem] border border-white/40 bg-white/95 p-2 shadow-[0_35px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur"
      >
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.85fr_auto]">
          <div className="col-span-2 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-sand/40 sm:col-span-1">
            <MapPin size={17} className="shrink-0 text-clay" />
            <div className="min-w-0 flex-1">
              <label htmlFor="search-destination" className="field-label block">
                Where
              </label>
              <select
                id="search-destination"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                className="field mt-0.5 w-full cursor-pointer"
              >
                <option value="">Anywhere in Africa</option>
                {stayDestinations.map((place) => (
                  <option key={place} value={place}>
                    {place}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-sand/40">
            <CalendarDays size={17} className="shrink-0 text-clay" />
            <div className="min-w-0 flex-1">
              <label htmlFor="search-checkin" className="field-label block">
                Check-in
              </label>
              <input
                id="search-checkin"
                type="date"
                min={today}
                value={checkIn}
                onChange={(event) => handleCheckIn(event.target.value)}
                className="field mt-0.5 w-full cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-sand/40">
            <CalendarDays size={17} className="shrink-0 text-clay" />
            <div className="min-w-0 flex-1">
              <label htmlFor="search-checkout" className="field-label block">
                Check-out
              </label>
              <input
                id="search-checkout"
                type="date"
                min={checkIn || today}
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className="field mt-0.5 w-full cursor-pointer"
              />
            </div>
          </div>

          <div className="col-span-2 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-sand/40 sm:col-span-1">
            <Users size={17} className="shrink-0 text-clay" />
            <div className="min-w-0 flex-1">
              <label htmlFor="search-guests" className="field-label block">
                Guests
              </label>
              <select
                id="search-guests"
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="field mt-0.5 w-full cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-clay min-h-[56px] rounded-xl px-7 sm:col-span-2 lg:col-span-1"
          >
            Search
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
      {error && (
        <p className="mt-3 text-sm font-medium text-clay-soft">{error}</p>
      )}
    </div>
  );
}

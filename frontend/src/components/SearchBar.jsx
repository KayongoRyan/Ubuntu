import { useState } from "react";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { todayISO } from "../lib/format.js";

export default function SearchBar() {
  const navigate = useNavigate();
  const today = todayISO();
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
        className="border border-line bg-white p-2 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.45)]"
      >
        <div className="grid grid-cols-2 gap-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.9fr_auto]">
          <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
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

          <div className="flex items-center gap-3 px-3 py-3 sm:px-4">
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

          <div className="col-span-2 flex items-center gap-3 px-3 py-3 sm:col-span-1 sm:px-4">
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
                {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-clay min-h-[56px] px-7 sm:col-span-2 lg:col-span-1"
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

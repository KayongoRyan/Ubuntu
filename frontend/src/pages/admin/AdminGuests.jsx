import { useMemo, useState } from "react";
import { Mail, MapPin, Search, UserRound } from "lucide-react";
import {
  Avatar,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  inputClass,
  labelClass,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { formatDate, formatPrice } from "../../lib/format.js";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

export default function AdminGuests() {
  useDocumentTitle("Admin guests");
  const { guests, bookings, properties, updateGuest } = useAdminData();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [draftNotes, setDraftNotes] = useState("");

  const propertyById = useMemo(
    () => Object.fromEntries(properties.map((property) => [property.id, property])),
    [properties],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guests
      .map((guest) => {
        const guestBookings = bookings.filter((booking) => booking.guestId === guest.id);
        const spent = guestBookings
          .filter((booking) => booking.status !== "Cancelled")
          .reduce((sum, booking) => sum + booking.total, 0);
        const lastBooking = [...guestBookings].sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn))[0];
        return { guest, guestBookings, spent, lastBooking };
      })
      .filter(({ guest }) => {
        if (!q) return true;
        return [guest.name, guest.email, guest.country, guest.phone]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(q));
      })
      .sort((a, b) => new Date(b.guest.joined) - new Date(a.guest.joined));
  }, [bookings, guests, query]);

  const selected = rows.find((row) => row.guest.id === selectedId);

  const openGuest = (row) => {
    setSelectedId(row.guest.id);
    setDraftNotes(row.guest.notes || "");
  };

  const saveNotes = () => {
    if (!selected) return;
    updateGuest(selected.guest.id, { notes: draftNotes });
    setSelectedId(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Guests"
        title="Guests"
        description="The people behind every stay — their history, notes, and relationships."
      />

      <Card className="overflow-hidden">
        <div className="border-b border-[#e0e0e0] p-4 sm:p-5">
          <label className="relative block max-w-md">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(51 51 51 / 0.4)]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search guests by name, email, or country"
              className={`${inputClass} pl-10`}
            />
          </label>
        </div>

        {rows.length === 0 ? (
          <EmptyState icon={UserRound} title="No guests found" description="Try a different search." />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-[#e0e0e0] text-[10px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.45)]">
                  <th className="px-5 py-3 sm:px-6">Guest</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Bookings</th>
                  <th className="px-4 py-3">Spent</th>
                  <th className="px-4 py-3">Last stay</th>
                  <th className="px-5 py-3 sm:px-6">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0e0e0]">
                {rows.map((row) => (
                  <tr
                    key={row.guest.id}
                    className="cursor-pointer text-[13px] hover:bg-[#ffffff]"
                    onClick={() => openGuest(row)}
                  >
                    <td className="px-5 py-3.5 sm:px-6">
                      <div className="flex items-center gap-3">
                        <Avatar name={row.guest.name} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-forest">{row.guest.name}</p>
                          <p className="truncate text-[11px] text-[rgb(51 51 51 / 0.4)]">{row.guest.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[rgb(51 51 51 / 0.7)]">{row.guest.country}</td>
                    <td className="px-4 py-3.5 text-[rgb(51 51 51 / 0.7)]">{row.guestBookings.length}</td>
                    <td className="px-4 py-3.5 font-medium text-forest">{formatPrice(row.spent)}</td>
                    <td className="px-4 py-3.5 text-[rgb(51 51 51 / 0.7)]">{row.lastBooking ? formatDate(row.lastBooking.checkIn) : "—"}</td>
                    <td className="px-5 py-3.5 text-[rgb(51 51 51 / 0.7)] sm:px-6">{formatDate(row.guest.joined)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelectedId(null)}
        title={selected?.guest.name || "Guest"}
        description={selected ? `Guest since ${formatDate(selected.guest.joined, { month: "long", day: "numeric", year: "numeric" })}` : undefined}
        size="lg"
        footer={
          selected ? (
            <>
              <button type="button" onClick={() => setSelectedId(null)} className="rounded-[10px] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.6)] hover:bg-[#e0e0e0]">Close</button>
              <button type="button" onClick={saveNotes} className="rounded-[10px] bg-brand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-clay-dark">Save notes</button>
            </>
          ) : null
        }
      >
        {selected ? (
          <div className="space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar name={selected.guest.name} size="lg" />
              <div className="grid flex-1 gap-3 text-[13px] text-[rgb(51 51 51 / 0.7)] sm:grid-cols-2">
                <p className="inline-flex items-center gap-2"><Mail size={14} className="text-[rgb(51 51 51 / 0.4)]" /> {selected.guest.email}</p>
                <p className="inline-flex items-center gap-2"><MapPin size={14} className="text-[rgb(51 51 51 / 0.4)]" /> {selected.guest.country}</p>
                <p>{selected.guest.phone}</p>
                <p>{selected.guestBookings.length} bookings · {formatPrice(selected.spent)}</p>
              </div>
            </div>

            <div>
              <p className={labelClass}>Notes</p>
              <textarea
                className={`${inputClass} min-h-[110px]`}
                value={draftNotes}
                onChange={(event) => setDraftNotes(event.target.value)}
                placeholder="Add notes about this guest..."
              />
            </div>

            <div>
              <p className={labelClass}>Booking history</p>
              <div className="space-y-2">
                {selected.guestBookings.length === 0 ? (
                  <p className="rounded-[12px] border border-[#e0e0e0] bg-white px-4 py-3 text-[13px] text-[rgb(51 51 51 / 0.55)]">No bookings yet.</p>
                ) : (
                  [...selected.guestBookings]
                    .sort((a, b) => new Date(b.checkIn) - new Date(a.checkIn))
                    .map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between gap-4 rounded-[12px] border border-[#e0e0e0] bg-white px-4 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-[#1a1a1a]">{propertyById[booking.stayId]?.name ?? "Stay"}</p>
                          <p className="text-[11px] text-[rgb(51 51 51 / 0.4)]">{booking.id} · {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[13px] font-medium text-[#1a1a1a]">{formatPrice(booking.total)}</p>
                          <p className="text-[11px] text-[rgb(51 51 51 / 0.4)]">{booking.status}</p>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

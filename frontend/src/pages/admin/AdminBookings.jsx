import { useMemo, useState } from "react";
import {
  CalendarPlus,
  Download,
  Eye,
  MoreHorizontal,
  Search,
} from "lucide-react";
import {
  Avatar,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  StatusBadge,
  inputClass,
  labelClass,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { formatDate, formatPrice, todayISO } from "../../lib/format.js";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

const STATUS_OPTIONS = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

function downloadCsv(filename, rows) {
  const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = rows.map((row) => row.map(escape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AdminBookings() {
  useDocumentTitle("Admin bookings");
  const { bookings, guests, properties, addBooking, setBookingStatus } =
    useAdminData();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [stayId, setStayId] = useState("All");
  const [detailId, setDetailId] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [form, setForm] = useState({
    guestId: guests[0]?.id ?? "",
    stayId: properties[0]?.id ?? "",
    checkIn: todayISO(),
    checkOut: "",
    guests: 2,
    channel: "Direct",
    request: "",
  });

  const guestById = useMemo(
    () => Object.fromEntries(guests.map((guest) => [guest.id, guest])),
    [guests],
  );
  const propertyById = useMemo(
    () => Object.fromEntries(properties.map((property) => [property.id, property])),
    [properties],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...bookings]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter((booking) => {
        if (status !== "All" && booking.status !== status) return false;
        if (stayId !== "All" && booking.stayId !== stayId) return false;
        if (!q) return true;
        const guest = guestById[booking.guestId];
        const property = propertyById[booking.stayId];
        return [booking.id, guest?.name, guest?.email, property?.name]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(q));
      });
  }, [bookings, guestById, propertyById, query, status, stayId]);

  const detail = detailId ? bookings.find((booking) => booking.id === detailId) : null;
  const detailGuest = detail ? guestById[detail.guestId] : null;
  const detailProperty = detail ? propertyById[detail.stayId] : null;

  const exportCsv = () => {
    downloadCsv("ubuntu-bookings.csv", [
      ["Booking", "Guest", "Email", "Stay", "Check in", "Check out", "Guests", "Nights", "Total", "Status", "Channel"],
      ...filtered.map((booking) => [
        booking.id,
        guestById[booking.guestId]?.name,
        guestById[booking.guestId]?.email,
        propertyById[booking.stayId]?.name,
        booking.checkIn,
        booking.checkOut,
        booking.guests,
        booking.nights,
        booking.total,
        booking.status,
        booking.channel,
      ]),
    ]);
  };

  const submitCreate = (event) => {
    event.preventDefault();
    if (!form.guestId || !form.stayId || !form.checkIn || !form.checkOut) return;
    addBooking({
      ...form,
      guests: Number(form.guests) || 1,
    });
    setCreateOpen(false);
    setForm((current) => ({ ...current, checkOut: "", request: "" }));
  };

  return (
    <div>
      <PageHeader
        eyebrow="Bookings"
        title="Bookings"
        description="Track reservations, confirm arrivals, and keep every stay moving smoothly."
        actions={
          <>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-[10px] border border-[#e0e0e0] bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.8)] transition hover:border-[#d0d0d0] hover:bg-[#ffffff]"
            >
              <Download size={14} /> Export CSV
            </button>
            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className="inline-flex items-center gap-2 rounded-[10px] bg-brand px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] transition hover:bg-clay-dark"
            >
              <CalendarPlus size={14} /> Add booking
            </button>
          </>
        }
      />

      <Card className="overflow-hidden">
        <div className="grid gap-3 border-b border-[#e0e0e0] p-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] sm:p-5">
          <label className="relative block">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(51 51 51 / 0.4)]"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by guest, booking or stay"
              className={`${inputClass} pl-10`}
            />
          </label>
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className={inputClass}
            aria-label="Filter by status"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option === "All" ? "All statuses" : option}
              </option>
            ))}
          </select>
          <select
            value={stayId}
            onChange={(event) => setStayId(event.target.value)}
            className={inputClass}
            aria-label="Filter by stay"
          >
            <option value="All">All stays</option>
            {properties.map((property) => (
              <option key={property.id} value={property.id}>
                {property.name}
              </option>
            ))}
          </select>
          <div className="flex items-center rounded-[10px] border border-[#e0e0e0] bg-[#ffffff] px-3.5 py-2.5 text-[12px] text-[rgb(51 51 51 / 0.6)]">
            {filtered.length} booking{filtered.length === 1 ? "" : "s"}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={CalendarPlus}
            title="No bookings found"
            description="Try adjusting your filters, or create a new booking for the calendar."
            action={
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="rounded-[10px] bg-brand px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff]"
              >
                Add booking
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead>
                <tr className="border-b border-[#e0e0e0] text-[10px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.45)]">
                  <th className="px-5 py-3 sm:px-6">Booking</th>
                  <th className="px-4 py-3">Guest</th>
                  <th className="px-4 py-3">Stay</th>
                  <th className="px-4 py-3">Dates</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="relative px-5 py-3 sm:px-6"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e0e0e0]">
                {filtered.map((booking) => {
                  const guest = guestById[booking.guestId];
                  const property = propertyById[booking.stayId];
                  return (
                    <tr key={booking.id} className="text-[13px] hover:bg-[#ffffff]">
                      <td className="px-5 py-3.5 sm:px-6">
                        <p className="font-medium text-forest">{booking.id}</p>
                        <p className="text-[11px] text-[rgb(51 51 51 / 0.4)]">{booking.channel}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar name={guest?.name} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate font-medium text-forest">{guest?.name}</p>
                            <p className="truncate text-[11px] text-[rgb(51 51 51 / 0.4)]">{guest?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[rgb(51 51 51 / 0.7)]">
                        <span className="block max-w-[180px] truncate">{property?.name}</span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-[rgb(51 51 51 / 0.7)]">
                        <div>{formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}</div>
                        <div className="text-[11px] text-[rgb(51 51 51 / 0.4)]">{booking.nights} nights · {booking.guests} guests</div>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-forest">{formatPrice(booking.total)}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={booking.status} /></td>
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="relative flex justify-end">
                          <button
                            type="button"
                            onClick={() => setMenuId((current) => (current === booking.id ? null : booking.id))}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[rgb(51 51 51 / 0.55)] hover:bg-[#e0e0e0] hover:text-[#1a1a1a]"
                            aria-label={`Actions for ${booking.id}`}
                          >
                            <MoreHorizontal size={16} />
                          </button>
                          {menuId === booking.id ? (
                            <>
                              <div className="fixed inset-0 z-10" onClick={() => setMenuId(null)} />
                              <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-[10px] border border-[#e0e0e0] bg-white p-1.5 shadow-lg">
                                <button type="button" onClick={() => { setDetailId(booking.id); setMenuId(null); }} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-[12px] text-[rgb(51 51 51 / 0.9)] hover:bg-[#f5f5f5]">
                                  <Eye size={14} /> View details
                                </button>
                                {["Confirmed", "Completed", "Cancelled"].map((nextStatus) => (
                                  <button
                                    key={nextStatus}
                                    type="button"
                                    onClick={() => { setBookingStatus(booking.id, nextStatus); setMenuId(null); }}
                                    className="flex w-full items-center rounded-md px-3 py-2 text-[12px] text-[rgb(51 51 51 / 0.9)] hover:bg-[#f5f5f5]"
                                  >
                                    Mark {nextStatus.toLowerCase()}
                                  </button>
                                ))}
                              </div>
                            </>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Add booking"
        description="Create a reservation and keep the calendar up to date."
        size="lg"
        footer={
          <>
            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-[10px] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.6)] hover:bg-[#e0e0e0]">Cancel</button>
            <button type="submit" form="create-booking-form" className="rounded-[10px] bg-brand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-clay-dark">Create booking</button>
          </>
        }
      >
        <form id="create-booking-form" onSubmit={submitCreate} className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Guest</span>
            <select className={inputClass} value={form.guestId} onChange={(e) => setForm({ ...form, guestId: e.target.value })} required>
              {guests.map((guest) => <option key={guest.id} value={guest.id}>{guest.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Stay</span>
            <select className={inputClass} value={form.stayId} onChange={(e) => setForm({ ...form, stayId: e.target.value })} required>
              {properties.map((property) => <option key={property.id} value={property.id}>{property.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Check in</span>
            <input type="date" className={inputClass} value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} required />
          </label>
          <label className="block">
            <span className={labelClass}>Check out</span>
            <input type="date" className={inputClass} value={form.checkOut} min={form.checkIn || undefined} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} required />
          </label>
          <label className="block">
            <span className={labelClass}>Guests</span>
            <input type="number" min="1" className={inputClass} value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Channel</span>
            <select className={inputClass} value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
              {["Direct", "Airbnb", "Booking.com", "Referral"].map((channel) => <option key={channel} value={channel}>{channel}</option>)}
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className={labelClass}>Guest request</span>
            <textarea className={`${inputClass} min-h-[96px]`} value={form.request} onChange={(e) => setForm({ ...form, request: e.target.value })} placeholder="Notes, special requests, arrival details..." />
          </label>
        </form>
      </Modal>

      <Modal
        open={Boolean(detail)}
        onClose={() => setDetailId(null)}
        title={detail ? `Booking ${detail.id}` : "Booking"}
        description={detailGuest ? `${detailGuest.name} · ${detailProperty?.name ?? "Stay"}` : undefined}
        footer={
          detail ? (
            <>
              {detail.status !== "Cancelled" ? (
                <button type="button" onClick={() => { setBookingStatus(detail.id, "Cancelled"); setDetailId(null); }} className="rounded-[10px] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-700 hover:bg-rose-50">Cancel booking</button>
              ) : null}
              {detail.status === "Pending" ? (
                <button type="button" onClick={() => { setBookingStatus(detail.id, "Confirmed"); setDetailId(null); }} className="rounded-[10px] bg-brand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-clay-dark">Confirm booking</button>
              ) : (
                <button type="button" onClick={() => setDetailId(null)} className="rounded-[10px] bg-brand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-clay-dark">Close</button>
              )}
            </>
          ) : null
        }
      >
        {detail ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={detail.status} />
              <span className="text-[12px] text-[rgb(51 51 51 / 0.55)]">Created {formatDate(detail.createdAt, { month: "short", day: "numeric", year: "numeric" })}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#e0e0e0] bg-white p-4">
                <p className={labelClass}>Guest</p>
                <p className="text-[14px] font-medium text-[#1a1a1a]">{detailGuest?.name}</p>
                <p className="mt-1 text-[12px] text-[rgb(51 51 51 / 0.55)]">{detailGuest?.email}</p>
                <p className="text-[12px] text-[rgb(51 51 51 / 0.55)]">{detailGuest?.phone}</p>
              </div>
              <div className="rounded-[12px] border border-[#e0e0e0] bg-white p-4">
                <p className={labelClass}>Stay</p>
                <p className="text-[14px] font-medium text-[#1a1a1a]">{detailProperty?.name}</p>
                <p className="mt-1 text-[12px] text-[rgb(51 51 51 / 0.55)]">{detailProperty?.location}</p>
                <p className="text-[12px] text-[rgb(51 51 51 / 0.55)]">{detail.channel}</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              {[
                ["Check in", formatDate(detail.checkIn, { month: "short", day: "numeric", year: "numeric" })],
                ["Check out", formatDate(detail.checkOut, { month: "short", day: "numeric", year: "numeric" })],
                ["Guests", `${detail.guests} guests · ${detail.nights} nights`],
                ["Total", formatPrice(detail.total)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[12px] bg-[#f5f5f5] px-4 py-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.55)]">{label}</p>
                  <p className="mt-1.5 text-[13px] font-medium text-[#1a1a1a]">{value}</p>
                </div>
              ))}
            </div>
            <div>
              <p className={labelClass}>Guest request</p>
              <p className="rounded-[12px] border border-[#e0e0e0] bg-white px-4 py-3 text-[13px] leading-6 text-[rgb(51 51 51 / 0.7)]">
                {detail.request || "No special request for this booking."}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

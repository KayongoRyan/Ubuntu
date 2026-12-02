import { useMemo, useState } from "react";
import { BedDouble, Edit3, MapPin, Plus, Search } from "lucide-react";
import {
  Card,
  EmptyState,
  Modal,
  PageHeader,
  StatusBadge,
  inputClass,
  labelClass,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { formatPrice } from "../../lib/format.js";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

const emptyForm = {
  name: "",
  location: "",
  region: "",
  type: "Villa",
  price: "",
  guests: 2,
  bedrooms: 1,
  baths: 1,
  status: "Draft",
  image: "",
  tagline: "",
};

export default function AdminStays() {
  useDocumentTitle("Admin stays");
  const { properties, addProperty, updateProperty } = useAdminData();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((property) => {
      if (status !== "All" && property.status !== status) return false;
      if (!q) return true;
      return [property.name, property.location, property.type, property.region]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(q));
    });
  }, [properties, query, status]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (property) => {
    setEditingId(property.id);
    setForm({
      name: property.name,
      location: property.location,
      region: property.region || "",
      type: property.type || "Villa",
      price: property.price,
      guests: property.guests,
      bedrooms: property.bedrooms,
      baths: property.baths,
      status: property.status,
      image: property.image || "",
      tagline: property.tagline || "",
    });
    setModalOpen(true);
  };

  const submit = (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      guests: Number(form.guests),
      bedrooms: Number(form.bedrooms),
      baths: Number(form.baths),
    };
    if (editingId) updateProperty(editingId, payload);
    else addProperty(payload);
    setModalOpen(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Stays"
        title="Stays"
        description="Manage the collection — pricing, status, and the details guests see."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-[10px] bg-brand px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] transition hover:bg-clay-dark"
          >
            <Plus size={14} /> Add stay
          </button>
        }
      />

      <Card className="mb-6 p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px]">
          <label className="relative block">
            <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[rgb(51 51 51 / 0.4)]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search stays by name, place, or type"
              className={`${inputClass} pl-10`}
            />
          </label>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className={inputClass} aria-label="Filter by status">
            {["All", "Published", "Draft", "Paused"].map((option) => (
              <option key={option} value={option}>{option === "All" ? "All statuses" : option}</option>
            ))}
          </select>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            icon={HomeIcon}
            title="No stays found"
            description="Try a different filter or add a new property to the collection."
            action={<button type="button" onClick={openCreate} className="rounded-[10px] bg-brand px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff]">Add stay</button>}
          />
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              <div className="relative aspect-[16/10] bg-[#e0e0e0]">
                <img src={property.image} alt={property.name} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute left-3 top-3">
                  <StatusBadge status={property.status} />
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">{property.type}</p>
                    <h3 className="mt-1 font-display text-[18px] font-bold tracking-[-0.02em] text-[#1a1a1a]">{property.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[rgb(51 51 51 / 0.55)]"><MapPin size={13} /> {property.location}</p>
                  </div>
                  <p className="shrink-0 text-right">
                    <span className="block font-display text-[20px] font-bold text-[#1a1a1a]">{formatPrice(property.price)}</span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[rgb(51 51 51 / 0.4)]">/ night</span>
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-[rgb(51 51 51 / 0.6)]">
                  <span className="inline-flex items-center gap-1.5"><BedDouble size={13} /> {property.bedrooms} bed · {property.baths} bath</span>
                  <span>{property.guests} guests</span>
                  <span>{property.occupancy}% occupancy</span>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#e0e0e0] pt-4">
                  <div className="text-[11px] text-[rgb(51 51 51 / 0.4)]">
                    {property.bookings} bookings · {formatPrice(property.revenue)}
                  </div>
                  <button
                    type="button"
                    onClick={() => openEdit(property)}
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[#e0e0e0] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(51 51 51 / 0.8)] transition hover:bg-[#f5f5f5]"
                  >
                    <Edit3 size={13} /> Edit
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit stay" : "Add stay"}
        description={editingId ? "Update the listing details shown in the workspace." : "Add a new property to the collection."}
        size="lg"
        footer={
          <>
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-[10px] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[rgb(51 51 51 / 0.6)] hover:bg-[#e0e0e0]">Cancel</button>
            <button type="submit" form="stay-form" className="rounded-[10px] bg-brand px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] hover:bg-clay-dark">{editingId ? "Save changes" : "Create stay"}</button>
          </>
        }
      >
        <form id="stay-form" onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className={labelClass}>Name</span>
            <input className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label className="block">
            <span className={labelClass}>Location</span>
            <input className={inputClass} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          </label>
          <label className="block">
            <span className={labelClass}>Region</span>
            <input className={inputClass} value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Type</span>
            <select className={inputClass} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {["Villa", "Lodge", "Boutique hotel", "Apartment", "Tented camp", "Riad"].map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Status</span>
            <select className={inputClass} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              {["Published", "Draft", "Paused"].map((statusOption) => <option key={statusOption}>{statusOption}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Price / night (USD)</span>
            <input type="number" min="0" className={inputClass} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          </label>
          <label className="block">
            <span className={labelClass}>Guests</span>
            <input type="number" min="1" className={inputClass} value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Bedrooms</span>
            <input type="number" min="0" className={inputClass} value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} />
          </label>
          <label className="block">
            <span className={labelClass}>Bathrooms</span>
            <input type="number" min="0" className={inputClass} value={form.baths} onChange={(e) => setForm({ ...form, baths: e.target.value })} />
          </label>
          <label className="block sm:col-span-2">
            <span className={labelClass}>Image URL</span>
            <input className={inputClass} value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
          </label>
          <label className="block sm:col-span-2">
            <span className={labelClass}>Tagline</span>
            <textarea className={`${inputClass} min-h-[88px]`} value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </label>
        </form>
      </Modal>
    </div>
  );
}

function HomeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </svg>
  );
}

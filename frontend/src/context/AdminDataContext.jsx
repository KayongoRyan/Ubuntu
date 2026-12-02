import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ADMIN_PROFILE,
  DEFAULT_PREFERENCES,
  adminActivity,
  adminBookings,
  adminGuests,
  adminMessages,
  propertyMeta,
} from "../data/admin.js";
import { stays } from "../data/stays.js";
import { getNights, todayISO } from "../lib/format.js";

const STORAGE_KEY = "ubuntu:admin-data:v1";
const AdminDataContext = createContext(null);

const clone = (value) => JSON.parse(JSON.stringify(value));

function buildProperties() {
  return stays.map((stay) => {
    const meta = propertyMeta[stay.id] ?? {};

    return {
      id: stay.id,
      slug: stay.slug,
      name: stay.name,
      location: stay.location,
      region: stay.region,
      type: stay.type,
      price: stay.price,
      rating: stay.rating,
      reviews: stay.reviews,
      guests: stay.guests,
      bedrooms: stay.bedrooms,
      baths: stay.baths,
      image: stay.image,
      tagline: stay.tagline,
      status: meta.status ?? "Published",
      occupancy: meta.occupancy ?? 0,
      revenue: meta.revenue ?? 0,
      bookings: meta.bookings ?? 0,
      views: meta.views ?? 0,
      updatedAt: meta.updatedAt ?? todayISO(),
      isSeed: true,
    };
  });
}

function createInitialData() {
  return {
    profile: clone(ADMIN_PROFILE),
    preferences: clone(DEFAULT_PREFERENCES),
    guests: clone(adminGuests),
    bookings: clone(adminBookings),
    properties: buildProperties(),
    messages: clone(adminMessages),
    activity: clone(adminActivity),
  };
}

function readData() {
  const defaults = createInitialData();

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!stored || typeof stored !== "object") return defaults;

    return {
      ...defaults,
      ...stored,
      profile: { ...defaults.profile, ...(stored.profile ?? {}) },
      preferences: {
        ...defaults.preferences,
        ...(stored.preferences ?? {}),
      },
      guests: Array.isArray(stored.guests) ? stored.guests : defaults.guests,
      bookings: Array.isArray(stored.bookings)
        ? stored.bookings
        : defaults.bookings,
      properties: Array.isArray(stored.properties)
        ? stored.properties
        : defaults.properties,
      messages: Array.isArray(stored.messages)
        ? stored.messages
        : defaults.messages,
      activity: Array.isArray(stored.activity)
        ? stored.activity
        : defaults.activity,
    };
  } catch {
    return defaults;
  }
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function nextBookingId(bookings) {
  const highest = bookings.reduce((max, booking) => {
    const value = Number(String(booking.id).replace(/[^0-9]/g, ""));
    return Number.isFinite(value) ? Math.max(max, value) : max;
  }, 2480);
  return `UB-${highest + 1}`;
}

function recalculateBooking(booking, properties) {
  const property = properties.find((item) => item.id === booking.stayId);
  const nights = getNights(booking.checkIn, booking.checkOut);
  return {
    ...booking,
    nights,
    total: property
      ? Math.round(property.price * nights * 1.12)
      : booking.total,
  };
}

export function AdminDataProvider({ children }) {
  const [data, setData] = useState(readData);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Changes remain available for the current session.
    }
  }, [data]);

  const addBooking = useCallback((payload) => {
    setData((current) => {
      const booking = recalculateBooking(
        {
          ...payload,
          id: nextBookingId(current.bookings),
          status: "Pending",
          channel: payload.channel || "Direct",
          createdAt: new Date().toISOString(),
          request: payload.request ?? "",
        },
        current.properties,
      );

      return {
        ...current,
        bookings: [booking, ...current.bookings],
        activity: [
          {
            id: `act-${Date.now()}`,
            type: "booking",
            title: "Booking created",
            description: `${booking.id} · ${booking.checkIn}`,
            at: new Date().toISOString(),
          },
          ...current.activity,
        ],
      };
    });
  }, []);

  const updateBooking = useCallback((id, patch) => {
    setData((current) => ({
      ...current,
      bookings: current.bookings.map((booking) =>
        booking.id === id
          ? recalculateBooking({ ...booking, ...patch }, current.properties)
          : booking,
      ),
    }));
  }, []);

  const setBookingStatus = useCallback((id, status) => {
    setData((current) => ({
      ...current,
      bookings: current.bookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking,
      ),
      activity:
        status === "Confirmed" || status === "Cancelled"
          ? [
              {
                id: `act-${Date.now()}`,
                type: "booking",
                title:
                  status === "Confirmed"
                    ? "Booking confirmed"
                    : "Booking cancelled",
                description: id,
                at: new Date().toISOString(),
              },
              ...current.activity,
            ]
          : current.activity,
    }));
  }, []);

  const addProperty = useCallback((payload) => {
    setData((current) => {
      const base = slugify(payload.name || "new-stay");
      let id = base || `stay-${Date.now()}`;
      let suffix = 2;
      while (current.properties.some((property) => property.id === id)) {
        id = `${base}-${suffix}`;
        suffix += 1;
      }

      const property = {
        id,
        slug: id,
        name: payload.name,
        location: payload.location,
        region: payload.region || payload.location.split(",").at(-1)?.trim(),
        type: payload.type || "Villa",
        price: Number(payload.price) || 0,
        rating: 0,
        reviews: 0,
        guests: Number(payload.guests) || 2,
        bedrooms: Number(payload.bedrooms) || 1,
        baths: Number(payload.baths) || 1,
        image:
          payload.image ||
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        tagline: payload.tagline || "",
        status: payload.status || "Draft",
        occupancy: 0,
        revenue: 0,
        bookings: 0,
        views: 0,
        updatedAt: todayISO(),
        isSeed: false,
      };

      return {
        ...current,
        properties: [property, ...current.properties],
        activity: [
          {
            id: `act-${Date.now()}`,
            type: "property",
            title: "Listing created",
            description: `${property.name} added as ${property.status.toLowerCase()}`,
            at: new Date().toISOString(),
          },
          ...current.activity,
        ],
      };
    });
  }, []);

  const updateProperty = useCallback((id, patch) => {
    setData((current) => ({
      ...current,
      properties: current.properties.map((property) =>
        property.id === id
          ? {
              ...property,
              ...patch,
              price:
                patch.price === undefined
                  ? property.price
                  : Number(patch.price),
              updatedAt: todayISO(),
            }
          : property,
      ),
    }));
  }, []);

  const updateGuest = useCallback((id, patch) => {
    setData((current) => ({
      ...current,
      guests: current.guests.map((guest) =>
        guest.id === id ? { ...guest, ...patch } : guest,
      ),
    }));
  }, []);

  const markMessageRead = useCallback((id, read = true) => {
    setData((current) => ({
      ...current,
      messages: current.messages.map((message) =>
        message.id === id ? { ...message, read } : message,
      ),
    }));
  }, []);

  const markAllMessagesRead = useCallback(() => {
    setData((current) => ({
      ...current,
      messages: current.messages.map((message) => ({ ...message, read: true })),
    }));
  }, []);

  const replyToMessage = useCallback((id, body) => {
    const trimmed = body.trim();
    if (!trimmed) return;

    setData((current) => ({
      ...current,
      messages: current.messages.map((message) =>
        message.id === id
          ? {
              ...message,
              read: true,
              thread: [
                ...message.thread,
                {
                  id: `${id}-${Date.now()}`,
                  from: "admin",
                  body: trimmed,
                  at: new Date().toISOString(),
                },
              ],
            }
          : message,
      ),
    }));
  }, []);

  const updateProfile = useCallback((patch) => {
    setData((current) => ({
      ...current,
      profile: { ...current.profile, ...patch },
    }));
  }, []);

  const updatePreferences = useCallback((patch) => {
    setData((current) => ({
      ...current,
      preferences: { ...current.preferences, ...patch },
    }));
  }, []);

  const resetData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Reset still applies to the current session.
    }
    setData(createInitialData());
  }, []);

  const unreadMessages = useMemo(
    () => data.messages.filter((message) => !message.read).length,
    [data.messages],
  );

  const value = useMemo(
    () => ({
      ...data,
      unreadMessages,
      addBooking,
      updateBooking,
      setBookingStatus,
      addProperty,
      updateProperty,
      updateGuest,
      markMessageRead,
      markAllMessagesRead,
      replyToMessage,
      updateProfile,
      updatePreferences,
      resetData,
    }),
    [
      addBooking,
      addProperty,
      data,
      markAllMessagesRead,
      markMessageRead,
      replyToMessage,
      resetData,
      setBookingStatus,
      unreadMessages,
      updateBooking,
      updateGuest,
      updatePreferences,
      updateProfile,
      updateProperty,
    ],
  );

  return (
    <AdminDataContext.Provider value={value}>
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error("useAdminData must be used inside AdminDataProvider");
  }
  return context;
}

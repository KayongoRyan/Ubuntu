import { stays } from "./stays.js";

const isoDay = (offset) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

const isoStamp = (offsetDays, hour = 10, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export const ADMIN_PROFILE = {
  name: "Amani Uwase",
  email: "admin@ubuntustays.com",
  role: "Operations lead",
  phone: "+250 783 833 360",
  location: "Musanze, Rwanda",
};

export const DEMO_CREDENTIALS = {
  email: "admin@ubuntustays.com",
  password: "ubuntu2026",
};

export const DEFAULT_PREFERENCES = {
  currency: "USD",
  timezone: "Africa/Kigali",
  language: "English",
  emailNotifications: true,
  weeklyDigest: true,
  smsAlerts: false,
  bookingAlerts: true,
  marketingEmails: false,
};

export const adminGuests = [
  {
    id: "g-001",
    name: "Amara Okafor",
    email: "amara.okafor@example.com",
    phone: "+254 712 448 901",
    country: "Kenya",
    joined: isoDay(-420),
    notes: "Celebrating an anniversary in December. Prefers a quiet room.",
  },
  {
    id: "g-002",
    name: "Thandiwe Mokoena",
    email: "thandiwe.m@example.com",
    phone: "+27 82 551 0034",
    country: "South Africa",
    joined: isoDay(-310),
    notes: "Travels with camera equipment. Asks for a secure parking spot.",
  },
  {
    id: "g-003",
    name: "Kwame Mensah",
    email: "kwame.mensah@example.com",
    phone: "+233 24 118 7742",
    country: "Ghana",
    joined: isoDay(-265),
    notes: "Returning guest. Always books the garden-facing room.",
  },
  {
    id: "g-004",
    name: "Zainab Ali",
    email: "zainab.ali@example.com",
    phone: "+254 733 902 118",
    country: "Kenya",
    joined: isoDay(-190),
    notes: "Vegetarian breakfast. Travelling with two children.",
  },
  {
    id: "g-005",
    name: "Lucas Ferreira",
    email: "lucas.ferreira@example.com",
    phone: "+55 11 98877 3021",
    country: "Brazil",
    joined: isoDay(-150),
    notes: "Digital nomad. Needs a reliable desk and strong Wi-Fi.",
  },
  {
    id: "g-006",
    name: "Sophie Martin",
    email: "sophie.martin@example.com",
    phone: "+33 6 44 20 18 77",
    country: "France",
    joined: isoDay(-120),
    notes: "Planning a longer stay and asked about monthly rates.",
  },
  {
    id: "g-007",
    name: "Noor El-Sayed",
    email: "noor.elsayed@example.com",
    phone: "+20 100 228 4410",
    country: "Egypt",
    joined: isoDay(-88),
    notes: "Travel photographer. Requested permission for a shoot.",
  },
  {
    id: "g-008",
    name: "James Whitfield",
    email: "james.whitfield@example.com",
    phone: "+44 7700 900 118",
    country: "United Kingdom",
    joined: isoDay(-74),
    notes: "Frequent business traveller. Likes a late check-out.",
  },
  {
    id: "g-009",
    name: "Chiamaka Eze",
    email: "chiamaka.eze@example.com",
    phone: "+234 803 442 9910",
    country: "Nigeria",
    joined: isoDay(-60),
    notes: "Organising a small family reunion for eight guests.",
  },
  {
    id: "g-010",
    name: "Daniel Mwangi",
    email: "daniel.mwangi@example.com",
    phone: "+254 720 118 440",
    country: "Kenya",
    joined: isoDay(-45),
    notes: "First-time guest, booked through a friend's recommendation.",
  },
  {
    id: "g-011",
    name: "Ingrid Larsen",
    email: "ingrid.larsen@example.com",
    phone: "+47 91 22 38 40",
    country: "Norway",
    joined: isoDay(-30),
    notes: "Honeymoon trip. Asked about a private dinner on the terrace.",
  },
  {
    id: "g-012",
    name: "Kofi Boateng",
    email: "kofi.boateng@example.com",
    phone: "+233 20 771 0042",
    country: "Ghana",
    joined: isoDay(-18),
    notes: "New guest. Interested in the safari add-on.",
  },
  {
    id: "g-013",
    name: "Aisha Rahman",
    email: "aisha.rahman@example.com",
    phone: "+971 50 118 9932",
    country: "United Arab Emirates",
    joined: isoDay(-10),
    notes: "Short city break. Requested an airport pickup.",
  },
  {
    id: "g-014",
    name: "Peter van Dijk",
    email: "peter.vandijk@example.com",
    phone: "+31 6 2244 8890",
    country: "Netherlands",
    joined: isoDay(-4),
    notes: "Just enquired about availability for next month.",
  },
];

const booking = (
  id,
  guestId,
  stayId,
  checkInOffset,
  checkOutOffset,
  options = {},
) => {
  const stay = stays.find((item) => item.id === stayId) ?? stays[0];
  const nights = checkOutOffset - checkInOffset;

  return {
    id,
    guestId,
    stayId,
    checkIn: isoDay(checkInOffset),
    checkOut: isoDay(checkOutOffset),
    guests: options.guests ?? 2,
    nights,
    total: Math.round(stay.price * nights * 1.12),
    status: options.status ?? "Confirmed",
    channel: options.channel ?? "Direct",
    createdAt: isoStamp(options.createdOffset ?? -20),
    request: options.request ?? "",
  };
};

export const adminBookings = [
  booking("UB-2481", "g-001", "mara-river-lodge", 0, 3, {
    guests: 2,
    status: "Confirmed",
    channel: "Direct",
    createdOffset: -12,
    request: "Anniversary trip — a quiet room and a late check-out if possible.",
  }),
  booking("UB-2480", "g-011", "table-mountain-retreat", 1, 5, {
    guests: 2,
    status: "Confirmed",
    channel: "Direct",
    createdOffset: -9,
    request: "Honeymoon. Would love a terrace dinner on the first evening.",
  }),
  booking("UB-2479", "g-004", "swahili-sands-villa", -1, 2, {
    guests: 4,
    status: "Confirmed",
    channel: "Airbnb",
    createdOffset: -20,
    request: "Vegetarian breakfast for two adults and two children.",
  }),
  booking("UB-2478", "g-006", "stone-town-loft", 3, 8, {
    guests: 2,
    status: "Confirmed",
    channel: "Booking.com",
    createdOffset: -16,
    request: "Interested in extending to a monthly stay.",
  }),
  booking("UB-2477", "g-013", "kigali-hillside-suite", 6, 9, {
    guests: 1,
    status: "Pending",
    channel: "Direct",
    createdOffset: -3,
    request: "Could you arrange an airport pickup at 21:40?",
  }),
  booking("UB-2476", "g-012", "serengeti-under-canvas", 9, 13, {
    guests: 2,
    status: "Pending",
    channel: "Direct",
    createdOffset: -2,
    request: "Interested in adding two game drives to the booking.",
  }),
  booking("UB-2475", "g-003", "swahili-sands-villa", 12, 17, {
    guests: 5,
    status: "Confirmed",
    channel: "Direct",
    createdOffset: -14,
    request: "Returning guest — the garden-facing rooms if available.",
  }),
  booking("UB-2474", "g-009", "lamu-courtyard-house", 18, 22, {
    guests: 8,
    status: "Pending",
    channel: "Referral",
    createdOffset: -1,
    request: "Family reunion. Can we add two extra beds?",
  }),
  booking("UB-2473", "g-008", "the-arusha-house", 28, 31, {
    guests: 1,
    status: "Pending",
    channel: "Booking.com",
    createdOffset: -5,
    request: "Late check-out on the final day, if possible.",
  }),
  booking("UB-2472", "g-005", "kigali-hillside-suite", 35, 42, {
    guests: 1,
    status: "Confirmed",
    channel: "Direct",
    createdOffset: -7,
    request: "Working remotely — would like the quietest suite.",
  }),
  booking("UB-2471", "g-002", "mara-river-lodge", -20, -15, {
    guests: 2,
    status: "Completed",
    channel: "Airbnb",
    createdOffset: -55,
  }),
  booking("UB-2470", "g-003", "table-mountain-retreat", -35, -28, {
    guests: 2,
    status: "Completed",
    channel: "Direct",
    createdOffset: -70,
  }),
  booking("UB-2469", "g-007", "marrakech-riad-noor", -50, -45, {
    guests: 1,
    status: "Completed",
    channel: "Booking.com",
    createdOffset: -84,
  }),
  booking("UB-2468", "g-010", "the-arusha-house", -70, -63, {
    guests: 2,
    status: "Completed",
    channel: "Referral",
    createdOffset: -105,
  }),
  booking("UB-2467", "g-001", "serengeti-under-canvas", -90, -85, {
    guests: 2,
    status: "Completed",
    channel: "Direct",
    createdOffset: -130,
  }),
  booking("UB-2466", "g-006", "stone-town-loft", -110, -104, {
    guests: 2,
    status: "Completed",
    channel: "Booking.com",
    createdOffset: -145,
  }),
  booking("UB-2465", "g-014", "mara-river-lodge", -8, -4, {
    guests: 2,
    status: "Cancelled",
    channel: "Direct",
    createdOffset: -26,
    request: "Cancelled due to a change in travel plans.",
  }),
  booking("UB-2464", "g-009", "serengeti-under-canvas", 22, 26, {
    guests: 2,
    status: "Cancelled",
    channel: "Airbnb",
    createdOffset: -32,
  }),
];

const threadMessage = (id, from, body, offsetDays, hour, minute = 0) => ({
  id,
  from,
  body,
  at: isoStamp(offsetDays, hour, minute),
});

export const adminMessages = [
  {
    id: "msg-001",
    guestId: "g-001",
    subject: "Early check-in for our anniversary",
    channel: "Website",
    read: false,
    thread: [
      threadMessage(
        "msg-001-1",
        "guest",
        "Hi Ubuntu team, we're arriving on the morning flight and wondered whether an early check-in would be possible. We're celebrating our anniversary, so even a quiet corner to leave our bags would be lovely.",
        -1,
        9,
        12,
      ),
      threadMessage(
        "msg-001-2",
        "admin",
        "Happy anniversary! We can have the room ready by 12:30 for you. I'll leave a note for the housekeeping team and pop a small welcome treat in the room.",
        -1,
        10,
        5,
      ),
      threadMessage(
        "msg-001-3",
        "guest",
        "That's so kind, thank you! See you on Friday.",
        0,
        8,
        40,
      ),
    ],
  },
  {
    id: "msg-002",
    guestId: "g-002",
    subject: "Airport transfer from Kigali",
    channel: "Website",
    read: false,
    thread: [
      threadMessage(
        "msg-002-1",
        "guest",
        "Could you help arrange a transfer from Kigali International? We land at 18:20 and there are two of us with a fair amount of camera gear.",
        0,
        7,
        25,
      ),
    ],
  },
  {
    id: "msg-003",
    guestId: "g-006",
    subject: "Change of dates for September",
    channel: "Website",
    read: false,
    thread: [
      threadMessage(
        "msg-003-1",
        "guest",
        "Our plans have shifted slightly. Would it be possible to move our September booking forward by two days? Happy to pay any difference.",
        0,
        6,
        50,
      ),
      threadMessage(
        "msg-003-2",
        "guest",
        "Just following up on this — no rush, but I'd love to confirm before the weekend.",
        0,
        9,
        15,
      ),
    ],
  },
  {
    id: "msg-004",
    guestId: "g-005",
    subject: "Dietary requirements for breakfast",
    channel: "Website",
    read: true,
    thread: [
      threadMessage(
        "msg-004-1",
        "guest",
        "I'm mostly plant-based and wondered what breakfast usually looks like. Also, is the Wi-Fi strong enough for video calls?",
        -2,
        11,
        30,
      ),
      threadMessage(
        "msg-004-2",
        "admin",
        "Breakfast always has a plant-based option — fresh fruit, avocado, beans and homemade bread. The Wi-Fi handles video calls comfortably; I'll send you the network details before you arrive.",
        -2,
        13,
        5,
      ),
      threadMessage(
        "msg-004-3",
        "guest",
        "Perfect, thank you. Looking forward to it.",
        -1,
        8,
        20,
      ),
    ],
  },
  {
    id: "msg-005",
    guestId: "g-003",
    subject: "Invoice for our stay",
    channel: "Website",
    read: true,
    thread: [
      threadMessage(
        "msg-005-1",
        "guest",
        "Could you send a copy of the invoice for our last stay? Our finance team needs it for expenses.",
        -4,
        10,
        10,
      ),
      threadMessage(
        "msg-005-2",
        "admin",
        "Of course — I've attached the invoice to this thread and copied your email. Let me know if they need anything else.",
        -4,
        11,
        45,
      ),
    ],
  },
  {
    id: "msg-006",
    guestId: "g-007",
    subject: "Photography permission",
    channel: "Instagram",
    read: true,
    thread: [
      threadMessage(
        "msg-006-1",
        "guest",
        "I'm a travel photographer and would love to shoot a few interiors during my stay. Is that something you'd allow?",
        -6,
        14,
        0,
      ),
      threadMessage(
        "msg-006-2",
        "admin",
        "We'd be happy to, as long as other guests aren't disturbed. Mornings before 10am are usually quiet — I can show you the best light.",
        -6,
        16,
        20,
      ),
      threadMessage(
        "msg-006-3",
        "guest",
        "Wonderful. Mornings it is. Thank you!",
        -5,
        9,
        5,
      ),
    ],
  },
  {
    id: "msg-007",
    guestId: "g-008",
    subject: "Late check-out request",
    channel: "Website",
    read: true,
    thread: [
      threadMessage(
        "msg-007-1",
        "guest",
        "My flight isn't until the evening. Would a 2pm check-out be possible?",
        -8,
        12,
        30,
      ),
      threadMessage(
        "msg-007-2",
        "admin",
        "A 2pm check-out works for us. I've added a note to your booking — there's no extra charge.",
        -8,
        13,
        10,
      ),
    ],
  },
  {
    id: "msg-008",
    guestId: "g-009",
    subject: "Group booking question",
    channel: "Website",
    read: true,
    thread: [
      threadMessage(
        "msg-008-1",
        "guest",
        "We're eight adults hoping to stay together for a family reunion. Is the courtyard house able to accommodate all of us?",
        -12,
        15,
        20,
      ),
      threadMessage(
        "msg-008-2",
        "admin",
        "The courtyard house sleeps six comfortably, but we can add two beds for the reunion. I'll hold the dates for you while you decide.",
        -12,
        17,
        0,
      ),
    ],
  },
];

export const propertyMeta = {
  "mara-river-lodge": {
    status: "Published",
    occupancy: 94,
    revenue: 48600,
    bookings: 38,
    views: 8420,
    updatedAt: isoDay(-1),
  },
  "swahili-sands-villa": {
    status: "Published",
    occupancy: 88,
    revenue: 41200,
    bookings: 32,
    views: 7130,
    updatedAt: isoDay(-2),
  },
  "the-arusha-house": {
    status: "Draft",
    occupancy: 61,
    revenue: 12800,
    bookings: 9,
    views: 2410,
    updatedAt: isoDay(-6),
  },
  "stone-town-loft": {
    status: "Published",
    occupancy: 79,
    revenue: 22400,
    bookings: 21,
    views: 3980,
    updatedAt: isoDay(-3),
  },
  "table-mountain-retreat": {
    status: "Published",
    occupancy: 91,
    revenue: 39800,
    bookings: 29,
    views: 6640,
    updatedAt: isoDay(-1),
  },
  "kigali-hillside-suite": {
    status: "Published",
    occupancy: 84,
    revenue: 19600,
    bookings: 24,
    views: 4120,
    updatedAt: isoDay(-4),
  },
  "serengeti-under-canvas": {
    status: "Paused",
    occupancy: 72,
    revenue: 34400,
    bookings: 18,
    views: 5890,
    updatedAt: isoDay(-9),
  },
  "lamu-courtyard-house": {
    status: "Published",
    occupancy: 76,
    revenue: 18200,
    bookings: 17,
    views: 3260,
    updatedAt: isoDay(-5),
  },
  "marrakech-riad-noor": {
    status: "Paused",
    occupancy: 68,
    revenue: 24600,
    bookings: 20,
    views: 4470,
    updatedAt: isoDay(-12),
  },
};

const monthLabel = (offset) => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() + offset);
  return date.toLocaleDateString("en-US", { month: "short" });
};

const revenueValues = [
  21400, 23800, 22100, 26900, 25400, 29800, 28100, 32600, 34200, 31800,
  36900, 42800,
];
const bookingValues = [18, 21, 19, 24, 22, 27, 25, 29, 31, 28, 33, 38];

export const revenueSeries = revenueValues.map((revenue, index) => ({
  label: monthLabel(index - 11),
  revenue,
  bookings: bookingValues[index],
}));

export const adminActivity = [
  {
    id: "act-001",
    type: "booking",
    title: "Booking confirmed",
    description: "Amara Okafor · Mara River Lodge",
    at: isoStamp(0, 9, 42),
  },
  {
    id: "act-002",
    type: "message",
    title: "New guest message",
    description: "Thandiwe Mokoena asked about an airport transfer",
    at: isoStamp(0, 8, 51),
  },
  {
    id: "act-003",
    type: "payout",
    title: "Payout marked as paid",
    description: "$8,420 transferred to the operating account",
    at: isoStamp(0, 7, 15),
  },
  {
    id: "act-004",
    type: "review",
    title: "New five-star review",
    description: "Table Mountain Retreat · “The view alone is worth it.”",
    at: isoStamp(-1, 16, 20),
  },
  {
    id: "act-005",
    type: "property",
    title: "Listing paused",
    description: "Serengeti Under Canvas paused for the season",
    at: isoStamp(-1, 11, 5),
  },
  {
    id: "act-006",
    type: "message",
    title: "Date change requested",
    description: "Sophie Martin asked to move her September stay",
    at: isoStamp(-2, 14, 45),
  },
];

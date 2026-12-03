const residenceGallery = Array.from(
  { length: 15 },
  (_, index) =>
    `/images/ubuntu-residence/photo-${String(index + 1).padStart(2, "0")}.jpg`,
);

export const stays = [
  {
    id: "ubuntu-residence",
    slug: "ubuntu-residence",
    name: "Ubuntu Residence",
    location: "Musanze, Rwanda",
    destination: "Musanze",
    region: "Rwanda",
    type: "Chalet",
    price: 500,
    rating: 5,
    reviews: 0,
    guests: 8,
    bedrooms: 4,
    beds: 4,
    baths: 7,
    badge: "Entire residence",
    featured: true,
    superhost: false,
    tagline: "Our home is your home. Feel free, feel at peace, and truly feel at home.",
    description:
      "Nestled in Musanze, Rwanda, Ubuntu Residence is a spacious 4BR sanctuary. Ideal for leisure, work, or long-term guests, it features two sunlit courtyards, a relaxing jacuzzi, cozy fireplace, fully equipped kitchen, and reliable Wi-Fi. Perfect for families, friends & professionals seeking serenity, modern comfort, & cultural warmth near Volcanoes. Experience holistic living, personalized service, and the authentic spirit of “Ubuntu”— a stay where cultural warmth meets contemporary ease.",
    image: residenceGallery[0],
    gallery: residenceGallery,
    amenities: [
      "Outdoor hot tub",
      "Gated community",
      "Parking",
      "Private garden",
      "Private porch",
      "Breakfast included",
      "Housekeeper included",
      "Laundry service included",
      "Fireplace",
      "Wireless Broadband Internet",
      "Fully equipped kitchen",
      "Coffee machine",
      "Washing machine",
      "TV satellite",
      "Security system",
      "Smoke detector",
      "Children welcome",
      "Wheelchair accessible",
    ],
  },
];

export const destinations = [
  {
    name: "Musanze",
    country: "Rwanda",
    stays: 1,
    blurb: "Ubuntu Residence, in the foothills of the volcanoes.",
    image: residenceGallery[0],
  },
];

export const stayDestinations = ["Musanze"];

export const stayTypes = ["All", "Chalet"];

import type { Residence } from "@/types";

// Drop images in /public/images/residences and set `image: "/images/residences/xxx.jpg"`.
export const residences: Residence[] = [
  {
    id: "palm",
    name: "The Palm Residence",
    description:
      "A contemporary beachfront villa shaped around open spaces, uninterrupted sea views and effortless indoor-outdoor living.",
    area: "12,400 sq. ft.",
    bedrooms: 6,
    bathrooms: 8,
    price: "AED 48,000,000",
  },
  {
    id: "skyline",
    name: "Skyline Crest Penthouse",
    description:
      "An expansive penthouse retreat with wraparound terraces and panoramic views across the city skyline.",
    area: "9,800 sq. ft.",
    bedrooms: 5,
    bathrooms: 6,
    price: "AED 36,500,000",
  },
  {
    id: "lagoon",
    name: "Lagoon Courtyard Villa",
    description:
      "A tranquil villa centred around private courtyards, water features and layered garden landscapes.",
    area: "8,200 sq. ft.",
    bedrooms: 5,
    bathrooms: 6,
    price: "AED 27,900,000",
  },
  {
    id: "marina",
    name: "Marina Horizon Estate",
    description:
      "A statement residence overlooking the water, pairing generous proportions with refined, quiet interiors.",
    area: "10,600 sq. ft.",
    bedrooms: 6,
    bathrooms: 7,
    price: "AED 41,200,000",
  },
];

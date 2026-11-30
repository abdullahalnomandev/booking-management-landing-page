import { siteConfig } from "@/lib/site";

/** Build a public URL for a gallery media file (base URL from `siteConfig.galleryMediaBase`). */
export const asset = (name: string) => {
  const base = siteConfig.galleryMediaBase.replace(/\/?$/, "/");
  return `${base}${name}`;
};

/** Amenity panels — [label, image filename] */
export const amenities = [
  ["Relaxation Lounge", "service01.438kkt14ef4jq.webp"],
  ["65 Foot Lap Pool", "service02.3gtzb4kz6mvpv.webp"],
  ["Spa and Wellness", "service03.1yepnc98o67gy.webp"],
  ["Fire Place", "service04.1u54wlrizp89c.webp"],
  ["Wine Cellar", "service05.0nw4jgl7sz-v8.webp"],
] as const;

/** Interior collage — [name, size, image filename] */
export const interiors = [
  ["Living Room", "792 × 530", "architecture-1.1ldiswkqp2nfk.webp"],
  ["Kitchen", "493 × 686", "architecture-2.29sr9ck226de-.webp"],
  ["Bedroom", "880 × 627", "architecture-3.1hte-psscjaqp.webp"],
  ["Bedroom", "792 × 530", "architecture-4.3g4m-dtlc9x19.webp"],
  ["Bathroom", "493 × 686", "architecture-5.0oeb_1-3n5e4p.webp"],
] as const;

/** Refinement slider — full-size landscape photos only (project-*.1 files are 120px thumbnails). */
export const refinementImages = [
  "refinement-1.14jmvps39m2i0.webp",
  "refinement-2.3ljzp2xwxhwq9.webp",
  "refinement-3.3nbbttyhaw53l.webp",
  "architecture-1.1ldiswkqp2nfk.webp",
  "architecture-3.1hte-psscjaqp.webp",
  "architecture-4.3g4m-dtlc9x19.webp",
] as const;

export const gallery = [
  [
    "Waterfront Landmark",
    "portfolio-img-new-1.3ulka13a-n5np.webp",
    "An iconic address where the city meets the water.",
  ],
  [
    "Serene Interiors",
    "portfolio-img-new-2.37pyq7v19f6jf.webp",
    "Refined spaces, warm materials and thoughtful details.",
  ],
  [
    "Architectural Identity",
    "portfolio-img-new-3.43tkm-o7u7q3-.webp",
    "A bold modern structure designed to define the Manhattan skyline with elegance and strength.",
  ],
  [
    "Refined Living",
    "portfolio-img-new-4.3576ru8031n7i.webp",
    "Beautifully considered spaces for everyday living.",
  ],
  [
    "Private Retreat",
    "portfolio-img-new-5.2mgif7s46rv7a.webp",
    "A tranquil retreat shaped around wellness and relaxation.",
  ],
  [
    "Elevated Perspectives",
    "portfolio-img-new-6.0oecmcugucc0f.webp",
    "Remarkable views from an exceptional address.",
  ],
  [
    "Timeless Design",
    "portfolio-img-new-7.19toh7j68lyi7.webp",
    "Thoughtful craftsmanship and enduring elegance.",
  ],
] as const;
import type { Faq, Landmark, Stat } from "@/types";

export const downloads = [
  "Brochure",
  "Floor Plan",
  "Payment Plan",
  "Architectural Concept",
];

export const landmarks: Landmark[] = [
  { name: "Burj Khalifa", distance: "5 min" },
  { name: "Dubai Mall", distance: "7 min" },
  { name: "Downtown Dubai", distance: "8 min" },
  { name: "DIFC", distance: "10 min" },
];

/** Locations showcase strip — landmark names only (no distance column). */
export const locationShowcaseLandmarks = [
  "Burj Khalifa",
  "Dubai Mall",
  "Downtown Dubai",
  "Palm Jumeirah",
] as const;

/** Nearby highlights slider. Images are gallery filenames. */
export const nearby = [
  {
    name: "Palm Jumeirah",
    distance: "5km",
    image: "portfolio-img-new-5.2mgif7s46rv7a.webp",
  },
  {
    name: "Dubai Marina",
    distance: "10km",
    image: "portfolio-img-new-6.0oecmcugucc0f.webp",
  },
  {
    name: "Business Bay",
    distance: "2km",
    image: "portfolio-img-new-7.19toh7j68lyi7.webp",
  },
  {
    name: "Dubai International Airport",
    distance: "15km",
    image: "refinement-1.14jmvps39m2i0.webp",
  },
] as const;

/** Core features — left column, then right column. Images are gallery filenames. */
export const features = [
  { title: "Entrance Lobby", image: "portfolio-img-new-1.3ulka13a-n5np.webp" },
  { title: "Feature Staircase", image: "architecture-2.29sr9ck226de-.webp" },
  {
    title: "Private Master Living Room",
    image: "architecture-1.1ldiswkqp2nfk.webp",
  },
  {
    title: "Private Study / Cigar Bar",
    image: "architecture-4.3g4m-dtlc9x19.webp",
  },
  { title: "Water Pavilion", image: "portfolio-img-new-5.2mgif7s46rv7a.webp" },
  { title: "Spa", image: "service03.1yepnc98o67gy.webp" },
  { title: "Sunken Sun Bed Deck", image: "service01.438kkt14ef4jq.webp" },
  { title: "Beach Lounge & Fireplace", image: "service04.1u54wlrizp89c.webp" },
  { title: "Pool & Beach Shower", image: "service02.3gtzb4kz6mvpv.webp" },
  { title: "Private Beach", image: "portfolio-img-new-6.0oecmcugucc0f.webp" },
] as const;

export const stats: Stat[] = [
  {
    before: "25+ Years of Experience",
    image: "portfolio-img-new-2.37pyq7v19f6jf.webp",
    shape: "circle",
  },
  {
    before: "50K+ Home",
    after: "Delivered",
    image: "portfolio-img-new-3.43tkm-o7u7q3-.webp",
    shape: "quarter",
  },
  {
    before: "20+",
    after: "Luxury Projects",
    image: "portfolio-img-new-4.3576ru8031n7i.webp",
    shape: "wide",
  },
];

export const faqs: Faq[] = [
  {
    question: "What is Local Way Italy?",
    answer:
      "Local Way Italy connects travelers with local experts for authentic tours, transfers, and tailored experiences across Italy.",
  },
  {
    question: "What residence types are available?",
    answer: "Villas, penthouses and estates ranging from five to six bedrooms.",
  },
  {
    question: "Can I arrange a private viewing?",
    answer:
      "Yes. Submit the enquiry form and our team will contact you to schedule one.",
  },
  {
    question: "Are payment plans available?",
    answer:
      "Flexible payment plans are available. Download the payment plan above for details.",
  },
];

/** Enquiry CTA — four rounded gallery images. */
export const enquiryGallery = [
  "portfolio-img-new-1.3ulka13a-n5np.webp",
  "architecture-3.1hte-psscjaqp.webp",
  "portfolio-img-new-3.43tkm-o7u7q3-.webp",
  "refinement-1.14jmvps39m2i0.webp",
] as const;

export const investHighlights = [
  { value: "1.85M /AED", label: "Starting Price" },
  { value: "60/40", label: "Payment Plan" },
  { value: "1-3BHK", label: "Residences" },
  { value: "Q4 2028", label: "Expected Handover" },
] as const;

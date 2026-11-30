export const siteConfig = {
  name: "LocalWayItaly",
  brandName: "Local Way Italy",
  title: "LocalWayItaly – Discover Italy with Local Experts",
  description:
    "Authentic tours, personal guides, and hassle-free travel experiences across Italy.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+1 (212) 555-0186",
  email: "hello@example.com",
  year: 2026,
  address: "Business Bay, Dubai, UAE",
  /** Hero “Watch Video” — YouTube / Shorts URL (id extracted for modal). */
  heroVideoUrl: process.env.NEXT_PUBLIC_HERO_VIDEO_URL ?? "",
  /** Locations pill video — a direct .mp4/.webm file (YouTube links won't play here). */
  locationVideoUrl:
    process.env.NEXT_PUBLIC_LOCATION_VIDEO_URL ??
    "/videos/dubai-living.0q_n0efbm6xc4.mp4",
  /** Base URL for remote gallery images — required via `NEXT_PUBLIC_GALLERY_MEDIA_BASE` in `.env`. */
  galleryMediaBase: process.env.NEXT_PUBLIC_GALLERY_MEDIA_BASE ?? "",
} as const;

"use client";

import { useState } from "react";
import { amenities, asset } from "@/data/gallery-assets";
import { cn } from "@/lib/utils";
import "@/styles/amenity-panels.css";

export function AmenityPanels() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="amenity-panels" aria-label="Amenities">
      <div
        className="amenity-panels__row"
        onMouseLeave={() => setActive(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
        }}
      >
        {amenities.map(([label, image], i) => (
          <button
            key={label}
            type="button"
            className={cn("amenity-panel", i === active && "is-active")}
            aria-pressed={i === active}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <img src={asset(image)} alt="" loading="lazy" draggable={false} />
            <span className="amenity-panel__label">{label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

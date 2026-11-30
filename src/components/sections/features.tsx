"use client";

import { useState } from "react";
import {
  Armchair,
  BookOpen,
  DoorOpen,
  Flame,
  Flower2,
  Footprints,
  type LucideIcon,
  Sailboat,
  ShowerHead,
  TreePalm,
  Umbrella,
} from "lucide-react";
import { features } from "@/data/content";
import { asset } from "@/data/gallery-assets";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const icons: Record<(typeof features)[number]["title"], LucideIcon> = {
  "Entrance Lobby": DoorOpen,
  "Feature Staircase": Footprints,
  "Private Master Living Room": Armchair,
  "Private Study / Cigar Bar": BookOpen,
  "Water Pavilion": Sailboat,
  Spa: Flower2,
  "Sunken Sun Bed Deck": Umbrella,
  "Beach Lounge & Fireplace": Flame,
  "Pool & Beach Shower": ShowerHead,
  "Private Beach": TreePalm,
};

const half = Math.ceil(features.length / 2);
const columns = [
  features.slice(0, half).map((f, i) => ({ ...f, index: i })),
  features.slice(half).map((f, i) => ({ ...f, index: half + i })),
];

export function Features() {
  const [active, setActive] = useState(0);

  const list = (items: (typeof columns)[number]) => (
    <ul className="w-full">
      {items.map(({ title, index }) => {
        const Icon = icons[title];
        const isActive = index === active;
        return (
          <li key={title}>
            <button
              type="button"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              aria-pressed={isActive}
              className={cn(
                "flex w-full items-center gap-[max(1.25rem,2.2vw)] border-b border-[#9a948d] py-[max(1.25rem,2.6vw)] text-left text-[max(0.8125rem,1.27vw)] leading-none tracking-[0.04em] uppercase transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-90 hover:opacity-100",
              )}
            >
              <Icon
                className="size-[max(1.5rem,2.4vw)] shrink-0"
                strokeWidth={1.25}
                aria-hidden
              />
              <span>{title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section
      id="features"
      className="layout-shell bg-sand text-ink py-[max(3rem,5.5vw)] font-[family-name:var(--font-dm-sans)]"
    >
      <div className="space-y-[max(2.5rem,6vw)]">
        <div className="space-y-[max(1.25rem,2.4vw)]">
          <h2 className="text-[max(2rem,3.9vw)] leading-[1.1] font-normal">
            Core Features
          </h2>
          <p className="max-w-[max(20rem,35vw)] text-[max(0.875rem,1.27vw)] leading-[1.5]">
            The interiors reflect a refined balance of modern luxury and
            functional elegance.
          </p>
        </div>

        <Reveal className="grid items-center gap-10 min-[900px]:grid-cols-[24.2vw_29.5vw_24.2vw] min-[900px]:justify-between min-[900px]:gap-0">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden min-[900px]:order-2 min-[900px]:aspect-[302/460] min-[900px]:max-w-none">
            {features.map(({ title, image }, i) => (
              <img
                key={title}
                src={asset(image)}
                alt={title}
                loading="lazy"
                className={cn(
                  "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-out",
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0",
                )}
              />
            ))}
          </div>
          <div className="min-[900px]:order-1">{list(columns[0])}</div>
          <div className="min-[900px]:order-3">{list(columns[1])}</div>
        </Reveal>
      </div>
    </section>
  );
}

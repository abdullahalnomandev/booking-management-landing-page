"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { residences } from "@/data/residences";
import { MediaFrame } from "@/components/ui/media-frame";

export function ResidenceShowcase() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIndex(
      Math.min(residences.length - 1, Math.floor(v * residences.length)),
    );
  });

  const r = residences[index];

  return (
    <section
      id="properties"
      ref={ref}
      className="bg-mist relative"
      style={{ height: `${residences.length * 100}vh` }}
    >
      <div className="layout-shell sticky top-0 grid h-screen items-center gap-8 overflow-hidden pt-20 lg:grid-cols-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <p className="text-sm tracking-widest opacity-50">0{index + 1}</p>
            <h3 className="text-4xl font-light md:text-6xl">{r.name}</h3>
            <p className="max-w-md opacity-75">{r.description}</p>
            <dl className="grid max-w-md grid-cols-2 gap-6 text-sm">
              <Spec label="Living Area" value={r.area} />
              <Spec
                label="Bedrooms"
                value={String(r.bedrooms).padStart(2, "0")}
              />
              <Spec
                label="Bathrooms"
                value={String(r.bathrooms).padStart(2, "0")}
              />
              <Spec label="Price" value={r.price} />
            </dl>
          </motion.div>
        </AnimatePresence>
        <MediaFrame
          src={r.image}
          alt={r.name}
          className="hidden h-[70vh] w-full lg:block"
          sizes="50vw"
        />
      </div>
    </section>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dd className="text-xl">{value}</dd>
      <dt className="text-xs uppercase opacity-50">{label}</dt>
    </div>
  );
}

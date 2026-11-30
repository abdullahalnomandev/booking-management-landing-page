"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { nearby } from "@/data/content";
import { asset } from "@/data/gallery-assets";

export function Nearby() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const maxScroll = useMotionValue(0);
  const visibleRatio = useMotionValue(1);

  const thumbWidth = useTransform(visibleRatio, (r) => `${r * 100}%`);
  const thumbLeft = useTransform([x, maxScroll, visibleRatio], ([v, max, r]: number[]) => {
    const progress = max > 0 ? Math.min(Math.max(-v / max, 0), 1) : 0;
    return `${progress * (1 - r) * 100}%`;
  });

  useLayoutEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return;
      const view = viewport.current.clientWidth;
      const total = track.current.scrollWidth;
      maxScroll.set(Math.max(total - view, 0));
      visibleRatio.set(Math.min(view / total, 1));
      if (-x.get() > total - view) x.set(-Math.max(total - view, 0));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, [x, maxScroll, visibleRatio]);

  return (
    <section
      aria-labelledby="nearby-heading"
      className="layout-shell overflow-hidden bg-white py-[max(3rem,5.5vw)] font-[family-name:var(--font-dm-sans)] text-[#1c1b1a]"
    >
      <h2
        id="nearby-heading"
        className="mb-[max(2rem,5.5vw)] text-[max(2rem,3.7vw)] leading-none font-normal"
      >
        Nearby Highlights
      </h2>

      <div ref={viewport}>
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={viewport}
          dragElastic={0.08}
          dragTransition={{ power: 0.35, timeConstant: 320, bounceStiffness: 260, bounceDamping: 32 }}
          style={{ x, touchAction: "pan-y" }}
          className="flex w-max cursor-grab gap-[max(0.6rem,1.2vw)] select-none active:cursor-grabbing"
        >
          {nearby.map((n) => (
            <article
              key={n.name}
              className="relative aspect-[418/282] w-[max(16rem,40.8vw)] shrink-0 overflow-hidden rounded-[max(4px,0.5vw)] bg-neutral-800"
            >
              <img
                src={asset(n.image)}
                alt=""
                draggable={false}
                className="pointer-events-none size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-[max(1rem,2vw)] text-white">
                <p className="text-[max(0.75rem,1.2vw)]">
                  <span className="font-medium">{n.distance}</span>{" "}
                  <span className="opacity-75">away from</span>
                </p>
                <h3 className="mt-[0.3em] text-[max(1.1rem,1.95vw)] leading-tight font-normal uppercase">
                  {n.name}
                </h3>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      <div
        aria-hidden
        className="relative mt-[max(2rem,4.6vw)] flex items-center"
        style={{ height: "6px", width: "min(100%, 65vw)", marginInline: "auto" }}
      >
        <div
          className="w-full rounded-full bg-neutral-200"
          style={{ height: "6px" }}
        />
        <motion.div
          className="absolute inset-y-0 rounded-full bg-[#1c1b1a]"
          style={{ width: thumbWidth, left: thumbLeft }}
        />
      </div>
    </section>
  );
}

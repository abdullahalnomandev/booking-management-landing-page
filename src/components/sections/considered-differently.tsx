"use client";

import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  type MotionValue,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "motion/react";
import { asset, gallery } from "@/data/gallery-assets";
import "@/styles/about-showcase.css";

const COUNT = gallery.length;

/** Sizes in vw, matching LumaTEST `.oval` / `.oval.selected` / `.ovals` gap. */
const LAYOUTS = {
  desktop: { small: [11.5, 14.5], large: [21, 28.5], gap: 5.4 },
  mobile: { small: [24, 34], large: [52, 72], gap: 6 },
} as const;

type Layout = (typeof LAYOUTS)[keyof typeof LAYOUTS];

const SPRING = { type: "spring", stiffness: 220, damping: 30, mass: 0.9 } as const;

const wrap = (value: number) => ((value % COUNT) + COUNT) % COUNT;

/** Signed distance of slide `i` from the continuous `position`, in (-COUNT/2, COUNT/2]. */
const distance = (i: number, position: number) => {
  const d = wrap(i - position);
  return d > COUNT / 2 ? d - COUNT : d;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function useLayout(): Layout {
  const [layout, setLayout] = useState<Layout>(LAYOUTS.desktop);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setLayout(mq.matches ? LAYOUTS.mobile : LAYOUTS.desktop);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return layout;
}

function Oval({
  index,
  position,
  layout,
  onSelect,
}: {
  index: number;
  position: MotionValue<number>;
  layout: Layout;
  onSelect: (index: number) => void;
}) {
  const { small, large, gap } = layout;
  const firstStep = large[0] / 2 + gap + small[0] / 2;
  const step = small[0] + gap;

  const d = useTransform(position, (p) => distance(index, p));
  const x = useTransform(d, (v) => {
    const a = Math.abs(v);
    const offset = a <= 1 ? a * firstStep : firstStep + (a - 1) * step;
    return `${Math.sign(v) * offset}vw`;
  });
  const width = useTransform(d, (v) => `${lerp(large[0], small[0], Math.min(Math.abs(v), 1))}vw`);
  const height = useTransform(d, (v) => `${lerp(large[1], small[1], Math.min(Math.abs(v), 1))}vw`);
  const opacity = useTransform(d, (v) => 1 - Math.min(Math.max(Math.abs(v) - 2.6, 0) / 0.7, 1));
  const zIndex = useTransform(d, (v) => 10 - Math.round(Math.abs(v)));
  const [title, image] = gallery[index];

  return (
    <motion.div className="oval-slot" style={{ zIndex, opacity }}>
      <motion.button
        type="button"
        className="oval"
        style={{ x, width, height }}
        whileHover={{ scale: 1.03 }}
        transition={{ scale: { duration: 0.25 } }}
        onClick={() => onSelect(index)}
        aria-label={title}
      >
        <img src={asset(image)} alt={title} loading="lazy" draggable={false} />
      </motion.button>
    </motion.div>
  );
}

export function ConsideredDifferently() {
  const layout = useLayout();
  const position = useMotionValue(2);
  const [selected, setSelected] = useState(2);
  const drag = useRef<{
    startX: number;
    startPos: number;
    lastX: number;
    lastT: number;
    velocity: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  useMotionValueEvent(position, "change", (p) => setSelected(wrap(Math.round(p))));

  const pxPerSlide = () => ((layout.small[0] + layout.gap) * window.innerWidth) / 100;

  const settle = (target: number, velocity = 0) => {
    animate(position, target, { ...SPRING, velocity });
  };

  const go = (delta: number) => settle(Math.round(position.get()) + delta);

  const selectSlide = (index: number) => {
    const current = position.get();
    settle(Math.round(current + distance(index, current)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    position.stop();
    suppressClick.current = false;
    drag.current = {
      startX: e.clientX,
      startPos: position.get(),
      lastX: e.clientX,
      lastT: e.timeStamp,
      velocity: 0,
      moved: false,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = e.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (!state.moved) return;
    const dt = Math.max(e.timeStamp - state.lastT, 1);
    state.velocity = lerp(state.velocity, ((e.clientX - state.lastX) / dt) * 1000, 0.35);
    state.lastX = e.clientX;
    state.lastT = e.timeStamp;
    position.set(state.startPos - dx / pxPerSlide());
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    drag.current = null;
    if (!state?.moved) return;
    suppressClick.current = true;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const velocity = -state.velocity / pxPerSlide();
    const projected = position.get() + velocity * 0.25;
    settle(Math.round(projected), velocity);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <section className="about" id="about">
      <div className="about-intro">
        <h2>
          Real Estate,
          <br />
          Considered Differently
        </h2>
        <div>
          <p>
            We believe finding the right home begins with understanding how you
            want to live.
          </p>
          <p>
            From waterfront residences to private villas and landmark
            penthouses, we bring together exceptional properties with
            thoughtful guidance to make every decision feel considered, personal
            and effortless.
          </p>
        </div>
      </div>
      <div
        className="oval-gallery"
        aria-roledescription="carousel"
        aria-label="Residence inspiration"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div
          className="ovals"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={(e) => {
            if (suppressClick.current) {
              e.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          {gallery.map((_, i) => (
            <Oval key={i} index={i} position={position} layout={layout} onSelect={selectSlide} />
          ))}
        </div>
        <div className="gallery-caption" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <h3>{gallery[selected][0]}</h3>
              <p>{gallery[selected][2]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="round-controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous image">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next image">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

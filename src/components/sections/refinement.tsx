"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { asset, refinementImages } from "@/data/gallery-assets";
import { siteConfig } from "@/lib/site";
import "@/styles/refinement-section.css";

/** Fraction of the remaining distance covered per frame — lower is silkier. */
const EASE = 0.09;
/** How far a flick keeps travelling, in ms of release velocity. */
const MOMENTUM_MS = 320;

export function Refinement() {
  const scroller = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const frame = useRef(0);
  const drag = useRef<{
    x: number;
    left: number;
    lastX: number;
    lastT: number;
    velocity: number;
    moved: boolean;
  } | null>(null);
  const [bar, setBar] = useState({ size: 1, offset: 0 });

  const updateBar = () => {
    const el = scroller.current;
    if (!el) return;
    setBar({
      size: el.clientWidth / el.scrollWidth,
      offset: (el.scrollLeft / el.scrollWidth) * 100,
    });
  };

  const clampTarget = (value: number) => {
    const el = scroller.current;
    if (!el) return value;
    return Math.min(Math.max(value, 0), el.scrollWidth - el.clientWidth);
  };

  const glideTo = (value: number) => {
    const el = scroller.current;
    if (!el) return;
    target.current = clampTarget(value);
    if (frame.current) return;
    const tick = () => {
      const diff = target.current - el.scrollLeft;
      if (Math.abs(diff) < 0.5) {
        el.scrollLeft = target.current;
        frame.current = 0;
        return;
      }
      el.scrollLeft += diff * EASE;
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    updateBar();
    const observer = new ResizeObserver(updateBar);
    observer.observe(el);

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !e.shiftKey) return;
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > 0 ? e.deltaX : e.deltaY;
      const base = frame.current ? target.current : el.scrollLeft;
      glideTo(base + delta * 1.4);
    };
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      el.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
    // glideTo only reads refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const left = frame.current ? target.current : e.currentTarget.scrollLeft;
    drag.current = {
      x: e.clientX,
      left,
      lastX: e.clientX,
      lastT: e.timeStamp,
      velocity: 0,
      moved: false,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    const dx = e.clientX - state.x;
    if (!state.moved && Math.abs(dx) > 4) {
      state.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add("is-dragging");
    }
    if (!state.moved) return;
    const dt = Math.max(e.timeStamp - state.lastT, 1);
    state.velocity = state.velocity * 0.6 + ((e.clientX - state.lastX) / dt) * 0.4;
    state.lastX = e.clientX;
    state.lastT = e.timeStamp;
    glideTo(state.left - dx);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state) return;
    drag.current = null;
    e.currentTarget.classList.remove("is-dragging");
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (state.moved) glideTo(target.current - state.velocity * MOMENTUM_MS);
  };

  return (
    <section className="refinement" id="project">
      <h2>A World of Refinement</h2>
      <div className="refinement__intro">
        <a href="#enquire" className="refinement__cta">
          <span className="refinement__cta-label">Enquire Now</span>
          <span className="refinement__cta-fill" aria-hidden>
            <ArrowRight />
          </span>
        </a>
        <p>
          Immerse yourself in journeys curated by {siteConfig.brandName}, where every
          stop feels intentional. This is not just travel — it&apos;s the
          distinctive experience you&apos;ve been looking for across Italy.
        </p>
      </div>

      <div
        ref={scroller}
        className="refinement__scroller"
        onScroll={updateBar}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        role="region"
        aria-label="Refined interiors"
        tabIndex={0}
      >
        {refinementImages.map((image) => (
          <img
            key={image}
            src={asset(image)}
            alt="Refined luxury interiors"
            loading="lazy"
            draggable={false}
          />
        ))}
      </div>

      <div className="refinement__progress" aria-hidden>
        <span
          style={{
            width: `${bar.size * 100}%`,
            transform: `translateX(${bar.offset / bar.size}%)`,
          }}
        />
      </div>
    </section>
  );
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import "@/styles/pill-cta.css";

const VIDEO_SRC = "/videos/dubai-experience.3wn6u3ehiwmks.mp4";

/** Scroll progress across the whole pinned block: lines slide in, then the video grows. */
const SLIDE = [0.12, 0.4] as const;
const GROW = [0.45, 0.85] as const;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function Experience() {
  const block = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const middleLine = useRef<HTMLSpanElement>(null);
  const slot = useRef<HTMLSpanElement>(null);

  const fromX = useMotionValue(0);
  const fromY = useMotionValue(0);
  const fromW = useMotionValue(0);
  const fromH = useMotionValue(0);
  const toX = useMotionValue(0);
  const toY = useMotionValue(0);
  const toW = useMotionValue(0);
  const toH = useMotionValue(0);
  const vw = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: block,
    offset: ["start end", "end end"],
  });

  const slide = useTransform(scrollYProgress, [...SLIDE], [1, 0], {
    ease: easeInOut,
  });
  const fromRight = useTransform(slide, (s) => `${s * 48}vw`);
  const fromLeft = useTransform(slide, (s) => `${s * -48}vw`);
  const spreadUp = useTransform(slide, (s) => `${s * -2.5}vw`);
  const spreadDown = useTransform(slide, (s) => `${s * 2.5}vw`);

  const grow = useTransform(scrollYProgress, (p) =>
    ease(clamp01((p - GROW[0]) / (GROW[1] - GROW[0]))),
  );

  const between = ([t, a, b]: number[]) => lerp(a, b, t);
  const left = useTransform(
    [grow, fromX, toX, slide, vw],
    ([t, a, b, s, u]: number[]) => lerp(a - s * 48 * u, b, t),
  );
  const top = useTransform([grow, fromY, toY], between);
  const width = useTransform([grow, fromW, toW], between);
  const height = useTransform([grow, fromH, toH], between);
  const borderRadius = useTransform([grow, vw], ([t, u]: number[]) => lerp(0.6, 1.6, t) * u);

  useLayoutEffect(() => {
    const measure = () => {
      const stageEl = stage.current;
      const slotEl = slot.current;
      const lineEl = middleLine.current;
      if (!stageEl || !slotEl || !lineEl) return;

      const stageBox = stageEl.getBoundingClientRect();
      const slotBox = slotEl.getBoundingClientRect();
      const lineShift = new DOMMatrix(getComputedStyle(lineEl).transform).m41;
      const unit = window.innerWidth / 100;
      const w = Math.min(82 * unit, stageBox.width - 4 * unit);
      const h =
        window.innerWidth < 960
          ? Math.min(w * 1.2, stageBox.height * 0.62)
          : Math.min(42 * unit, stageBox.height * 0.82);

      vw.set(unit);
      fromX.set(slotBox.left - stageBox.left - lineShift);
      fromY.set(slotBox.top - stageBox.top);
      fromW.set(slotBox.width);
      fromH.set(slotBox.height);
      toX.set((stageBox.width - w) / 2);
      toY.set((stageBox.height - h) / 2);
      toW.set(w);
      toH.set(h);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    if (middleLine.current) observer.observe(middleLine.current);
    return () => observer.disconnect();
  }, [fromX, fromY, fromW, fromH, toX, toY, toW, toH, vw]);

  return (
    <section
      aria-label="Better way to experience Dubai property"
      className="bg-white font-[family-name:var(--font-dm-sans)] text-[#2f2e2b]"
    >
      <div
        ref={block}
        className="relative h-[210vh] max-[959px]:h-[185vh] [overflow-x:clip]"
      >
        <div
          ref={stage}
          className="sticky top-0 flex h-[78svh] max-h-[640px] flex-col items-center justify-center overflow-hidden pt-[var(--header-h)] min-[960px]:h-screen min-[960px]:max-h-none min-[960px]:pt-0"
        >
          <h2 className="text-[max(1.65rem,8.2vw)] leading-[1.12] font-medium tracking-[-0.01em] uppercase min-[960px]:text-[7vw] min-[960px]:leading-[1.18]">
            <motion.span
              style={{ x: fromRight, y: spreadUp }}
              className="block text-center"
            >
              Better way to
            </motion.span>
            <motion.span
              ref={middleLine}
              style={{ x: fromLeft }}
              className="flex items-center justify-center gap-[4vw] min-[960px]:gap-[2.8vw]"
            >
              Experience
              <span
                ref={slot}
                aria-hidden
                className="inline-block h-[11vw] w-[22vw] shrink-0 min-[960px]:h-[10vw] min-[960px]:w-[20vw]"
              />
            </motion.span>
            <motion.span
              style={{ x: fromRight, y: spreadDown }}
              className="block text-center"
            >
              Dubai property
            </motion.span>
          </h2>

          <motion.div
            className="absolute overflow-hidden bg-neutral-200"
            style={{ left, top, width, height, borderRadius }}
          >
            <video
              src={VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="size-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      <div className="layout-shell pt-4 pb-12 text-center min-[960px]:pt-[max(1rem,1.5vw)] min-[960px]:pb-[max(4rem,9vw)]">
        <p className="mx-auto max-w-[max(20rem,60vw)] text-[max(0.95rem,1.3vw)] leading-[1.55]">
          We look beyond the listing to understand what makes a property worth
          considering - from its location and layout to its condition,
          positioning and long-term relevance. The result is a more focused
          property journey, built around better information and fewer
          distractions.
        </p>
        <a href="#enquire" className="pill-cta pill-cta--dark mt-[max(1.5rem,2.6vw)]">
          <span className="pill-cta__label">Speak With an Advisor</span>
          <span className="pill-cta__fill" aria-hidden>
            <ArrowRight strokeWidth={2} />
          </span>
        </a>
      </div>
    </section>
  );
}

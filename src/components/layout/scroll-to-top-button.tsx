"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

const SHOW_AFTER = 120;
const IDLE_AFTER_MS = 900;
const RING_R = 25;
const RING_C = 2 * Math.PI * RING_R;

function readProgress() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const y = window.scrollY || doc.scrollTop;
  return { y, progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0 };
}

export function ScrollToTopButton() {
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [progress, setProgress] = useState(0);
  const idleTimer = useRef<number | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = (fromScroll: boolean) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { y, progress: next } = readProgress();
        setProgress(next);
        setVisible(y > SHOW_AFTER);
        if (!fromScroll) return;
        setScrolling(true);
        if (idleTimer.current) window.clearTimeout(idleTimer.current);
        idleTimer.current = window.setTimeout(
          () => setScrolling(false),
          IDLE_AFTER_MS,
        );
      });
    };

    const onScroll = () => update(true);
    const onResize = () => update(false);

    update(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const percent = Math.round(progress * 100);

  return (
    <button
      type="button"
      aria-label={`Back to top — ${percent}% through page`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollTop}
      className={cn(
        "group text-forest fixed z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.28),0_0_0_1px_rgba(15,59,44,0.06)] transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:scale-105 hover:shadow-[0_14px_36px_-12px_rgba(15,59,44,0.35),0_0_0_1px_rgba(15,59,44,0.08)] active:scale-95 min-[960px]:size-[3.25rem]",
        "right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))]",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 60 60"
        className="pointer-events-none absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="30"
          cy="30"
          r={RING_R}
          fill="none"
          stroke="rgba(15,59,44,0.12)"
          strokeWidth="2.5"
        />
        <circle
          cx="30"
          cy="30"
          r={RING_R}
          fill="none"
          stroke="var(--forest)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={RING_C}
          strokeDashoffset={RING_C * (1 - progress)}
        />
      </svg>

      <span
        aria-hidden
        className={cn(
          "absolute text-[0.6875rem] font-semibold tracking-tight tabular-nums transition-[opacity,transform] duration-300 ease-out",
          scrolling
            ? "scale-100 opacity-100 group-hover:scale-75 group-hover:opacity-0"
            : "scale-75 opacity-0",
        )}
      >
        {percent}%
      </span>
      <ArrowUp
        aria-hidden
        strokeWidth={2.5}
        className={cn(
          "absolute size-5 transition-[opacity,transform] duration-300 ease-out",
          scrolling
            ? "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
            : "translate-y-0 opacity-100 group-hover:-translate-y-1",
        )}
      />
    </button>
  );
}

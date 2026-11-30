"use client";

import { type ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const LIGHT = "#ffffff";
const DARK = "#1c1b1a";
const DARK_OFFSET: ["start 90%", "start 35%"] = ["start 90%", "start 35%"];
const LIGHT_OFFSET: ["start 100%", "start 60%"] = ["start 100%", "start 60%"];

/**
 * Fades the shared background from white to ink as `after` scrolls into view,
 * then back to white as `next` (if given) scrolls in. Reverses on scroll up.
 */
export function ToneShift({
  before,
  after,
  next,
}: {
  before: ReactNode;
  after: ReactNode;
  next?: ReactNode;
}) {
  const darkMarker = useRef<HTMLDivElement>(null);
  const lightMarker = useRef<HTMLDivElement>(null);

  const { scrollYProgress: toDark } = useScroll({ target: darkMarker, offset: DARK_OFFSET });
  const { scrollYProgress: toLight } = useScroll({ target: lightMarker, offset: LIGHT_OFFSET });

  const tone = useTransform([toDark, toLight], ([dark, light]: number[]) =>
    next ? dark - light : dark,
  );
  const backgroundColor = useTransform(tone, [0, 1], [LIGHT, DARK]);

  return (
    <motion.div className="tone-shift" style={{ backgroundColor }}>
      {before}
      <div ref={darkMarker} aria-hidden />
      {after}
      {next ? (
        <>
          <div ref={lightMarker} aria-hidden />
          {next}
        </>
      ) : null}
    </motion.div>
  );
}

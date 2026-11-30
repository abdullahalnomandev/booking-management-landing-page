"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { locationShowcaseLandmarks } from "@/data/content";
import { siteConfig } from "@/lib/site";
import "@/styles/location-showcase.css";

/** Locations — pill video grows from the right as it scrolls up. */
export function Locations() {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const animateScroll = !reduced && !mobile;

  const { scrollYProgress } = useScroll({
    target: stage,
    offset: ["start 45%", "end 80%"],
  });

  const width = useTransform(scrollYProgress, [0, 1], ["41vw", "91.4vw"]);
  const height = useTransform(scrollYProgress, [0, 1], ["22.5vw", "39vw"]);
  const right = useTransform(scrollYProgress, [0, 1], ["10vw", "4vw"]);
  const top = useTransform(scrollYProgress, [0, 0.4, 1], ["0vw", "10vw", "11vw"]);
  const landmarksOpacity = useTransform(scrollYProgress, [0.75, 1], [0, 1]);

  return (
    <section className="location-showcase" id="locations">
      <div ref={stage} className="location-showcase__stage">
        <h2>
          At the Heart of
          <br />
          Dubai Living
        </h2>

        <motion.div
          className="location-showcase__frame"
          style={
            animateScroll ? { width, height, right, top } : undefined
          }
        >
          <video
            src={siteConfig.locationVideoUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Dubai residences and skyline"
          />

          <motion.div
            className="location-showcase__landmarks"
            style={animateScroll ? { opacity: landmarksOpacity } : undefined}
          >
            <strong>
              Nearby
              <br />
              Landmarks:
            </strong>
            <ul>
              {locationShowcaseLandmarks.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <p className="location-showcase__copy">
        Perfectly located in one of Dubai&apos;s most prestigious districts,{" "}
        {siteConfig.brandName} helps you reach culture, business, and lifestyle
        destinations with ease.
      </p>
    </section>
  );
}

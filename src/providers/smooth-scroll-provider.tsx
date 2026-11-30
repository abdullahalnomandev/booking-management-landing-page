"use client";

import { ReactLenis } from "lenis/react";
import { isLenisScrollSurface } from "@/lib/lenis-scroll-surface";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        allowNestedScroll: true,
        prevent: (node) => isLenisScrollSurface(node),
      }}
    >
      {children}
    </ReactLenis>
  );
}

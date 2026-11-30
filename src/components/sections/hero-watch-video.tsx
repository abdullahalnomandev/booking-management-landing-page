"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CirclePlay } from "lucide-react";
import ModalVideo from "react-modal-video";
import "react-modal-video/css/modal-video.css";
import { siteConfig } from "@/lib/site";
import { extractYoutubeVideoId } from "@/lib/youtube-url";
import {
  HERO_CTA_ICON,
  HERO_CTA_INNER,
  HERO_CTA_SHELL,
} from "@/components/sections/hero-cta";
import { cn } from "@/lib/utils";

type HeroWatchVideoButtonProps = {
  className?: string;
};

export function HeroWatchVideoButton({ className }: HeroWatchVideoButtonProps) {
  const [isOpen, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const videoId =
    extractYoutubeVideoId(siteConfig.heroVideoUrl) ?? "vj_SZrsjgfs";

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.classList.toggle("hero-video-modal-open", isOpen);
    return () => document.body.classList.remove("hero-video-modal-open");
  }, [isOpen]);

  const modal = (
    <ModalVideo
      channel="youtube"
      isOpen={isOpen}
      videoId={videoId}
      onClose={() => setOpen(false)}
      youtube={{ autoplay: 1, rel: 0, modestbranding: 1 }}
    />
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          HERO_CTA_SHELL,
          "hero-action--secondary hero-action--submit hero-action--media hero-cta--video border border-neutral-200/80 bg-white text-neutral-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)]",
          className,
        )}
      >
        <span className={HERO_CTA_INNER}>
          Watch Video
          <CirclePlay
            className={HERO_CTA_ICON}
            strokeWidth={1.8}
          />
        </span>
      </button>

      {mounted ? createPortal(modal, document.body) : null}
    </>
  );
}
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroBookingBar } from "@/components/sections/hero-booking-bar";
import { HeroWatchVideoButton } from "@/components/sections/hero-watch-video";
import {
  HERO_CTA_ICON,
  HERO_CTA_INNER,
  HERO_CTA_SHELL,
} from "@/components/sections/hero-cta";

export function Hero() {
  return (
    <section
      id="tours"
      className="relative isolate bg-linear-to-b from-[#f4f4f2] to-[#fafafa]"
    >
      <div className="relative min-h-[min(85vh,36rem)] w-full max-[959px]:pb-2 min-[960px]:min-h-[min(max(26rem,calc(var(--u)*38)),calc(100svh_-_var(--header-h)_-_4.5rem))]">
        <div className="absolute inset-x-0 bottom-0 top-[calc(-1*var(--header-h))] overflow-hidden">
          <Image
            src="/images/hero-colosseum.jpg"
            alt="The Colosseum in Rome at golden hour"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[68%_88%] min-[960px]:object-[70%_92%]"
          />
          <div className="absolute inset-0 bg-linear-to-b from-white/92 via-white/72 to-white/35 min-[960px]:bg-linear-to-r min-[960px]:from-white/45 min-[960px]:via-white/10 min-[960px]:to-transparent" />
        </div>

        <div className="relative z-10 flex min-h-[inherit] w-full flex-col justify-start pt-6 max-[959px]:gap-6 min-[960px]:min-h-[min(max(26rem,calc(var(--u)*38)),calc(100svh_-_var(--header-h)_-_4.5rem))] min-[960px]:justify-end min-[960px]:pt-[max(1.5rem,calc(var(--u)*3))] min-[960px]:pb-[max(4.5rem,calc(var(--u)*8.5))]">
          <div className="layout-shell w-full max-[959px]:pb-1">
            <div className="min-w-0 max-w-xl min-[640px]:max-w-2xl min-[960px]:max-w-[min(100%,calc(var(--u)*44))]">
              <p className="flex flex-wrap items-center gap-x-[0.45em] gap-y-1 text-[0.7rem] leading-normal font-medium tracking-wider text-neutral-900 uppercase min-[640px]:text-[max(0.72rem,calc(var(--u)*1.1))] min-[640px]:tracking-[0.05em]">
                Tours<span className="text-neutral-400">•</span>Travel
                <span className="text-neutral-400">•</span>Local Guides
                <span
                  aria-hidden
                  className="hidden h-px w-[3em] bg-neutral-900 min-[480px]:ml-[0.5em] min-[480px]:inline-block"
                />
              </p>

              <h1 className="text-forest mt-5 text-[clamp(1.85rem,8.2vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.02em] min-[960px]:mt-[calc(var(--u)*1.5)] min-[960px]:text-[max(2.1rem,calc(var(--u)*3.5))] min-[960px]:leading-[1.13] min-[960px]:tracking-[-0.015em]">
                Discover
                <br />
                Italy with
                <br />
                Local Experts
              </h1>

              <p className="mt-4 max-w-[28ch] text-[0.9375rem] leading-[1.45] text-neutral-800 min-[640px]:max-w-none min-[640px]:text-[max(0.875rem,calc(var(--u)*1.3))] min-[640px]:leading-[1.3] min-[640px]:text-neutral-700">
                Authentic tours, personal guides, and
                <br />
                hassle-free travel experiences across Italy.
              </p>

              <div className="hero-cta-row mt-6 flex w-full flex-col gap-3 text-[0.875rem] font-medium min-[520px]:max-w-md min-[520px]:flex-row min-[520px]:items-stretch min-[960px]:mt-[calc(var(--u)*1.5)] min-[960px]:max-w-none min-[960px]:gap-[calc(var(--u)*1.3)] min-[960px]:text-[max(0.78rem,calc(var(--u)*1.12))]">
                <a
                  href="#tours"
                  className={`${HERO_CTA_SHELL} hero-action--submit hero-cta--forest bg-forest text-white shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.1)]`}
                >
                  <span className={HERO_CTA_INNER}>
                    Explore Tours
                    <ArrowRight className={HERO_CTA_ICON} />
                  </span>
                </a>
                <HeroWatchVideoButton />
              </div>
            </div>
          </div>

          <div className="layout-shell relative z-20 w-full min-[960px]:hidden">
            <HeroBookingBar />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden translate-y-1/2 min-[960px]:block">
          <div className="layout-shell pointer-events-auto">
            <HeroBookingBar className="mx-auto max-w-[max(60rem,calc(var(--u)*80))]" />
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="bg-sand relative z-0 h-[clamp(2.5rem,6vw,3.5rem)] min-[960px]:h-[calc(var(--u)*7.5)]"
      />
    </section>
  );
}
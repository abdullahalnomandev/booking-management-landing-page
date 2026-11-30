"use client";

import { useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { navItems } from "@/data/nav";
import { siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";

const SCROLL_THRESHOLD = 48;
/** Past the hero image band — use a lighter frost on white sections. */
const HERO_FROST_END = 0.72;
/** Ignore Lenis settle noise so we do not flip visibility every frame. */
const MIN_SCROLL_VELOCITY = 1;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [visible, setVisible] = useState(true);
  const scrolledRef = useRef(false);
  const overHeroRef = useRef(true);
  const visibleRef = useRef(true);

  useLenis((lenis) => {
    const y = lenis.scroll;
    const { direction, velocity } = lenis;

    const nextScrolled = y > SCROLL_THRESHOLD;
    if (nextScrolled !== scrolledRef.current) {
      scrolledRef.current = nextScrolled;
      setScrolled(nextScrolled);
    }

    const heroEnd =
      typeof window !== "undefined"
        ? window.innerHeight * HERO_FROST_END
        : Number.POSITIVE_INFINITY;
    const nextOverHero = y < heroEnd;
    if (nextOverHero !== overHeroRef.current) {
      overHeroRef.current = nextOverHero;
      setOverHero(nextOverHero);
    }

    let nextVisible = visibleRef.current;

    if (y <= SCROLL_THRESHOLD) {
      nextVisible = true;
    } else if (Math.abs(velocity) >= MIN_SCROLL_VELOCITY) {
      if (direction > 0) {
        nextVisible = false;
      } else if (direction < 0) {
        nextVisible = true;
      }
    }

    if (nextVisible !== visibleRef.current) {
      visibleRef.current = nextVisible;
      setVisible(nextVisible);
    }
  });

  const frosted = scrolled;
  const frostLight = frosted && !overHero;
  const navVisible = visible || open;

  return (
    <header
      data-hidden={navVisible ? undefined : "true"}
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 pt-[max(0px,env(safe-area-inset-top))] backface-hidden",
        frosted
          ? cn("site-header--frost", frostLight && "site-header--frost-light")
          : "border-b border-transparent bg-transparent shadow-none",
      )}
    >
      <div className="layout-shell flex h-(--header-h) items-center justify-between">
        <a href="#" className="flex min-w-0 shrink items-center">
          <Logo
            title={siteConfig.name}
            className="text-forest w-[10.5rem] min-[640px]:w-[max(11.5rem,calc(var(--u)*14.5))]"
          />
        </a>

        <nav
          className={cn(
            "ml-[calc(var(--u)*8)] hidden items-center gap-[2.3em] text-[max(0.78rem,calc(var(--u)*1.12))] font-medium min-[960px]:flex",
            "text-forest/90",
          )}
        >
          {navItems.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={cn(
                "header-nav-link flex cursor-pointer items-center gap-[0.3em] transition-colors duration-300 ease-out",
                "hover:text-forest",
              )}
            >
              <span className="header-nav-label">{n.label}</span>
              {n.hasMenu && (
                <ChevronDown className="size-[0.95em]" strokeWidth={2.5} />
              )}
            </a>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-[1em] text-[max(0.78rem,calc(var(--u)*1.12))] font-medium min-[960px]:flex">
          <button
            type="button"
            aria-label="Search"
            className={cn(
              "grid size-[2.9em] cursor-pointer place-items-center rounded-full border transition-colors",
              frosted
                ? cn(
                    "text-forest hover:bg-white/80",
                    frostLight
                      ? "header-search--frost-light"
                      : "header-search--frost",
                  )
                : "border-forest/20 bg-white/35 text-forest shadow-none backdrop-blur-md hover:bg-white/55",
            )}
          >
            <Search className="size-[1.35em]" />
          </button>
          <a
            href="#enquire"
            className={cn(
              "inline-flex h-[2.9em] cursor-pointer items-center rounded-lg px-[1.3em] transition-opacity",
              "bg-forest text-white hover:opacity-90",
            )}
          >
            Plan Your Trip
          </a>
        </div>

        <button
          type="button"
          className={cn(
            "ml-auto cursor-pointer min-[960px]:hidden",
            "text-forest",
          )}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav
          className={cn(
            "layout-shell flex flex-col gap-5 border-t py-6 text-xl font-medium min-[960px]:hidden",
            "text-forest border-white/15 bg-white/20 backdrop-blur-[28px] backdrop-saturate-150",
          )}
        >
          {[...navItems, { label: "Plan Your Trip", href: "#enquire" }].map(
            (n) => (
              <a
                key={n.label}
                href={n.href}
                className="header-nav-link cursor-pointer"
                onClick={() => setOpen(false)}
              >
                <span className="header-nav-label">{n.label}</span>
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
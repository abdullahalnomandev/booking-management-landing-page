"use client";

import { ChevronUp } from "lucide-react";
import { useLenis } from "lenis/react";
import { Logo } from "@/components/ui/logo";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconX,
} from "@/components/ui/social-icons";
import { siteConfig } from "@/lib/site";

const social = [
  { label: "Facebook", href: "#", Icon: IconFacebook },
  { label: "X", href: "#", Icon: IconX },
  { label: "Instagram", href: "#", Icon: IconInstagram },
  { label: "LinkedIn", href: "#", Icon: IconLinkedIn },
] as const;

export function Footer() {
  const lenis = useLenis();

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-sand font-[family-name:var(--font-dm-sans)] text-ink">
      <div className="layout-shell pt-[max(2.5rem,4.5vw)] pb-[max(1.75rem,3vw)]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          <ul className="flex items-center gap-[max(0.45rem,0.65vw)]">
            {social.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="grid size-[max(2.25rem,2.75vw)] place-items-center rounded-full bg-ink text-white transition-opacity hover:opacity-85"
                >
                  <Icon className="size-[max(0.9rem,1.05rem)]" />
                </a>
              </li>
            ))}
          </ul>

          <a href="#" className="justify-self-center" aria-label={siteConfig.brandName}>
            <Logo className="text-forest w-[max(9rem,14vw)]" />
          </a>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className="grid size-[max(2.25rem,2.75vw)] place-items-center justify-self-end rounded-full bg-ink text-white transition-opacity hover:opacity-85"
          >
            <ChevronUp className="size-[1.1em]" strokeWidth={2} />
          </button>
        </div>

        <div className="mt-[max(2.5rem,5vw)] text-center">
          <a
            href={`tel:${siteConfig.phone.replace(/\s|[()]/g, "")}`}
            className="block text-[max(1.35rem,2.45vw)] leading-[1.35] font-normal tracking-[-0.01em] transition-opacity hover:opacity-75"
          >
            {siteConfig.phone}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-[0.15em] block text-[max(1.35rem,2.45vw)] leading-[1.35] font-normal tracking-[-0.01em] transition-opacity hover:opacity-75"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="mt-[max(2.5rem,5.5vw)] grid gap-3 text-[max(0.7rem,0.85vw)] text-[#4a4946] min-[768px]:grid-cols-3 min-[768px]:items-end">
          <p className="min-[768px]:text-left">
            © {siteConfig.year} {siteConfig.name}. All Rights Reserved.
          </p>
          <p className="text-center text-balance">
            Sheikh Mohammed Bin Rashid Blvd Dubai, United Arab Emirates
          </p>
          <a
            href="#"
            className="min-[768px]:text-right transition-opacity hover:opacity-75"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
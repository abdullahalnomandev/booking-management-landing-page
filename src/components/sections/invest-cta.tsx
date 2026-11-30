import { investHighlights } from "@/data/content";

export function InvestCta() {
  return (
    <section
      aria-labelledby="invest-heading"
      className="layout-shell bg-white pt-[max(3.5rem,5.5vw)] pb-[max(4rem,7vw)] font-[family-name:var(--font-dm-sans)] text-[#1c1b1a]"
    >
      <div className="grid gap-[max(1.5rem,2.5vw)] min-[900px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] min-[900px]:items-start min-[900px]:gap-x-[max(4rem,11vw)]">
        <h2
          id="invest-heading"
          className="text-[max(2.15rem,3.85vw)] leading-[1.12] font-normal tracking-[-0.01em]"
        >
          Invest in Dubai&apos;s Next Landmark
        </h2>
        <p className="max-w-[42em] text-[max(0.875rem,1.22vw)] leading-[1.65] text-[#3d3c39] min-[900px]:justify-self-end min-[900px]:pt-[0.35em]">
          Own a residence where architectural distinction, prime location, and
          elevated living come together. Lumera Heights offers a compelling
          opportunity for those seeking long-term value in the heart of Dubai.
        </p>
      </div>

      <ul className="mt-[max(3rem,5.8vw)] flex flex-col gap-[max(0.65rem,1vw)] min-[768px]:flex-row min-[768px]:items-stretch">
        {investHighlights.map(({ value, label }) => (
          <li
            key={label}
            className="flex min-h-[max(5.25rem,7.8vw)] flex-1 flex-col items-center justify-center rounded-full border border-[#ddd5c8] bg-white px-[max(0.75rem,1.5vw)] py-[max(1.25rem,2vw)] text-center"
          >
            <span className="text-[max(1.4rem,2.35vw)] leading-none font-normal tracking-[-0.02em]">
              {value}
            </span>
            <span className="mt-[0.7em] text-[max(0.7rem,1vw)] leading-none text-[#7a7874]">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
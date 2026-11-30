import { stats } from "@/data/content";
import { asset } from "@/data/gallery-assets";
import type { Stat } from "@/types";

const slotSize: Record<Stat["shape"], string> = {
  circle: "group-hover:w-[1.6em]",
  quarter: "group-hover:w-[1.7em]",
  wide: "group-hover:w-[3.3em]",
};

const mediaShape: Record<Stat["shape"], string> = {
  circle: "w-[1.6em] rounded-full",
  quarter: "w-[1.7em] rounded-tl-[1.7em]",
  wide: "w-[3.3em] rounded-[0.3em]",
};

export function Stats() {
  return (
    <section
      aria-label="Key figures"
      className="bg-night py-[max(3.5rem,7vw)] font-[family-name:var(--font-dm-sans)] text-white"
    >
      <ul className="mx-[max(1.25rem,9.4vw)] text-[max(1.6rem,3.9vw)] leading-none font-medium uppercase">
        {stats.map((s) => (
          <li
            key={s.before}
            className="group flex items-center justify-center border-b border-white/25 py-[0.75em]"
          >
            <span>{s.before}</span>
            <span
              aria-hidden
              className={`relative h-[1.6em] w-0 shrink-0 transition-[width,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${s.after ? "mx-[0.12em] group-hover:mx-[0.35em]" : "group-hover:ml-[0.5em]"} ${slotSize[s.shape]}`}
            >
              <img
                src={asset(s.image)}
                alt=""
                className={`absolute top-0 left-1/2 h-full max-w-none -translate-x-1/2 scale-0 object-cover opacity-0 transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 ${mediaShape[s.shape]}`}
              />
            </span>
            {s.after && <span>{s.after}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

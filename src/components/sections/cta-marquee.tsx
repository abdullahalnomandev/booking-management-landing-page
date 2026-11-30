import "@/styles/cta-marquee.css";

const links = [
  { label: "Schedule a Visit", href: "#enquire" },
  { label: "Contact Sales Team", href: "#enquire" },
  { label: "Download Brochure", href: "#enquire" },
] as const;

/** Repeats needed so one copy of the track is always wider than the viewport. */
const REPEAT = 3;

export function CtaMarquee() {
  const items = Array.from({ length: REPEAT }, () => links).flat();

  return (
    <section className="cta-marquee" aria-label="Get in touch">
      <div className="cta-marquee__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="cta-marquee__group" aria-hidden={copy === 1 || undefined}>
            {items.map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  className="cta-marquee__pill"
                  tabIndex={copy === 1 ? -1 : undefined}
                >
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

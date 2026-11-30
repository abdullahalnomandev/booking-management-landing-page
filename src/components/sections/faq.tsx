import { faqs } from "@/data/content";
import { FaqAccordion } from "@/components/ui/accordion";

export function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="layout-shell bg-white py-[max(3rem,5.5vw)] font-[family-name:var(--font-dm-sans)] text-[#1c1b1a]"
    >
      <h2
        id="faq-heading"
        className="mb-[max(2rem,5.5vw)] text-[max(2rem,3.7vw)] leading-none font-normal"
      >
        FAQs
      </h2>
      <FaqAccordion items={faqs} />
    </section>
  );
}

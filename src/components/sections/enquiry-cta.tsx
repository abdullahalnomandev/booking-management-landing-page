import { ArrowRight } from "lucide-react";
import { enquiryGallery } from "@/data/content";
import { asset } from "@/data/gallery-assets";
import { siteConfig } from "@/lib/site";
import "@/styles/pill-cta.css";

export function EnquiryCta() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquiry-cta-heading"
      className="layout-shell bg-white pb-[max(3.5rem,6vw)] font-[family-name:var(--font-dm-sans)] text-[#1c1b1a]"
    >
      <div className="rounded-[max(10px,1vw)] border border-[#e3e1de] px-[max(1.25rem,3.5vw)] py-[max(2.75rem,5.5vw)] text-center">
        <h2
          id="enquiry-cta-heading"
          className="mx-auto max-w-[max(18rem,52vw)] text-[max(1.65rem,2.65vw)] leading-[1.2] font-normal tracking-[-0.01em] text-balance"
        >
          Some Properties Need to be Experienced in Person
        </h2>
        <p className="mx-auto mt-[max(1.25rem,2vw)] max-w-[max(16rem,38vw)] text-[max(0.8rem,1.12vw)] leading-[1.55] text-[#4a4946]">
          Tell us what you are looking for and our team will introduce you to
          residences that fit your lifestyle, priorities and ambitions in Dubai.
        </p>

        <div className="mt-[max(1.75rem,2.8vw)] flex flex-col items-center justify-center gap-[max(0.65rem,1vw)] min-[640px]:flex-row">
          <a
            href={`mailto:${siteConfig.email}?subject=Private%20consultation`}
            className="pill-cta pill-cta--dark"
          >
            <span className="pill-cta__label">Arrange Private Consultation</span>
            <span className="pill-cta__fill" aria-hidden>
              <ArrowRight strokeWidth={2} />
            </span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="pill-cta pill-cta--outline"
          >
            <span className="pill-cta__label">Contact Our Team</span>
            <span className="pill-cta__fill" aria-hidden>
              <ArrowRight strokeWidth={2} />
            </span>
          </a>
        </div>

        <ul className="mt-[max(2.25rem,4.2vw)] flex flex-col gap-[max(0.6rem,1vw)] min-[640px]:flex-row min-[640px]:items-stretch">
          {enquiryGallery.map((image) => (
            <li key={image} className="min-w-0 flex-1">
              <div className="group overflow-hidden rounded-[max(8px,0.75vw)]">
                <img
                  src={asset(image)}
                  alt=""
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
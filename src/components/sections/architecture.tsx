import { MediaFrame } from "@/components/ui/media-frame";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";

export function Architecture() {
  return (
    <section className="relative flex min-h-screen items-center text-white">
      <MediaFrame className="absolute inset-0 from-[#2b2a28] via-[#3b3835] to-[#161616]" />
      <div className="layout-shell relative z-10 w-full">
        <Reveal className="max-w-4xl">
          <h2 className="text-4xl leading-tight font-light md:text-6xl">
            {siteConfig.brandName} connects you to Italy&apos;s boldest places —
            where structure, form, and light tell a story worth traveling for.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

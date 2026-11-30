import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { MediaFrame } from "@/components/ui/media-frame";

export function Intro() {
  return (
    <section
      id="about"
      className="border-t border-black/5 bg-white section-y-md"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="space-y-5">
          <h2 className="text-forest text-[max(2rem,calc(var(--u)*3.5))] leading-[1.08] font-bold tracking-tight">
            Italy, Experienced
            <br />
            Through Local Eyes
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-neutral-600">
            We connect you with trusted guides, thoughtful itineraries, and
            seamless travel so you can enjoy Italy without the stress of planning
            every detail.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <MediaFrame className="aspect-[4/3] w-full max-h-[min(28rem,55vh)] lg:ml-auto lg:max-w-xl" />
        </Reveal>
      </Container>
    </section>
  );
}
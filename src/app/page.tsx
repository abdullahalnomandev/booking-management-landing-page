import {
  Hero,
  ConsideredDifferently,
  CtaMarquee,
  AmenityPanels,
  Interiors,
  ToneShift,
  Refinement,
  Locations,
  Features,
  Experience,
  Stats,
  Faq,
  Nearby,
  InvestCta,
  EnquiryCta,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Hero />
      <ConsideredDifferently />
      <CtaMarquee />
      <ToneShift
        before={<AmenityPanels />}
        after={<Interiors />}
        next={<Refinement />}
      />
      <Locations />
      <Features />
      <Experience />
      <Stats />
      <Faq />
      <Nearby />
      <InvestCta />
      <EnquiryCta />
    </>
  );
}

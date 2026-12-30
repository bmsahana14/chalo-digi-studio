import { createFileRoute } from "@tanstack/react-router";

import { Capabilities } from "@/components/sections/Capabilities";
import { CtaSection } from "@/components/sections/CtaSection";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Hero } from "@/components/sections/Hero";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { Manifesto } from "@/components/sections/Manifesto";
import { Process } from "@/components/sections/Process";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StudioIntro } from "@/components/sections/StudioIntro";
import { Testimonials } from "@/components/sections/Testimonials";
import { site } from "@/config/site";

const title = "CHALO DIGI — We make digital feel different";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: site.description },
      { property: "og:title", content: title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <StudioIntro />
      <FeaturedWork />
      <ServicesSection />
      <Capabilities />
      <Process />
      <Manifesto />
      <Testimonials />
      <InsightsPreview />
      <CtaSection />
    </>
  );
}

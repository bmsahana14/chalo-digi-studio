import { createFileRoute } from "@tanstack/react-router";

import { Capabilities } from "@/components/sections/Capabilities";
import { CtaSection } from "@/components/sections/CtaSection";
import { Manifesto } from "@/components/sections/Manifesto";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/site/Reveal";
import { values } from "@/content/studio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — CHALO DIGI" },
      { name: "description", content: "CHALO DIGI is a digital marketing and creative agency where strategy, creativity and technology work as one team." },
      { property: "og:title", content: "About — CHALO DIGI" },
      { property: "og:description", content: "CHALO DIGI is a digital marketing and creative agency where strategy, creativity and technology work as one team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A studio for brands with somewhere to go."
        lead="Chalo means let's go. CHALO DIGI is a digital marketing and creative agency that helps brands move forward with clear strategy, bold creative and work built to grow."
      />
      <section className="surface-light section-y">
        <div className="container-x">
          <SectionHeading eyebrow="What we believe" title="Four principles behind every project." />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border bg-border md:grid-cols-2">
            {values.map((value, index) => (
              <Reveal as="li" key={value.title} delay={(index % 2) * 100} className="bg-background p-8 md:p-12">
                <span className="font-heading text-sm text-highlight">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-3xl font-bold tracking-tight">{value.title}</h3>
                <p className="mt-4 text-muted-foreground">{value.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Capabilities />
      <Process />
      <Manifesto />
      <CtaSection />
    </>
  );
}

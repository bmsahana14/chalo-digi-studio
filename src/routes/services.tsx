import { createFileRoute } from "@tanstack/react-router";

import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { Reveal } from "@/components/site/Reveal";
import { services } from "@/content/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — CHALO DIGI" },
      { name: "description", content: "Digital marketing strategy, social media, SEO, performance marketing, branding, creative design, content, web design and consulting from CHALO DIGI." },
      { property: "og:title", content: "Services — CHALO DIGI" },
      { property: "og:description", content: "Digital marketing strategy, social media, SEO, performance marketing, branding, creative design, content, web design and consulting from CHALO DIGI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Nine ways we help brands grow."
        lead="Strategy, creativity and technology, joined up. Take the full programme or just the piece you need."
      />
      <section className="container-x pb-12">
        <ul className="border-t">
          {services.map((service, index) => (
            <Reveal
              as="li"
              key={service.slug}
              className="group grid scroll-mt-28 gap-6 border-b py-10 md:grid-cols-12 md:py-14"
            >
              <span id={service.slug} className="font-heading text-sm text-highlight md:col-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-highlight md:col-span-5 md:text-5xl">
                {service.title}
              </h2>
              <div className="md:col-span-6">
                <p className="text-lead">{service.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="rounded-full border px-4 py-1.5 text-sm text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
      <Process />
      <CtaSection title="Not sure where to start?" lead="Tell us about your goals and we'll suggest the right mix of services." />
    </>
  );
}

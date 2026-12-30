import { CtaLink } from "@/components/site/CtaLink";

import { SectionHeading } from "./SectionHeading";
import { ServicesGrid } from "./ServicesGrid";

export function ServicesSection() {
  return (
    <section className="section-y border-t">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services"
          title="Everything your brand needs to grow online."
          description="Nine connected disciplines, delivered by one team. Take the full programme or just the piece you need."
          action={
            <CtaLink to="/services" variant="glass" size="pill">
              All services
            </CtaLink>
          }
        />
        <div className="mt-16">
          <ServicesGrid />
        </div>
      </div>
    </section>
  );
}

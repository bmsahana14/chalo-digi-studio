import { Quote } from "lucide-react";

import { DemoBadge } from "@/components/site/DemoBadge";
import { Reveal } from "@/components/site/Reveal";
import { testimonials } from "@/content/studio";

import { SectionHeading } from "./SectionHeading";

/**
 * Shows verified testimonials when they exist. Until then it renders clearly
 * labelled placeholders, never invented endorsements.
 */
export function Testimonials() {
  const verified = testimonials.filter((testimonial) => testimonial.verified);
  const showPlaceholders = verified.length === 0;
  const items = showPlaceholders ? testimonials : verified;

  return (
    <section className="section-y border-t">
      <div className="container-x">
        <SectionHeading
          eyebrow="Testimonials"
          title="In our clients' words."
          description={
            showPlaceholders
              ? "This space is reserved for verified client testimonials. Nothing here is a real quote yet."
              : "What it's like to work with CHALO DIGI."
          }
        />
        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {items.map((testimonial, index) => (
            <Reveal
              as="li"
              key={`${testimonial.name}-${index}`}
              delay={index * 100}
              className={
                showPlaceholders
                  ? "flex flex-col rounded-3xl border border-dashed p-8"
                  : "flex flex-col rounded-3xl border bg-card/60 p-8"
              }
            >
              <div className="flex items-center justify-between">
                <Quote aria-hidden="true" className="size-8 text-highlight" />
                {showPlaceholders ? <DemoBadge label="Placeholder" /> : null}
              </div>
              <blockquote className="mt-8 flex-1 font-display text-xl leading-snug tracking-tight text-foreground/90">
                {testimonial.quote}
              </blockquote>
              <footer className="mt-8 border-t pt-5 text-sm">
                <p className="font-medium">{testimonial.name}</p>
                <p className="text-muted-foreground">{testimonial.role}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

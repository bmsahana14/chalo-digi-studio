import { Check } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { capabilities } from "@/content/studio";

import { SectionHeading } from "./SectionHeading";

export function Capabilities() {
  return (
    <section className="section-y relative isolate overflow-hidden bg-secondary/40">
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -z-10 h-140 w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[140px]"
      />
      <div className="container-x">
        <SectionHeading
          eyebrow="Capabilities"
          title="Three strengths. One way of working."
          description="Great digital work needs sharp thinking, real craft and solid engineering. We keep all three in the same room."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border bg-border lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 120} className="bg-background p-8 md:p-10">
              <p className="text-outline font-display text-7xl font-bold tracking-tighter">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">{capability.title}</h3>
              <p className="mt-4 text-muted-foreground">{capability.summary}</p>
              <ul className="mt-8 space-y-3 border-t pt-6">
                {capability.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-highlight" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

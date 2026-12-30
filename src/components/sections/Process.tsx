import { Reveal } from "@/components/site/Reveal";
import { processSteps } from "@/content/studio";

import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Process"
          title="Five steps from first conversation to lasting growth."
          description="A clear path keeps projects calm, even when the ideas are bold."
        />
        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {processSteps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 100} className="group relative">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-lavender/50 font-heading text-sm text-highlight transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">{step.title}</h3>
              <p className="mt-3 text-muted-foreground">{step.summary}</p>
              <ul className="mt-6 space-y-1.5 text-sm text-foreground/80">
                {step.outputs.map((output) => (
                  <li key={output} className="flex gap-2">
                    <span aria-hidden="true" className="text-highlight">
                      —
                    </span>
                    {output}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

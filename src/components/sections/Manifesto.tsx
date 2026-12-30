import { Reveal } from "@/components/site/Reveal";
import { ScrollShift } from "@/components/site/ScrollShift";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function Manifesto() {
  return (
    <section
      aria-labelledby="manifesto-title"
      className="grain relative isolate overflow-hidden bg-linear-to-br from-secondary via-primary to-secondary py-28 md:py-44"
    >
      <div className="container-x">
        <Reveal as="p" className="font-heading text-xs font-medium uppercase tracking-[0.22em] text-lavender-soft">
          Our manifesto
        </Reveal>
      </div>
      <h2 id="manifesto-title" className="mt-10 space-y-1 md:space-y-3">
        {site.taglineParts.map((part, index) => (
          <span key={part} className="block overflow-hidden">
            <ScrollShift amount={index % 2 === 0 ? -14 : 14}>
              <span
                className={cn(
                  "block px-[4vw] font-display text-[13vw] font-bold uppercase leading-[0.9] tracking-tighter whitespace-nowrap md:text-[10.5vw]",
                  index === 1 ? "text-right text-outline" : "text-primary-foreground",
                )}
              >
                {part}
              </span>
            </ScrollShift>
          </span>
        ))}
      </h2>
      <div className="container-x mt-14 grid gap-8 md:grid-cols-12">
        <Reveal className="md:col-span-6 md:col-start-7">
          <p className="text-lead text-primary-foreground">
            We believe the best digital work happens where clear thinking meets fearless making.
            Plans without imagination go unnoticed. Imagination without a plan goes nowhere. We do
            both, on purpose, every time.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

import { SplitText } from "@/components/site/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}

/** Opening block for inner pages. */
export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <section className="grain relative isolate overflow-hidden pt-40 pb-16 md:pt-52 md:pb-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div className="container-x">
        <p className="eyebrow hero-fade" style={{ animationDelay: "100ms" }}>
          {eyebrow}
        </p>
        <SplitText as="h1" text={title} className="text-display mt-6 max-w-6xl text-balance uppercase" />
        {lead ? (
          <p className="text-lead hero-fade mt-8 max-w-2xl text-muted-foreground" style={{ animationDelay: "450ms" }}>
            {lead}
          </p>
        ) : null}
        {children ? (
          <div className="hero-fade mt-10" style={{ animationDelay: "600ms" }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

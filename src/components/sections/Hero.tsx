import type { CSSProperties } from "react";

import { CtaLink } from "@/components/site/CtaLink";
import { HeroOrb } from "@/components/site/HeroOrb";
import { site } from "@/config/site";

const lines = ["We make", "digital feel"];

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-32 pb-8">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div
        aria-hidden="true"
        className="glow-drift absolute top-[8%] right-[-12%] -z-10 size-[70vw] max-w-225 rounded-full bg-primary/25 blur-[120px]"
      />
      <HeroOrb className="hero-visual absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-background to-transparent"
      />

      <div className="container-x">
        <p className="eyebrow hero-fade" style={{ "--delay": "150ms" } as CSSProperties}>
          {site.descriptor}
        </p>
        <h1 className="text-hero mt-6">
          {lines.map((line, index) => (
            <span key={line} className="hero-line">
              <span style={{ "--i": index } as CSSProperties}>{line}</span>
            </span>
          ))}
          <span className="hero-line">
            <span className="text-gradient" style={{ "--i": 2 } as CSSProperties}>
              different.
            </span>
          </span>
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p className="text-lead hero-fade max-w-xl text-foreground/85" style={{ "--delay": "650ms" } as CSSProperties}>
            We turn bold ideas into digital experiences, creative identities, and meaningful brand
            connections.
          </p>
          <div className="hero-fade flex flex-wrap gap-3" style={{ "--delay": "800ms" } as CSSProperties}>
            <CtaLink to="/work">Explore Our Work</CtaLink>
            <CtaLink to="/contact" variant="glass">
              Start a Project
            </CtaLink>
          </div>
        </div>

        <div
          className="hero-fade mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t pt-5 font-heading text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground"
          style={{ "--delay": "950ms" } as CSSProperties}
        >
          {site.taglineParts.map((part) => (
            <span key={part}>{part}</span>
          ))}
          <span aria-hidden="true" className="hidden md:inline">
            Scroll to explore ↓
          </span>
        </div>
      </div>
    </section>
  );
}

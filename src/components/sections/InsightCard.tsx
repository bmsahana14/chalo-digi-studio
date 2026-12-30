import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import type { Article } from "@/content/types";

interface InsightCardProps {
  article: Article;
  index: number;
  delay?: number;
}

export function InsightCard({ article, index, delay = 0 }: InsightCardProps) {
  return (
    <Reveal as="article" delay={delay} className="group h-full">
      <Link to="/insights/$slug" params={{ slug: article.slug }} className="flex h-full flex-col rounded-3xl">
        <ArticleCover category={article.category} index={index} />
        <div className="mt-5 flex items-center gap-3 font-heading text-xs uppercase tracking-widest text-muted-foreground">
          <span className="text-highlight">{article.category}</span>
          <span aria-hidden="true">/</span>
          <span>{article.readMinutes} min read</span>
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-balance transition-colors group-hover:text-highlight md:text-3xl">
          {article.title}
        </h3>
        <p className="mt-3 text-muted-foreground">{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 font-heading text-sm">
          Read article
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </Link>
    </Reveal>
  );
}

const coverPositions = ["20% 20%", "80% 30%", "50% 90%", "15% 85%", "85% 80%"];

/** Typographic cover so articles look designed without needing an image. */
export function ArticleCover({ category, index, large = false }: { category: string; index: number; large?: boolean }) {
  const position = coverPositions[index % coverPositions.length] ?? "50% 50%";
  return (
    <div
      aria-hidden="true"
      className={`grain relative isolate overflow-hidden rounded-3xl border bg-secondary ${large ? "aspect-21/9" : "aspect-16/10"}`}
    >
      <div
        className="absolute inset-0 -z-10 transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transition-none"
        style={{
          background: `radial-gradient(70% 90% at ${position}, var(--primary), transparent 70%), radial-gradient(50% 60% at 60% 50%, color-mix(in oklab, var(--lavender) 50%, transparent), transparent 70%)`,
        }}
      />
      <span className="text-outline absolute -bottom-[0.18em] left-4 font-display text-[clamp(4rem,9vw,8rem)] font-bold uppercase leading-none tracking-tighter whitespace-nowrap">
        {category}
      </span>
      <span className="absolute top-5 left-6 font-heading text-xs tracking-widest text-primary-foreground">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

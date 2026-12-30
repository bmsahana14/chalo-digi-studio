import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { DemoBadge } from "@/components/site/DemoBadge";
import { Reveal } from "@/components/site/Reveal";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  className?: string;
  /** Load the image straight away (use for cards at the top of a page). */
  priority?: boolean;
}

export function ProjectCard({ project, className, priority = false }: ProjectCardProps) {
  return (
    <article className={cn("group", className)}>
      <Link to="/work/$slug" params={{ slug: project.slug }} className="block rounded-[2rem]">
        <Reveal variant="mask" className="relative aspect-4/3 overflow-hidden rounded-[2rem] bg-card">
          <img
            src={project.cover}
            alt={project.coverAlt}
            width={1200}
            height={900}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
          />
          {project.isDemo ? <DemoBadge className="absolute top-4 left-4" /> : null}
          <span
            aria-hidden="true"
            className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100 md:translate-y-2 md:group-hover:translate-y-0"
          >
            <ArrowUpRight className="size-5" />
          </span>
          <p className="absolute bottom-4 left-5 font-heading text-xs uppercase tracking-widest text-foreground/90">
            {project.category}
          </p>
        </Reveal>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-3xl font-bold tracking-tighter md:text-4xl">{project.title}</h3>
          <span className="shrink-0 text-sm text-muted-foreground">{project.sector}</span>
        </div>
        <p className="mt-2 max-w-xl text-muted-foreground">{project.summary}</p>
      </Link>
    </article>
  );
}

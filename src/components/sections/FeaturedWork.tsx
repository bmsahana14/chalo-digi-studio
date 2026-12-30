import { CtaLink } from "@/components/site/CtaLink";
import { projects } from "@/content/projects";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function FeaturedWork() {
  const featured = projects.slice(0, 4);
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured work"
          title="Ideas, made tangible."
          description="Illustrative concept projects that show how we think and what we make. Real client case studies will replace them."
          action={
            <CtaLink to="/work" variant="glass" size="pill">
              View all work
            </CtaLink>
          }
        />
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} className={cn(index % 2 === 1 && "md:mt-24")} />
          ))}
        </div>
      </div>
    </section>
  );
}

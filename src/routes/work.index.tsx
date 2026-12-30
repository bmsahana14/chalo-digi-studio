import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaSection } from "@/components/sections/CtaSection";
import { FilterPills, filterPillClass } from "@/components/sections/FilterPills";
import { PageHero } from "@/components/sections/PageHero";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { projectCategories, projects } from "@/content/projects";

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category !== "" ? { category } : {};
  },
  head: () => ({
    meta: [
      { title: "Work — CHALO DIGI" },
      { name: "description", content: "Illustrative concept projects across branding, social, SEO, performance, content and web from CHALO DIGI." },
      { property: "og:title", content: "Work — CHALO DIGI" },
      { property: "og:description", content: "Illustrative concept projects across branding, social, SEO, performance, content and web from CHALO DIGI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { category } = Route.useSearch();
  const visible = category ? projects.filter((project) => project.category === category) : projects;

  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Selected concepts."
        lead="These are illustrative demo projects that show our thinking and craft. They are not real clients, and real case studies will replace them."
      />
      <section className="container-x pb-28">
        <FilterPills label="Filter work by category">
          <Link to="/work" search={{}} className={filterPillClass(!category)}>
            All
          </Link>
          {projectCategories.map((item) => (
            <Link key={item} to="/work" search={{ category: item }} className={filterPillClass(category === item)}>
              {item}
            </Link>
          ))}
        </FilterPills>
        {visible.length === 0 ? (
          <p className="mt-16 rounded-3xl border border-dashed p-10 text-muted-foreground">
            No projects in this category yet.
          </p>
        ) : (
          <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {visible.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index < 2} />
            ))}
          </div>
        )}
      </section>
      <CtaSection />
    </>
  );
}

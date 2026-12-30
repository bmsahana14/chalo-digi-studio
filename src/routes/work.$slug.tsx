import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CtaSection } from "@/components/sections/CtaSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { DemoBadge } from "@/components/site/DemoBadge";
import { Reveal, SplitText } from "@/components/site/Reveal";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { getProject, projects } from "@/content/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Project — CHALO DIGI" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} — ${loaderData.category} concept — CHALO DIGI`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  errorComponent: RouteError,
  notFoundComponent: () => (
    <RouteNotFound
      title="Project not found."
      message="This project doesn't exist or has moved."
      backTo="/work"
      backLabel="Back to work"
    />
  ),
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const next = projects[(projects.findIndex((item) => item.slug === project.slug) + 1) % projects.length];

  return (
    <>
      <article>
        <header className="container-x pt-36 md:pt-44">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-heading text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All work
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.isDemo ? <DemoBadge /> : null}
            <span className="eyebrow">{project.category}</span>
          </div>
          <SplitText as="h1" text={project.title} className="text-hero mt-4" />
          <p className="text-lead hero-fade mt-6 max-w-2xl text-muted-foreground">{project.summary}</p>
        </header>

        <div className="container-x mt-12">
          <div className="hero-visual aspect-4/3 overflow-hidden rounded-[2rem] bg-card md:aspect-21/9">
            <img
              src={project.cover}
              alt={project.coverAlt}
              width={1200}
              height={900}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
        </div>

        <div className="container-x section-y grid gap-14 lg:grid-cols-12">
          <aside className="space-y-8 lg:col-span-4">
            {project.isDemo ? (
              <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
                This is an illustrative concept, not a real client project. It contains no real
                results.
              </p>
            ) : null}
            <dl className="space-y-6">
              <div>
                <dt className="eyebrow">Sector</dt>
                <dd className="mt-2">{project.sector}</dd>
              </div>
              <div>
                <dt className="eyebrow">Services</dt>
                <dd className="mt-2">{project.services.join(", ")}</dd>
              </div>
              <div>
                <dt className="eyebrow">Deliverables</dt>
                <dd className="mt-2">
                  <ul className="space-y-1">
                    {project.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="eyebrow">The brief</h2>
              <p className="mt-5 font-display text-2xl leading-snug tracking-tight md:text-4xl">{project.brief}</p>
            </Reveal>
            <h2 className="eyebrow mt-16">Our approach</h2>
            <ol className="mt-6 divide-y border-y">
              {project.approach.map((step, index) => (
                <Reveal as="li" key={step.title} delay={index * 80} className="grid gap-3 py-8 md:grid-cols-[4rem_12rem_minmax(0,1fr)]">
                  <span className="font-heading text-sm text-highlight">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-2xl font-bold tracking-tight">{step.title}</h3>
                  <p className="text-muted-foreground">{step.body}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </article>

      {next ? (
        <section className="container-x border-t py-20">
          <p className="eyebrow">Next project</p>
          <div className="mt-8 max-w-3xl">
            <ProjectCard project={next} />
          </div>
        </section>
      ) : null}
      <CtaSection />
    </>
  );
}

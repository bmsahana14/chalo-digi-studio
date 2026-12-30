import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CtaSection } from "@/components/sections/CtaSection";
import { ArticleCover } from "@/components/sections/InsightCard";
import { SplitText } from "@/components/site/Reveal";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { articles, getArticle } from "@/content/insights";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Insight — CHALO DIGI" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title} — CHALO DIGI`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ArticlePage,
  errorComponent: RouteError,
  notFoundComponent: () => (
    <RouteNotFound
      title="Article not found."
      message="This article doesn't exist or has moved."
      backTo="/insights"
      backLabel="Back to insights"
    />
  ),
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const index = articles.findIndex((item) => item.slug === article.slug);

  return (
    <>
      <article className="container-x pt-36 pb-24 md:pt-44">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 font-heading text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All insights
        </Link>
        <p className="eyebrow mt-8">
          {article.category} / {article.readMinutes} min read
        </p>
        <SplitText as="h1" text={article.title} className="text-title mt-5 max-w-5xl text-balance" />
        <p className="text-lead hero-fade mt-6 max-w-3xl text-muted-foreground">{article.excerpt}</p>
        <div className="hero-visual mt-12">
          <ArticleCover category={article.category} index={Math.max(index, 0)} large />
        </div>
        <div className="mx-auto mt-16 max-w-2xl space-y-6 text-lg leading-relaxed text-foreground/90">
          {article.body.map((block, blockIndex) => {
            const key = `${block.type}-${blockIndex}`;
            if (block.type === "heading") {
              return (
                <h2 key={key} className="pt-6 font-display text-3xl font-bold tracking-tight text-foreground">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={key} className="list-disc space-y-2 pl-6 marker:text-highlight">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === "quote") {
              return (
                <blockquote key={key} className="border-l-2 border-primary py-2 pl-6 font-display text-2xl leading-snug tracking-tight text-foreground md:text-3xl">
                  {block.text}
                </blockquote>
              );
            }
            return <p key={key}>{block.text}</p>;
          })}
        </div>
      </article>
      <CtaSection />
    </>
  );
}

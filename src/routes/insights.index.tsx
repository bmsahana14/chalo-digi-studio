import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaSection } from "@/components/sections/CtaSection";
import { FilterPills, filterPillClass } from "@/components/sections/FilterPills";
import { InsightCard } from "@/components/sections/InsightCard";
import { PageHero } from "@/components/sections/PageHero";
import { articleCategories, articles } from "@/content/insights";

export const Route = createFileRoute("/insights/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const category = search["category"];
    return typeof category === "string" && category !== "" ? { category } : {};
  },
  head: () => ({
    meta: [
      { title: "Insights — CHALO DIGI" },
      { name: "description", content: "Notes on digital strategy, branding, SEO, social media and performance marketing from the CHALO DIGI team." },
      { property: "og:title", content: "Insights — CHALO DIGI" },
      { property: "og:description", content: "Notes on digital strategy, branding, SEO, social media and performance marketing from the CHALO DIGI team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const { category } = Route.useSearch();
  const visible = category ? articles.filter((article) => article.category === category) : articles;

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Thinking out loud."
        lead="Practical notes on strategy, brand, search and social."
      />
      <section className="container-x pb-28">
        <FilterPills label="Filter articles by category">
          <Link to="/insights" search={{}} className={filterPillClass(!category)}>
            All
          </Link>
          {articleCategories.map((item) => (
            <Link key={item} to="/insights" search={{ category: item }} className={filterPillClass(category === item)}>
              {item}
            </Link>
          ))}
        </FilterPills>
        {visible.length === 0 ? (
          <p className="mt-16 rounded-3xl border border-dashed p-10 text-muted-foreground">
            No articles in this category yet.
          </p>
        ) : (
          <div className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((article) => (
              <InsightCard key={article.slug} article={article} index={articles.indexOf(article)} />
            ))}
          </div>
        )}
      </section>
      <CtaSection />
    </>
  );
}

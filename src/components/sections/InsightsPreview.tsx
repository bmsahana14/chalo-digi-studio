import { CtaLink } from "@/components/site/CtaLink";
import { articles } from "@/content/insights";

import { InsightCard } from "./InsightCard";
import { SectionHeading } from "./SectionHeading";

export function InsightsPreview() {
  return (
    <section className="section-y border-t">
      <div className="container-x">
        <SectionHeading
          eyebrow="Insights"
          title="Thinking out loud."
          description="Notes on strategy, brand, search and social from the CHALO DIGI team."
          action={
            <CtaLink to="/insights" variant="glass" size="pill">
              All insights
            </CtaLink>
          }
        />
        <div className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-3">
          {articles.slice(0, 3).map((article, index) => (
            <InsightCard key={article.slug} article={article} index={index} delay={index * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

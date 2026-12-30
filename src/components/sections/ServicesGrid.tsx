import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { services } from "@/content/services";

export function ServicesGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <Reveal as="li" key={service.slug} delay={(index % 3) * 90}>
          <SpotlightCard className="h-full">
            <Link
              to="/services"
              hash={service.slug}
              className="flex h-full min-h-64 flex-col p-7 md:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-xs tracking-widest text-highlight">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full border transition-all duration-500 group-hover/spot:rotate-45 group-hover/spot:border-transparent group-hover/spot:bg-primary group-hover/spot:text-primary-foreground"
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <h3 className="mt-auto pt-10 font-display text-2xl font-bold tracking-tight md:text-3xl">
                {service.title}
              </h3>
              <p className="mt-3 text-muted-foreground">{service.summary}</p>
            </Link>
          </SpotlightCard>
        </Reveal>
      ))}
    </ul>
  );
}

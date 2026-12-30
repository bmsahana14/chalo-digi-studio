import type { ReactNode } from "react";

import { Reveal, SplitText } from "@/components/site/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, action, className }: SectionHeadingProps) {
  return (
    <div className={cn("grid gap-8 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>
        <SplitText as="h2" text={title} className="text-title mt-5 text-balance" />
      </div>
      {description || action ? (
        <Reveal delay={150} className="md:col-span-4">
          {description ? <p className="text-muted-foreground">{description}</p> : null}
          {action ? <div className={description ? "mt-6" : undefined}>{action}</div> : null}
        </Reveal>
      ) : null}
    </div>
  );
}

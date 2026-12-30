import type { ReactNode } from "react";

/** Row of category filters. Each child is a link styled with `filterPillClass`. */
export function FilterPills({ label, children }: { label: string; children: ReactNode }) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {children}
    </nav>
  );
}

export function filterPillClass(active: boolean): string {
  return [
    "rounded-full border px-5 py-2.5 font-heading text-sm transition-colors duration-300",
    active
      ? "border-transparent bg-primary text-primary-foreground"
      : "text-muted-foreground hover:border-lavender/60 hover:text-foreground",
  ].join(" ");
}

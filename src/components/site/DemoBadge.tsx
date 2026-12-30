import { cn } from "@/lib/utils";

/** Marks illustrative content so it is never mistaken for real client work. */
export function DemoBadge({ label = "Demo concept", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-foreground/25 bg-background/70 px-3 py-1 font-heading text-[0.68rem] font-medium uppercase tracking-widest text-foreground backdrop-blur-md",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-lavender" />
      {label}
    </span>
  );
}

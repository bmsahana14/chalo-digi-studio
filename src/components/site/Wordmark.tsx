import { cn } from "@/lib/utils";

/** CHALO DIGI wordmark with its orbit mark. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-7 shrink-0">
        <circle cx="16" cy="16" r="7" className="fill-primary" />
        <ellipse
          cx="16"
          cy="16"
          rx="14"
          ry="5.5"
          transform="rotate(-28 16 16)"
          className="fill-none stroke-lavender"
          strokeWidth="1.6"
        />
        <circle cx="27.6" cy="9.4" r="2" className="fill-lavender-soft" />
      </svg>
      <span>
        CHALO <span className="text-highlight">DIGI</span>
      </span>
    </span>
  );
}

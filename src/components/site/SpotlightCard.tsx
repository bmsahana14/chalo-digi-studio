import type { ElementType, PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Card with a soft light that follows the pointer. */
export function SpotlightCard({ as, className, children }: SpotlightCardProps) {
  const Tag: ElementType = as ?? "div";

  function handleMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <Tag
      onPointerMove={handleMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-3xl border bg-card/60 transition-colors duration-500 hover:border-lavender/60",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100 group-focus-within/spot:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--primary) 45%, transparent), transparent 65%)",
        }}
      />
      <div className="relative h-full">{children}</div>
    </Tag>
  );
}

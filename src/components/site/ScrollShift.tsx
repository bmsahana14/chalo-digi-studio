import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ScrollShiftProps {
  children: ReactNode;
  /** Horizontal travel in viewport-width units; negative moves right to left. */
  amount?: number;
  className?: string;
}

/** Slides its content sideways as the page scrolls. Static for reduced motion. */
export function ScrollShift({ children, amount = -12, className }: ScrollShiftProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const parent = element.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (rect.bottom < -200 || rect.top > viewport + 200) return;
      const progress = (viewport - rect.top) / (viewport + rect.height);
      element.style.transform = `translate3d(${((progress - 0.5) * amount).toFixed(2)}vw, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [amount]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Adds `is-visible` the first time the element scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add("is-visible");
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}

function delayStyle(delay: number): CSSProperties {
  return { "--reveal-delay": `${delay}ms` } as CSSProperties;
}

interface RevealProps {
  as?: ElementType;
  /** `fade` slides content up; `mask` wipes media into view. */
  variant?: "fade" | "mask";
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ as, variant = "fade", delay = 0, className, children }: RevealProps) {
  const ref = useReveal<HTMLElement>();
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      ref={ref}
      className={cn(variant === "mask" ? "reveal-mask" : "reveal", className)}
      style={delayStyle(delay)}
    >
      {children}
    </Tag>
  );
}

interface SplitTextProps {
  as?: ElementType;
  text: string;
  delay?: number;
  className?: string;
}

/** Heading whose words rise into place one after another. */
export function SplitText({ as, text, delay = 0, className }: SplitTextProps) {
  const ref = useReveal<HTMLElement>();
  const Tag: ElementType = as ?? "h2";
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={cn("split", className)} style={delayStyle(delay)}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="split-word">
            <span style={{ "--i": index } as CSSProperties}>{word}</span>
          </span>
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";

import { Magnetic } from "./Magnetic";

export type AppPath = "/" | "/work" | "/services" | "/about" | "/insights" | "/contact";

interface CtaLinkProps {
  to: AppPath;
  children: string;
  variant?: NonNullable<ButtonProps["variant"]>;
  size?: NonNullable<ButtonProps["size"]>;
}

/** Primary call-to-action: a pill button that links to a page. */
export function CtaLink({ to, children, variant = "hero", size = "xl" }: CtaLinkProps) {
  return (
    <Magnetic>
      <Button asChild variant={variant} size={size}>
        <Link to={to}>
          {children}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </Magnetic>
  );
}

import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

import type { AppPath } from "./CtaLink";

interface NotFoundProps {
  title: string;
  message: string;
  backTo: AppPath;
  backLabel: string;
}

export function RouteNotFound({ title, message, backTo, backLabel }: NotFoundProps) {
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow">404</p>
      <h1 className="text-title mt-4">{title}</h1>
      <p className="text-lead mt-4 max-w-xl text-muted-foreground">{message}</p>
      <Button asChild variant="hero" size="xl" className="mt-8">
        <Link to={backTo}>{backLabel}</Link>
      </Button>
    </section>
  );
}

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="text-title mt-4">This page didn't load.</h1>
      <p className="text-lead mt-4 max-w-xl text-muted-foreground">Please try again in a moment.</p>
      <Button
        variant="hero"
        size="xl"
        className="mt-8"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </section>
  );
}

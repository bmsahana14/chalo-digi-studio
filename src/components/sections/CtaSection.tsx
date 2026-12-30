import { MessageCircle } from "lucide-react";

import { CtaLink } from "@/components/site/CtaLink";
import { Magnetic } from "@/components/site/Magnetic";
import { Reveal, SplitText } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { site, whatsappUrl } from "@/config/site";

interface CtaSectionProps {
  title?: string;
  lead?: string;
}

export function CtaSection({
  title = "Let's make something different.",
  lead = "Tell us where you want to go. We'll bring the strategy, the ideas and the craft to get you there.",
}: CtaSectionProps) {
  return (
    <section className="grain relative isolate overflow-hidden border-t py-28 md:py-44">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-aurora" />
      <div
        aria-hidden="true"
        className="glow-drift absolute bottom-[-40%] left-1/2 -z-10 size-[80vw] max-w-250 -translate-x-1/2 rounded-full bg-primary/30 blur-[140px]"
      />
      <div className="container-x text-center">
        <Reveal as="p" className="eyebrow">
          Start a project
        </Reveal>
        <SplitText as="h2" text={title} className="text-display mx-auto mt-6 max-w-5xl text-balance uppercase" />
        <Reveal delay={150}>
          <p className="text-lead mx-auto mt-8 max-w-2xl text-muted-foreground">{lead}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <CtaLink to="/contact">Start a Project</CtaLink>
            <Magnetic>
              <Button asChild variant="glass" size="xl">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </Button>
            </Magnetic>
          </div>
          {site.contact.whatsappIsPlaceholder ? (
            <p className="mt-5 text-xs text-muted-foreground">
              WhatsApp number is a placeholder until the real one is added.
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

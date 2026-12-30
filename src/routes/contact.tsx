import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";

import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { site, whatsappUrl } from "@/config/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — CHALO DIGI" },
      { name: "description", content: "Start a project with CHALO DIGI. Tell us about your brand, your goals and where you want to go." },
      { property: "og:title", content: "Contact — CHALO DIGI" },
      { property: "og:description", content: "Start a project with CHALO DIGI. Tell us about your brand, your goals and where you want to go." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start something."
        lead="Tell us about your brand and where you want it to go. Reach us by WhatsApp or email."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="hero" size="xl">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </Button>
          <Button asChild variant="glass" size="xl">
            <a href={`mailto:${site.contact.email}`}>
              <Mail aria-hidden="true" />
              {site.contact.email}
            </a>
          </Button>
        </div>
        {site.contact.whatsappIsPlaceholder || site.contact.emailIsPlaceholder ? (
          <p className="mt-5 max-w-xl text-sm text-muted-foreground">
            The WhatsApp number and email address shown here are placeholders until the real
            details are added.
          </p>
        ) : null}
      </PageHero>
      <section className="container-x pb-28">
        <p className="max-w-2xl rounded-3xl border border-dashed p-8 text-muted-foreground">
          The project enquiry form is being set up and will appear here.
        </p>
      </section>
    </>
  );
}

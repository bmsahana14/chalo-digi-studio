import { Link } from "@tanstack/react-router";

import { navLinks, site, whatsappUrl } from "@/config/site";

import { Wordmark } from "./Wordmark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Wordmark className="text-xl" />
          <p className="mt-6 max-w-sm font-display text-2xl font-medium leading-tight tracking-tight">
            {site.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">{site.descriptor}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            <li>
              <a href={`mailto:${site.contact.email}`} className="break-all transition-colors hover:text-foreground">
                {site.contact.email}
              </a>
              {site.contact.emailIsPlaceholder ? <PlaceholderNote /> : null}
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                WhatsApp us
              </a>
              {site.contact.whatsappIsPlaceholder ? <PlaceholderNote /> : null}
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-foreground">
                Start a project
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow">Social</h2>
          <ul className="mt-5 space-y-3 text-muted-foreground">
            {site.socials.map((social) => (
              <li key={social.label}>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-foreground"
                  >
                    {social.label}
                  </a>
                ) : (
                  <span>
                    {social.label} <PlaceholderNote text="link to add" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col gap-2 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="font-heading text-xs uppercase tracking-widest">Chalo. Let's go digital.</p>
      </div>
    </footer>
  );
}

function PlaceholderNote({ text = "placeholder" }: { text?: string }) {
  return (
    <span className="ml-2 rounded-full border border-dashed px-2 py-0.5 align-middle text-[0.65rem] uppercase tracking-wider text-muted-foreground">
      {text}
    </span>
  );
}

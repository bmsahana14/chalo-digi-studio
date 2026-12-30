import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks, site, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

import { Wordmark } from "./Wordmark";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > last + 4 && y > 160) setHidden(true);
      else if (y < last - 4 || y <= 160) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500",
        hidden && !open ? "-translate-y-full focus-within:translate-y-0" : "translate-y-0",
        scrolled ? "border-b bg-background/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-18 items-center justify-between gap-6 py-4">
        <Link to="/" aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="rounded-full px-4 py-2 font-heading text-sm text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-foreground bg-foreground/10" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="hero" size="pill" className="hidden sm:inline-flex">
            <Link to="/contact">
              Start a Project
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button variant="glass" size="icon-lg" className="size-11 lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background bg-aurora data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0">
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <Dialog.Description className="sr-only">Site navigation</Dialog.Description>
                <div className="container-x flex h-18 shrink-0 items-center justify-between py-4">
                  <Link to="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
                    <Wordmark />
                  </Link>
                  <Dialog.Close asChild>
                    <Button variant="glass" size="icon-lg" className="size-11" aria-label="Close menu">
                      <X aria-hidden="true" />
                    </Button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="container-x flex flex-1 flex-col justify-center py-8">
                  <ul className="space-y-2">
                    {navLinks.map((link, index) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          onClick={() => setOpen(false)}
                          className="flex items-baseline gap-4 py-2 font-display text-5xl font-bold uppercase tracking-tighter text-foreground/80 transition-colors hover:text-foreground sm:text-6xl"
                          activeProps={{ className: "text-gradient" }}
                        >
                          <span className="font-heading text-xs font-normal tracking-widest text-muted-foreground">
                            0{index + 1}
                          </span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="container-x flex shrink-0 flex-wrap items-center gap-3 pb-10">
                  <Button asChild variant="hero" size="xl">
                    <Link to="/contact" onClick={() => setOpen(false)}>
                      Start a Project
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="glass" size="xl">
                    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

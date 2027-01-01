import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { services } from "@/content/services";
import { Logo } from "./logo";
import { WhatsAppLink } from "./whatsapp-link";

const navLink =
  "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:font-semibold data-[status=active]:text-foreground";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            to="/"
            className={navLink}
            activeOptions={{
              exact: true,
            }}
          >
            Home
          </Link>
          <Link to="/about" className={navLink}>
            About Us
          </Link>
          <div className="group relative">
            <Link to="/services" className={`${navLink} inline-flex items-center gap-1`}>
              Services
              <ChevronDown className="size-3.5" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-lg border border-border bg-popover py-2 shadow-lift">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to="/services/$slug"
                      params={{
                        slug: service.slug,
                      }}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:bg-surface-low hover:text-foreground"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link to="/projects" className={navLink}>
            Projects
          </Link>
          <Link to="/contact" className={navLink}>
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppLink
            location="header"
            className="hidden items-center gap-2 rounded-full border border-border-strong/60 bg-secondary px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-high md:inline-flex"
          >
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            Chat on WhatsApp
          </WhatsAppLink>
          <Button asChild size="sm" className="hidden h-9 px-4 sm:inline-flex">
            <Link to="/contact">Book free consultation</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto bg-background">
              <SheetHeader>
                <SheetTitle className="text-left font-display">Menu</SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile"
                className="mt-2 flex flex-col gap-1 px-4 pb-8"
                onClick={() => setOpen(false)}
              >
                <Link
                  to="/"
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-secondary"
                  activeOptions={{
                    exact: true,
                  }}
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-secondary"
                >
                  About Us
                </Link>
                <Link
                  to="/services"
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-secondary"
                >
                  Services
                </Link>
                <ul className="mb-2 ml-3 border-l border-border pl-3">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        to="/services/$slug"
                        params={{
                          slug: service.slug,
                        }}
                        className="block rounded px-2 py-2 text-sm text-muted-foreground hover:text-foreground"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/projects"
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-secondary"
                >
                  Projects
                </Link>
                <Link
                  to="/contact"
                  className="rounded-md px-3 py-3 text-base font-medium hover:bg-secondary"
                >
                  Contact
                </Link>
                <Button asChild size="lg" className="mt-4">
                  <Link to="/contact">Book free consultation</Link>
                </Button>
                <WhatsAppLink
                  location="mobile_menu"
                  className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border-strong text-sm font-semibold"
                >
                  <MessageCircle className="size-4 text-gold" aria-hidden />
                  Chat on WhatsApp
                </WhatsAppLink>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

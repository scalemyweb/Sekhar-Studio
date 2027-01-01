import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { projectCategories } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <Logo inverted />
          <p className="font-display text-xl italic text-ink-foreground/90">“{site.tagline}”</p>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" aria-hidden />
              <a
                href={site.phone.href}
                onClick={() =>
                  trackEvent("phone_click", {
                    location: "footer",
                  })
                }
                className="hover:text-ink-foreground"
              >
                {site.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden />
              <a
                href={site.email.href}
                onClick={() =>
                  trackEvent("email_click", {
                    location: "footer",
                  })
                }
                className="hover:text-ink-foreground"
              >
                {site.email.display}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" aria-hidden />
              {site.serviceAreas}
            </li>
          </ul>
        </div>
        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className="text-label mb-4 font-sans text-primary">Services</h2>
          <ul className="space-y-2 text-sm text-ink-muted">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to="/services/$slug"
                  params={{
                    slug: service.slug,
                  }}
                  className="hover:text-ink-foreground"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Studio" className="lg:col-span-2">
          <h2 className="text-label mb-4 font-sans text-primary">Studio</h2>
          <ul className="space-y-2 text-sm text-ink-muted">
            <li>
              <Link to="/about" className="hover:text-ink-foreground">
                About us
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-ink-foreground">
                All projects
              </Link>
            </li>
            {projectCategories.map((projectCategory) => (
              <li key={projectCategory}>
                <Link
                  to="/projects"
                  search={{
                    category: projectCategory,
                  }}
                  className="hover:text-ink-foreground"
                >
                  {projectCategory}
                  {" projects"}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="hover:text-ink-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-3 md:col-span-2 lg:col-span-3">
          <h2 className="text-label font-sans text-primary">Newsletter</h2>
          <p className="text-sm text-ink-muted">
            Design inspiration, renovation tips and project stories — a few times a year.
          </p>
          <NewsletterForm inverted source="footer" />
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {"© "}
            {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </p>
          <Link to="/privacy-policy" className="hover:text-ink-foreground">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

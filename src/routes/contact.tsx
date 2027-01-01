import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { z } from "zod";
import { PageHero } from "@/components/site/blocks";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { WhatsAppLink } from "@/components/site/whatsapp-link";
import { Button } from "@/components/ui/button";
import { getProject } from "@/content/projects";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

const searchSchema = z.object({
  service: z.string().max(80).optional().catch(undefined),
  project: z.string().max(80).optional().catch(undefined),
});

export const Route = createFileRoute("/contact")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: `Contact & Free Consultation | Sekhar Design Studio & Om Sai Associates` },
      {
        name: `description`,
        content: `Tell us about your home or business project, or chat with us on WhatsApp. Request a free interior design consultation.`,
      },
      { property: `og:title`, content: `Contact Sekhar Design Studio` },
      {
        property: `og:description`,
        content: `Request a free design consultation or chat with us on WhatsApp.`,
      },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
  }),
  component: ContactPage,
});

const projectTypeByService: Record<string, string> = {
  "residential-interior-design": "Residential interior design",
  "home-renovation": "Home renovation",
  "retail-interior-design": "Retail interior design",
  "commercial-interior-design": "Commercial interior design",
  "space-planning": "Space planning",
  "2d-technical-drawings": "2D technical drawings",
  "3d-visualization": "3D visualization",
  "project-management": "End-to-end project management",
};

function ContactPage() {
  const { service: serviceSlug, project: projectSlug } = Route.useSearch();
  const selectedService = serviceSlug ? getService(serviceSlug) : undefined;
  const selectedProject = projectSlug ? getProject(projectSlug) : undefined;
  const projectService = selectedProject?.services[0];
  const defaultProjectType = selectedService
    ? projectTypeByService[selectedService.slug]
    : projectService
      ? projectTypeByService[projectService]
      : undefined;
  const serviceContext = selectedService
    ? `service:${selectedService.slug}`
    : selectedProject
      ? `project:${selectedProject.slug}`
      : undefined;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your space"
        intro="Share a few details about your project and we'll get back to you. Prefer a quick chat? Message us on WhatsApp."
      />
      <section className="section-y bg-background">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-8">
              <h2 className="text-headline-md">Project enquiry</h2>
              {(selectedService || selectedProject) && (
                <p className="mt-2 rounded-md bg-primary-soft px-3 py-2 text-sm text-foreground">
                  {"Enquiring about: "}
                  <strong>
                    {selectedService
                      ? selectedService.title
                      : `a project like ${selectedProject?.title}`}
                  </strong>
                </p>
              )}
              <p className="mb-6 mt-2 text-sm text-muted-foreground">
                {"Fields marked "}
                <span className="text-destructive">*</span>
                {" are required."}
              </p>
              <EnquiryForm
                defaultProjectType={defaultProjectType}
                serviceContext={serviceContext}
                source="contact"
              />
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-xl bg-ink p-6 text-ink-foreground sm:p-8">
              <MessageCircle className="size-7 text-primary" aria-hidden />
              <h2 className="text-headline-sm mt-4">Chat on WhatsApp</h2>
              <p className="mt-2 text-sm text-ink-muted">
                Quick questions, site photos or floor plans — send them our way and we'll reply as
                soon as we can.
              </p>
              <Button asChild className="mt-5 w-full">
                <WhatsAppLink location="contact_page">Open WhatsApp conversation</WhatsAppLink>
              </Button>
            </div>
            <div className="space-y-5 rounded-xl border border-border bg-surface-low p-6 sm:p-8">
              <h2 className="text-title">Studio details</h2>
              <DetailRow icon={Phone} label="Phone">
                <a
                  href={site.phone.href}
                  onClick={() =>
                    trackEvent("phone_click", {
                      location: "contact_page",
                    })
                  }
                  className="hover:text-gold"
                >
                  {site.phone.display}
                </a>
              </DetailRow>
              <DetailRow icon={Mail} label="Email">
                <a
                  href={site.email.href}
                  onClick={() =>
                    trackEvent("email_click", {
                      location: "contact_page",
                    })
                  }
                  className="break-all hover:text-gold"
                >
                  {site.email.display}
                </a>
              </DetailRow>
              <DetailRow icon={MapPin} label="Studio">
                {site.address.display}
                <span className="block text-xs text-muted-foreground">
                  {"Serving "}
                  {site.serviceAreas}. Site visits by appointment.
                </span>
              </DetailRow>
              <DetailRow icon={Clock} label="Hours">
                {site.hours.map((hour) => (
                  <span key={hour} className="block">
                    {hour}
                  </span>
                ))}
              </DetailRow>
            </div>
            <p className="text-xs text-muted-foreground">
              We use your details only to respond to your enquiry. Read our{" "}
              <Link to="/privacy-policy" className="text-gold underline underline-offset-2">
                privacy policy
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-card text-gold shadow-card">
        <Icon className="size-5" aria-hidden />
      </span>
      <div className="text-sm">
        <p className="text-label text-[0.6rem] text-muted-foreground">{label}</p>
        <div className="mt-0.5 font-medium text-foreground">{children}</div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { CtaBand, PageHero, SectionHeading, ServiceCard } from "@/components/site/blocks";
import { services } from "@/content/services";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: `Interior Design & Renovation Services | Sekhar Design Studio` },
      {
        name: `description`,
        content: `Residential and commercial interior design, home renovation, retail design, space planning, 2D drawings, 3D visualization and end-to-end project managemenentry.`,
      },
      { property: `og:title`, content: `Our Services | Sekhar Design Studio & Om Sai Associates` },
      {
        property: `og:description`,
        content: `Eight design and build services, delivered by one coordinated team.`,
      },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
  }),
  component: ServicesPage,
});

const included = [
  "Layouts, working drawings and electrical / plumbing plans",
  "Material selection support and finish samples",
  "Coordination of all trades on site",
  "Quality checks at each stage and a snag list before handover",
  "Post-work cleaning before handover",
];

const notIncluded = [
  "Loose appliances, TVs and electronics",
  "Society deposits or government approval fees",
  "Structural changes not identified in the site survey",
  "Personal décor such as artwork and accessories",
];

function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          {
            label: "Services",
          },
        ]}
        eyebrow="Our services"
        title="Find the right service for your space"
        intro="Start with one service or combine several. Every project is coordinated by one team so design, drawings and execution stay aligned."
      />
      <section className="section-y bg-background">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-surface-low">
        <div className="container-page">
          <SectionHeading
            eyebrow="Transparency"
            title="What a turnkey project typically includes"
            intro="Scope is always confirmed in your written estimate. Here's how we usually draw the line."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h3 className="text-title mb-4">Usually included</h3>
              <ul className="space-y-3 text-sm">
                {included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-card">
              <h3 className="text-title mb-4">Usually not included</h3>
              <ul className="space-y-3 text-sm">
                {notIncluded.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CtaBand
        title="Not sure which service you need?"
        text="Tell us about your project and we'll recommend the right combination."
      />
    </>
  );
}

import { useEffect } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import {
  CtaBand,
  Eyebrow,
  JsonLd,
  PageHero,
  ProjectCard,
  SectionHeading,
} from "@/components/site/blocks";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getProject } from "@/content/projects";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  notFoundComponent: NotFound,
  head: ({ loaderData }) => {
    const entry = loaderData ? getService(loaderData.slug) : void 0;
    return entry
      ? {
          meta: [
            { title: `${entry.title} | Sekhar Design Studio & Om Sai Associates` },
            { name: `description`, content: entry.short },
            { property: `og:title`, content: `${entry.title} | Sekhar Design Studio` },
            { property: `og:description`, content: entry.short },
            { property: `og:type`, content: `website` },
            { name: `twitter:card`, content: `summary_large_image` },
          ],
        }
      : {
          meta: [
            { title: `Service not found | Sekhar Design Studio` },
            { name: `robots`, content: `noindex` },
          ],
        };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug)!;
  const relatedProjects = service.projects
    .map(getProject)
    .filter((project) => project !== undefined);
  const relatedServices = service.related
    .map(getService)
    .filter((related) => related !== undefined);
  const Icon = service.icon;
  useEffect(() => {
    trackEvent("service_view", {
      service: service.slug,
    });
  }, [service.slug]);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.overview,
          provider: {
            "@type": "Organization",
            name: site.fullName,
          },
          areaServed: "India",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: "/services",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: service.title,
            },
          ],
        }}
      />
      <PageHero
        crumbs={[
          {
            label: "Services",
            to: "/services",
          },
          {
            label: service.title,
          },
        ]}
        eyebrow={`${service.code} / ${service.title}`}
        title={service.headline}
        intro={service.overview}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link
              to="/contact"
              search={{
                service: service.slug,
              }}
            >
              {"Enquire about "}
              {service.title.toLowerCase()}
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </PageHero>
      <section className="section-y bg-background">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-surface-high shadow-card">
                <img
                  src={service.image.src}
                  alt={service.image.alt}
                  className="size-full object-cover"
                />
              </div>
              <div className="rounded-lg border border-border bg-surface-low p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h2 className="text-title">Is this right for you?</h2>
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {service.needs.map((need) => (
                    <li key={need} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="space-y-14 lg:col-span-7">
            <div>
              <Eyebrow>{"Scope & deliverables"}</Eyebrow>
              <h2 className="text-headline-md mt-2">What's included</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((deliverable) => (
                  <div
                    key={deliverable.title}
                    className="rounded-lg border border-border bg-card p-5 shadow-card"
                  >
                    <h3 className="text-title text-base">{deliverable.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{deliverable.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Eyebrow>Benefits</Eyebrow>
              <h2 className="text-headline-md mt-2">What you gain</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 rounded-md bg-surface-low px-4 py-3 text-sm"
                  >
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden
                    />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow>Process</Eyebrow>
              <h2 className="text-headline-md mt-2">How we'll work together</h2>
              <ol className="mt-6 space-y-4">
                {service.process.map((item, t) => (
                  <li key={item.title} className="flex gap-5 border-b border-border pb-4">
                    <span className="font-display text-2xl text-primary">0{t + 1}</span>
                    <div>
                      <h3 className="text-title text-base">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            {service.faqs.length > 0 && (
              <div>
                <Eyebrow>FAQs</Eyebrow>
                <h2 className="text-headline-md mt-2">Common questions</h2>
                <Accordion type="single" collapsible className="mt-4">
                  {service.faqs.map((faq) => (
                    <AccordionItem key={faq.q} value={faq.q}>
                      <AccordionTrigger className="text-left text-base font-semibold">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}
          </div>
        </div>
      </section>
      {relatedProjects.length > 0 && (
        <section className="section-y bg-surface-low">
          <div className="container-page">
            <SectionHeading eyebrow="Related projects" title={`${service.title} in practice`} />
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section-y bg-background">
        <div className="container-page">
          <SectionHeading eyebrow="Related services" title="Often combined with" />
          <div className="grid gap-4 md:grid-cols-3">
            {relatedServices.map((e) => (
              <Link
                key={e.slug}
                to="/services/$slug"
                params={{
                  slug: e.slug,
                }}
                className="group flex items-center justify-between rounded-lg border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-lift"
              >
                <span>
                  <span className="text-label block text-[0.6rem] text-muted-foreground">
                    {e.code}
                  </span>
                  <span className="text-title">{e.title}</span>
                </span>
                <ArrowRight
                  className="size-4 text-gold transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        title={`Discuss your ${service.title.toLowerCase()} project`}
        service={service.slug}
        whatsappMessage={`Hello, I am interested in your ${service.title} service. I would like to discuss my project.`}
      />
    </>
  );
}

function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-headline-lg">Service not found</h1>
      <Button asChild className="mt-6">
        <Link to="/services">View all services</Link>
      </Button>
    </div>
  );
}

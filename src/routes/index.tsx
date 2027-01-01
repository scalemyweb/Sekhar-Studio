import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  FileText,
  Hammer,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import {
  CtaBand,
  Eyebrow,
  JsonLd,
  ProjectCard,
  SampleNote,
  SectionHeading,
  ServiceCard,
} from "@/components/site/blocks";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { WhatsAppLink } from "@/components/site/whatsapp-link";
import { Button } from "@/components/ui/button";
import { images } from "@/content/images";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `Sekhar Design Studio & Om Sai Associates | Interior Design & Renovation` },
      {
        name: `description`,
        content: `Beautiful spaces, thoughtful design, affordable solutions. Residential interiors, home renovation, retail and commercial design across urban India.`,
      },
      { property: `og:title`, content: `Sekhar Design Studio & Om Sai Associates` },
      {
        property: `og:description`,
        content: `Interior design, renovation and commercial fit-outs — beautiful spaces, thoughtful design, affordable solutions.`,
      },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
  }),
  component: HomePage,
});

const valueProps = [
  {
    icon: Wallet,
    title: "Affordable by design",
    text: "Options for different budgets, explained clearly so you can choose with confidence.",
  },
  {
    icon: FileText,
    title: "Transparent estimates",
    text: "Itemised quotations that show what is included before work begins.",
  },
  {
    icon: Ruler,
    title: "Design + engineering",
    text: "Interior design backed by Om Sai Associates' civil and structural experience.",
  },
  {
    icon: ShieldCheck,
    title: "One accountable team",
    text: "A single point of contact coordinating every trade from start to handover.",
  },
];

const processSteps = [
  {
    icon: Compass,
    title: "Consultation & 2D layout",
    text: "We understand your needs, measure the site and plan zoning and furniture.",
    deliverable: "Floor plan & mood board",
  },
  {
    icon: BadgeCheck,
    title: "3D views & materials",
    text: "Realistic previews of finishes, fittings and lighting before anything is ordered.",
    deliverable: "3D views & finish selections",
  },
  {
    icon: FileText,
    title: "Estimate & sign-off",
    text: "An itemised quotation with brands, quantities and payment milestones.",
    deliverable: "Itemised quotation",
  },
  {
    icon: Hammer,
    title: "Execution & handover",
    text: "Supervised site work, quality checks at each stage, cleaning and handover.",
    deliverable: "Move-in ready space",
  },
];

function HomePage() {
  const featured = projects.slice(0, 3);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.fullName,
          description: site.description,
        }}
      />
      <section className="relative overflow-hidden bg-surface-low">
        <div
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
          aria-hidden
        />
        <div className="container-page relative grid items-center gap-12 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5">
              <span className="size-2 animate-pulse rounded-full bg-primary" aria-hidden />
              <span className="text-label text-muted-foreground">
                {"Interior design & renovation studio"}
              </span>
            </p>
            <h1 className="text-display mt-6 text-foreground">
              {"Spaces designed for living, "}
              <em className="text-gold">built</em>
              {" to last."}
            </h1>
            <p className="mt-4 font-display text-xl italic text-gold sm:text-2xl">
              “{site.tagline}”
            </p>
            <p className="text-body-lg mt-6 max-w-xl text-muted-foreground">
              {
                "Sekhar Design Studio & Om Sai Associates design and renovate homes, stores and workplaces — combining thoughtful design with practical engineering and clear, honest pricing."
              }
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/contact">
                  Request a free design consultation
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="frame">
                <Link to="/projects">Explore our projects</Link>
              </Button>
            </div>
            <WhatsAppLink
              location="hero"
              className="text-label mt-6 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <MessageCircle className="size-4 text-gold" aria-hidden />
              Prefer to chat? Message us on WhatsApp
            </WhatsAppLink>
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-high shadow-float">
              <img
                src={images.heroLiving.src}
                alt={images.heroLiving.alt}
                width={800}
                height={1e3}
                fetchPriority="high"
                className="size-full object-cover"
              />
              <div className="photo-fade absolute inset-0 flex flex-col justify-end p-6">
                <p className="text-label text-primary-soft">Design concept</p>
                <p className="font-display text-xl text-ink-foreground">
                  Contemporary villa living
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden max-w-xs rounded-lg border border-border bg-card p-5 shadow-float sm:block">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded bg-primary-soft text-gold">
                  <Ruler className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-label text-foreground">End-to-end delivery</p>
                  <p className="text-xs text-muted-foreground">2D layout → 3D → handover</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-y bg-background">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-headline-lg mt-2">Quality design, made accessible.</h2>
          </div>
          <div className="space-y-4 text-muted-foreground lg:col-span-7">
            <p className="text-body-lg">
              We believe good design shouldn't be reserved for a few. Our studio pairs creative
              interior design with the practical know-how of Om Sai Associates, so ideas on paper
              become spaces that work in everyday life.
            </p>
            <p>
              Whether you're furnishing a new apartment, renovating a family home or opening a
              store, we guide you through every decision — and help you spend where it matters most.
            </p>
            <Link
              to="/about"
              className="text-label inline-flex items-center gap-1 text-foreground hover:text-gold"
            >
              {"More about the studio "}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
      <section className="section-y bg-surface-low" id="services">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title="Eight services, one coordinated team"
            intro="Choose a single service or combine them into a complete design-and-build project."
            action={
              <Link
                to="/services"
                className="text-label inline-flex items-center gap-1 text-foreground hover:text-gold"
              >
                {"View all services "}
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-background">
        <div className="container-page">
          <SectionHeading
            eyebrow="Selected work"
            title="Projects across homes, stores and workplaces"
            action={
              <Button asChild variant="frame">
                <Link to="/projects">All projects</Link>
              </Button>
            }
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <SampleNote className="mt-6" />
        </div>
      </section>
      <section className="section-y bg-ink text-ink-foreground">
        <div className="container-page">
          <div className="mb-12 max-w-2xl">
            <p className="text-label text-primary">Why clients choose us</p>
            <h2 className="text-headline-lg mt-2">Premium thinking, practical budgets</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-lg bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-ink p-6 lg:p-8">
                <Icon className="size-6 text-primary" aria-hidden />
                <h3 className="text-title mt-4">{title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-background">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title="A clear four-step process"
            intro="Every stage is documented and agreed with you before we move to the next."
          />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map(({ icon: Icon, title, text, deliverable }, i) => (
              <li
                key={title}
                className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <Icon className="size-5 text-gold" aria-hidden />
                </div>
                <h3 className="text-title mt-5">{title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{text}</p>
                <p className="mt-5 rounded bg-surface-low px-3 py-2 text-sm">
                  <span className="text-label block text-[0.6rem] text-gold">You receive</span>
                  {deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
      <section className="pb-20">
        <div className="container-page">
          <div className="grid gap-8 rounded-xl border border-border bg-surface-low p-8 lg:grid-cols-2 lg:items-center lg:p-12">
            <div>
              <Eyebrow>Newsletter</Eyebrow>
              <h2 className="text-headline-md mt-2">Ideas for your next space</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Design inspiration, renovation tips and project stories, sent occasionally. No spam
                — unsubscribe anytime.
              </p>
            </div>
            <NewsletterForm source="home" />
          </div>
        </div>
      </section>
    </>
  );
}

import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight, Info, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";
import { cn } from "@/lib/utils";
import { WhatsAppLink } from "./whatsapp-link";

type Crumb = { label: string; to?: "/services" | "/projects" };

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-label text-gold", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 lg:mb-14",
        align === "center"
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className={cn(align === "left" && "max-w-2xl")}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="text-headline-lg mt-2 text-foreground">{title}</h2>
        {intro && <p className="mt-3 text-muted-foreground">{intro}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface-low">
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        aria-hidden
      />
      <div className="container-page relative py-14 lg:py-20">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <Eyebrow className="mt-6">{eyebrow}</Eyebrow>}
        <h1 className="text-display mt-3 max-w-4xl text-foreground">{title}</h1>
        {intro && <p className="text-body-lg mt-5 max-w-2xl text-muted-foreground">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
        <li>
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight className="size-3" aria-hidden />
            {item.to ? (
              <Link to={item.to} className="hover:text-foreground">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-foreground">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SampleNote({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <p
      className={cn(
        "inline-flex items-start gap-2 rounded-md border border-dashed border-border-strong bg-card px-3 py-2 text-xs text-muted-foreground",
        className,
      )}
    >
      <Info className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden />
      {children ??
        "Sample project shown for preview — images and figures will be replaced with approved project details."}
    </p>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-high">
        <img
          src={service.image.src}
          alt={service.image.alt}
          loading="lazy"
          width={800}
          height={500}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="text-label absolute left-4 top-4 rounded bg-ink/80 px-2 py-1 text-[0.65rem] text-ink-foreground backdrop-blur-sm">
          {service.code}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-md bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="size-5" aria-hidden />
          </span>
          <span className="text-label text-[0.65rem] text-muted-foreground">{service.tag}</span>
        </div>
        <h3 className="text-headline-sm text-foreground">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{service.short}</p>
        <Link
          to="/services/$slug"
          params={{
            slug: service.slug,
          }}
          className="text-label mt-5 inline-flex items-center gap-1 text-foreground transition-colors hover:text-gold"
        >
          {"Explore "}
          {service.title}
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lift">
      <Link
        to="/projects/$slug"
        params={{
          slug: project.slug,
        }}
        className="flex h-full flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-high">
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            loading="lazy"
            width={800}
            height={600}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="text-label rounded bg-ink/80 px-2 py-1 text-[0.65rem] text-ink-foreground backdrop-blur-sm">
              {project.category}
            </span>
            <span className="text-label rounded bg-primary px-2 py-1 text-[0.65rem] text-primary-foreground">
              {project.type}
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-label text-[0.65rem] text-muted-foreground">{project.location}</p>
          <h3 className="text-headline-sm mt-2 text-foreground group-hover:text-gold">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
            {project.summary}
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 rounded-md bg-surface-low px-4 py-3 text-sm">
            {project.facts.slice(0, 2).map((item) => (
              <div key={item.label}>
                <dt className="text-label text-[0.6rem] text-muted-foreground">{item.label}</dt>
                <dd className="font-semibold text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Link>
    </article>
  );
}

export function CtaBand({
  title = "Ready to talk about your space?",
  text = "Tell us about your home or business. We'll review your requirements and suggest the right next step — no obligation.",
  service,
  whatsappMessage,
}: {
  title?: string;
  text?: string;
  service?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-xl bg-ink px-6 py-12 text-ink-foreground sm:px-12 lg:py-16">
          <div
            className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.06]"
            aria-hidden
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-label text-primary">Free design consultation</p>
              <h2 className="text-headline-lg mt-2">{title}</h2>
              <p className="mt-3 text-ink-muted">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link
                  to="/contact"
                  search={
                    service
                      ? {
                          service,
                        }
                      : {}
                  }
                >
                  Request a consultation
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild size="lg" variant="inkOutline">
                <WhatsAppLink location="cta_band" message={whatsappMessage}>
                  <MessageCircle aria-hidden />
                  WhatsApp us
                </WhatsAppLink>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}

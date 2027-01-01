import { useEffect } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { BeforeAfter } from "@/components/site/before-after";
import { CtaBand, Eyebrow, PageHero, ProjectCard, SampleNote } from "@/components/site/blocks";
import { WhatsAppLink } from "@/components/site/whatsapp-link";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug };
  },
  notFoundComponent: NotFound,
  head: ({ loaderData }) => {
    const entry = loaderData ? getProject(loaderData.slug) : void 0;
    return entry
      ? {
          meta: [
            { title: `${entry.title} — ${entry.category} Project | Sekhar Design Studio` },
            { name: `description`, content: entry.summary },
            { property: `og:title`, content: `${entry.title} | Sekhar Design Studio` },
            { property: `og:description`, content: entry.summary },
            { property: `og:type`, content: `article` },
            { name: `twitter:card`, content: `summary_large_image` },
          ],
        }
      : {
          meta: [
            { title: `Project not found | Sekhar Design Studio` },
            { name: `robots`, content: `noindex` },
          ],
        };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug)!;
  const projectServices = project.services
    .map(getService)
    .filter((service) => service !== undefined);
  const sameCategory = projects
    .filter((other) => other.slug !== project.slug && other.category === project.category)
    .slice(0, 3);
  const moreProjects = sameCategory.length
    ? sameCategory
    : projects.filter((other) => other.slug !== project.slug).slice(0, 3);
  const message = `Hello, I am interested in a project similar to ${project.title}. I would like to discuss my requirements.`;
  useEffect(() => {
    trackEvent("project_view", {
      project: project.slug,
      category: project.category,
    });
  }, [project.slug, project.category]);
  return (
    <>
      <PageHero
        crumbs={[
          {
            label: "Projects",
            to: "/projects",
          },
          {
            label: project.title,
          },
        ]}
        eyebrow={`${project.category} • ${project.type}`}
        title={project.title}
        intro={project.summary}
      >
        <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-4">
          {project.facts.map((fact) => (
            <div key={fact.label} className="rounded-md border border-border bg-card px-4 py-3">
              <dt className="text-label text-[0.6rem] text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1 text-sm font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <SampleNote className="mt-6" />
      </PageHero>
      <section className="section-y bg-background">
        <div className="container-page space-y-14">
          {project.beforeAfter ? (
            <div>
              <Eyebrow>{"Before & after"}</Eyebrow>
              <h2 className="text-headline-md mb-6 mt-2">The transformation</h2>
              <BeforeAfter
                before={project.beforeAfter.before}
                after={project.beforeAfter.after}
                title={project.title}
              />
            </div>
          ) : (
            <div className="aspect-[16/9] overflow-hidden rounded-xl bg-surface-high shadow-card">
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                className="size-full object-cover"
              />
            </div>
          )}
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow>Scope of work</Eyebrow>
              <h2 className="text-headline-md mt-2">What we did</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.scope.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-border bg-card p-5 shadow-card"
                  >
                    <h3 className="text-title text-base">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-lg bg-surface-low p-6">
                <h2 className="text-title">Design objectives</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {project.objectives.map((objective) => (
                    <li key={objective} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-border p-6">
                <h2 className="text-title">Services provided</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {projectServices.map((projectService) => (
                    <li key={projectService.slug}>
                      <Link
                        to="/services/$slug"
                        params={{
                          slug: projectService.slug,
                        }}
                        className="inline-block rounded-full border border-border-strong px-3 py-1 text-xs font-semibold hover:bg-secondary"
                      >
                        {projectService.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg bg-ink p-6 text-ink-foreground">
                <p className="text-title">Planning something similar?</p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button asChild>
                    <Link
                      to="/contact"
                      search={{
                        project: project.slug,
                      }}
                    >
                      {"Discuss a similar project "}
                      <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild variant="inkOutline">
                    <WhatsAppLink location="project_detail" message={message}>
                      <MessageCircle aria-hidden />
                      {" WhatsApp us"}
                    </WhatsAppLink>
                  </Button>
                </div>
              </div>
            </aside>
          </div>
          {project.phases && (
            <div>
              <Eyebrow>Project journey</Eyebrow>
              <h2 className="text-headline-md mt-2">From plan to handover</h2>
              <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {project.phases.map((phase) => (
                  <li
                    key={phase.label}
                    className="overflow-hidden rounded-lg border border-border bg-card shadow-card"
                  >
                    <div className="aspect-[4/3] bg-surface-high">
                      <img
                        src={phase.image.src}
                        alt={phase.image.alt}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-label text-[0.6rem] text-gold">{phase.label}</p>
                      <h3 className="text-title mt-1 text-base">{phase.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{phase.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {project.gallery.length > 1 && (
            <div>
              <Eyebrow>Gallery</Eyebrow>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((image) => (
                  <div
                    key={image.src}
                    className="aspect-[4/3] overflow-hidden rounded-lg bg-surface-high"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="section-y bg-surface-low">
        <div className="container-page">
          <h2 className="text-headline-md mb-8">More projects</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((e) => (
              <ProjectCard key={e.slug} project={e} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand whatsappMessage={message} />
    </>
  );
}

function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-headline-lg">Project not found</h1>
      <Button asChild className="mt-6">
        <Link to="/projects">View all projects</Link>
      </Button>
    </div>
  );
}

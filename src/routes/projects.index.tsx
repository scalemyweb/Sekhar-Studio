import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CtaBand, PageHero, ProjectCard, SampleNote } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { getProjectsByCategory, projectCategories, projects } from "@/content/projects";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const searchSchema = z.object({ category: z.enum(projectCategories).optional().catch(undefined) });

export const Route = createFileRoute("/projects/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: `Projects & Portfolio | Sekhar Design Studio & Om Sai Associates` },
      {
        name: `description`,
        content: `Residential interiors, renovations, retail and commercial projects by Sekhar Design Studio & Om Sai Associates.`,
      },
      { property: `og:title`, content: `Our Projects | Sekhar Design Studio` },
      {
        property: `og:description`,
        content: `Browse residential, renovation, retail and commercial projects.`,
      },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { category } = Route.useSearch();
  const visible = getProjectsByCategory(category);
  const filters = [undefined, ...projectCategories];
  return (
    <>
      <PageHero
        crumbs={[
          {
            label: "Projects",
          },
        ]}
        eyebrow="Portfolio"
        title="Our work: homes, renovations and commercial spaces"
        intro="Explore residential transformations, renovations and business interiors. Filter by category to find projects like yours."
      />
      <section className="section-y bg-background">
        <div className="container-page">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            {filters.map((filter) => {
              const i = filter === category;
              const o = getProjectsByCategory(filter).length;
              return (
                <Link
                  key={filter ?? "all"}
                  to="/projects"
                  search={
                    filter
                      ? {
                          category: filter,
                        }
                      : {}
                  }
                  aria-current={i ? "true" : undefined}
                  aria-pressed={i}
                  resetScroll={false}
                  onClick={() =>
                    trackEvent("portfolio_filter", {
                      category: filter ?? "all",
                    })
                  }
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    i
                      ? "border-foreground bg-foreground text-background"
                      : "border-border-strong bg-card text-foreground hover:bg-secondary",
                  )}
                >
                  {filter || "All projects"} <span className="font-normal opacity-70">({o})</span>
                </Link>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {"Showing "}
            {visible.length} {category ?? "all"}
            {" project"}
            {visible.length === 1 ? "" : "s"}
          </p>
          {visible.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border-strong p-12 text-center">
              <p className="text-title">No projects in this category yet.</p>
              <Button asChild variant="frame" className="mt-4">
                <Link to="/projects">Show all projects</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
          <SampleNote className="mt-8" />
          <p className="sr-only">
            {projects.length}
            {" projects in total."}
          </p>
        </div>
      </section>
      <CtaBand title="Inspired by our work? Let's bring your space to life." />
    </>
  );
}

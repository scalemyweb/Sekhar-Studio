import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";

// Placeholder until there is real content. Remove the "noindex" line when there is.
export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Sekhar Design Studio & Om Sai Associates" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageHero
      eyebrow="Blog"
      title="Our blog is coming soon"
      intro="We're preparing articles on interior design, renovation and planning your space."
      crumbs={[{ label: "Blog" }]}
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link to="/projects">See our projects</Link>
        </Button>
        <Button asChild size="lg" variant="frame">
          <Link to="/contact">Contact us</Link>
        </Button>
      </div>
    </PageHero>
  );
}

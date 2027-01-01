import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";

// Placeholder until there is real content. Remove the "noindex" line when there is.
export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Clients | Sekhar Design Studio & Om Sai Associates" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  return (
    <PageHero
      eyebrow="Clients"
      title="Our clients page is coming soon"
      intro="We'll share the people and businesses we've worked with here."
      crumbs={[{ label: "Clients" }]}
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

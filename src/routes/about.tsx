import { Link, createFileRoute } from "@tanstack/react-router";
import { Gem, HeartHandshake, Lightbulb, Scale } from "lucide-react";
import { CtaBand, Eyebrow, PageHero, SampleNote } from "@/components/site/blocks";
import { Button } from "@/components/ui/button";
import { images } from "@/content/images";
import { site } from "@/content/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us | Sekhar Design Studio & Om Sai Associates` },
      {
        name: `description`,
        content: `Meet Sekhar Design Studio & Om Sai Associates — an interior design and renovation team committed to quality, practical engineering and affordable solutions.`,
      },
      { property: `og:title`, content: `About Sekhar Design Studio & Om Sai Associates` },
      { property: `og:description`, content: `Our story, design philosophy and how we work.` },
      { property: `og:type`, content: `website` },
      { name: `twitter:card`, content: `summary_large_image` },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Lightbulb,
    title: "Thoughtful design",
    text: "Every decision starts with how a space will be used — beauty follows function.",
  },
  {
    icon: Scale,
    title: "Honest value",
    text: "Clear options at different price points, with no hidden surprises.",
  },
  {
    icon: Gem,
    title: "Quality that lasts",
    text: "Materials and workmanship chosen to perform for years, not just look good on day one.",
  },
  {
    icon: HeartHandshake,
    title: "Collaboration",
    text: "We listen first, explain our thinking and make decisions together with you.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[
          {
            label: "About Us",
          },
        ]}
        eyebrow="About the studio"
        title="Two practices, one commitment to better spaces"
        intro={`${site.name} brings creative interior design; ${site.partner} brings civil and project expertise. Together we design and deliver homes and businesses that are beautiful, practical and within reach.`}
      />
      <section className="section-y bg-background">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-high shadow-card">
            <img
              src={images.caneLiving.src}
              alt={images.caneLiving.alt}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div className="space-y-4">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="text-headline-lg">Quality design, made accessible</h2>
            <p className="text-muted-foreground">
              We started with a simple belief: everyone deserves a home or workplace that is well
              designed. Too often, good design feels expensive or complicated. Our approach is to
              make it clear, collaborative and affordable — without compromising on quality.
            </p>
            <p className="text-muted-foreground">
              By combining interior design with on-the-ground engineering, we can plan
              realistically, anticipate site challenges and keep projects on track.
            </p>
            <SampleNote>
              Company history, founder profiles and credentials will be added once approved by the
              studio.
            </SampleNote>
          </div>
        </div>
      </section>
      <section className="section-y bg-surface-low">
        <div className="container-page">
          <Eyebrow>Design philosophy</Eyebrow>
          <h2 className="text-headline-lg mt-2 max-w-2xl">Classic elegance, contemporary living</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-lg border border-border bg-card p-6 shadow-card">
                <Icon className="size-6 text-gold" aria-hidden />
                <h3 className="text-title mt-4">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-y bg-background">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>How we work</Eyebrow>
            <h2 className="text-headline-lg mt-2">Clear steps, shared decisions</h2>
            <p className="mt-3 text-muted-foreground">
              From the first conversation to handover, you always know what's next.
            </p>
            <Button asChild variant="frame" className="mt-6">
              <Link to="/services">See our services</Link>
            </Button>
          </div>
          <ol className="space-y-4 lg:col-span-7">
            {[
              ["Listen", "We learn about your routines, priorities and budget."],
              ["Plan", "Layouts, drawings and 3D views help you see the result early."],
              ["Agree", "An itemised estimate and schedule are signed off before work begins."],
              ["Deliver", "Coordinated execution with quality checks and regular updates."],
            ].map(([e, t], n) => (
              <li key={e} className="flex gap-5 border-b border-border pb-4">
                <span className="font-display text-3xl text-primary">0{n + 1}</span>
                <div>
                  <h3 className="text-title">{e}</h3>
                  <p className="text-sm text-muted-foreground">{t}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Let's start with a conversation" />
    </>
  );
}

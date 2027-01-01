import { createFileRoute, Link } from "@tanstack/react-router";
import { CtaBand, PageHero, SampleNote } from "@/components/site/blocks";
import { images } from "@/content/images";
import { projects } from "@/content/projects";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Sekhar Design Studio & Om Sai Associates" },
      {
        name: "description",
        content: "Photos and design concepts of homes, renovations, stores and workplaces.",
      },
    ],
  }),
  component: GalleryPage,
});

// These two pictures are screenshots of a phone app, not photos of a space
const notPhotos = [images.heritageBungalow, images.modularKitchenDining].map((image) => image.src);

// Every project photo once, in project order
const photos = [
  ...new Map(
    projects.flatMap((project) =>
      [project.cover, ...project.gallery]
        .filter((image) => !notPhotos.includes(image.src))
        .map((image) => [image.src, { image, project }] as const),
    ),
  ).values(),
];

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Spaces we've designed"
        intro="Select any photo to see the project behind it."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="section-y container-page">
        <SampleNote className="mb-8" />
        <ul className="gap-5 sm:columns-2 lg:columns-3">
          {photos.map(({ image, project }) => (
            <li key={image.src} className="mb-5 break-inside-avoid">
              <Link
                to="/projects/$slug"
                params={{ slug: project.slug }}
                className="group block overflow-hidden rounded-lg border border-border bg-card shadow-card"
              >
                <img src={image.src} alt={image.alt} loading="lazy" className="block w-full" />
                <span className="block px-4 py-3 text-sm font-semibold group-hover:text-gold">
                  {project.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

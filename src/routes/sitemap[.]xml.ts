import { createFileRoute } from "@tanstack/react-router";

import { projects } from "@/content/projects";
import { services } from "@/content/services";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const { origin } = new URL(request.url);
        const paths = [
          "/",
          "/about",
          "/services",
          ...services.map((service) => `/services/${service.slug}`),
          "/projects",
          ...projects.map((project) => `/projects/${project.slug}`),
          "/gallery",
          "/contact",
          "/privacy-policy",
        ];
        const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          { headers: { "Content-Type": "application/xml" } },
        );
      },
    },
  },
});

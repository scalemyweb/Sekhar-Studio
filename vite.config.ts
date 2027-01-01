import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  define: { __SITE_URL__: JSON.stringify(domain ? `https://${domain}` : "") },
  resolve: { tsconfigPaths: true },
  plugins: [tailwindcss(), tanstackStart(), nitro(), viteReact()],
});

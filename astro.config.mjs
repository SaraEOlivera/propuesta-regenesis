// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Sitio publicado en GitHub Pages con dominio propio.
// Final URL: https://regenesis.com.ar/ (raíz, sin subdirectorio)
const base = "/";

// https://astro.build/config
export default defineConfig({
  site: "https://regenesis.com.ar",
  base,
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  server: { host: true, port: 4321 },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
});

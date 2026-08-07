import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [react()],
  markdown: {
    shikiConfig: {
      // `defaultColor: false` makes Shiki emit --shiki-light / --shiki-dark
      // custom properties instead of a hard-coded colour, so global.css can
      // drive code highlighting from the site's own theme class rather than
      // from prefers-color-scheme. Without this the theme toggle would leave
      // code blocks on the OS theme.
      defaultColor: false,
      themes: { dark: "github-dark", light: "github-light" },
    },
  },
  // Posts live at /blog/<slug>/, but the index is the site root rather than a
  // separate home page. Redirect /blog so trimming a post URL lands somewhere
  // real instead of 404ing, without duplicating the index at two URLs.
  redirects: {
    "/blog": "/",
  },
  site: "https://d-lundy.github.io",
  // Tailwind v4 ships a Vite plugin. The PostCSS route cannot be used here
  // because Vite resolves `@import "tailwindcss"` before PostCSS plugins run.
  vite: {
    plugins: [tailwindcss()],
  },
});

// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://haoruizhang.com',
  // Keep old links working: Projects were merged into Research, and the
  // Journal became Side Quests.
  redirects: {
    '/projects': '/research/',
    '/journal': '/side-quests/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
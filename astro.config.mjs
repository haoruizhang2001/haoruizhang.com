// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://haoruizhang.com',
  // Projects were merged into Research; keep old links working.
  redirects: {
    '/projects': '/research/',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
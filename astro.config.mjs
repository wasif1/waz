// @ts-check
import { defineConfig } from 'astro/config';

// Served at the custom domain www.wazsolutions.com (GitHub Pages).
// build.format 'file' outputs index.html, products.html, about.html ... as in the site spec.
export default defineConfig({
  site: 'https://www.wazsolutions.com',
  base: '/',
  build: { format: 'file' },
});

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Served at the custom domain www.wazsolutions.com (GitHub Pages).
// To serve from https://wasif1.github.io/waz/ instead, set site to that host and base to '/waz'.
export default defineConfig({
  site: 'https://www.wazsolutions.com',
  base: '/',
  vite: { plugins: [tailwindcss()] },
});

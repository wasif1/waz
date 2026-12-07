// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages: https://<user>.github.io/<repo>/
// If you use a custom domain or a <user>.github.io repo, set base to '/'.
export default defineConfig({
  site: 'https://wasif1.github.io',
  base: '/waz',
  vite: { plugins: [tailwindcss()] },
});

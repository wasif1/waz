# WAS — Website

A one-page product website built with **Astro 7** and **Tailwind CSS v4**. It deploys to **GitHub Pages** through GitHub Actions.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # output in dist/
```

## Edit content

- **Products:** `src/data/products.ts`
- **Text, stats, contact email:** the top of `src/pages/index.astro`
- **Logo/favicon:** `public/`

## Deploy to GitHub Pages

1. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to
   `https://www.wazsolutions.com` (custom domain, see `public/CNAME`).

To serve from `https://wasif1.github.io/waz/` instead, set `base: '/waz'` in `astro.config.mjs`.

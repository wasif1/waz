# WAS — Website

A one-page product website built with **Astro 7** and **Tailwind CSS v4**. It deploys to **GitHub Pages** through GitHub Actions.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/waz/
npm run build    # output in dist/
```

## Edit content

- **Products:** `src/data/products.ts`
- **Text, stats, contact email:** the top of `src/pages/index.astro`
- **Logo/favicon:** `public/`

## Deploy to GitHub Pages

1. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` builds the site and publishes it to
   `https://wasif1.github.io/waz/`.

If you use a custom domain (or a `<user>.github.io` repo), set `base: '/'` in `astro.config.mjs`.

# WAZ Solutions — wazsolutions.com

Company website for WAZ Solutions, built with **Astro** as plain static HTML and CSS, with no client-side framework. It deploys to **GitHub Pages** through GitHub Actions.

## Pages

| Page | Source | Output |
|---|---|---|
| Home | `src/pages/index.astro` | `index.html` |
| Products | `src/pages/products.astro` | `products.html` (`#nextinque`, `#wms`, `#custom-software`, `#whatsapp`) |
| About | `src/pages/about.astro` | `about.html` |
| Contact | `src/pages/contact.astro` | `contact.html` |
| Privacy Policy | `src/pages/privacy.astro` | `privacy.html` (includes `#data-deletion`) |
| Terms of Service | `src/pages/terms.astro` | `terms.html` |

- The header, call-to-action band and footer are in `src/layouts/Base.astro`.
- Company details (phone, email, location) are in `src/data/site.ts`. Change them there and they update on every page.
- Styles are in `public/assets/css/style.css`, with light and dark mode through CSS `light-dark()` tokens.
- Logos and the favicon are in `public/assets/img/`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/
npm run build    # output in dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to `https://www.wazsolutions.com` (custom domain, see `public/CNAME`).
In GitHub, **Settings → Pages → Source** must be set to **GitHub Actions**.

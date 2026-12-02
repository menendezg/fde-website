# Forward Deployed Engineers — Bilingual SEO Website (EN / ES)

A high-performance, 100% static SEO-optimized website in **English (`/`)** and **Spanish (`/es`)** for a **2-person team of Senior Forward Deployed Engineers (Deploy Engineers)** seeking contract FDE roles, fractional engagements, and AI / workflow automation / custom app side projects.

## Quick Start

```bash
npm install
npm run dev      # Local dev server at http://localhost:4321 (EN) & http://localhost:4321/es (ES)
npm run build    # Generates 18 static HTML pages + hreflang sitemap in dist/
npm run preview  # Preview production build locally
```

## How to Customize Your Details

1. **English copy & shared settings:** Edit `src/data/siteConfig.ts` (brand name, domain, email, booking URL, both engineers' names/links/stacks, blueprints, and FAQs).
2. **Spanish copy:** Edit `src/data/siteConfigEs.ts` (automatically inherits `brandName`, `siteUrl`, `email`, `bookingUrl`, and engineer links/stacks from `siteConfig.ts` so you only maintain URLs in one place).
3. **Bilingual Playbooks (Blog / Case Studies):**
   - English articles live in `src/content/playbooks/*.md`
   - Spanish articles live in `src/content/playbooks-es/*.md` (keep matching filenames so the `EN | ES` switcher and `hreflang` tags pair them automatically).

## Post-Launch SEO Checklist

1. Deploy `dist/` to **Cloudflare Pages**, **Vercel**, or **Netlify**.
2. Add your domain in **Google Search Console** & **Bing Webmaster Tools** and submit `/sitemap-index.xml` (includes `hreflang="en"` and `hreflang="es"` alternates).
3. Link back to your domain from both engineers' **GitHub** and **LinkedIn** profiles.

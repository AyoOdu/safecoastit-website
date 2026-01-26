# Safe Coast IT Services Website

Business website for Safe Coast IT Services - eCommerce & Marketplace Solutions based in Wellard, Western Australia.

## Quick Start

```bash
npm install      # Install dependencies
npm run dev      # Start dev server at localhost:4321
npm run build    # Build for production
```

## Editing Content

All website content is configurable through data files:

### `src/data/site.ts`
- Contact details (email, phone, location, ABN)
- Hero section (headline, subheadline, CTAs)
- Services list
- About section
- Trust signals
- Service areas (WA suburbs)
- SEO keywords

### `src/consts.ts`
- Site title (SEO optimized)
- Meta description

## Project Structure

```
src/
├── components/
│   ├── BaseHead.astro    # SEO, meta tags, structured data
│   ├── Header.astro      # Navigation with contact CTAs
│   └── Footer.astro      # Contact details
├── data/
│   └── site.ts           # All configurable content
├── pages/
│   └── index.astro       # Homepage
└── styles/
    └── global.css        # Brand colors & typography

public/
├── images/
│   ├── logo.svg          # Dark logo
│   ├── logo-light.svg    # Light logo (header)
│   └── og-image.svg      # Social sharing image
├── favicon.svg
└── robots.txt
```

## Deployment

Deployed to Cloudflare Workers. Run:

```bash
npm run build && npm run deploy
```

## Brand Colors

- Navy: `#0F2A44` - Primary, trust/security
- Teal: `#1F6F78` - Accent, modern tech
- Steel: `#5F6B73` - Text
- Sand: `#F4F6F5` - Backgrounds

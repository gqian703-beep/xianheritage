# Xi'an Heritage Tour 鈥?Website Project

This is the Astro project for **xianheritagetour.com**.

## Local development

Use Node.js **22.23.4 or newer** (Node.js 24 LTS is also suitable).

```bash
npm install
npm run dev
```

Open the local address printed by Astro, normally `http://localhost:4321`.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Article categories

The article taxonomy is fixed in `src/config/article-taxonomy.ts`. Keep these eight category names and slugs stable; do not create a new category for each topic.

| Category | Folder / `categorySlug` |
|---|---|
| Attractions & Sightseeing | `attractions-sightseeing` |
| History & Heritage | `history-heritage` |
| Itineraries & Trip Planning | `itineraries-trip-planning` |
| Transportation | `transportation` |
| Accommodation | `accommodation` |
| Seasonal Travel | `seasonal-travel` |
| Food & Local Culture | `food-local-culture` |
| Practical Travel Tips | `practical-travel-tips` |

### Add a new article

1. Create a Markdown file inside `src/content/articles/<categorySlug>/`.
2. Use one of the eight exact category names and its matching `categorySlug` in the frontmatter.
3. Give the article a unique `slug`. The public article URL is `/articles/<categorySlug>/<slug>/`.
4. Set `draft: false` when the article is ready to publish. Draft articles are excluded from public pages and category counts.
5. Keep the required SEO fields (`title`, `description`, `pubDate`, `category`, `categorySlug`, `slug`, and `focusKeyword`).

Example frontmatter:

```yaml
---
title: "A Practical Guide to Visiting Xi'an"
description: "Practical information to help visitors plan a visit to Xi'an."
pubDate: 2026-12-12
category: "Practical Travel Tips"
categorySlug: "practical-travel-tips"
slug: "practical-guide-to-visiting-xian"
focusKeyword: "practical guide to visiting Xi'an"
seoTitle: "A Practical Guide to Visiting Xi'an"
relatedPillar: "xian-travel-tips"
draft: false
tags:
  - Xi'an Travel
  - Travel Tips
---
```

The site automatically adds published articles to the matching category archive and updates its article count. The eight categories remain visible even when they do not yet contain published articles. Empty category archives use `noindex, follow` until content is published.

## Category URLs

- All categories: `/travel-guide/categories/`
- Individual category: `/travel-guide/categories/<categorySlug>/`
- Travel Guide hub: `/travel-guide/`

The old `/articles/<legacy-category>/` archive paths redirect to the new category archive URLs. Individual article detail URLs follow the format `/articles/<categorySlug>/<slug>/`. When an article is moved to a different category, its detail URL changes to reflect the new categorySlug. Exact 301 redirects are provided for the migrated articles to preserve access from their previous URLs.


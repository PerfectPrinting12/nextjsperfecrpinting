# Post-Launch SEO & Conversion Monitoring Plan (`POST-LAUNCH-SEO-MONITORING.md`)

**Baseline (GSC 13 Nov – 10 Dec 2026, 28 days):** `10,532` impressions | `142` clicks | `1.348%` CTR | `~9.65` avg position

---

## 1. Automated Weekly Checks
Run against production (`https://www.perfectprintingsolution.com`):
```bash
node scripts/seo-audit.mjs https://www.perfectprintingsolution.com
```
Monitors:
- HTTP `200` on all canonical routes, `0` unexpected `404`s or `5xx`s
- Redirect integrity (`308` on `/index.html`, `/explore`, `/checkout`, `/logo.png`, `/product/brouchers-pamphlets`, `/product/courier-Bags-Flyers`, `/product/business-cards`, `/category/packaging-accessories`, `/product-details/*`)
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` availability
- Self-canonical URLs, unique titles/descriptions, single `<h1>`, and JSON-LD validity

---

## 2. Weekly GSC & Conversion KPIs (Compare Rolling 28-Day vs Baseline)
- **Traffic & Indexing:** Brand vs Non-Brand clicks, total indexed canonical pages (target: all `64+` sitemap URLs), GSC Coverage exclusions (`Soft 404`, `Duplicate`).
- **Priority Pages to Watch:** `/`, `/product/standee` (2,015 imp), `/product/wedding-invitation-cards` (1,754 imp), `/product/vinyl-stickers` (621 imp), `/product/brochures-pamphlets` (291 imp), `/product/company-letterhead` (112 imp).
- **GA4 Micro-Conversions (`G-239VWYVG46`):** `quote_submit_success`, `whatsapp_click`, `phone_click`, `email_click`, `product_view`, `quote_form_start`.
- **AI Brand Visibility (Experimental Monthly Log):** Track citations & factual accuracy in `/admin/seo` → `AI Visibility Monitor` (ChatGPT Search, Google AI Overviews, Perplexity, Claude) without treating mentions as guaranteed rankings.

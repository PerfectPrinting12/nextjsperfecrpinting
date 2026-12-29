# SEO & Business Verification Pending Items (`docs/seo-pending.md`)

This document tracks business facts, historical URL decisions, and external account actions that require owner/client confirmation before final sign-off.

---

## 1. Business Facts Requiring Owner Verification
1. **Founding Year Conflict:** Earlier research mentions `2006`, while homepage copy mentions `2007`. Omitted from JSON-LD schema until confirmed by the owner.
2. **Operating Hours:** Not present in the repository. Add `openingHoursSpecification` to `src/lib/seo/schema.ts` and visible contact page once confirmed against Google Business Profile.
3. **Factory vs. Reseller & Equipment:** Confirm in-house press equipment (e.g., Heidelberg 5-color offset) and exact facility details at Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi.
4. **Pricing & Units (`product-data.ts`):**
   - Verify whether listed `Rs.` prices are per 100, per 500, per 1,000, or per piece.
   - `company-letterhead` was restored as quote-only (`price: 0` -> displays `"Request Custom Quote"`) because no verified price or original photo was provided. Supply verified specs, photo, and pricing if offered, or confirm discontinuation.
5. **Customer Reviews & Client Logos:**
   - Unverified `4.9 / 84` per-product ratings and `4.8 / 86+` homepage ratings were removed from UI and schema to comply with Google Review Snippet policies.
   - Confirm written permission for client logos (`HBL`, `Meezan Bank`, `TCS`, `Dawlance`, `Engro`, `Bykea`, `Jazz`, `Foodpanda`, `National Foods`, `Shan Foods`, `Maria B`, `Sana Safinaz`).

---

## 2. Historical URL Migration Decisions to Confirm
1. **`/product/business-cards` (292 impressions / 4 clicks):** Currently configured as a `308` permanent redirect to `/product/premium-visiting-cards` per `01-historical-url-migration.csv`. Confirm whether `business-cards` and `premium-visiting-cards` are the same product; if distinct, separate them into two unique product pages.
2. **`/category/packaging-accessories` (64 impressions / 0 clicks):** Currently configured as a `308` permanent redirect to `/category/boxes-bags`. Confirm if `/category/packaging-accessories` should instead be restored as its own category.
3. **`/product/company-letterhead` (112 impressions / 1 click):** Restored as an active `200` page under `Business Stationery`. Confirm if letterheads are actively offered.

---

## 3. External Account & Hosting Tasks (Cannot Be Completed in Code)
1. **Hosting / Edge Redirects:** Configure single-hop `301`/`308` redirects at the CDN/hosting layer for `http://` -> `https://` and non-`www` (`perfectprintingsolution.com`) -> `https://www.perfectprintingsolution.com`.
2. **Google Search Console (GSC):**
   - Keep existing verified Domain property intact.
   - Submit `https://www.perfectprintingsolution.com/sitemap.xml` after deployment.
   - Run URL Inspection on `/`, `/product/standee`, `/product/wedding-invitation-cards`, `/product/vinyl-stickers`, `/product/brochures-pamphlets`, and restored blog URLs.
3. **Google Analytics 4 (GA4):** Set `NEXT_PUBLIC_GA_ID` in hosting environment variables so `src/app/layout.tsx` and `src/lib/analytics.ts` activate tracking.
4. **Bing Webmaster Tools & IndexNow:** Verify domain and configure IndexNow key.
5. **Google Business Profile (GBP):** Claim/verify GBP with exact NAP (`Perfect Printing Solution`, `Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi`, `+92 307 2920710`), hours, and original photos.
6. **Media Optimization (Cloudinary / WebP):** Convert 2–3.6 MB PNGs in `public/assets/images/thumbs/` (e.g., `cat-wedding-essentials.png` 3.6 MB, `cat-personalized-items.png` 3.1 MB, `hero-printing-banner.png` 2.0 MB) to compressed WebP/AVIF or Cloudinary URLs.

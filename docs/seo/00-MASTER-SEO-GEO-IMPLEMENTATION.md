# Perfect Printing Solution — Master SEO / GEO / AEO / LLM implementation specification
**Date:** 13 December 2026 | **Project:** printop-nextjs | **Owner:** Systems Grid / client team
**Canonical origin (proposed):** https://www.perfectprintingsolution.com
**Audience:** Coding agent with access to the actual Next.js repository. This is a specification, not a claim that the repository has been changed.

## 0. Agent instructions (read first)
Act as a senior Next.js engineer, technical SEO engineer and content architect. Inspect actual files and git status first. Work in a branch, preserve existing visual design and working features unless changes are necessary for accessibility, crawlability or conversion. Do not deploy, delete historical content, overwrite secrets, invent reviews or claim to have verified external accounts. Implement P0 first, then P1, then P2. Use existing data sources and conventions, not parallel duplicated sources. Make small tested commits. Keep a report of files changed, checks run, failures, and client-data dependencies. Do not call tasks complete without evidence. Use `01-historical-url-migration.csv` and `02-all-829-query-opportunities.csv` from this package; read the original audit and raw exports. Keyword destinations are hypotheses, not query-to-page exports. Do not inject all 829 queries into copy. Verify query/page associations with Search Console filters where available. Preserve high-value historical URLs; choose only equivalent redirects. Never fabricate facts or silently replace the existing site's brand identity. Do not publish draft content containing placeholders. If data is unavailable, omit the claim, flag it in `docs/seo-pending.md`, and continue with the remaining implementation. Do not alter unrelated features. Run actual project package scripts, type checks and a production build; report errors honestly.

## 1. Baseline and evidence
Search Console Web, 13 Nov–10 Dec 2026 (28 days): 142 clicks, 10,532 impressions, 1.348% CTR, impression-weighted approximate position 9.65 (daily values rounded). User's Insights comparison: +73% clicks, +170% impressions. Pakistan 133 clicks/7,856 impressions; mobile 86 clicks/6,226 impressions; desktop 56/4,270; tablet 0/36. Product snippets 25 clicks/2,132 impressions (subset, not additional clicks). 829 visible query rows account for only 64 clicks/6,504 impressions; query privacy/filtering means this is not the complete query universe. Page and query exports are separate dimensions, not query-to-page pairs. Impressions from different pages cannot be treated as unique people. No paid keyword volume, difficulty, backlink count, live new-site Core Web Vitals or conversion baseline was supplied. The prior repo report describes 46 listed routes (10 static incl. two template/duplicate routes, seven categories and 29 products), not a verified production crawl. Coverage as of 7 Dec: 43 indexed, 18 not indexed; reasons: crawled not indexed 7, discovered not indexed 2, soft 404 3, duplicate no selected canonical 2, redirect 2, proper alternate canonical 1, Google chose different canonical 1. Excluded redirects/canonicals can be normal; inspect actual examples in GSC (not supplied in export).

## 2. P0 migration and release safety
- Back up current site, content, assets, analytics configuration, redirects, old server configuration, and old sitemap. Crawl live old site and export all discovered URLs; also obtain GSC indexed examples, pages report (included), GA4 landing pages, backlink destinations, server logs, archived URLs. Build a union and review each mapping. Record 200/301/308/404/410 and expected canonical; preserve query parameters only where necessary. Maintain redirects >= 1 year, ideally indefinitely. Same origin redesign does not require GSC Change of Address.
- Keep `/`, `/product/standee`, `/product/vinyl-stickers`, `/product/wedding-invitation-cards`, `/category/promotional-items`, `/category/wrapping-paper` and all matching historical URLs. Use a single permanent redirect from http/non-www/index.html to corresponding https/www path; configure host/SSL redirects at edge/hosting. Match actual hosting behavior; avoid chains/loops.
- `/product/business-cards` (292 impressions/4 clicks): preserve as canonical if equivalent to premium visiting cards, redirect duplicate premium slug to it only after confirming equivalence. If distinct, retain both with different products and content. CSV proposes an alternative target pending verification, not an instruction to delete the old path.
- `/product/company-letterhead` (112/1): restore if offered, with genuine specs and quote CTA; if discontinued, only redirect to an equivalent product, otherwise 404/410.
- `/category/packaging-accessories` (64/0): restore if still a distinct category, or map to the closest genuinely equivalent category after checking old page.
- `/explore` (44/2, non-www): inspect old content and redirect to `/products` only if equivalent. `/index.html` (332/4, non-www): redirect to homepage.
- Preserve and recover `/blog/woven-labels-vs-printed-labels` and `/blog/the-ultimate-checklist-for-corporate-identity-why-premium-business-stationery-and-giveaways-matter-in-2026` (7 and 4 impressions); restore original substantive content, refine if useful. Never redirect every blog to homepage.
- Redirect `/product/courier-Bags-Flyers` -> `/product/courier-bags-flyers`, `/product/brouchers-pamphlets` -> `/product/brochures-pamphlets` (291 impressions; preserve old spelling URL as redirect). `/product-details` and `/product-details/[id]`: resolve actual ID mapping from data, not array order; redirect only valid IDs. Invalid IDs and unreplaceable template routes return real 404/410; remove broken references to `/blog-details/8`, 9, 10, 37, 38, 39 and `/blog-grid-with-sidebar`. Keep genuine replacements only. Avoid soft 404; test status without streamed shell.
- Staging: auth or IP protection, not robots alone; no staging URLs in sitemap/schema/canonicals; release production with indexable public pages and no accidental X-Robots-Tag/noindex. Verify GSC ownership remains intact, DNS TXT verification if applicable. Keep old deployment rollback ready. Do not deploy until migration tests pass.

## 3. P0 rendering, metadata, routing and crawl architecture
Inspect `src/app/(site)/`, `src/app/layout.tsx`, `next.config.ts`, data files and report-named components. Correct `PortfolioColFourBreadcrumb.tsx` (template team text), `PortfolioColFourArea` (initial HTML says Loading products...). Render actual product cards, names, descriptions and anchor links in Server Components or pre-rendered HTML. Filter client-side as progressive enhancement, with the unfiltered/category content present before JS. Use Next Link with actual href. Use `generateStaticParams` for product/category/article slugs where suitable; `notFound()` for unknown slugs, no default product. Prefer actual status 404 before streaming. Avoid query variants as index targets unless unique value.
- One clear visible descriptive H1 per page as editorial convention (not a ranking penalty rule). Home hero other slides use appropriate lower-level text; replace template headings. Logical H2/H3, nav landmarks, accessible labels, breadcrumbs on detail/category/service/blog pages. Remove all fake furniture quotes, technology blogs, legacy icons and irrelevant copy. Replace `ContactMeArea` software form options with printing-specific fields. Fix header search and typo, footer clipping, include all actual categories; audit mentions missing three but counts are inconsistent, verify actual list.
- Unique `title`, `description`, canonical, OG and Twitter/X card for every indexable page. Root `metadataBase` set to canonical origin; use `generateMetadata` for dynamic routes; no inherited homepage canonical on every route. Use absolute canonical URLs, social images, favicon, `lang="en-PK"` or valid `en` where appropriate; do not implement hreflang unless genuine translated equivalents exist. No meta keywords. Titles readable and concise; Google may rewrite. Do not stuff variants.
- `src/app/sitemap.ts`: generate from verified indexable canonical 200 routes only, not 46 blindly. Exclude redirects, noindex, template pages, search/filter variations and duplicate slugs. `lastModified` only actual meaningful update timestamps, not current time every request. `src/app/robots.ts` or static equivalent: production allow public crawling; protect private endpoints with auth. Link XML sitemap. Use one authoritative implementation. `src/app/not-found.tsx` useful internal navigation but true not found.
- Shared business facts in one validated module (e.g. `src/lib/seo/business.ts`); routes and metadata in one registry; schema generator safely serialize JSON-LD by escaping `<` as `\\u003c`; don't insert untrusted HTML. Avoid unsupported fields and stale data.
- Suggested structure (adapt actual paths): `src/lib/seo/{business,metadata,schema,urls}.ts`, `src/app/{robots,sitemap}.ts`, `src/app/(site)/blog/[slug]/page.tsx`, `src/app/(site)/services/[slug]/page.tsx`, `src/app/(site)/industries/[slug]/page.tsx`, `src/content/blog/`, `scripts/seo-audit.mjs`, `docs/seo-pending.md`, `docs/seo-release-report.md`. Use existing content pipeline where possible. Never create empty placeholders to satisfy file counts.

## 4. P0 business data and evidence
Current code report: name Perfect Printing Solution; phone +92 307 2920710; email info@perfectprintingsolution.com; address Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi. Verify with owner and Google Business Profile before publishing. Founding year conflicts (2006 mentioned in earlier research, 2007 in homepage); omit until verified. Verify factory vs reseller status, equipment, service area, nationwide shipping, hours, MOQ, capacity, materials, actual prices and quantity units, certifications, turnaround, payment/refund terms, client logo permission and testimonials. Existing repeated 4.9/84 reviews across products and 4.8/86 homepage must not be reused without legitimate independent evidence; remove from UI and schema if unverified. Do not invent stock, food-grade certification, lead times, testimonials, client partnerships or numbers. Put real team/company experience, original factory photos with permission, real case studies and contact info on visible pages. Privacy policy and terms reflect actual operation; quote form collect minimum information.

## 5. P1 priority landing pages: metadata and conversion
Use titles below as starting drafts; adjust based on verified product facts. Use a clear H1, short direct answer/introduction, specs, real size/quantity/price basis, options, process, genuine photos, relevant FAQs, related links and quote CTA. Keep pages unique, not a shared generic paragraph with replaced nouns. Price for custom orders must say per piece/per batch etc, or request quote. Do not publish unsupported price values.

| Route | Primary intent / proposed title | Observed page impressions / clicks |
|---|---|---|
| / | Printing Press in Karachi — Perfect Printing Solution | 3,280 / 79 |
| /product/standee | Standee Printing in Karachi – Sizes & Custom Quotes | 2,015 / 18 |
| /product/wedding-invitation-cards | Custom Wedding Invitation Cards in Karachi | 1,754 / 2 |
| /product/vinyl-stickers | Custom Vinyl Sticker Printing in Karachi | 621 / 10 |
| /product/business-cards | Business Card Printing in Karachi | 292 / 4 |
| /product/non-woven-bags | Custom Non-Woven Bag Printing in Karachi | 295 / 1 |
| /product/brochures-pamphlets | Brochure & Pamphlet Printing in Karachi | 291 / 0 (old slug) |
| /category/promotional-items | Corporate Promotional Products in Pakistan | 236 / 4 |
| /product/stickers | Custom Logo Sticker Printing in Karachi | 217 / 3 |
| /category/wrapping-paper | Custom Printed Wrapping Paper in Karachi | 178 / 4 |
| /product/butterpaper | Custom Butter Paper Printing in Karachi | 165 / 0 |
| /product/company-letterhead | Company Letterhead Printing in Karachi | 112 / 1 |

Homepage draft description: Custom printing, paper bags, packaging, stickers and corporate stationery in Karachi. Request a printing quotation from Perfect Printing Solution.
Standee draft description: Request a custom standee printing quote in Karachi. Compare display sizes, materials and options for exhibitions, promotions and retail events.
Wedding draft description: Explore customized wedding invitation printing in Karachi. Discuss card design, paper, finishes and quantity for a personalized quote.
Vinyl draft description: Request customized vinyl sticker printing in Karachi for branding, packaging and promotional applications. Ask about sizes, finishes and quantities.
Descriptions are drafts, verify services. High impressions/low CTR are opportunity signals, not proof of metadata defects. Check actual SERPs and Pakistan-specific page/query reports, intent, image results, competitors, snippet and product rich results before testing. Annotate change dates; test over comparable 28-day periods, not daily noise.

## 6. P1 full route-to-keyword plan
One primary intent per canonical page; supporting synonyms naturally. No exact volume or KD claimed. Preserve all existing URLs except explicit reviewed aliases.

| Canonical path (subject to migration review) | Keyword cluster |
|---|---|
| `/` | printing press Karachi; printing services in Karachi; commercial printing |
| `/about` | printing company Karachi; manufacturing capabilities; brand story |
| `/products` | custom printing products Pakistan; product catalogue |
| `/clients` | corporate printing portfolio; B2B printing clients (verified only) |
| `/bulk-order` | bulk printing quotation Karachi; wholesale printing rates |
| `/contact` | Perfect Printing Solution contact; New Chali printing press |
| `/faq` | printing MOQ; artwork and turnaround FAQs |
| `/blog` | printing and packaging guides |
| `/category/boxes-bags` | custom packaging bags Karachi; wholesale shopping bags |
| `/category/business-stationery` | corporate stationery printing Karachi |
| `/category/wrapping-paper` | custom wrapping paper printing Karachi |
| `/category/stickers-labels` | custom stickers and labels Karachi |
| `/category/promotional-items` | corporate promotional products Pakistan |
| `/category/wedding-essentials` | wedding stationery printing Karachi |
| `/category/personalized-items` | personalized printed gifts Pakistan |
| `/product/white-card-bags-laminated` | laminated white paper bags Karachi; branded luxury bags |
| `/product/brown-kraft-paper-bags` | brown kraft paper bags Pakistan; printed kraft bags |
| `/product/zipper-bags` | custom zipper bags Pakistan; ziplock packaging |
| `/product/blackcard-bag-laminated` | black laminated paper bags Karachi |
| `/product/courier-bags-flyers` | custom courier bags Pakistan; ecommerce flyers |
| `/product/non-woven-bags` | non woven bag printing; printed non woven bags |
| `/product/delivery-bags-takeaway-bags` | takeaway bags Karachi; restaurant delivery bags |
| `/product/whitekraft-paper-bags` | white kraft paper bags Pakistan |
| `/product/compliment-slips` | compliment slip printing Karachi |
| `/product/custom-envelopes` | custom envelope printing Karachi |
| `/product/premium-visiting-cards` | premium visiting cards Karachi (distinct only; see migration) |
| `/product/butterpaper` | butter paper printing Karachi; branded wrapping paper |
| `/product/brochures-pamphlets` | brochure printing Karachi; pamphlet printing |
| `/product/vinyl-stickers` | vinyl sticker printing Karachi; custom vinyl stickers |
| `/product/woven-labels` | woven labels Pakistan; clothing labels Karachi |
| `/product/stickers` | custom sticker printing Karachi; logo stickers |
| `/product/standee` | standee printing Karachi; standee size; promotional display |
| `/product/standee-roll-up` | roll up standee printing Karachi; retractable banner |
| `/product/branded-t-shirts` | custom T-shirt printing Karachi |
| `/product/custom-printed-mugs` | mug printing Karachi; logo mugs |
| `/product/custom-pens` | custom printed pens Pakistan |
| `/product/corporate-notebooks` | corporate notebook printing Karachi |
| `/product/wedding-menu-cards` | wedding menu cards Karachi |
| `/product/wedding-invitation-cards` | wedding invitation cards Karachi; custom wedding cards |
| `/product/thank-you-cards` | thank you card printing Pakistan |
| `/product/custom-keychains` | custom keychains Pakistan |
| `/product/custom-phone-cases` | custom phone cases Pakistan |
| `/product/custom-calendars` | calendar printing Karachi |
| `/product/hangtags` | clothing hang tags Pakistan; garment tags |
| `/product/business-cards` | business card printing Karachi; visiting card printing |
| `/product/company-letterhead` | company letterhead printing Karachi (confirm service) |
| `/category/packaging-accessories` | packaging accessories Pakistan (confirm category) |

### New commercial pages only after service verification
Priority 1: `/services/offset-printing` (offset printing Karachi), `/services/digital-printing` (digital printing Karachi), `/services/custom-packaging` (custom packaging Pakistan), `/services/rigid-boxes` (rigid box manufacturer Karachi), `/services/corporate-printing` (corporate printing Karachi), `/industries/clothing-brands` (clothing brand packaging), `/industries/restaurants` (restaurant packaging), `/industries/ecommerce` (ecommerce packaging). Priority 2: verified paper bag printing, box manufacturing, foil printing, UV printing, wholesale, cosmetics, bakeries, retail, corporate industry pages. Merge overlapping pages rather than competing with categories or `/bulk-order`. The existing boxes/bags category has eight bag products but no specific box products listed; do not create rigid box pages until products are confirmed. For category pages add unique intro, types, comparison table, link all relevant products, related services and quote CTA. Reclassify brochures under appropriate stationery/print category, hangtags under labels if accurate; preserve product URLs and redirect only changed category URLs.

## 7. P1 structured data and machine-readable business entity
- Homepage: Organization + LocalBusiness if physical business facts verified; use consistent @id `${origin}/#organization` and stable business/location identity, name, URL, actual logo, telephone, email, PostalAddress, verified sameAs social/GBP links, openingHoursSpecification only if confirmed, real areaServed. Use actual visible facts. WebSite with publisher; no fake SearchAction or obsolete sitelinks box promises.
- BreadcrumbList on category/product/service/article pages with actual ordered visible links. CollectionPage/ItemList for category/catalogue, referencing canonical product URLs; Product only on actual individual product pages. Include name, description, image, sku when real, brand/manufacturer only if correct. Offer with PKR price and availability ONLY if actual visible valid offer and quantity basis is clear. For quote-only products omit Offer rather than fake price/stock; rich-result eligibility may be absent. No fictitious aggregateRating or copied company ratings; review snippet eligibility restrictions apply to self-serving LocalBusiness reviews. Existing product snippets account for 25 clicks; preserve legitimate data and validate with GSC.
- Service on actual service pages (semantic, not guaranteed Google rich result). Article/BlogPosting on genuine blog posts with original author/publisher, images, real published and modified date, headline and mainEntityOfPage. FAQPage optional for visible accurate FAQs; commercial sites generally should not expect Google FAQ rich results. Do not add FAQ schema just to manipulate search. No invented AI-specific schema, hidden text or invisible claims. Use schema.org validator and Google Rich Results Test; fix relevant warnings and all critical errors.

## 8. GEO/AEO/LLMO strategy (P1)
Goal: improve probability of legitimate retrieval, citation and recommendation across AI search, not manipulate model training or promise visibility. Google AI Overviews/AI Mode rely on core search quality and eligibility; no magic AI schema or llms.txt requirement. OpenAI and Anthropic document search crawlers separately from training. Make all useful business facts available in readable HTML, with exact consistent name/address/contact and links. Put direct answers immediately under descriptive headings; examples, clear units, tables, material comparisons, use-case details, and original evidence. Avoid boilerplate and fake authority. Add original case studies (problem, requirements, material, finish, quantity and outcome only with verified data). Each commercial page answers who, what, where, MOQ, customization, delivery, how to get quote; omit unknowns or say request confirmation. Write in natural English for Pakistan audience. Urdu/Roman Urdu search variants may inform content; create a language version only if useful, translated and maintained. Do not create thin city pages or fake locations.

Crawler policy: `User-agent: *` allow public pages; disallow only truly private/irrelevant crawler paths if appropriate, and protect private data with authentication. Explicit policies optional; named groups override wildcard rules, so replicate necessary restrictions in each group or keep a simple wildcard with separate training groups. Do not block JS/CSS/image resources needed for rendering. Ensure WAF/CDN returns 200 for verified legitimate crawlers, not CAPTCHA/403; verify bot identity using official IP lists or documented verification, not user agent alone. Rate limits must not accidentally block crawlers. Do not treat robots.txt as access control.
- Googlebot, Googlebot-Image: public search.
- bingbot: Bing/Copilot discovery; set up Bing Webmaster Tools and IndexNow for changed/deleted canonical URLs, not every request. Inspect AI visibility reports where available. Avoid duplicate submissions.
- OAI-SearchBot: ChatGPT search, allow; ChatGPT-User: user-requested retrieval, not a search-index crawler. GPTBot: separate training policy, default recommendation is disallow unless owner opts in.
- Claude-SearchBot and Claude-User: allow public search/retrieval; ClaudeBot: separate training policy, default disallow pending owner approval.
- PerplexityBot and Perplexity-User: verify names/policies in current official docs, allow legitimate public retrieval. Do not assume training policy is identical across providers.
- Google-Extended: affects certain non-Search Gemini grounding AND model training uses; owner must decide after reviewing tradeoff. Do not confuse it with Googlebot or Google AI Overviews. Recommend leave existing policy until explicit owner decision; allowing ordinary Google search does not require opting in to training. Check Google Search gen-AI controls separately.
- Other providers (e.g. Applebot, DuckDuckGo and emerging systems): check current provider documentation before explicit rules; wildcard public crawl access supports legitimate bots, no guaranteed recommendation.

Example production robots policy (review private paths and owner decisions first):
```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
User-agent: GPTBot
Disallow: /
User-agent: ClaudeBot
Disallow: /
Sitemap: https://www.perfectprintingsolution.com/sitemap.xml
```
If a real public API is needed, do not blindly block it. Never expose secrets. If owner chooses maximum training accessibility, adjust only after consent.

Optional `/llms.txt` as maintainable public Markdown index (not ranking factor; not mandatory and Google Search does not use it). Generate from the same route/business registry, list only canonical verified published pages, never private API keys or fabricated facts. Example:
```
# Perfect Printing Solution
> Printing and packaging business in Karachi, Pakistan. Request custom printing quotations through the official contact page.
## Business information
- [About](https://www.perfectprintingsolution.com/about): Company information
- [Contact](https://www.perfectprintingsolution.com/contact): Verified contact details
- [Bulk orders](https://www.perfectprintingsolution.com/bulk-order): Request quotation
## Catalogue
- [Products](https://www.perfectprintingsolution.com/products): Printing product catalogue
- [Standee printing](https://www.perfectprintingsolution.com/product/standee): Custom display printing
- [Vinyl stickers](https://www.perfectprintingsolution.com/product/vinyl-stickers): Product information
## Guides
- [Blog](https://www.perfectprintingsolution.com/blog): Published printing guides
```
Validate URLs against route registry; optional llms-full.txt is low priority and unnecessary. Do not create AI-only content, mirror pages or hidden keyword lists. For AI visibility, manually track same prompt set monthly with locale/date/model/source URLs: "printing press in Karachi", "where to get custom standees in Karachi", "bulk printed paper bags Pakistan", "vinyl sticker printing Karachi", "business card printer Karachi", "custom wedding invitations Karachi", "non woven bag printing Pakistan", "who is Perfect Printing Solution", "Perfect Printing Solution contact". Record mention vs cited source vs accurate facts and competitors. AI output varies; no guaranteed inclusion and no automated scraping against terms.

## 9. P1 blog plan with specific internal links
Restore both historical article URLs first. Publish 2 useful guides per month minimum as a proposed cadence; increase only with real evidence/quality. Prioritize actual search opportunities, not hundreds of generated posts. Suggested slugs, intent and commercial destination:

| Blog slug | Working title | Intent | Links | Evidence brief |
|---|---|---|---|---|
| standee-printing-sizes-guide | Standee sizes and display types: choose the right format | standee size; standee printing | /product/standee; /product/standee-roll-up | Compare actual dimensions, frame options, venue uses and artwork requirements. |
| standee-vs-roll-up-standee | Standee vs roll-up standee: which is right for your event? | standee vs roll up | /product/standee; /product/standee-roll-up | Original comparison of verified formats, setup, transport and reuse. |
| wedding-invitation-card-printing-guide | Wedding invitation printing: paper, size and finish guide | wedding card invitation design | /product/wedding-invitation-cards; /category/wedding-essentials | Show genuine designs with permission, paper and finish examples. |
| wedding-card-order-checklist | Wedding card printing order checklist for Karachi couples | custom wedding invitation cards | /product/wedding-invitation-cards; /product/wedding-menu-cards; /product/thank-you-cards | Proofreading, guest counts, envelope matching and production confirmation. |
| vinyl-stickers-vs-paper-stickers | Vinyl vs paper stickers: material and use-case guide | vinyl stickers; sticker material | /product/vinyl-stickers; /product/stickers | Compare actual adhesives, surface fit and durability; no untested waterproof claims. |
| brochure-printing-folds-paper-guide | Brochure printing: folds, paper and artwork guide | brochure printing; pamphlet printing | /product/brochures-pamphlets | Examples of bi-fold, tri-fold and actual available paper options. |
| custom-butter-paper-printing-guide | Custom printed butter paper: a buyer’s guide | butter paper printing | /product/butterpaper; /category/wrapping-paper | Explain wrapping uses, print placement and verified food-contact suitability. |
| non-woven-vs-kraft-bags | Non-woven vs kraft paper bags for businesses | non woven bag printing; kraft paper bags | /product/non-woven-bags; /product/brown-kraft-paper-bags | Compare material, carry uses, customization and disposal without unsupported green claims. |
| business-card-paper-finishes-guide | Business card printing: paper, finishes and artwork | business card printing Karachi | /product/business-cards; /category/business-stationery | Show genuine sample finishes and artwork/bleed checklist. |
| corporate-stationery-checklist | Corporate stationery printing checklist | corporate stationery printing | /category/business-stationery; /product/custom-envelopes; /bulk-order | Letterheads only if restored and offered; link existing corporate identity article. |
| custom-paper-bag-buying-guide | Custom paper bags: sizes, handles and branding | custom paper bags Pakistan | /category/boxes-bags; /product/brown-kraft-paper-bags | Real dimensions and handle options, order quantity and proof process. |
| ecommerce-packaging-checklist-pakistan | Ecommerce packaging checklist for Pakistani brands | ecommerce packaging Pakistan | /product/courier-bags-flyers; /product/stickers; /bulk-order | Packaging selection, order sizing, protection, supplier quote inputs. |
| clothing-brand-labels-packaging-guide | Clothing brand labels and packaging guide | clothing labels Pakistan | /product/woven-labels; /product/hangtags; /blog/woven-labels-vs-printed-labels | Verified label choices and real product photos. |
| restaurant-branded-packaging-guide | Branded takeaway packaging for restaurants | restaurant packaging Karachi | /product/delivery-bags-takeaway-bags; /product/butterpaper | Practical packaging selection; food contact claims require evidence. |
| corporate-promotional-gifts-guide | Corporate promotional gifts: a planning guide | promotional products Pakistan | /category/promotional-items; /product/custom-printed-mugs; /product/custom-pens | Compare realistic budgets by quantity and printing options, no invented prices. |
| print-ready-artwork-checklist | Print-ready artwork checklist for custom orders | print ready artwork; bleed CMYK | /bulk-order; /faq | Have production team approve specs and supported formats. |
| offset-vs-digital-printing | Offset vs digital printing for business orders | offset printing Karachi; digital printing | /services/offset-printing; /services/digital-printing | Only publish if both services verified; explain run size and proof tradeoffs. |
| bulk-printing-quote-checklist | What information is needed for a bulk printing quote? | bulk printing quote Karachi | /bulk-order; /contact | Quantity, artwork, dimensions, material, delivery and approval. |

Article acceptance: unique useful answer, real author or accountable company editorial team, genuine review by production team, actual original images where available, source links where appropriate, published/updated dates, no fabricated expert names, 2–4 relevant contextual links, breadcrumb, related guide, quote CTA, canonical and metadata. No arbitrary word-count requirement. Link article back from relevant product FAQ/guide section, category or service hub. Do not publish generic filler. Restore historical woven-labels and corporate-identity articles before new slugs; avoid cannibalizing them.

## 10. P1 local SEO, mentions, off-page and external accounts
Client/account access required; bot must distinguish tasks it can code from tasks requiring owner. Claim/verify GBP, ensure exact business name (no added keywords), primary category matching actual business (e.g. print shop if appropriate), real address and hours, phone, canonical website, services/products, original photos. Only legitimate physical locations and service areas. If customers cannot visit, follow GBP eligibility rules. Ask customers neutrally for honest reviews, no incentives or review gating, respond professionally. Add verified Maps link/embedded map on contact page only if useful; use lazy loading. Google local ranking depends on relevance, distance, prominence; cannot guarantee top map pack. Bing Places if supported, Apple Business Connect if eligible, reputable local trade directories, business associations, chambers or vendor directories with real identity. Verify duplicates and consistency. No mass directory spam, link purchases or reciprocal schemes. Seek authentic mentions from customers, suppliers, trade events and relevant publications using original case studies and manufacturing resources. Audit backlink destinations using GSC Links and optional tool; no automatic disavow. Add social sameAs only real verified profiles. No fake Wikipedia/Wikidata entries or fabricated PR. For international audiences publish shipping/export details only if verified; Pakistan first.

## 11. P1 UX, image SEO and Core Web Vitals
Optimize 2–3.6MB assets from report; create appropriate AVIF/WebP versions, preserve visual quality and originals outside public if needed. Enable Next image optimization if supported by hosting; otherwise pre-generate responsive sizes with srcset/sizes and cache. Set width/height or aspect ratio; one actual hero LCP image prioritized, remaining below-fold images lazy; decorative images empty alt, meaningful product photos descriptive alt with actual content. Do not keyword stuff filenames/alts. Make galleries server-visible and indexable; use original photos. Reduce GSAP/Framer Motion/Swiper JS overhead via profiling, lazy loading noncritical components, limit animations and respect reduced-motion; avoid disrupting design. Optimize fonts, caching, CSS, script loading and layout shifts. Aim p75 field LCP <=2.5s, INP <=200ms, CLS <=0.1; measure mobile/desktop separately, Lighthouse lab as diagnostic not field guarantee. Run axe/accessibility checks, keyboard navigation, form validation, error states and responsive test. Fix all broken assets, internal links and mixed content.

## 12. P1 analytics and lead measurement
Preserve verified GSC domain property (not re-create), existing GA4 ID and consent choices; no duplicate tags. Add GA4 via existing integration or environment-based ID, no fake values. Track `quote_submit_success` only after server success, `whatsapp_click`, `phone_click`, `email_click`, `product_view`, `quote_form_start` with page path, category/product ID, CTA placement; no personal data/phone input or sensitive customer text sent to analytics. Clicks to WhatsApp/phone are microconversions, not confirmed sales. Track qualified leads/quotes/orders in CRM or approved manual system and join aggregated performance. Preserve UTM attribution only where legitimate; use same-origin navigation without unnecessary UTM. Add Search Console sitemap after release; inspect homepage, standee, wedding, vinyl, business-cards and restored pages. Validate fixes on actual example URLs. Configure Bing Webmaster Tools / IndexNow with owner credentials; key management secure, no admin secret exposed. Merchant Center only if products and purchase flow actually meet eligibility/policy; quote-only WhatsApp flow may not qualify. Do not invent feed data or claim free listings are guaranteed.

## 13. P0/P1 testing and acceptance criteria
Build with actual lockfile/package manager. Check TypeScript, lint if configured, unit/integration and production build. Start production server, crawl route registry with JS disabled and normal browser; use curl/Playwright, parse rendered and raw HTML. For each expected indexable canonical: HTTP 200, unique descriptive title, meta description, self canonical, no noindex, visible H1, readable body and links, valid applicable JSON-LD, no stale template copy, no broken internal links/images. Test every historical mapping incl. both hosts, trailing slash policy, mixed case and query variants, no chains, destination is 200 and equivalent. Unknown paths and unknown IDs return actual 404/410 where appropriate. Sitemap matches canonical indexable routes; no dead/redirect/noncanonical/staging URLs. Robots correct production and staging behavior. Product cards present in initial HTML; direct access and filtering work. Validate WhatsApp destination, quote submission, phone and email links; avoid logging personal details. Test viewport 360/390/768/1440, accessibility, images and Core Web Vitals lab. Run Rich Results Test on representative pages, Schema validator; owner conducts GSC live URL inspection and actual crawl/index verification. Ensure no fake reviews, wrong template, placeholder price or claims remain. Provide final route count, full redirects table, crawl test output, changed files, before/after metrics where measured, errors, pending business verification, and deploy/rollback instructions. Do not mark external account tasks as completed without evidence.

## 14. Release and 90-day measurement
Days 1–7: P0 migration, crawlable HTML, template removal, metadata/canonical/sitemap, original historical blog recovery, data verification and tests. Release only after gates pass. Days 8–30: high-value page rewrites, product structured data, local profile, analytics, original photos, first four guides if verified. Days 31–60: relevant commercial pages and original cases, 2–4 additional guides, improve internal linking, legitimate directory/citation work. Days 61–90: compare page/query/country/device trends, test snippets and conversion paths, expand winning themes. This is a proposed schedule, not a delivery or ranking promise.
Baseline 10,532 impressions, 142 clicks, CTR 1.35%. Illustrative target scenario (not forecast): if impressions unchanged and CTR 2%, about 211 clicks; at 3%, about 316 clicks. Actual outcomes depend on query mix, rankings, SERP features, geography, seasonality and quality. Initial target: protect traffic and correct unintended exclusions; then improve relevant Pakistan nonbrand CTR, qualified leads and organic conversions. Track weekly 7-day and rolling 28-day comparisons, month-over-month, brand vs nonbrand, top pages, qualified leads and conversion rate, indexed canonical pages, crawl errors, rich results, field CWV, GBP interactions, AI referral/citation observations. Do not promise 1st rank, top 3 maps, 1,000 clicks or AI mentions; assess trend after recrawl. If traffic drops after release, inspect status, canonical, robots, noindex, sitemap and page content promptly; roll back if critical technical regression.

## 15. Primary reference links (consult current versions during implementation)
- Google migration: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- Google redirects: https://developers.google.com/search/docs/crawling-indexing/301-redirects
- Canonicalization: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google AI optimization: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- AI content quality: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/
- Google AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls
- Google-Extended: https://developers.google.com/crawling/docs/google-extended
- Product structured data: https://developers.google.com/search/docs/appearance/structured-data/product/
- Google Business Profile ranking: https://support.google.com/business/answer/7091
- Next.js metadata: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Next.js sitemap: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- Next.js robots: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
- OpenAI crawler documentation: https://developers.openai.com/api/docs/bots
- Anthropic crawler documentation: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Bing guidelines: https://www.bing.com/webmasters/help/bing-webmaster-guidelines-30fba23a
- IndexNow: https://www.bing.com/indexnow/getstarted
- Rich results test: https://search.google.com/test/rich-results
- Schema validator: https://validator.schema.org/
- PageSpeed Insights: https://pagespeed.web.dev/
- Search Console: https://search.google.com/search-console/

## 16. Deliverables and known limitations
This package includes 44 historical page rows with proposed migration decisions, all 829 visible query rows with heuristic clusters and candidate paths, original GSC CSV exports, and supplied repository audit. The actual source code, production crawl, GSC query-to-page report, individual coverage examples, external account credentials, keyword volume, backlink data and verified company facts are not included. Coding agent must inspect repo and verify before implementation. No deployment, external account changes, actual blog publication, live ranking improvements or AI citation results were performed by preparing this specification. The master file is a complete engineering/content plan, not a completed SEO campaign.

#!/usr/bin/env node
/**
 * Automated SEO, Redirect, Metadata, Heading, and JSON-LD Verification Script
 * Usage: node scripts/seo-audit.mjs [baseUrl]
 */

const BASE_URL = process.argv[2] || "http://localhost:3000";

const canonicalRoutes = [
    "/",
    "/about",
    "/products",
    "/clients",
    "/bulk-order",
    "/contact",
    "/faq",
    "/blog",
    "/blog/woven-labels-vs-printed-labels",
    "/blog/the-ultimate-checklist-for-corporate-identity-why-premium-business-stationery-and-giveaways-matter-in-2026",
    "/blog/standee-printing-sizes-guide",
    "/blog/vinyl-stickers-vs-paper-stickers",
    "/category/boxes-bags",
    "/category/business-stationery",
    "/category/wrapping-paper",
    "/category/stickers-labels",
    "/category/promotional-items",
    "/category/wedding-essentials",
    "/category/personalized-items",
    "/product/standee",
    "/product/vinyl-stickers",
    "/product/wedding-invitation-cards",
    "/product/premium-visiting-cards",
    "/product/brochures-pamphlets",
    "/product/courier-bags-flyers",
    "/product/company-letterhead",
    "/product/butterpaper",
    "/product/hangtags",
];

const redirectTests = [
    { from: "/index.html", expectedTo: "/" },
    { from: "/explore", expectedTo: "/products" },
    { from: "/product/brouchers-pamphlets", expectedTo: "/product/brochures-pamphlets" },
    { from: "/product/courier-Bags-Flyers", expectedTo: "/product/courier-bags-flyers" },
    { from: "/product/business-cards", expectedTo: "/product/premium-visiting-cards" },
    { from: "/category/packaging-accessories", expectedTo: "/category/boxes-bags" },
    { from: "/product-details", expectedTo: "/products" },
    { from: "/product-details/1", expectedTo: "/product/white-card-bags-laminated" },
    { from: "/blog-details", expectedTo: "/blog" },
];

const notFoundTests = [
    "/product/non-existent-slug-xyz",
    "/category/non-existent-category-xyz",
    "/product-details/99999",
    "/blog/non-existent-post-xyz",
];

let failures = 0;

function fail(msg) {
    console.error("FAIL:", msg);
    failures++;
}

async function run() {
    console.log(`Running SEO audit against ${BASE_URL}...\n`);

    // 1. Canonical 200 routes
    for (const route of canonicalRoutes) {
        const res = await fetch(`${BASE_URL}${route}`, { redirect: "manual" });
        if (res.status !== 200) {
            fail(`${route} returned HTTP ${res.status} (expected 200)`);
            continue;
        }
        const html = await res.text();
        const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
        const desc =
            (html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["']/i) || [])[1] ||
            (html.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["']/i) || [])[1] ||
            "";
        const canonical = (html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1] || "";
        const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
        const mainHtml = mainMatch ? mainMatch[1] : html;
        const h1Count = (mainHtml.match(/<h1\b/gi) || []).length;
        const jsonLdCount = (mainHtml.match(/application\/ld\+json/gi) || []).length;

        if (!title.trim()) fail(`${route}: missing <title>`);
        if (!desc.trim()) fail(`${route}: missing meta description`);
        if (!canonical.startsWith("https://www.perfectprintingsolution.com")) {
            fail(`${route}: invalid or missing canonical (${canonical})`);
        }
        if (h1Count !== 1) fail(`${route}: expected 1 <h1> in <main>, found ${h1Count}`);
        if (jsonLdCount < 1) fail(`${route}: missing JSON-LD schema`);
        if (mainHtml.includes("Loading products...")) {
            fail(`${route}: initial HTML still contains 'Loading products...'`);
        }
        if (/Cunnet|Jessica Lindstrom|App Design|Android Development/i.test(mainHtml)) {
            fail(`${route}: contains leftover template text`);
        }
    }

    // 2. Redirect checks
    for (const t of redirectTests) {
        const res = await fetch(`${BASE_URL}${t.from}`, { redirect: "manual" });
        const loc = res.headers.get("location") || "";
        if (![301, 307, 308].includes(res.status)) {
            fail(`Redirect ${t.from} returned HTTP ${res.status}`);
        } else if (!loc.endsWith(t.expectedTo)) {
            fail(`Redirect ${t.from} -> ${loc} (expected ${t.expectedTo})`);
        }
    }

    // 3. 404 checks
    for (const path of notFoundTests) {
        const res = await fetch(`${BASE_URL}${path}`, { redirect: "manual" });
        if (res.status !== 404) {
            fail(`404 check ${path} returned HTTP ${res.status}`);
        }
    }

    // 4. Sitemap, robots.txt, llms.txt
    for (const endpoint of ["/sitemap.xml", "/robots.txt", "/llms.txt"]) {
        const res = await fetch(`${BASE_URL}${endpoint}`);
        if (res.status !== 200) {
            fail(`${endpoint} returned HTTP ${res.status}`);
        }
    }

    console.log(`\nAudit complete. Failures: ${failures}`);
    if (failures > 0) process.exit(1);
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});

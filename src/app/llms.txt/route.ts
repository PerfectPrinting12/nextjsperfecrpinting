import { NextResponse } from "next/server";
import { BUSINESS_INFO, CATEGORIES, SITE_ORIGIN } from "@/lib/seo/business";
import { getPublishedBlogArticles } from "@/lib/seo-engine/blog-repo";
import productsData from "@/data/product-data";

export const dynamic = "force-static";

export async function GET() {
    const publishedBlogs = await getPublishedBlogArticles();
    const lines: string[] = [
        `# ${BUSINESS_INFO.name}`,
        ``,
        `> Commercial offset printing and custom packaging business in ${BUSINESS_INFO.address.addressLocality}, Pakistan. Request custom printing quotations through the official contact or bulk order pages.`,
        ``,
        `## Business Information`,
        `- [About](${SITE_ORIGIN}/about): Company overview and capabilities`,
        `- [Contact](${SITE_ORIGIN}/contact): ${BUSINESS_INFO.address.fullText} | ${BUSINESS_INFO.phone} | ${BUSINESS_INFO.email}`,
        `- [Bulk Orders](${SITE_ORIGIN}/bulk-order): Wholesale and bulk printing quotation form`,
        `- [FAQs](${SITE_ORIGIN}/faq): MOQ, proofing, finishing, and delivery questions`,
        ``,
        `## Categories`,
        ...CATEGORIES.map(
            (c) => `- [${c.name}](${SITE_ORIGIN}/category/${c.slug}): ${c.seoDescription}`
        ),
        ``,
        `## Key Products`,
        ...productsData.slice(0, 12).map(
            (p) => `- [${p.title}](${SITE_ORIGIN}/product/${p.slug}): ${p.description}`
        ),
        ``,
        `## Guides`,
        ...publishedBlogs.map(
            (a) => `- [${a.title}](${SITE_ORIGIN}/blog/${a.slug}): ${a.description}`
        ),
        ``,
    ];

    return new NextResponse(lines.join("\n"), {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
        },
    });
}

import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/seo-engine/auth";
import { classifySearchIntent, fetchGscSearchAnalytics } from "@/lib/seo-engine/gsc";

const BASELINE_OPPORTUNITIES = [
    {
        query: "standee",
        clicks: 18,
        impressions: 2015,
        ctr: "0.89%",
        position: 7.31,
        targetPath: "/product/standee",
        recommendation: "High impressions, low CTR — improve snippet clarity and link from Standee Size Guide.",
    },
    {
        query: "wedding card invitation",
        clicks: 2,
        impressions: 1754,
        ctr: "0.11%",
        position: 5.8,
        targetPath: "/product/wedding-invitation-cards",
        recommendation: "Position 5.8 with 0.11% CTR — refine meta description and add finish/paper FAQs.",
    },
    {
        query: "vinyl sticker",
        clicks: 10,
        impressions: 621,
        ctr: "1.61%",
        position: 9.81,
        targetPath: "/product/vinyl-stickers",
        recommendation: "Support with Vinyl vs Paper Stickers guide and material specs.",
    },
    {
        query: "non woven bag printing",
        clicks: 1,
        impressions: 295,
        ctr: "0.34%",
        position: 21.77,
        targetPath: "/product/non-woven-bags",
        recommendation: "Add GSM buyer guide internal links and custom size specs.",
    },
    {
        query: "brochure & pamphlet printing",
        clicks: 0,
        impressions: 291,
        ctr: "0.00%",
        position: 5.41,
        targetPath: "/product/brochures-pamphlets",
        recommendation: "308 redirect from old typo slug preserves 291 impressions; add fold/paper guide.",
    },
    {
        query: "business card printing karachi",
        clicks: 4,
        impressions: 292,
        ctr: "1.37%",
        position: 13.49,
        targetPath: "/product/premium-visiting-cards",
        recommendation: "Verify canonical preference vs /product/business-cards and add GSM/finish guide.",
    },
    {
        query: "butter paper printing",
        clicks: 0,
        impressions: 165,
        ctr: "0.00%",
        position: 10.62,
        targetPath: "/product/butterpaper",
        recommendation: "Add food packaging buyer guide and link to takeaway bags.",
    },
];

export async function GET(req: NextRequest) {
    const admin = await verifyAdminRequest(req);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const liveGsc = await fetchGscSearchAnalytics(28);
    const opportunities = BASELINE_OPPORTUNITIES.map((o) => ({
        ...o,
        intent: classifySearchIntent(o.query),
    }));

    return NextResponse.json({
        gsc: liveGsc,
        baselineRecommendations: opportunities,
    });
}

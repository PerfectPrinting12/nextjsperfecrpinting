import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/seo/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "Googlebot",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "Bingbot",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "OAI-SearchBot",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "PerplexityBot",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "Claude-SearchBot",
                allow: "/",
                disallow: ["/api/", "/admin/"],
            },
            {
                userAgent: "GPTBot",
                disallow: "/",
            },
            {
                userAgent: "ClaudeBot",
                disallow: "/",
            },
        ],
        sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    };
}

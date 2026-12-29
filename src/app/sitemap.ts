import type { MetadataRoute } from "next";
import { CATEGORIES, SITE_ORIGIN } from "@/lib/seo/business";
import productsData from "@/data/product-data";
import { getPublishedBlogArticles } from "@/lib/seo-engine/blog-repo";

export const dynamic = "force-static";

const SITE_RELEASE_DATE = new Date("2026-12-13T00:00:00.000Z");

function toAbsoluteUrl(pathOrUrl: string): string {
    return pathOrUrl.startsWith("http") ? pathOrUrl : `${SITE_ORIGIN}${pathOrUrl}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticRoutes = [
        { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
        { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
        { path: "/bulk-order", priority: 0.9, changeFrequency: "monthly" as const },
        { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/clients", priority: 0.7, changeFrequency: "monthly" as const },
        { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
        { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
        { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    ];

    const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
        url: r.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${r.path}`,
        lastModified: SITE_RELEASE_DATE,
        changeFrequency: r.changeFrequency,
        priority: r.priority,
    }));

    const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
        url: `${SITE_ORIGIN}/category/${c.slug}`,
        lastModified: SITE_RELEASE_DATE,
        changeFrequency: "weekly",
        priority: 0.85,
    }));

    const productEntries: MetadataRoute.Sitemap = productsData.map((p) => ({
        url: `${SITE_ORIGIN}/product/${p.slug}`,
        lastModified: SITE_RELEASE_DATE,
        changeFrequency: "weekly",
        priority: 0.8,
        images: [toAbsoluteUrl(p.image)],
    }));

    const publishedBlogs = await getPublishedBlogArticles();
    const blogEntries: MetadataRoute.Sitemap = publishedBlogs.map((a) => ({
        url: `${SITE_ORIGIN}/blog/${a.slug}`,
        lastModified: new Date(a.updatedAt),
        changeFrequency: "monthly",
        priority: 0.7,
        images: [toAbsoluteUrl(a.image)],
    }));

    return [...staticEntries, ...categoryEntries, ...productEntries, ...blogEntries];
}

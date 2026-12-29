import { unstable_cache } from "next/cache";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { BlogArticle, blogArticles } from "@/content/blog/posts";

export interface PublishedBlogArticle extends BlogArticle {
    faqs?: { question: string; answer: string }[];
    imageAlt?: string;
}

async function fetchPublishedBlogArticlesFromFirestore(): Promise<PublishedBlogArticle[]> {
    const bySlug = new Map<string, PublishedBlogArticle>(
        blogArticles.map((a) => [a.slug, a])
    );

    try {
        const snap = await getDocs(collection(db, "blogs"));
        for (const docSnap of snap.docs) {
            const data = docSnap.data() as Record<string, unknown>;
            const status = data.status ? String(data.status) : "published";
            if (status !== "published") continue;

            const slug = String(data.slug || docSnap.id);
            const sections = Array.isArray(data.sections)
                ? (data.sections as { heading: string; body: string[] }[])
                : bySlug.get(slug)?.sections || [];
            if (sections.length === 0) continue;

            bySlug.set(slug, {
                slug,
                title: String(data.title || ""),
                description: String(data.description || ""),
                category: String(data.category || "Printing Guides"),
                image: String(data.image || "/assets/images/products/standee-1.webp"),
                imageAlt: data.imageAlt ? String(data.imageAlt) : undefined,
                publishedAt: String(data.publishedAt || "2026-12-13"),
                updatedAt:
                    typeof data.updatedAt === "string"
                        ? data.updatedAt
                        : String(data.publishedAt || "2026-12-13"),
                readTime: String(data.readTime || "4 min read"),
                sections,
                faqs: Array.isArray(data.faqs)
                    ? (data.faqs as { question: string; answer: string }[])
                    : undefined,
                relatedLinks: Array.isArray(data.relatedLinks)
                    ? (data.relatedLinks as { label: string; href: string }[])
                    : [{ label: "All Products", href: "/products" }],
            });
        }
    } catch {
        // Fallback safely to static articles if Firestore is temporarily unreachable
    }

    return Array.from(bySlug.values());
}

export const getPublishedBlogArticles = unstable_cache(
    fetchPublishedBlogArticlesFromFirestore,
    ["published-blog-articles-v1"],
    { revalidate: 3600, tags: ["published-blogs"] }
);

export async function getPublishedBlogArticleBySlug(
    slug: string
): Promise<PublishedBlogArticle | undefined> {
    const all = await getPublishedBlogArticles();
    return all.find((a) => a.slug === slug);
}

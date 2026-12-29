import JsonLd from "@/components/seo/JsonLd";
import { blogArticles } from "@/content/blog/posts";
import { getPublishedBlogArticleBySlug } from "@/lib/seo-engine/blog-repo";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export function generateStaticParams() {
    return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const article = await getPublishedBlogArticleBySlug(slug);
    if (!article) {
        return { title: "Guide Not Found - Perfect Printing Solution" };
    }
    return buildPageMetadata({
        title: `${article.title} | Perfect Printing Solution`,
        description: article.description,
        path: `/blog/${article.slug}`,
        image: article.image,
        type: "article",
    });
}

export default async function BlogArticlePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const article = await getPublishedBlogArticleBySlug(slug);
    if (!article) {
        notFound();
    }

    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
    ]);
    const articleSchema = buildArticleSchema(article);
    const faqSchema = article.faqs?.length ? buildFaqSchema(article.faqs) : null;

    return (
        <main style={{ paddingTop: "150px", paddingBottom: "100px" }}>
            <JsonLd data={breadcrumb} />
            <JsonLd data={articleSchema} />
            {faqSchema ? <JsonLd data={faqSchema} /> : null}
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-9">
                        <nav aria-label="Breadcrumb" className="mb-3" style={{ fontSize: "14px", color: "#64748b" }}>
                            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span>{article.category}</span>
                        </nav>

                        <h1 className="tp-section-title tp-ff-inter fw-600 mb-3">
                            {article.title}
                        </h1>
                        <p className="mb-4" style={{ color: "#64748b", fontSize: "14px" }}>
                            By Perfect Printing Solution Editorial Team &bull; Updated {article.updatedAt} &bull; {article.readTime}
                        </p>

                        <div className="mb-4" style={{ backgroundColor: "#f8fafc", borderRadius: "16px", overflow: "hidden" }}>
                            <Image
                                src={article.image}
                                alt={article.title}
                                width={900}
                                height={480}
                                style={{ width: "100%", height: "380px", objectFit: "contain" }}
                                priority
                            />
                        </div>

                        <p className="lead mb-4" style={{ color: "#334155" }}>
                            {article.description}
                        </p>

                        {article.sections.map((sec) => (
                            <section key={sec.heading} className="mb-4">
                                <h2 className="h4 fw-600 mb-2">{sec.heading}</h2>
                                {sec.body.map((para, i) => (
                                    <p key={i} style={{ color: "#475569", lineHeight: 1.75 }}>
                                        {para}
                                    </p>
                                ))}
                            </section>
                        ))}

                        <div
                            className="p-4 mt-5"
                            style={{
                                backgroundColor: "#f8fafc",
                                border: "1px solid #e2e8f0",
                                borderRadius: "16px",
                            }}
                        >
                            <h2 className="h5 fw-600 mb-3">Related Products &amp; Next Steps</h2>
                            <div className="d-flex flex-wrap gap-2">
                                {article.relatedLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="btn btn-sm btn-outline-dark"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

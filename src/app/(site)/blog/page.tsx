import JsonLd from "@/components/seo/JsonLd";
import BlogPaginatedGrid from "@/components/blog/BlogPaginatedGrid";
import { getPublishedBlogArticles } from "@/lib/seo-engine/blog-repo";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
    title: "Printing & Packaging Guides | Perfect Printing Solution Blog",
    description:
        "Practical printing and packaging guides from Perfect Printing Solution Karachi covering woven labels, corporate stationery, standee sizes, and vinyl stickers.",
    path: "/blog",
});

export default async function BlogPage() {
    const articles = await getPublishedBlogArticles();
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
    ]);

    return (
        <main style={{ paddingTop: "150px", paddingBottom: "100px" }}>
            <JsonLd data={breadcrumb} />
            <div className="container">
                <div className="row justify-content-center mb-50">
                    <div className="col-lg-8 text-center">
                        <span
                            className="text-uppercase fw-600 d-block mb-10"
                            style={{ color: "#64748b", letterSpacing: "0.08em" }}
                        >
                            Printing &amp; Packaging Guides
                        </span>
                        <h1 className="tp-section-title tp-ff-inter fw-600 mb-15">
                            Practical{" "}
                            <span
                                style={{
                                    background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Print Production
                            </span>{" "}
                            Guides
                        </h1>
                        <p style={{ color: "#475569" }}>
                            Specifications, material comparisons, and artwork checklists from our production team in New Chali, Karachi.
                        </p>
                    </div>
                </div>

                <BlogPaginatedGrid articles={articles} />
            </div>
        </main>
    );
}

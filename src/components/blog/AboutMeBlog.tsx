import { blogArticles } from "@/content/blog/posts";
import Image from "next/image";
import Link from "next/link";

const AboutMeBlog = () => {
    const featured = blogArticles.slice(0, 3);
    return (
        <div className="tp-blog-area pt-100 pb-110">
            <div className="container">
                <div className="row align-items-end mb-40">
                    <div className="col-lg-8">
                        <span className="text-uppercase fw-600 d-block mb-2" style={{ color: "#64748b", letterSpacing: "0.08em" }}>
                            Print Guides
                        </span>
                        <h2 className="tp-section-title tp-ff-inter fw-600 mb-0">
                            Related Articles
                        </h2>
                    </div>
                    <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                        <Link href="/blog" className="tp-btn">
                            <span>
                                <span className="text-1">View All Guides</span>
                                <span className="text-2">View All Guides</span>
                            </span>
                        </Link>
                    </div>
                </div>
                <div className="row g-4">
                    {featured.map((article) => (
                        <div key={article.slug} className="col-lg-4 col-md-6">
                            <div
                                className="h-100 d-flex flex-column"
                                style={{
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "14px",
                                    overflow: "hidden",
                                    backgroundColor: "#ffffff",
                                }}
                            >
                                <Link href={`/blog/${article.slug}`} style={{ backgroundColor: "#f8fafc" }}>
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        width={480}
                                        height={300}
                                        style={{ width: "100%", height: "220px", objectFit: "contain" }}
                                    />
                                </Link>
                                <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                                    <div>
                                        <span className="d-block mb-2" style={{ fontSize: "12px", color: "#64748b" }}>
                                            {article.category} &bull; {article.readTime}
                                        </span>
                                        <h3 className="h5 fw-600 mb-2">
                                            <Link href={`/blog/${article.slug}`} style={{ color: "#0f172a", textDecoration: "none" }}>
                                                {article.title}
                                            </Link>
                                        </h3>
                                    </div>
                                    <Link href={`/blog/${article.slug}`} className="fw-600 mt-2" style={{ fontSize: "14px", color: "#0f172a" }}>
                                        Read Guide &rarr;
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutMeBlog;

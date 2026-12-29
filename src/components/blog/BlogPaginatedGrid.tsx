"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { PublishedBlogArticle } from "@/lib/seo-engine/blog-repo";

const PER_PAGE = 9;

export default function BlogPaginatedGrid({
    articles,
}: {
    articles: PublishedBlogArticle[];
}) {
    const [page, setPage] = useState(1);
    const totalPages = Math.max(1, Math.ceil(articles.length / PER_PAGE));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * PER_PAGE;
    const visible = articles.slice(start, start + PER_PAGE);

    const goToPage = (nextPage: number) => {
        setPage(nextPage);
        if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    return (
        <>
            <div className="row g-4">
                {visible.map((article) => (
                    <div key={article.slug} className="col-lg-4 col-md-6">
                        <article
                            className="h-100 d-flex flex-column"
                            style={{
                                border: "1px solid #e2e8f0",
                                borderRadius: "16px",
                                overflow: "hidden",
                                background: "#ffffff",
                            }}
                        >
                            <Link
                                href={`/blog/${article.slug}`}
                                className="d-block"
                                style={{ backgroundColor: "#f8fafc" }}
                            >
                                <Image
                                    src={article.image}
                                    alt={article.imageAlt || article.title}
                                    width={500}
                                    height={320}
                                    style={{ width: "100%", height: "230px", objectFit: "contain", padding: "10px" }}
                                />
                            </Link>
                            <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                                <div>
                                    <div
                                        className="d-flex align-items-center gap-2 mb-2"
                                        style={{ fontSize: "12px", color: "#64748b" }}
                                    >
                                        <span>{article.category}</span>
                                        <span>&bull;</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <h2 className="h5 fw-600 mb-2" style={{ lineHeight: 1.35 }}>
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            style={{ color: "#0f172a", textDecoration: "none" }}
                                        >
                                            {article.title}
                                        </Link>
                                    </h2>
                                    <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.55 }}>
                                        {article.description}
                                    </p>
                                </div>
                                <div className="mt-3">
                                    <Link
                                        href={`/blog/${article.slug}`}
                                        className="fw-600"
                                        style={{ color: "#0f172a", fontSize: "14px" }}
                                    >
                                        Read Guide &rarr;
                                    </Link>
                                </div>
                            </div>
                        </article>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <nav aria-label="Blog pagination" className="d-flex justify-content-center align-items-center gap-2 mt-50">
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-dark px-3"
                        disabled={currentPage === 1}
                        onClick={() => goToPage(currentPage - 1)}
                    >
                        &larr; Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                        <button
                            key={num}
                            type="button"
                            onClick={() => goToPage(num)}
                            className={`btn btn-sm px-3 ${
                                num === currentPage ? "btn-dark text-white" : "btn-outline-dark"
                            }`}
                            style={
                                num === currentPage
                                    ? {
                                          background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                          borderColor: "transparent",
                                      }
                                    : undefined
                            }
                        >
                            {num}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-dark px-3"
                        disabled={currentPage === totalPages}
                        onClick={() => goToPage(currentPage + 1)}
                    >
                        Next &rarr;
                    </button>
                </nav>
            )}
        </>
    );
}

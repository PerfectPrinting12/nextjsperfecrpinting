"use client";
import ModernAPorfolioSingleCard from "./subComponents/ModernAPorfolioSingleCard";
import productsData from "@/data/product-data";
import { portfolioDT } from "@/types/portfolio-dt";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { PrintingProductDt } from "@/data/product-data";

const categoryTabs = [
    { key: "all", label: `All Products (${productsData.length})` },
    { key: "boxes-bags", label: "Boxes & Bags" },
    { key: "business-stationery", label: "Business Stationery" },
    { key: "wrapping-paper", label: "Wrapping Paper" },
    { key: "stickers-labels", label: "Stickers & Labels" },
    { key: "promotional-items", label: "Promotional Items" },
    { key: "wedding-essentials", label: "Wedding Essentials" },
    { key: "personalized-items", label: "Personalized Items" },
];

const PortfolioColFourArea = ({ initialCategory }: { initialCategory?: string }) => {
    const [activeTab, setActiveTab] = useState(initialCategory || "all");
    const [searchQuery, setSearchQuery] = useState("");
    const [items, setItems] = useState<PrintingProductDt[]>(productsData);

    useEffect(() => {
        let active = true;
        Promise.resolve().then(() => {
            if (!active) return;
            const params = new URLSearchParams(window.location.search);
            const catParam = params.get("category");
            const qParam = params.get("q");
            if (!initialCategory && catParam) {
                setActiveTab(catParam);
            } else if (initialCategory) {
                setActiveTab(initialCategory);
            }
            if (qParam) {
                setSearchQuery(qParam.trim());
            }
        });
        return () => {
            active = false;
        };
    }, [initialCategory]);

    useEffect(() => {
        let active = true;
        getDocs(collection(db, "products"))
            .then((snap) => {
                if (!active || snap.empty) return;
                const remote = snap.docs.map((d) => d.data() as PrintingProductDt);
                remote.sort((a, b) => (a.id || 0) - (b.id || 0));
                setItems(remote);
            })
            .catch(() => {
                // Keep static fallback if Firestore read fails
            });
        return () => {
            active = false;
        };
    }, []);

    const filteredProducts = items.filter((item) => {
        const matchesCat = activeTab === "all" || item.categorySlug === activeTab;
        if (!matchesCat) return false;
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return (
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q)
        );
    });

    return (
        <div className="tp-portfolio-inner-ptb tp-animate-tab tp-portfolio-inner-tab-style-3 pb-100">
            <div className="container">
                <div className="tp-portfolio-tab-content-wrap">
                    <div className="tp-portfolio-inner-tab-wrap mb-50">
                        <nav aria-label="Product categories">
                            <div className="nav nav-tabs justify-content-center" role="tablist">
                                {categoryTabs.map((tab) => (
                                    <button
                                        key={tab.key}
                                        className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
                                        type="button"
                                        onClick={() => {
                                            setActiveTab(tab.key);
                                            setSearchQuery("");
                                        }}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </nav>
                    </div>
                    {searchQuery && (
                        <div className="text-center mb-30">
                            <p className="mb-2">
                                Showing results for <strong>&ldquo;{searchQuery}&rdquo;</strong> ({filteredProducts.length} found)
                            </p>
                            <button
                                type="button"
                                className="btn btn-sm btn-outline-dark"
                                onClick={() => setSearchQuery("")}
                            >
                                Clear Search
                            </button>
                        </div>
                    )}
                    {/* Product Items (SSR-visible) */}
                    <div className="tab-content p-relative">
                        <div className="row">
                            {filteredProducts.map((product) => {
                                const priceLabel =
                                    product.price > 0
                                        ? `From Rs. ${product.price.toLocaleString()}`
                                        : "Request Quote";
                                const cardItem: portfolioDT = {
                                    id: product.id,
                                    title: product.title,
                                    subtitle: `${product.category} • ${priceLabel}`,
                                    image: product.image,
                                };
                                return (
                                    <div className="col-xl-3 col-lg-4 col-md-6" key={product.id}>
                                        <ModernAPorfolioSingleCard
                                            item={cardItem}
                                            spacingCls="mb-60"
                                            href={`/product/${product.slug}`}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioColFourArea;

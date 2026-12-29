"use client";
import { useState } from "react";
import { useHeaderMenu } from "@/hooks/useHeaderMenu";
import productsData from "@/data/product-data";
import Link from "next/link";
import Image from "next/image";

const navCategories = [
    { label: "Boxes & Bags", slug: "boxes-bags" },
    { label: "Business Stationery", slug: "business-stationery" },
    { label: "Wrapping Paper", slug: "wrapping-paper" },
    { label: "Stickers & Labels", slug: "stickers-labels" },
    { label: "Promotional Items", slug: "promotional-items" },
    { label: "Wedding Essentials", slug: "wedding-essentials" },
    { label: "Personalized Items", slug: "personalized-items" },
];

export default function HeaderMenu() {
    const menu = useHeaderMenu();
    const [activeCat, setActiveCat] = useState("boxes-bags");

    const activeProducts = productsData.filter((p) => p.categorySlug === activeCat);
    const activeCatLabel = navCategories.find((c) => c.slug === activeCat)?.label || "Products";

    return (
        <>
            <style>{`
                .tp-main-menu ul li.pps-nav-item > a {
                    transition: all 0.25s ease !important;
                }
                .tp-main-menu ul li.pps-nav-item:hover > a,
                .tp-main-menu ul li.pps-nav-item > a:hover {
                    background: linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%) !important;
                    color: #ffffff !important;
                    border-color: transparent !important;
                    box-shadow: 0 6px 18px rgba(91, 108, 250, 0.28) !important;
                }
                .pps-nav-flyout {
                    position: absolute;
                    top: calc(100% + 14px);
                    left: -140px;
                    z-index: 999999 !important;
                    width: 820px;
                    max-width: 90vw;
                    background: #ffffff;
                    border: 1px solid #e5e7eb;
                    border-radius: 18px;
                    box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);
                    display: flex;
                    overflow: hidden;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(16px) scale(0.98);
                    transform-origin: top center;
                    transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                                transform 0.28s cubic-bezier(0.16, 1, 0.3, 1),
                                visibility 0.28s ease;
                    pointer-events: none;
                }
                /* Invisible hover bridge so cursor moves smoothly from pill to flyout */
                .has-pps-flyout::after {
                    content: "";
                    position: absolute;
                    top: 100%;
                    left: -20px;
                    right: -20px;
                    height: 18px;
                    display: none;
                }
                .has-pps-flyout:hover::after {
                    display: block;
                }
                .has-pps-flyout:hover .pps-nav-flyout {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0) scale(1);
                    pointer-events: auto;
                }
                .pps-flyout-left {
                    width: 235px;
                    flex-shrink: 0;
                    background: #f8fafc;
                    border-right: 1px solid #e5e7eb;
                    padding: 14px 0;
                }
                .pps-flyout-cat {
                    display: flex !important;
                    align-items: center;
                    justify-content: space-between;
                    padding: 11px 20px !important;
                    font-size: 13.5px !important;
                    font-weight: 600 !important;
                    color: #334155 !important;
                    text-decoration: none !important;
                    border-radius: 0 !important;
                    border-left: 3px solid transparent;
                    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
                    white-space: nowrap;
                }
                .pps-flyout-cat.active,
                .pps-flyout-cat:hover {
                    background: #ffffff !important;
                    color: #FF4E8D !important;
                    border-left: 3px solid #FF4E8D !important;
                    padding-left: 24px !important;
                }
                .pps-flyout-right {
                    flex: 1;
                    padding: 20px 24px;
                    max-height: 460px;
                    overflow-y: auto;
                    background: #ffffff;
                }
                @keyframes ppsCardsFadeIn {
                    from { opacity: 0; transform: translateY(6px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .pps-flyout-grid {
                    display: grid;
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 12px;
                    animation: ppsCardsFadeIn 0.22s ease forwards;
                }
                .pps-flyout-card {
                    display: flex !important;
                    align-items: center !important;
                    gap: 12px;
                    padding: 9px 11px !important;
                    border: 1px solid #f1f2f4 !important;
                    border-radius: 12px !important;
                    text-decoration: none !important;
                    background: #ffffff !important;
                    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
                }
                .pps-flyout-card:hover {
                    border-color: #FF4E8D !important;
                    background: #fff8fa !important;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 16px rgba(255, 78, 141, 0.1);
                }
            `}</style>
            <ul>
                {menu.map((item) => {
                    const isServicesMenu = item.label === "Services";
                    const hasMega = item.type === "mega" && !!item.columns?.length;
                    const hasDropdown = !isServicesMenu && item.type === "dropdown" && !!item.links?.length;
                    const hasSubmenu = isServicesMenu || hasMega || hasDropdown;

                    return (
                        <li
                            key={item.label}
                            className={`pps-nav-item ${hasSubmenu ? "has-dropdown" : ""} ${isServicesMenu ? "has-pps-flyout position-relative" : ""}`}
                        >
                            <Link href={item.href}>{item.label}</Link>

                            {/* Interactive 2-Column Services/Products Flyout Dropdown */}
                            {isServicesMenu && (
                                <div className="pps-nav-flyout text-start">
                                    {/* Left Column: 7 Categories */}
                                    <div className="pps-flyout-left">
                                        {navCategories.map((cat) => (
                                            <Link
                                                key={cat.slug}
                                                href={`/category/${cat.slug}`}
                                                className={`pps-flyout-cat ${activeCat === cat.slug ? "active" : ""}`}
                                                onMouseEnter={() => setActiveCat(cat.slug)}
                                            >
                                                <span>{cat.label}</span>
                                                <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px" }}></i>
                                            </Link>
                                        ))}
                                    </div>

                                    {/* Right Column: Active Category Products */}
                                    <div className="pps-flyout-right">
                                        <div className="d-flex align-items-center justify-content-between pb-2 mb-3 border-bottom">
                                            <span className="fw-bold text-uppercase" style={{ fontSize: "11.5px", color: "#64748b", letterSpacing: "0.5px" }}>
                                                {activeCatLabel} — PRODUCTS ({activeProducts.length})
                                            </span>
                                            <Link
                                                href={`/category/${activeCat}`}
                                                style={{ fontSize: "12.5px", fontWeight: 700, color: "#FF4E8D", textDecoration: "none", padding: 0, borderRadius: 0 }}
                                            >
                                                View All &rarr;
                                            </Link>
                                        </div>

                                        <div className="pps-flyout-grid" key={activeCat}>
                                            {activeProducts.map((prod) => (
                                                <Link
                                                    key={prod.id}
                                                    href={`/product/${prod.slug}`}
                                                    className="pps-flyout-card"
                                                >
                                                    <div
                                                        style={{
                                                            width: "48px",
                                                            height: "48px",
                                                            minWidth: "48px",
                                                            borderRadius: "8px",
                                                            background: "#f8fafc",
                                                            border: "1px solid #f0f0f0",
                                                            overflow: "hidden",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                        }}
                                                    >
                                                        <Image
                                                            src={prod.image}
                                                            alt={prod.title}
                                                            width={48}
                                                            height={48}
                                                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                                        />
                                                    </div>
                                                    <div style={{ minWidth: 0, flex: 1 }}>
                                                        <div
                                                            className="text-truncate"
                                                            style={{ fontSize: "13px", fontWeight: 700, color: "#111827", lineHeight: 1.3 }}
                                                        >
                                                            {prod.title}
                                                        </div>
                                                        <div
                                                            className="text-truncate"
                                                            style={{ fontSize: "11px", color: "#6b7280", lineHeight: 1.3 }}
                                                        >
                                                            {prod.description}
                                                        </div>
                                                        <div style={{ fontSize: "11px", fontWeight: 700, color: "#FF4E8D", marginTop: "2px" }}>
                                                            From Rs. {prod.price.toLocaleString()}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {hasMega && (
                                <div className="tp-submenu submenu tp-megamenu">
                                    <div className="row">
                                        {item.columns?.map((col, index) => (
                                            <div className="col-xl-4" key={index}>
                                                <div className="tp-megamenu-box">
                                                    <div className="tp-megamenu-title-wrap">
                                                        <span className="tp-megamenu-title">{col.title}</span>
                                                    </div>
                                                    <ul>
                                                        {col.links.map((link) => (
                                                            <li key={link.href}>
                                                                <Link href={link.href}>{link.label}</Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {hasDropdown && (
                                <ul className="tp-submenu submenu">
                                    {item.links?.map((link) => (
                                        <li key={link.href}>
                                            <Link href={link.href}>{link.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

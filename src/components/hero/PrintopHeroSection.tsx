"use client";
import { useState } from "react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import productsData from "@/data/product-data";
import Link from "next/link";
import Image from "next/image";

const categories = [
    { label: "Boxes & Bags", slug: "boxes-bags", icon: "/assets/images/icons/sidebar-icon4.webp" },
    { label: "Business Stationery", slug: "business-stationery", icon: "/assets/images/icons/sidebar-icon1.webp" },
    { label: "Wrapping Paper", slug: "wrapping-paper", icon: "/assets/images/icons/sidebar-icon9.webp" },
    { label: "Stickers & Labels", slug: "stickers-labels", icon: "/assets/images/icons/sidebar-icon5.webp" },
    { label: "Promotional Items", slug: "promotional-items", icon: "/assets/images/icons/sidebar-icon3.webp" },
    { label: "Wedding Essentials", slug: "wedding-essentials", icon: "/assets/images/icons/sidebar-icon2.webp" },
    { label: "Personalized Items", slug: "personalized-items", icon: "/assets/images/icons/sidebar-icon7.webp" },
];

const heroSlides = [
    {
        badgePrefix: "Karachi Press",
        badgeText: "Commercial Offset & Packaging",
        title: "Custom Packaging & Printing Press in Karachi",
        image: "/assets/images/thumbs/banner-img1.webp",
        ctaHref: "/bulk-order",
        shopHref: "/category/boxes-bags",
    },
    {
        badgePrefix: "Special Offer",
        badgeText: "Bulk Printing Deals Across Pakistan",
        title: "Smart Your Printing Services",
        image: "/assets/images/thumbs/banner-img2.webp",
        ctaHref: "/bulk-order",
        shopHref: "/category/business-stationery",
    },
    {
        badgePrefix: "Direct Factory",
        badgeText: "Wholesale Packaging & Luxury Bags",
        title: "Custom Luxury Boxes & Paper Bags",
        image: "/assets/images/products/white-card-bags-laminated-1.webp",
        ctaHref: "/bulk-order",
        shopHref: "/products",
    },
];

const PrintopHeroSection = () => {
    const [hoveredCat, setHoveredCat] = useState<string | null>(null);

    const hoveredProducts = hoveredCat
        ? productsData.filter((p) => p.categorySlug === hoveredCat)
        : [];
    const hoveredCatInfo = categories.find((c) => c.slug === hoveredCat);

    return (
        <section
            className="pps-hero-section pb-60"
            style={{
                paddingTop: "135px",
                background: "linear-gradient(180deg, #fff5f3 0%, #ffffff 100%)",
            }}
        >
            <div className="container-fluid container-1886">
                <div className="row g-4 align-items-stretch">
                    {/* Left: Shop Categories Sidebar with Hover Flyout (Desktop Only) */}
                    <div
                        className="col-xl-3 col-lg-4 position-relative d-none d-lg-block"
                        onMouseLeave={() => setHoveredCat(null)}
                    >
                        <div
                            className="bg-white h-100 d-flex flex-column justify-content-between"
                            style={{
                                borderRadius: "20px",
                                border: "1px solid #f1f2f4",
                                boxShadow: "0 12px 35px rgba(15, 23, 42, 0.06)",
                                overflow: "hidden",
                            }}
                        >
                            <div>
                                {/* Gradient Header */}
                                <div
                                    className="d-flex align-items-center justify-content-between text-white px-4 py-3"
                                    style={{
                                        background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                        fontWeight: 700,
                                        fontSize: "16px",
                                    }}
                                >
                                    <span className="d-flex align-items-center gap-3">
                                        <i className="fa-solid fa-bars"></i>
                                        <span>Shop Categories</span>
                                    </span>
                                    <i className="fa-solid fa-chevron-down" style={{ fontSize: "13px" }}></i>
                                </div>

                                {/* 7 Categories List */}
                                <ul className="list-unstyled mb-0 p-0" style={{ background: "#fff8f9" }}>
                                    {categories.map((cat) => {
                                        const isActive = hoveredCat === cat.slug;
                                        return (
                                            <li
                                                key={cat.slug}
                                                onMouseEnter={() => setHoveredCat(cat.slug)}
                                                style={{
                                                    borderBottom: "1px solid rgba(0,0,0,0.05)",
                                                    background: isActive ? "#ffffff" : "transparent",
                                                }}
                                            >
                                                <Link
                                                    href={`/category/${cat.slug}`}
                                                    className="d-flex align-items-center justify-content-between px-4 py-3 text-decoration-none"
                                                    style={{
                                                        color: isActive ? "#FF4E8D" : "#1e293b",
                                                        fontWeight: 600,
                                                        fontSize: "15px",
                                                        transition: "all 0.2s ease",
                                                    }}
                                                >
                                                    <span className="d-flex align-items-center gap-3">
                                                        <Image
                                                            src={cat.icon}
                                                            alt={cat.label}
                                                            width={24}
                                                            height={24}
                                                            style={{ width: "24px", height: "24px", objectFit: "contain" }}
                                                        />
                                                        <span>{cat.label}</span>
                                                    </span>
                                                    <i
                                                        className="fa-solid fa-chevron-right"
                                                        style={{ fontSize: "12px", color: isActive ? "#FF4E8D" : "#94a3b8" }}
                                                    ></i>
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Bottom Bulk Order Inquiry CTA */}
                            <div className="p-3 bg-white">
                                <Link
                                    href="/bulk-order"
                                    className="d-flex align-items-center justify-content-between text-white text-decoration-none px-4 py-3"
                                    style={{
                                        background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                        borderRadius: "14px",
                                        fontWeight: 700,
                                        fontSize: "14.5px",
                                        boxShadow: "0 8px 20px rgba(91, 108, 250, 0.25)",
                                    }}
                                >
                                    <span className="d-flex align-items-center gap-2">
                                        <span style={{ color: "#fde047" }}>✦</span>
                                        <span>Bulk Order Inquiry</span>
                                    </span>
                                    <i className="fa-solid fa-arrow-right"></i>
                                </Link>
                            </div>
                        </div>

                        {/* Interactive Category Hover Flyout Panel (Desktop) */}
                        {hoveredCat && hoveredProducts.length > 0 && (
                            <div
                                className="d-none d-lg-block bg-white position-absolute top-0 p-4"
                                style={{
                                    left: "calc(100% - 8px)",
                                    width: "620px",
                                    maxWidth: "65vw",
                                    minHeight: "100%",
                                    zIndex: 50,
                                    borderRadius: "20px",
                                    border: "1px solid #e5e7eb",
                                    boxShadow: "0 20px 50px rgba(15, 23, 42, 0.14)",
                                }}
                            >
                                <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
                                    <span className="fw-bold text-uppercase" style={{ fontSize: "12px", color: "#64748b", letterSpacing: "0.8px" }}>
                                        {hoveredCatInfo?.label} — PRODUCTS ({hoveredProducts.length})
                                    </span>
                                    <Link
                                        href={`/category/${hoveredCat}`}
                                        className="fw-bold text-decoration-none"
                                        style={{ fontSize: "13px", color: "#FF4E8D" }}
                                    >
                                        View All &rarr;
                                    </Link>
                                </div>

                                <div className="row g-3">
                                    {hoveredProducts.map((prod) => (
                                        <div className="col-md-6" key={prod.id} style={{ minWidth: 0 }}>
                                            <Link
                                                href={`/product/${prod.slug}`}
                                                className="d-flex align-items-center gap-3 p-2 text-decoration-none"
                                                style={{
                                                    borderRadius: "12px",
                                                    border: "1px solid #f1f2f4",
                                                    background: "#ffffff",
                                                    transition: "all 0.2s ease",
                                                    overflow: "hidden",
                                                    width: "100%",
                                                }}
                                            >
                                                <div
                                                    className="flex-shrink-0 d-flex align-items-center justify-content-center"
                                                    style={{
                                                        width: "54px",
                                                        height: "54px",
                                                        borderRadius: "8px",
                                                        background: "#f8fafc",
                                                        border: "1px solid #f1f5f9",
                                                        overflow: "hidden",
                                                    }}
                                                >
                                                    <Image
                                                        src={prod.image}
                                                        alt={prod.title}
                                                        width={54}
                                                        height={54}
                                                        style={{ width: "100%", height: "100%", objectFit: "contain" }}
                                                    />
                                                </div>
                                                <div style={{ minWidth: 0, flex: 1, overflow: "hidden" }}>
                                                    <div
                                                        className="fw-bold text-truncate"
                                                        style={{ fontSize: "13.5px", color: "#111827", display: "block" }}
                                                    >
                                                        {prod.title}
                                                    </div>
                                                    <div
                                                        className="text-truncate"
                                                        style={{ fontSize: "11.5px", color: "#64748b", display: "block" }}
                                                    >
                                                        {prod.description}
                                                    </div>
                                                    <div
                                                        className="fw-semibold mt-1"
                                                        style={{ fontSize: "11.5px", color: "#FF4E8D" }}
                                                    >
                                                        {prod.price > 0 ? `From Rs. ${prod.price.toLocaleString()}` : "Request Quote"}
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right: 3-Slide Hero Carousel */}
                    <div className="col-xl-9 col-lg-8">
                        <div
                            className="pps-hero-card h-100 position-relative d-flex align-items-center p-3 p-md-5"
                            style={{
                                borderRadius: "24px",
                                background: "linear-gradient(135deg, #f3faf7 0%, #ffffff 55%, #fff5f0 100%)",
                                border: "1px solid #f1f2f4",
                                overflow: "hidden",
                                minHeight: "440px",
                            }}
                        >
                            {/* Prev / Next Carousel Buttons */}
                            <button
                                type="button"
                                className="pps-hero-prev d-none d-md-flex align-items-center justify-content-center"
                                aria-label="Previous Slide"
                                style={{
                                    position: "absolute",
                                    left: "16px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    zIndex: 10,
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "50%",
                                    background: "#e2e8f0",
                                    border: "none",
                                    color: "#1e293b",
                                    cursor: "pointer",
                                }}
                            >
                                <i className="fa-solid fa-chevron-left"></i>
                            </button>

                            <button
                                type="button"
                                className="pps-hero-next d-none d-md-flex align-items-center justify-content-center"
                                aria-label="Next Slide"
                                style={{
                                    position: "absolute",
                                    right: "16px",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    zIndex: 10,
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "50%",
                                    background: "#e2e8f0",
                                    border: "none",
                                    color: "#1e293b",
                                    cursor: "pointer",
                                }}
                            >
                                <i className="fa-solid fa-chevron-right"></i>
                            </button>

                            <Swiper
                                modules={[Navigation, Autoplay, Pagination]}
                                slidesPerView={1}
                                loop={true}
                                speed={800}
                                preventClicks={false}
                                preventClicksPropagation={false}
                                autoplay={{ delay: 5000, disableOnInteraction: false }}
                                navigation={{
                                    prevEl: ".pps-hero-prev",
                                    nextEl: ".pps-hero-next",
                                }}
                                pagination={{ clickable: true }}
                                className="w-100"
                            >
                                {heroSlides.map((slide, idx) => (
                                    <SwiperSlide key={idx}>
                                        <div className="row align-items-center g-4">
                                            <div className="col-lg-6">
                                                <div
                                                    className="pps-hero-badge d-inline-flex align-items-center gap-2 px-3 py-2 mb-3 mb-md-4"
                                                    style={{
                                                        border: "1px solid #f43f5e",
                                                        borderRadius: "50px",
                                                        fontSize: "13px",
                                                        fontWeight: 600,
                                                        color: "#0f172a",
                                                        background: "#ffffff",
                                                    }}
                                                >
                                                    <span style={{ color: "#e11d48" }}>{slide.badgePrefix}</span>
                                                    <span>{slide.badgeText}</span>
                                                </div>

                                                {idx === 0 ? (
                                                    <h1
                                                        className="fw-bold mb-4"
                                                        style={{
                                                            fontSize: "clamp(30px, 3.6vw, 48px)",
                                                            lineHeight: 1.15,
                                                            color: "#111827",
                                                        }}
                                                    >
                                                        {slide.title}
                                                    </h1>
                                                ) : (
                                                    <h2
                                                        className="fw-bold mb-4"
                                                        style={{
                                                            fontSize: "clamp(30px, 3.6vw, 48px)",
                                                            lineHeight: 1.15,
                                                            color: "#111827",
                                                        }}
                                                    >
                                                        {slide.title}
                                                    </h2>
                                                )}

                                                <div className="d-flex flex-column gap-3 mb-4">
                                                    <div className="d-flex align-items-center gap-3">
                                                        <span
                                                            className="d-inline-flex align-items-center justify-content-center bg-white shadow-sm"
                                                            style={{ width: "28px", height: "28px", borderRadius: "6px", color: "#22c55e" }}
                                                        >
                                                            <i className="fa-solid fa-check"></i>
                                                        </span>
                                                        <span style={{ fontSize: "16px", color: "#334155", fontWeight: 500 }}>
                                                            Customer happiness guarantee
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-center gap-3">
                                                        <span
                                                            className="d-inline-flex align-items-center justify-content-center bg-white shadow-sm"
                                                            style={{ width: "28px", height: "28px", borderRadius: "6px", color: "#22c55e" }}
                                                        >
                                                            <i className="fa-solid fa-check"></i>
                                                        </span>
                                                        <span style={{ fontSize: "16px", color: "#334155", fontWeight: 500 }}>
                                                            Top quality prints using the latest technology
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="d-flex flex-wrap align-items-center gap-3 mt-4 position-relative" style={{ zIndex: 25 }}>
                                                    <Link
                                                        href={slide.ctaHref}
                                                        className="btn text-white rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2"
                                                        style={{ background: "#1e1e1e", fontSize: "14px" }}
                                                    >
                                                        <span>Get Started Now</span>
                                                        <i className="fa-solid fa-arrow-right"></i>
                                                    </Link>

                                                    <Link
                                                        href={slide.shopHref}
                                                        className="btn rounded-pill px-4 py-3 fw-semibold d-inline-flex align-items-center gap-2"
                                                        style={{
                                                            background: "transparent",
                                                            border: "1px solid #1e1e1e",
                                                            color: "#1e1e1e",
                                                            fontSize: "14px",
                                                        }}
                                                    >
                                                        <span>Shop Now</span>
                                                        <i className="fa-solid fa-arrow-right"></i>
                                                    </Link>
                                                </div>
                                            </div>

                                            <div className="col-lg-6 text-center pps-hero-img-col">
                                                <Image
                                                    src={slide.image}
                                                    alt={slide.title}
                                                    width={560}
                                                    height={440}
                                                    priority={idx === 0}
                                                    style={{
                                                        width: "100%",
                                                        maxWidth: "460px",
                                                        height: "390px",
                                                        objectFit: "contain",
                                                        margin: "0 auto",
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrintopHeroSection;

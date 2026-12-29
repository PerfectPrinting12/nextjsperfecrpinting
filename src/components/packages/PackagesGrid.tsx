"use client";

import { tourPackages, TourPackage } from "@/data/packages-data";
import { useState } from "react";
import Image from "next/image";

const PackagesGrid = () => {
    const [filter, setFilter] = useState<"all" | "pakistan" | "international">("all");
    const [activeModalPoster, setActiveModalPoster] = useState<{ src: string; title: string } | null>(null);

    const filteredPackages = tourPackages.filter((pkg) => {
        if (filter === "all") return true;
        return pkg.category === filter;
    });

    return (
        <section className="tp-packages-grid-area pt-175 pb-120 tp-section-bg text-white">
            <div className="container">
                {/* 1. Header Banner Overview */}
                <div className="row mb-70 align-items-center">
                    <div className="col-lg-7">
                        <span className="tp-section-subtitle text-uppercase mb-15 d-inline-block text-white-50">
                            Winter Specials & Global Escapes
                        </span>
                        <h1 className="tp-section-title fs-72 mb-25 text-white">
                            All Tour Packages <br />
                            & Travel Specials
                        </h1>
                        <p className="fs-18 text-white-50 mb-35">
                            Browse all our 7, 10, and 12-day winter expeditions to Hunza, Skardu, Swat, Malam Jabba, and Kashmir, plus luxury international escapes in Bali, Thailand, and Malaysia. All tickets, visas, luxury transport, and deluxe stays are covered.
                        </p>
                        <div className="d-flex flex-wrap gap-3 align-items-center">
                            <a
                                href="https://wa.me/923253410758?text=Hi%2C%20I%20am%20interested%20in%20Tour%20Packages"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tp-btn tp-btn-whatsapp"
                            >
                                WhatsApp: 0325-3410758
                            </a>
                            <a
                                href="tel:+923100979528"
                                className="tp-btn tp-btn-border-white"
                            >
                                Call: 0310-0979528
                            </a>
                        </div>
                    </div>
                    <div className="col-lg-5 mt-4 mt-lg-0 text-center">
                        <div
                            className="tp-package-overview-img-wrap p-relative cursor-pointer"
                            onClick={() =>
                                setActiveModalPoster({
                                    src: "/assets/img/packages/winter-specials-overview.jpg",
                                    title: "Winter Specials Overview",
                                })
                            }
                            title="Click to view full poster"
                        >
                            <Image
                                src="/assets/img/packages/winter-specials-overview.jpg"
                                alt="Winter Specials Overview"
                                width={600}
                                height={650}
                                className="img-fluid rounded-4 shadow"
                                priority
                            />
                            <span className="tp-badge-special position-absolute bottom-0 start-50 translate-middle-x mb-3 shadow d-inline-flex align-items-center gap-1">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <span>Click to Enlarge Overview</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* 2. Filter Tabs with Clean SVG Icons (Zero Emojis) */}
                <div className="row mb-50 align-items-center">
                    <div className="col-lg-6">
                        <span className="tp-section-subtitle text-uppercase mb-10 d-inline-block text-white-50">
                            Available Tour Plans
                        </span>
                        <h2 className="tp-section-title fs-54 text-white">Explore All Packages</h2>
                    </div>
                    <div className="col-lg-6 text-lg-end mt-3 mt-lg-0">
                        <div className="d-inline-flex flex-wrap gap-2">
                            <button
                                onClick={() => setFilter("all")}
                                className={`tp-btn-filter ${filter === "all" ? "active" : ""}`}
                            >
                                All Packages ({tourPackages.length})
                            </button>
                            <button
                                onClick={() => setFilter("pakistan")}
                                className={`tp-btn-filter d-inline-flex align-items-center ${filter === "pakistan" ? "active" : ""}`}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}>
                                    <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                                </svg>
                                <span>Pakistan Winter Tours (5)</span>
                            </button>
                            <button
                                onClick={() => setFilter("international")}
                                className={`tp-btn-filter d-inline-flex align-items-center ${filter === "international" ? "active" : ""}`}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}>
                                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z" />
                                </svg>
                                <span>International Tours (3)</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Packages Grid: Poori Image Ek Sath + Direct WhatsApp Button */}
                <div className="row g-4 mb-80">
                    {filteredPackages.map((pkg: TourPackage) => (
                        <div
                            key={pkg.id}
                            id={pkg.id}
                            className="col-lg-4 col-md-6 col-12"
                            style={{ scrollMarginTop: "130px" }}
                        >
                            <div className="tp-package-poster-card h-100">
                                {/* Poori Uncropped Flyer Image */}
                                <div
                                    className="tp-poster-img-wrap"
                                    onClick={() =>
                                        setActiveModalPoster({
                                            src: pkg.image,
                                            title: pkg.title,
                                        })
                                    }
                                    title="Click to view full flyer"
                                >
                                    <Image
                                        src={pkg.image}
                                        alt={pkg.title}
                                        width={1024}
                                        height={1024}
                                        className="tp-poster-img"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority={pkg.popular}
                                    />
                                    <span className="tp-poster-zoom-badge d-inline-flex align-items-center gap-1">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="11" cy="11" r="8" />
                                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                        </svg>
                                        <span>Zoom Flyer</span>
                                    </span>
                                </div>

                                {/* Direct WhatsApp Booking Button Directly Underneath the Image */}
                                <div className="tp-poster-actions mt-3">
                                    <a
                                        href={pkg.whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="tp-btn-whatsapp-poster"
                                    >
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                        </svg>
                                        <span>Book on WhatsApp ({pkg.whatsappNumber})</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 4. Real Happy Travelers Group Photo Banner */}
                <div className="tp-group-traveler-banner p-relative rounded-4 overflow-hidden shadow-lg bg-dark text-white p-4 p-md-5">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <span className="tp-badge-tag mb-3 d-inline-block">Memorable Experiences</span>
                            <h2 className="fs-48 fw-700 text-white mb-20">
                                Same People, Different Views. <br />
                                Join Our Next Tour!
                            </h2>
                            <p className="text-white-50 fs-16 mb-30">
                                Over 5,000+ satisfied travelers have explored the snow-covered peaks, alpine meadows, and international destinations with Amazing Safar. We prioritize safe travel, comfortable stays, and experienced team captains.
                            </p>
                            <div className="d-flex flex-wrap gap-3 align-items-center">
                                <a
                                    href="https://wa.me/923253410758?text=Hello%2C%20I%20am%20interested%20in%20joining%20your%20next%20group%20tour"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tp-btn tp-btn-whatsapp"
                                >
                                    WhatsApp: 0325-3410758
                                </a>
                                <a
                                    href="tel:+923100979528"
                                    className="tp-btn tp-btn-border-white"
                                >
                                    Call: 0310-0979528
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-6 mt-4 mt-lg-0 text-center">
                            <Image
                                src="/assets/img/about/shangrila-resort.webp"
                                alt="Amazing Safar Happy Travelers"
                                width={680}
                                height={480}
                                className="img-fluid rounded-4 shadow"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* 5. Full-Screen Poster Zoom Lightbox Modal */}
            {activeModalPoster && (
                <div
                    className="tp-poster-modal-overlay"
                    onClick={() => setActiveModalPoster(null)}
                >
                    <div
                        className="tp-poster-modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="tp-poster-modal-close"
                            onClick={() => setActiveModalPoster(null)}
                            title="Close preview"
                        >
                            ✕
                        </button>
                        <div className="tp-poster-modal-img-wrap">
                            <Image
                                src={activeModalPoster.src}
                                alt={activeModalPoster.title}
                                width={1000}
                                height={1000}
                                className="img-fluid rounded-3"
                                style={{ maxHeight: "85vh", width: "auto", objectFit: "contain" }}
                            />
                        </div>
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <span className="text-white fw-bold fs-16">{activeModalPoster.title}</span>
                            <a
                                href="https://wa.me/923253410758"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tp-btn tp-btn-whatsapp py-2 px-3 fs-13"
                            >
                                Book this Package on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default PackagesGrid;

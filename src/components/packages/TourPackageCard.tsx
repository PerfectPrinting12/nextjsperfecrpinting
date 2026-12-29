"use client";

import { TourPackage } from "@/data/packages-data";
import Image from "next/image";

interface Props {
    pkg: TourPackage;
    onViewPoster?: (imgUrl: string, title: string) => void;
}

export default function TourPackageCard({ pkg, onViewPoster }: Props) {
    const isSpecial = pkg.popular;
    const isInternational = pkg.category === "international";
    const cardImg = pkg.coverImage || pkg.image;

    return (
        <div className="tp-glass-card h-100 d-flex flex-column">
            {/* 1. Scenic Landscape Cover Image with Clean Badges (Matching Image 2 Reference) */}
            <div className="tp-glass-card-img-wrap p-relative overflow-hidden">
                <a
                    href={pkg.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-block w-100 h-100"
                    title={`Book ${pkg.title} on WhatsApp`}
                >
                    <Image
                        src={cardImg}
                        alt={pkg.title}
                        width={600}
                        height={400}
                        className="tp-glass-card-img w-100"
                        style={{ height: "100%", objectFit: "cover" }}
                    />
                </a>

                {/* Top-Left Glass Pill Badge with Clean SVG Icon */}
                <div className="tp-glass-badge-left">
                    <span className="tp-glass-pill d-inline-flex align-items-center">
                        {pkg.badgeIconType === "pin" ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px" }}>
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                        ) : (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px" }}>
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                        )}
                        <span>{pkg.badgeTopLeft || pkg.days}</span>
                    </span>
                </div>

                {/* Top-Right Badge */}
                <div className="tp-glass-badge-right">
                    {isSpecial ? (
                        <span className="tp-badge-special">SPECIAL</span>
                    ) : (
                        <span className="tp-badge-inclusive">ALL-INCLUSIVE</span>
                    )}
                </div>

                {/* Quick Zoom Poster Button with SVG Search Icon */}
                {onViewPoster && (
                    <button
                        type="button"
                        className="tp-glass-zoom-btn"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onViewPoster(pkg.image, pkg.title);
                        }}
                        title="View Full Flyer Poster"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </button>
                )}
            </div>

            {/* 2. Compact Glassmorphic Card Body (Bina Wajah Ki Spacing Ke Baghair) */}
            <div className="tp-glass-card-body d-flex flex-column flex-grow-1">
                {/* Title */}
                <h3 className="tp-glass-card-title mb-1">
                    <a
                        href={pkg.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-decoration-none"
                    >
                        {pkg.title}
                    </a>
                </h3>

                {/* Subtitle with gold accent */}
                <div className="tp-glass-card-sub mb-2">
                    <span className="tp-gold-bar">|</span>{" "}
                    <span className="tp-sub-text">{pkg.subtitle}</span>
                </div>

                {/* Location row with clean SVG Pin Icon */}
                <div className="tp-glass-location mb-3 d-flex align-items-center">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginRight: "5px" }}>
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="tp-location-text">{pkg.locationText || pkg.destinations.join(" • ")}</span>
                </div>

                {/* Price Row */}
                <div className="tp-glass-price-row d-flex align-items-baseline justify-content-between mb-3">
                    <div className="d-flex align-items-baseline">
                        <span className="tp-glass-price">{pkg.price}</span>
                        <span className="tp-glass-period"> / Person</span>
                    </div>
                    <span className="tp-badge-inclusive-sm">ALL-INCLUSIVE</span>
                </div>

                {/* 4 Feature Inclusions Grid with Green SVG Icons */}
                <div className="tp-glass-inclusions-grid d-flex gap-2 mb-3">
                    <div className="tp-inclusion-box">
                        <span className="tp-inc-icon">
                            {isInternational ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z" />
                                </svg>
                            ) : (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                                    <circle cx="7" cy="17" r="2" />
                                    <path d="M9 17h6" />
                                    <circle cx="17" cy="17" r="2" />
                                </svg>
                            )}
                        </span>
                        <span className="tp-inc-label">{isInternational ? "Flights" : "Transport"}</span>
                    </div>

                    <div className="tp-inclusion-box">
                        <span className="tp-inc-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 4v16" />
                                <path d="M2 8h18a2 2 0 0 1 2 2v10" />
                                <path d="M2 17h20" />
                                <path d="M6 8v9" />
                            </svg>
                        </span>
                        <span className="tp-inc-label">Hotel Stays</span>
                    </div>

                    <div className="tp-inclusion-box">
                        <span className="tp-inc-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                                <circle cx="12" cy="13" r="3" />
                            </svg>
                        </span>
                        <span className="tp-inc-label">Sightseeing</span>
                    </div>

                    <div className="tp-inclusion-box">
                        <span className="tp-inc-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2" />
                                <path d="M15 2v19" />
                                <path d="M5 2c0 2.8 1.2 5 3 6v13" />
                                <path d="M8 2v6" />
                            </svg>
                        </span>
                        <span className="tp-inc-label">Meals</span>
                    </div>
                </div>

                {/* Direct WhatsApp Book Now Button (Exact Match with Image 2) */}
                <div className="mt-auto">
                    <a
                        href={pkg.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tp-glass-book-btn d-flex align-items-center justify-content-center gap-2 w-100 text-decoration-none"
                    >
                        <span>Book Now</span>
                        <span className="tp-arrow-right">→</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

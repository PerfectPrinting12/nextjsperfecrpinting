"use client";

import { tourPackages } from "@/data/packages-data";
import TourPackageCard from "./TourPackageCard";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import Image from "next/image";

const HomePackagesSlider = () => {
    const [mounted, setMounted] = useState(false);
    const [filter, setFilter] = useState<"all" | "pakistan" | "international">("all");
    const [activeModalPoster, setActiveModalPoster] = useState<{ src: string; title: string } | null>(null);

    useEffect(() => {
        Promise.resolve().then(() => setMounted(true));
    }, []);

    const filteredPackages = tourPackages.filter((pkg) => {
        if (filter === "all") return true;
        return pkg.category === filter;
    });

    return (
        <section id="packages" className="tp-packages-slider-area pt-110 pb-120 tp-section-bg p-relative">
            <div className="container">
                <div className="row align-items-end mb-40">
                    <div className="col-lg-7">
                        <div className="tp-section-title-wrap">
                            <span className="tp-section-subtitle text-uppercase text-white-50 mb-15 d-inline-block">
                                Winter Specials & International Escapes
                            </span>
                            <h2 className="tp-section-title fs-72 text-white">
                                Featured Tour Packages <br />
                                For Every Traveler
                            </h2>
                        </div>
                    </div>
                    <div className="col-lg-5 text-lg-end mt-4 mt-lg-0">
                        <div className="d-inline-flex flex-column align-items-lg-end">
                            <span className="text-white-50 mb-2 fs-14">For Booking & Quick Details:</span>
                            <a
                                href="https://wa.me/923253410758"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tp-btn tp-btn-whatsapp"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                                </svg>
                                <span>WhatsApp: 0325-3410758</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="d-flex flex-wrap gap-2 mb-35">
                    <button
                        type="button"
                        className={`tp-btn-filter ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All Packages ({tourPackages.length})
                    </button>
                    <button
                        type="button"
                        className={`tp-btn-filter d-inline-flex align-items-center ${filter === "pakistan" ? "active" : ""}`}
                        onClick={() => setFilter("pakistan")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}>
                            <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
                        </svg>
                        <span>Pakistan Winter Tours (5)</span>
                    </button>
                    <button
                        type="button"
                        className={`tp-btn-filter d-inline-flex align-items-center ${filter === "international" ? "active" : ""}`}
                        onClick={() => setFilter("international")}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px" }}>
                            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z" />
                        </svg>
                        <span>International Escapes (3)</span>
                    </button>
                </div>

                {/* Swiper Slider with Dark Glassmorphism Cards */}
                {mounted && (
                    <div className="tp-packages-slider-wrap">
                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={30}
                            slidesPerView={1}
                            navigation
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 5000, disableOnInteraction: false }}
                            breakpoints={{
                                640: { slidesPerView: 1 },
                                768: { slidesPerView: 2 },
                                1200: { slidesPerView: 3 },
                            }}
                            className="tp-packages-slider pb-50"
                        >
                            {filteredPackages.map((pkg) => (
                                <SwiperSlide key={pkg.id}>
                                    <TourPackageCard
                                        pkg={pkg}
                                        onViewPoster={(src, title) =>
                                            setActiveModalPoster({ src, title })
                                        }
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                )}
            </div>

            {/* Full-Screen Flyer Poster Zoom Lightbox Modal */}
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
                        <Image
                            src={activeModalPoster.src}
                            alt={activeModalPoster.title}
                            width={1200}
                            height={1200}
                            className="tp-poster-modal-img"
                            priority
                        />
                        <div className="tp-poster-modal-actions">
                            <span className="text-white fw-bold me-3 fs-16 d-none d-md-inline">
                                {activeModalPoster.title}
                            </span>
                            <a
                                href={`https://wa.me/923253410758?text=Hello%20Amazing%20Safar%2C%20I%20want%20to%20book%20the%20${encodeURIComponent(
                                    activeModalPoster.title
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="tp-btn tp-btn-whatsapp"
                            >
                                Book this Package via WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default HomePackagesSlider;

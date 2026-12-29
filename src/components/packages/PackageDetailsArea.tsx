"use client";

import { TourPackage, tourPackages } from "@/data/packages-data";
import TourPackageCard from "./TourPackageCard";
import Image from "next/image";
import Link from "next/link";

interface Props {
    pkg: TourPackage;
}

export default function PackageDetailsArea({ pkg }: Props) {
    const otherPackages = tourPackages.filter((p) => p.id !== pkg.id).slice(0, 3);

    return (
        <article className="tp-package-details-page">
            {/* Top Breadcrumb & Header Banner */}
            <div className="tp-pd-2-ptb pt-175 pb-45 tp-breadcrumb-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="tp-pd-2-top tp-breadcrumb-border pb-25">
                                <div className="tp-pd-2-categories mb-15">
                                    <span><Link href="/">Home</Link></span>{" / "}
                                    <span><Link href="/packages">Packages</Link></span>{" / "}
                                    <span className="text-primary fw-bold">{pkg.title}</span>
                                </div>
                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                    <div>
                                        <span className="badge bg-primary text-white text-uppercase px-3 py-2 fs-13 mb-2 d-inline-block">
                                            {pkg.category === "pakistan" ? "Pakistan Winter Tour" : "International Tour"}
                                        </span>
                                        <h1 className="tp-section-title fs-54 fw-800 text-dark mb-10">
                                            {pkg.title}
                                        </h1>
                                        <p className="fs-18 text-muted mb-0">
                                            {pkg.subtitle}
                                        </p>
                                    </div>
                                    <div className="text-lg-end">
                                        <span className="fs-14 text-muted d-block">Starting from</span>
                                        <span className="fs-36 fw-800 text-success d-block">
                                            {pkg.price}
                                        </span>
                                        <span className="badge bg-success-subtle text-success fs-13 px-3 py-1">
                                            {pkg.days} / All-Inclusive
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Package Content */}
            <div className="tp-package-details-content-area py-60">
                <div className="container">
                    <div className="row g-5">
                        {/* Left: High-Res Flyer Image & Detailed Breakdown */}
                        <div className="col-lg-7">
                            {/* Main Flyer Poster */}
                            <div className="tp-package-flyer-wrap mb-40 p-2 bg-white rounded-4 shadow-sm border text-center">
                                <Image
                                    src={pkg.image}
                                    alt={pkg.title}
                                    width={800}
                                    height={800}
                                    className="img-fluid rounded-4 w-100"
                                    style={{ maxHeight: "750px", objectFit: "contain" }}
                                    priority
                                />
                            </div>

                            {/* Tour Highlights */}
                            <div className="tp-package-info-box p-4 bg-white rounded-4 shadow-sm border mb-40">
                                <h3 className="fs-24 fw-700 text-dark mb-20">Key Destinations Covered</h3>
                                <div className="d-flex flex-wrap gap-2 mb-30">
                                    {pkg.destinations.map((dest, i) => (
                                        <span key={i} className="badge bg-light text-dark fs-14 px-3 py-2 border">
                                            {dest}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="fs-24 fw-700 text-dark mb-20">What&apos;s Included in This Package</h3>
                                <ul className="list-unstyled mb-0">
                                    {pkg.features.map((feature, i) => (
                                        <li key={i} className="d-flex align-items-center gap-3 py-2 border-bottom">
                                            <span className="text-success fs-18">✔</span>
                                            <span className="fs-16 text-secondary">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Need Customized Tour Notice */}
                            <div className="p-4 rounded-4 bg-light border">
                                <h4 className="fs-18 fw-700 mb-2">Have Special Requirements or Private Group?</h4>
                                <p className="text-muted fs-14 mb-3">
                                    We provide customized itineraries for families, universities, and corporate groups. Contact our tour planner directly on WhatsApp for custom dates and private vehicle arrangements.
                                </p>
                                <a
                                    href={`https://wa.me/923253410758?text=Hello%20Amazing%20Safar%2C%20I%20want%20a%20customized%20plan%20for%20${encodeURIComponent(
                                        pkg.title
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tp-btn tp-btn-whatsapp d-inline-flex"
                                >
                                    Chat with Tour Specialist
                                </a>
                            </div>
                        </div>

                        {/* Right: Sticky Booking & Details Box */}
                        <div className="col-lg-5">
                            <div className="tp-package-booking-card p-4 p-xl-5 bg-white rounded-4 shadow border sticky-top" style={{ top: "120px" }}>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <span className="badge bg-danger text-white text-uppercase px-3 py-1">Limited Slots</span>
                                    <span className="fs-14 fw-bold text-muted">{pkg.days}</span>
                                </div>

                                <div className="mb-4">
                                    <span className="text-muted fs-14 d-block">Package Price Per Person:</span>
                                    <h2 className="fs-38 fw-800 text-success mb-1">{pkg.price}</h2>
                                    <span className="fs-13 text-muted">All road tolls, fuel, hotel stays & daily meals included.</span>
                                </div>

                                {/* Booking CTA Buttons */}
                                <div className="d-flex flex-column gap-3 mb-4">
                                    <a
                                        href={pkg.whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="tp-btn tp-btn-whatsapp w-100 justify-content-center py-3 fs-16 fw-bold"
                                    >
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                                        </svg>
                                        <span>Instant WhatsApp Booking</span>
                                    </a>

                                    <a
                                        href="tel:+923008223228"
                                        className="tp-btn tp-btn-border w-100 justify-content-center py-3 fs-15 fw-bold"
                                    >
                                        Call Us: +92 300 8223228
                                    </a>
                                </div>

                                {/* Verified Info Box */}
                                <div className="border-top pt-3">
                                    <div className="d-flex align-items-center gap-2 mb-2 fs-13 text-secondary">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                                        <span>100% Safe & Verified Family Tours</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-2 mb-2 fs-13 text-secondary">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
                                        <span>Quality 3-Star & 4-Star Hotel Accommodations</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-2 mb-2 fs-13 text-secondary">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><path d="M9 17h6"/></svg>
                                        <span>Comfortable Executive Hiace / Coaster / 4x4 Jeeps</span>
                                    </div>
                                    <div className="d-flex align-items-center gap-2 fs-13 text-secondary">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                        <span>Office: Nazimabad Karachi, Pakistan</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Other Available Tour Packages in Dark Glassmorphism */}
            <div className="tp-package-details-more-area py-80 tp-section-bg border-top text-white">
                <div className="container">
                    <div className="row mb-40 align-items-end">
                        <div className="col-lg-8">
                            <span className="tp-section-subtitle text-uppercase mb-10 d-block text-white-50">Explore More Destinations</span>
                            <h3 className="fs-36 fw-800 text-white mb-0">Other Popular Tour Packages</h3>
                        </div>
                        <div className="col-lg-4 text-lg-end">
                            <Link href="/packages" className="tp-btn tp-btn-border-white">
                                View All Packages
                            </Link>
                        </div>
                    </div>

                    <div className="row g-4">
                        {otherPackages.map((item) => (
                            <div key={item.id} className="col-lg-4 col-md-6">
                                <TourPackageCard pkg={item} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </article>
    );
}

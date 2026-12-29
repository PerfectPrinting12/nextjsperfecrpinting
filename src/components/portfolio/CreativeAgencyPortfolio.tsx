import SmartLink from "../common/SmartLink";
import { ButtonArrowIcon } from "@/svg";
import Image from "next/image";
import { tourPackages } from "@/data/packages-data";

const CreativeAgencyPortfolio = () => {
    // Showcase top featured tour packages with their real package flyer images
    const topPackages = tourPackages.slice(0, 4);

    return (
        <div className="tp-portfolio-area pt-145 pb-60" style={{ backgroundColor: "#12141a" }}>
            <div className="container">
                <div className="row gx-50">
                    <div className="col-lg-9">
                        <div className="tp-portfolio-title-wrap mb-65">
                            <h2 className="tp-section-title tp-text-perspective text-white">
                                At Amazing Safar, we don&apos;t just guide tours — we create lifelong memories.
                                <span className="tp-about-btn-transform d-inline-block ml-20">
                                    <SmartLink className="tp-btn tp-btn-white-border tp-ff-inter" href="/packages">
                                        <span>
                                            <span className="text-1">All Packages</span>
                                            <span className="text-2">All Packages</span>
                                        </span>
                                        <i>
                                            <ButtonArrowIcon />
                                            <ButtonArrowIcon />
                                        </i>
                                    </SmartLink>
                                </span>
                            </h2>
                        </div>
                    </div>

                    {/* Render real tour package flyer images dynamically */}
                    {topPackages.map((pkg) => (
                        <div key={pkg.id} className="col-lg-6 mb-70">
                            <div className="tp-portfolio-item anim-zoomin-wrap p-relative rounded-4 overflow-hidden" style={{ background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "16px" }}>
                                <div className="tp-portfolio-thumb mb-20 anim-zoomin not-hide-cursor rounded-3 overflow-hidden">
                                    <SmartLink className="cursor-hide d-block" href={`/packages#${pkg.id}`}>
                                        <Image
                                            style={{ width: "100%", height: "auto", objectFit: "cover" }}
                                            width={830}
                                            height={632}
                                            src={pkg.image}
                                            alt={pkg.title}
                                            className="rounded-3 shadow"
                                        />
                                    </SmartLink>
                                </div>
                                <div className="tp-portfolio-content d-flex flex-wrap gap-2 justify-content-between align-items-center">
                                    <div>
                                        <h3 className="tp-portfolio-title fs-28 fw-700 text-white mb-1">
                                            <SmartLink className="tp-title-text text-white text-decoration-none" href={`/packages#${pkg.id}`}>
                                                {pkg.title}
                                            </SmartLink>
                                        </h3>
                                        <span className="text-white-50 fs-14">{pkg.destinations.slice(0, 3).join(" • ")}</span>
                                    </div>
                                    <div className="text-end">
                                        <span className="d-block fs-22 fw-800" style={{ color: "#fbbf24" }}>{pkg.price}</span>
                                        <span className="text-white-50 fs-12">Per Person</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CreativeAgencyPortfolio;

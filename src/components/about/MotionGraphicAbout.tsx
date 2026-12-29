"use client";

import { ArrowBottomIcon, ArrowIconFive } from "@/svg/ArrowIcons";
import SmartLink from "../common/SmartLink";
import Link from "next/link";

const services = [
    "Offset Printing",
    "Rigid Gift Boxes",
    "Laminated Bags",
    "Kraft Paper Bags",
    "Visiting Cards",
    "Spot UV & Foil",
    "Die-Cut Stickers",
    "Woven Labels",
    "Food Butterpaper",
    "Corporate Stationery",
    "Wedding Cards",
    "Hangtags & Flyers",
];

const AboutServiceItem = ({ title }: { title: string }) => (
    <li>
        <Link href="/products">
            <span className="explore-text" data-text={title}>
                {title}
            </span>
        </Link>
    </li>
);

const AboutServiceList = () => (
    <ul>
        {services.map((service, index) => (
            <AboutServiceItem key={index} title={service} />
        ))}
    </ul>
);

const MotionGraphicAbout = () => {
    return (
        <div id="about" className="mg-about-area pt-140 pb-120">
            <div className="container">
                <div className="row justify-content-center align-items-center">
                    {/* 1. Giant Title - Single Line + Rounded Container */}
                    <div className="col-12">
                        <div
                            className="mg-about-title-wrap jump-anim text-center mt-30 pt-40 pb-40 mb-50 px-3"
                            style={{ borderRadius: "28px", background: "#fff8f9", border: "1px solid rgba(255, 78, 141, 0.14)" }}
                        >
                            <h2
                                className="mg-about-bigtitle tp-ff-sequel-bold-head text-uppercase text-center mb-0"
                                style={{
                                    fontSize: "clamp(26px, 5.4vw, 88px)",
                                    lineHeight: 1.08,
                                    whiteSpace: "nowrap",
                                }}
                            >
                                About Perfect Printing
                            </h2>
                        </div>
                    </div>

                    {/* 2. Main About Us Content */}
                    <div className="col-xl-9 col-lg-10 col-md-11 d-flex flex-column align-items-center justify-content-center text-center">
                        <div className="mg-about-subtitle mb-25 text-center">
                            <span className="ca-team-subtitle text-uppercase d-inline-block">
                                <span>[ </span>About us<span> ]</span>
                            </span>
                        </div>

                        <h2 className="mg-about-title tp-ff-inter mb-40 text-center mx-auto" style={{ maxWidth: "880px" }}>
                            Perfect Printing is a commercial offset &amp; packaging plant in Karachi. We craft{" "}
                            <span className="text-danger">precision</span> print &amp;{" "}
                            <span className="text-danger">luxury</span> packaging for brands.
                        </h2>

                        <div className="d-flex justify-content-center align-items-center w-100 mb-50">
                            <div
                                className="ca-hero-service mg-about-service text-center"
                                style={{ display: "inline-block", maxWidth: "560px", width: "100%" }}
                            >
                                <AboutServiceList />
                            </div>
                        </div>

                        <div className="mg-about-btn pp-about-btn d-flex flex-wrap justify-content-center align-items-center gap-3">
                            <div>
                                <a
                                    href="https://wa.me/923072920710?text=Hi%20Perfect%20Printing%20Solution%2C%20I%20would%20like%20to%20inquire%20about%20printing."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tp-btn pp-btn-download tp-btn-red"
                                >
                                    <span>
                                        <span className="text-1">Call Now</span>
                                        <span className="text-2">Call Now</span>
                                    </span>
                                    <ArrowBottomIcon />
                                </a>
                            </div>

                            <div className="tp-btn-group tp-btn-group-transparent-2 d-inline-flex align-items-center">
                                <SmartLink className="tp-btn-circle" href="/products">
                                    <ArrowIconFive />
                                </SmartLink>

                                <SmartLink className="tp-btn z-index-1" href="/products">
                                    Discover now
                                </SmartLink>

                                <SmartLink className="tp-btn-circle" href="/products">
                                    <ArrowIconFive />
                                </SmartLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MotionGraphicAbout;

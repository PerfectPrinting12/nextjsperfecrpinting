import { ArrowBottomIcon, ArrowIconFive } from "@/svg/ArrowIcons";
import SmartLink from "../common/SmartLink";
import Image from "next/image";

const PersonalPortfolioAbout = () => {
    return (
        <div className="pp-about-area tp-section-bg pps-dark-pp-about pt-135 pb-145" style={{ backgroundColor: "#09090b", color: "#ffffff" }}>
            <style>{`
                .pps-dark-pp-about .pp-about-title {
                    color: #ffffff !important;
                }
                .pps-dark-pp-about .pp-about-title a {
                    background: linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%) !important;
                    -webkit-background-clip: text !important;
                    -webkit-text-fill-color: transparent !important;
                    background-clip: text !important;
                    color: transparent !important;
                    border-bottom: 2px solid rgba(255, 78, 141, 0.55);
                    text-decoration: none !important;
                }
                .pps-dark-pp-about .pp-about-dec {
                    color: #cbd5e1 !important;
                }
                .pps-dark-pp-about .pp-btn-download {
                    background: linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%) !important;
                    color: #ffffff !important;
                    border: none !important;
                }
                .pps-dark-pp-about .tp-btn-group .tp-btn,
                .pps-dark-pp-about .tp-btn-group .tp-btn-circle {
                    background: transparent !important;
                    color: #ffffff !important;
                    border: 1px solid rgba(255, 255, 255, 0.45) !important;
                }
                .pps-dark-pp-about .tp-btn-group .tp-btn-circle svg {
                    color: #ffffff !important;
                }
                .pps-dark-pp-about .pp-about-awards img {
                    filter: invert(1) brightness(1.1);
                }
            `}</style>
            <div className="container">
                <div className="row">
                    <div className="col-xxl-3 col-xl-3">
                        <div className="mp-hero-awards pp-about-awards mb-30 p-relative d-inline-block tp_fade_anim" data-delay=".3" data-fade-from="bottom" data-ease="bounce">
                            <Image width={136} height={136} className="rotate-infinite" src="/assets/img/about/pp/text.png" alt="Perfect Printing Badge" />
                            <Image width={52} height={52} className="mp-hero-w-logo" src="/assets/img/about/pp/star.png" alt="star image" />
                        </div>
                    </div>
                    <div className="col-xxl-7 col-xl-9">
                        <div className="pp-about-content">
                            <h2 className="pp-about-title mb-35 tp_fade_anim" data-delay=".3">
                                We&apos;re Perfect Printing &mdash; Karachi&apos;s premier commercial offset &amp; packaging plant. Since 2007, we&apos;ve crafted luxury retail brands with custom{" "}
                                <SmartLink href="/category/boxes-bags">Boxes &amp; Bags</SmartLink>,{" "}
                                <SmartLink href="/category/business-stationery">Stationery</SmartLink> &amp; Branded Merchandise
                            </h2>
                            <div className="pp-about-dec-wrap ml-115">
                                <div className="tp_fade_anim" data-delay=".5">
                                    <p className="pp-about-dec mb-50">
                                        Operating from New Chali, Karachi with German Heidelberg 5-color offset presses, we deliver wholesale custom rigid boxes, laminated paper bags, visiting cards, waterproof vinyl stickers, and food-grade butterpaper. Every order includes complimentary 3D digital mockups and fast nationwide dispatch across Pakistan.
                                    </p>
                                </div>
                                <div className="pp-about-btn d-flex flex-wrap gap-3">
                                    <div className="tp_fade_anim" data-delay=".4" data-fade-from="bottom" data-ease="bounce">
                                        <SmartLink href="/bulk-order" className="tp-btn pp-btn-download">
                                            <span>
                                                <span className="text-1">Get Bulk Quote</span>
                                                <span className="text-2">Get Bulk Quote</span>
                                            </span>
                                            <ArrowBottomIcon />
                                        </SmartLink>
                                    </div>
                                    <div className="tp-btn-group tp-btn-group-transparent tp_fade_anim" data-delay=".5" data-fade-from="bottom" data-ease="bounce">
                                        <SmartLink className="tp-btn-circle" href="/about">
                                            <ArrowIconFive />
                                        </SmartLink>
                                        <SmartLink className="tp-btn z-index-1" href="/about">Discover More</SmartLink>
                                        <SmartLink className="tp-btn-circle" href="/about">
                                            <ArrowIconFive />
                                        </SmartLink>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PersonalPortfolioAbout;

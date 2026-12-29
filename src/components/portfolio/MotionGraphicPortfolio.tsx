import MotionGraphicPortItem from "./subComponents/MotionGraphicPortItem";
import { ArrowIconFive } from "@/svg/ArrowIcons";
import { portfolioDT } from "@/types/portfolio-dt";
import SmartLink from "../common/SmartLink";

const featuredCategories: portfolioDT[] = [
    {
        id: 1,
        title: "Custom Boxes & Bags",
        image: "/assets/images/products/white-card-bags-laminated-1.webp",
        tags: ["Laminated Bags", "Kraft Bags", "Rigid Boxes"],
    },
    {
        id: 2,
        title: "Corporate Stationery",
        image: "/assets/images/products/premium-visiting-cards-1.webp",
        tags: ["Visiting Cards", "Envelopes", "Compliment Slips"],
    },
    {
        id: 3,
        title: "Stickers, Labels & Wraps",
        image: "/assets/images/products/butterpaper-1.webp",
        tags: ["Vinyl Stickers", "Woven Labels", "Butterpaper"],
    },
];

const MotionGraphicPortfolio = () => {
    return (
        <div id="featured" className="mg-portfolio-area pt-145 pb-65">
            <div className="container-fluid container-1886">
                <div className="row">
                    {/* Left Content */}
                    <div className="col-lg-5">
                        <div className="mg-portfolio-title-wrap mg-portfolio-pin mb-30">
                            <h2 className="ca-section-title fs-100 lh-1 mb-30 reveal-text">
                                All Packaging
                            </h2>

                            <div className="tp_fade_anim" data-delay=".3">
                                <p className="mg-portfolio-dec mb-50">
                                    From custom boxes to premium bags — everything your brand needs.
                                    <br />
                                    Custom Design, Sizes &amp; Styles, Offset Printing with vibrant colors,
                                    <br />
                                    and Fast Shipping within 2-5 business days nationwide.
                                </p>
                            </div>

                            <div
                                className="tp-btn-group tp_fade_anim"
                                data-delay=".4"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <SmartLink className="tp-btn-circle" href="/contact">
                                    <ArrowIconFive />
                                </SmartLink>

                                <SmartLink className="tp-btn z-index-1 text-white" href="/contact">
                                    <span style={{ color: "#ffffff" }}>Get Bulk Quote</span>
                                </SmartLink>

                                <SmartLink className="tp-btn-circle" href="/contact">
                                    <ArrowIconFive />
                                </SmartLink>
                            </div>
                        </div>
                    </div>

                    {/* Right Portfolio Items */}
                    <div className="col-lg-7">
                        <div className="mg-portfolio-item-wrap ml-130 mb-40">
                            {featuredCategories.map((item) => (
                                <MotionGraphicPortItem key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MotionGraphicPortfolio;

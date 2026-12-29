import SmartLink from "../common/SmartLink";
import Image from "next/image";

interface BreadcrumbProps {
    title?: string;
    highlight?: string;
    description?: string;
    breadcrumbLabel?: string;
}

const PortfolioColFourBreadcrumb = ({
    title = "Custom Printing &",
    highlight = "Packaging",
    description = "Direct factory commercial offset printing, custom paper bags, stationery, stickers, and corporate merchandise manufactured in Karachi for brands across Pakistan.",
    breadcrumbLabel = "All Products",
}: BreadcrumbProps) => {
    return (
        <div className="tp-breadcrumb-area about-us-spacing p-relative z-index-1 pb-50">
            <div className="tp-breadcrumb-bg">
                <Image style={{ width: "100%", height: "auto" }} width={1905} height={539} src="/assets/img/breadcrumb/background.png" alt="Perfect Printing Solution catalogue background" />
            </div>
            <div className="container">
                <div className="tp-breadcrumb-border">
                    <div className="row">
                        <div className="col-lg-4">
                            <div className="tp-breadcrumb-list tp_fade_anim" data-delay=".3">
                                <ul>
                                    <li><SmartLink href="/">Home</SmartLink></li>
                                    <li>{breadcrumbLabel}</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="tp-breadcrumb-main p-relative mb-30">
                                <h1
                                    className="tp-breadcrumb-title tp-ff-sequel-bold-head mb-20 tp_fade_anim"
                                    data-delay=".4"
                                    style={{ fontSize: "clamp(34px, 4.8vw, 72px)", lineHeight: 1.08, wordBreak: "break-word" }}
                                >
                                    {title}{" "}
                                    <span
                                        style={{
                                            background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                            WebkitBackgroundClip: "text",
                                            WebkitTextFillColor: "transparent",
                                            display: "inline-block",
                                        }}
                                    >
                                        {highlight}
                                    </span>
                                </h1>
                                <div className="tp_fade_anim" data-delay=".5">
                                    <p className="tp-breadcrumb-dec" style={{ maxWidth: "620px" }}>{description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioColFourBreadcrumb;
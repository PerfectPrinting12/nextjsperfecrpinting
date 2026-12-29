import { ArrowIconSix } from "@/svg/ArrowIcons";
import Link from "next/link";

const AboutMeArea = () => {
    return (
        <div className="about-me-area about-me-spacing" style={{ paddingTop: "190px" }}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-2">
                        <div className="tp-about-subtitle-wrap mb-30">
                            <span className="tp-about-subtitle tp_fade_anim" data-delay=".3">
                                <ArrowIconSix />{" "}
                                Our Story
                            </span>
                        </div>
                    </div>
                    <div className="col-xxl-7 col-xl-8 col-lg-10">
                        <div className="pp-about-content">
                            <h1 className="pp-about-title mb-30 tp_fade_anim" data-delay=".4">
                                Crafting Impressions, Building Brands: Your Premier Partner in High-End Printing &amp; Packaging.
                            </h1>
                            <div className="pp-about-dec-wrap">
                                <div className="tp_fade_anim" data-delay=".5">
                                    <p className="pp-about-dec mb-40">
                                        <strong>Passion for Perfection:</strong> At Perfect Printing Solution, we believe that every brand has a story, and the best way to tell it is through exceptional quality. What started as a commitment to provide &ldquo;Perfect&rdquo; results has evolved into a full-scale digital and offset printing powerhouse.
                                    </p>
                                    <p className="pp-about-dec mb-50">
                                        With years of expertise in the Pakistani market, we have mastered the art of printing. Whether it&apos;s a simple business card or a complex packaging project, our dedicated team delivers excellence in every pixel and every fiber.
                                    </p>
                                </div>
                                <div className="pp-about-btn d-flex flex-wrap gap-3">
                                    <Link href="/products" className="tp-btn">
                                        <span>
                                            <span className="text-1">View All Products</span>
                                            <span className="text-2">View All Products</span>
                                        </span>
                                    </Link>
                                    <a
                                        href="https://api.whatsapp.com/send/?phone=923072920710&text&type=phone_number&app_absent=0"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="tp-btn tp-btn-whatsapp"
                                    >
                                        WhatsApp: +92 307 2920710
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMeArea;

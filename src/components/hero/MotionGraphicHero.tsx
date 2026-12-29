"use client";
import { text_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import SmartLink from "../common/SmartLink";
import Image from "next/image";
import Link from "next/link";

const slides = ["Boxes & Bags", "Offset Print", "Packaging", "Stickers", "Stationery", "Foil Print", "Hangtags", "Merchandise"];
const tags = ["Luxury Rigid Boxes", "Paper Bags", "Visiting Cards", "Vinyl Stickers", "Butterpaper", "Woven Labels", "Roll-Up Standees", "Wedding Cards"];

const HeroSlide = ({ title }: { title: string }) => (
    <div className="tp-title-anim pr-20">
        <h2 className="tp-title-anim-inner mg-hero-slider-title tp-ff-sequel-bold-head text-white text-uppercase">
            <SmartLink href="/products" className="tp-title-text">
                {title}
            </SmartLink>
            {title === "Boxes & Bags" && <span className="mg-hero-slider-symbol">★</span>}
        </h2>
    </div>
);

const HeroTagList = () => (
    <ul>
        {tags.map((tag, idx) => (
            <li key={idx}>
                <Link href="/products">{tag}</Link>
            </li>
        ))}
    </ul>
);

const MotionGraphicHero = () => {
    return (
        <div className="mg-hero-area mg-hero-spacing">
            <div className="container-fluid container-1886">
                <div className="mg-hero-spacing-inner p-relative z-index-1">
                    {/* Hero Background */}
                    <div className="mg-hero-bg">
                        <Image
                            width={1856}
                            height={802}
                            src="https://res.cloudinary.com/o5nfnkof/image/upload/f_auto,q_auto/v1797115273/perfectprinting/hero-printing-banner"
                            alt="Perfect Printing Solution Packaging & Offset Printing"
                            priority
                            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.72) contrast(1.04)" }}
                        />
                    </div>

                    <div className="row p-relative z-index-1">
                        {/* Hero Description */}
                        <div className="col-lg-6">
                            <div className="mg-hero-dec ml-70 mb-35">
                                <p className="text-white">
                                    Perfect Printing Solution is Karachi&apos;s
                                    <br />
                                    premier commercial offset &amp; packaging plant
                                    <br />
                                    crafting luxury boxes, bags &amp; corporate print
                                    <br />
                                    for 500+ brands across Pakistan.
                                </p>
                            </div>
                        </div>

                        {/* Awards */}
                        <div className="col-12">
                            <div className="text-lg-end">
                                <div className="mp-hero-awards mg-hero-awards pp-about-awards mb-40 p-relative d-inline-block mr-70">
                                    <Image
                                        width={136}
                                        height={136}
                                        className="rotate-infinite"
                                        src="/assets/img/hero/mg/text.png"
                                        alt="Perfect Printing Badge"
                                    />
                                    <Image
                                        width={52}
                                        height={52}
                                        className="mp-hero-w-logo"
                                        src="/assets/img/hero/mg/shap.png"
                                        alt="logo"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Hero Slider */}
                        <div className="col-12">
                            <div className="mg-hero-text-slider-wrap p-relative mb-45">
                                <div className="mg-hero-text-slider tp-slider-transtion">
                                    <Swiper
                                        modules={[Autoplay, FreeMode]}
                                        {...text_slider_params}
                                    >
                                        {slides.map((title, idx) => (
                                            <SwiperSlide key={idx}>
                                                <HeroSlide title={title} />
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>

                                <div className="mg-hero-tag-wrap ml-70 mr-70">
                                    <div className="row align-items-end">
                                        <div className="col-xl-7 col-lg-8">
                                            <div className="mg-hero-tag cs-portfolio-tag">
                                                <HeroTagList />
                                            </div>
                                        </div>
                                        <div className="col-xl-5 col-lg-4">
                                            <div className="mg-hero-social tp-hero-social d-flex justify-content-lg-end mb-25">
                                                <Link href="https://api.whatsapp.com/send?phone=923072920710" target="_blank">WhatsApp</Link>
                                                <Link href="/products">Products</Link>
                                                <Link href="/contact">Get Quote</Link>
                                            </div>
                                        </div>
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

export default MotionGraphicHero;

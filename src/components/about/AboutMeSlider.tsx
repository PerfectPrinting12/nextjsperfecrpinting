"use client";
import { about_me_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import Image from "next/image";

const sliderImages = [
    "/assets/images/products/white-card-bags-laminated-1.webp",
    "/assets/images/products/blackcard-bag-laminated-2.webp",
    "/assets/images/products/brown-kraft-paper-bags-2.webp",
    "/assets/images/products/premium-visiting-cards-2.webp",
    "/assets/images/products/butterpaper-2.webp",
    "/assets/images/products/vinyl-stickers-2.webp",
    "https://res.cloudinary.com/o5nfnkof/image/upload/f_auto,q_auto/v1797115301/perfectprinting/woven-labels-2",
    "/assets/images/products/wedding-invitation-cards-2.webp",
    "/assets/images/products/corporate-notebooks-2.webp",
    "/assets/images/products/custom-envelopes-2.webp",
    "/assets/images/products/courier-Bags-Flyers-2.webp",
    "/assets/images/products/zipper-bags-2.webp",
];

const AboutMeSlider = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        Promise.resolve().then(() => setMounted(true));
    }, []);

    return (
        <div className="about-me-slider-area p-relative">
            {/* Awards */}
            <div className="about-me-slider-awards">
                <div className="mp-hero-awards mg-hero-awards pp-about-awards p-relative d-inline-block">
                    <Image
                        width={136}
                        height={136}
                        className="rotate-infinite"
                        src="/assets/img/hero/mg/text.png"
                        alt="award"
                    />
                    <Image
                        width={52}
                        height={52}
                        className="mp-hero-w-logo"
                        src="/assets/img/hero/mg/shap.png"
                        alt="shape"
                    />
                </div>
            </div>

            {/* Slider */}
            <div className="about-me-slider-active">
                {mounted && (
                    <Swiper
                        modules={[Autoplay, FreeMode]}
                        {...about_me_slider_params}
                        loop={true}
                        autoplay={{ delay: 2500, disableOnInteraction: false }}
                    >
                        {sliderImages.map((src, index) => (
                            <SwiperSlide key={index}>
                                <div className="about-me-slider-thumb">
                                    <Image
                                        width={1136}
                                        height={680}
                                        src={src}
                                        alt={`Amazing Safar Tour View ${index + 1}`}
                                        style={{ width: "100%", height: "auto", objectFit: "cover", borderRadius: "18px" }}
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </div>
    );
};

export default AboutMeSlider;

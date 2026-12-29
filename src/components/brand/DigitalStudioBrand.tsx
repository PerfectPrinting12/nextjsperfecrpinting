"use client";
import { brand_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import Link from "next/link";

const brandLogos = [
    { img: "/assets/images/clients/hbl-logo.webp", alt: "HBL" },
    { img: "/assets/images/clients/meezan-bank-logo.webp", alt: "Meezan Bank" },
    { img: "/assets/images/clients/tcs.webp", alt: "TCS" },
    { img: "/assets/images/clients/dawlance-logo.webp", alt: "Dawlance" },
    { img: "/assets/images/clients/engro-logo.webp", alt: "Engro" },
    { img: "/assets/images/clients/bykea-logo.webp", alt: "Bykea" },
    { img: "/assets/images/clients/jazz-logo.webp", alt: "Jazz" },
    { img: "/assets/images/clients/zong.webp", alt: "Zong" },
    { img: "/assets/images/clients/easypaisa-logo.webp", alt: "Easypaisa" },
    { img: "/assets/images/clients/foodpanda-logo.webp", alt: "Foodpanda" },
    { img: "/assets/images/clients/haier-logo.webp", alt: "Haier" },
    { img: "/assets/images/clients/gree-logo.webp", alt: "Gree" },
    { img: "/assets/images/clients/pso-logo.webp", alt: "PSO" },
    { img: "/assets/images/clients/ptcl-logo.webp", alt: "PTCL" },
    { img: "/assets/images/clients/ubl.webp", alt: "UBL" },
    { img: "/assets/images/clients/askari-bank-logo.webp", alt: "Askari Bank" },
    { img: "/assets/images/clients/lucky-cement.webp", alt: "Lucky Cement" },
    { img: "/assets/images/clients/national-foods.webp", alt: "National Foods" },
    { img: "/assets/images/clients/shan.webp", alt: "Shan Foods" },
    { img: "/assets/images/clients/qarshi.webp", alt: "Qarshi" },
    { img: "/assets/images/clients/sana-safinaz.webp", alt: "Sana Safinaz" },
    { img: "/assets/images/clients/maria-b.webp", alt: "Maria B" },
    { img: "/assets/images/clients/asim-jofa-logo.webp", alt: "Asim Jofa" },
    { img: "/assets/images/clients/stylo.webp", alt: "Stylo" },
    { img: "/assets/images/clients/baskin-robbins-logo.webp", alt: "Baskin Robbins" },
    { img: "/assets/images/clients/air-blue-logo.webp", alt: "AirBlue" },
    { img: "/assets/images/clients/fly-jinnah-logo.webp", alt: "Fly Jinnah" },
    { img: "/assets/images/clients/efu-logo.webp", alt: "EFU Life" },
    { img: "/assets/images/clients/jubilee.webp", alt: "Jubilee" },
    { img: "/assets/images/clients/ibex-logo.webp", alt: "ibex" },
    { img: "/assets/images/clients/alkhidmat-logo.webp", alt: "Alkhidmat" },
    { img: "/assets/images/clients/jdc.webp", alt: "JDC" },
    { img: "/assets/images/clients/bahria-logo.webp", alt: "Bahria" },
    { img: "/assets/images/clients/beaconhouse-logo.webp", alt: "Beaconhouse" },
    { img: "/assets/images/clients/dar-e-arqam-logo.webp", alt: "Dar-e-Arqam" },
    { img: "/assets/images/clients/fast-university-logo.webp", alt: "FAST University" },
    { img: "/assets/images/clients/habib-university-logo.webp", alt: "Habib University" },
    { img: "/assets/images/clients/hamdard-university-logo.webp", alt: "Hamdard University" },
    { img: "/assets/images/clients/duhs-logo.webp", alt: "DUHS" },
    { img: "/assets/images/clients/ssuet.webp", alt: "SSUET" },
    { img: "/assets/images/clients/preston.webp", alt: "Preston University" },
    { img: "/assets/images/clients/larkana.webp", alt: "Larkana" },
];

const repeatedLogos = [...brandLogos, ...brandLogos];

const DigitalStudioBrand = () => {
    return (
        <div className="ca-brand-area py-5">
            <div className="container mb-30">
                <div className="text-center">
                    <span
                        className="tp-section-subtitle text-uppercase d-inline-block mb-10"
                        style={{ color: "#64748b", letterSpacing: "1.5px", fontSize: "13px", fontWeight: 600 }}
                    >
                        Brands Across Pakistan
                    </span>
                    <h2 className="tp-section-title tp-ff-inter fw-600 mb-0" style={{ fontSize: "32px" }}>
                        Our Trusted Clients
                    </h2>
                </div>
            </div>
            <div className="ca-brand-slider-active tp-slider-transtion">
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    {...brand_slider_params}
                    speed={6500}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        1200: { spaceBetween: 90 },
                        992: { spaceBetween: 70 },
                        768: { spaceBetween: 50 },
                        0: { spaceBetween: 40 },
                    }}
                >
                    {repeatedLogos.map((brand, index) => (
                        <SwiperSlide key={index}>
                            <Link href="/about" className="ca-brand-logo d-flex align-items-center justify-content-center py-2">
                                <Image
                                    src={brand.img}
                                    width={200}
                                    height={80}
                                    alt={brand.alt}
                                    style={{ height: "80px", width: "auto", maxWidth: "200px", objectFit: "contain" }}
                                />
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default DigitalStudioBrand;

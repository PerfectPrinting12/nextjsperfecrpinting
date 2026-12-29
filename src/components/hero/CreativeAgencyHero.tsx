"use client";
import { causes_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { ButtonArrowIcon } from "@/svg/ArrowIcons";
import { Swiper, SwiperSlide } from "swiper/react";
import { HeroStarIcon } from "@/svg/StarIcons";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const heroGalleryItems = [
    { id: 0, img: "/assets/img/about/shangrila-resort.webp", alt: "Shangrila Resort Skardu" },
    { id: 1, img: "/assets/img/about/passu-cones.webp", alt: "Passu Cones Hunza" },
    { id: 2, img: "/assets/img/about/attabad-lake-boat.webp", alt: "Attabad Lake" },
    { id: 3, img: "/assets/img/about/saif-ul-malook.webp", alt: "Lake Saif-ul-Malook" },
    { id: 4, img: "/assets/img/about/neelum-valley.webp", alt: "Neelum Valley Kashmir" },
    { id: 5, img: "/assets/img/about/mahodand-lake.webp", alt: "Mahodand Lake Swat" },
    { id: 6, img: "/assets/img/about/chairlift-snowy-mountain.webp", alt: "Malam Jabba Ski Resort" },
    { id: 7, img: "/assets/img/about/cold-desert-skardu.webp", alt: "Katpana Cold Desert Skardu" },
    { id: 8, img: "/assets/img/about/alpine-meadows.webp", alt: "Deosai Alpine Meadows" },
];

const CreativeAgencyHero = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <div className="tp-hero-area tp-title-middle-wrap tp-hero-spacing p-relative">
            <div className="tp-hero-scale-background">
                {heroGalleryItems.map((item) => (
                    <div key={item.id} className="background-img"
                        style={{
                            opacity: activeIndex === item.id ? 1 : 0,
                        }}
                    >
                        <Image
                            src={item.img}
                            alt={item.alt}
                            fill
                            style={{ objectFit: "cover" }}
                            priority={item.id === 0}
                        />
                    </div>
                ))}
            </div>
            <div className="container h-100">
                <div className="tp-hero-content-wrap tp-hero-scale-content">
                    <div className="row">
                        <div className="col-12">
                            <div className="tp-hero-title-wrap text-center mb-40 tp_fade_anim" data-delay=".4">
                                <h2 className="tp-hero-title tp-title-middle-animetion tp-ff-sequel-bold-head">Amazing Safar</h2>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-5">
                            <div className="tp-hero-dec-wrap mb-30 tp_fade_anim" data-delay=".5">
                                <p className="tp-hero-dec">
                                    <span className="tp-hero-shape">
                                        <HeroStarIcon />
                                    </span>
                                    Explore the magical valleys<br />
                                    of Pakistan with trusted travel<br />
                                    experts and passionate guides.</p>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-7">
                            <div className="tp-hero-btn mb-30 d-flex flex-wrap gap-2 justify-content-md-center">
                                <div className="tp_fade_anim" data-delay=".6" data-fade-from="bottom" data-ease="bounce">
                                    <Link className="tp-btn" href="/packages">
                                        <span>
                                            <span className="text-1">Explore Packages</span>
                                            <span className="text-2">Explore Packages</span>
                                        </span>
                                        <i>
                                            <ButtonArrowIcon />
                                            <ButtonArrowIcon />
                                        </i>
                                    </Link>
                                </div>
                                <div className="tp_fade_anim" data-delay=".7" data-fade-from="bottom" data-ease="bounce">
                                    <Link className="tp-btn tp-btn-grey" href="/contact">
                                        <span>
                                            <span className="text-1">Contact Us</span>
                                            <span className="text-2">Contact Us</span>
                                        </span>
                                        <i>
                                            <ButtonArrowIcon />
                                            <ButtonArrowIcon />
                                        </i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 text-end">
                            <div className="tp-hero-social ml-100 mb-30 tp_fade_anim" data-delay=".8" data-fade-from="bottom" data-ease="bounce">
                                <Link href="https://www.facebook.com/Amazingsafar.tour" target="_blank">Facebook</Link>
                                <Link href="https://wa.me/923253410758" target="_blank">WhatsApp</Link>
                                <Link href="tel:+923008223228">Call Us</Link>
                                <Link href="/packages">Tours</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container d-none d-xl-block">
                <div className="row">
                    <div className="col-12 p-relative">
                        <div className="tp-hero-scale-gallery">
                            {heroGalleryItems.map((item) => (
                                <Link
                                    key={item.id}
                                    data-index={item.id}
                                    href="/packages"
                                    className={`thumbs ${activeIndex === item.id ? "hovered" : ""}`}
                                    onMouseEnter={() => setActiveIndex(item.id)}
                                    onMouseLeave={() => setActiveIndex(null)}
                                >
                                    <Image width={177} height={150} src={item.img} alt={item.alt} style={{ objectFit: "cover", borderRadius: "10px" }} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Media swiper slide */}
            <div className="tp-hero-slider-active pt-50 d-xl-none tp-slider-transtion">
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    {...causes_slider_params}
                >
                    {[...heroGalleryItems, ...heroGalleryItems].map((item, index) => (
                        <SwiperSlide key={`${item.id}-${index}`}>
                            <div className="background-img">
                                <Link href="/packages">
                                    <Image
                                        width={170}
                                        height={170}
                                        src={item.img}
                                        alt={item.alt}
                                        style={{ objectFit: "cover", borderRadius: "10px" }}
                                    />
                                </Link>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default CreativeAgencyHero;

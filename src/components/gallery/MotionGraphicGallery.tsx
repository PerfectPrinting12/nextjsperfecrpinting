"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { galleryColumns } from "@/data/gallery-columns-data";
import Image from "next/image";
import Link from "next/link";

const MotionGraphicGallery = () => {
    const galleryRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            if (typeof window === "undefined") return;
            if (window.innerWidth < 992) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

            gsap.registerPlugin(ScrollTrigger);
            const cols = galleryRef.current?.querySelectorAll<HTMLElement>(".tp-gallery-item-wrapper");
            if (!cols || cols.length === 0) return;

            cols.forEach((col, idx) => {
                const yOffset = idx === 1 ? -140 : 70;
                gsap.fromTo(
                    col,
                    { y: -yOffset * 0.5 },
                    {
                        y: yOffset * 0.5,
                        ease: "none",
                        scrollTrigger: {
                            trigger: galleryRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    }
                );
            });
        },
        { scope: galleryRef }
    );

    return (
        <div
            ref={galleryRef}
            id="gallery"
            className="mg-gallery-area fix d-none d-lg-block"
            style={{ paddingTop: "30px", paddingBottom: "80px" }}
        >
            <div className="container-fluid container-1886">
                <div className="tp-gallery-wrapper">
                    <div className="row gx-30">
                        {galleryColumns.map((column, colIndex) => (
                            <div key={colIndex} className="col-lg-4 col-md-4 col-sm-4 col-4">
                                <div className="tp-gallery-item-wrapper" data-speed={column.speed}>
                                    {column.images.map((img, index) => (
                                        <div key={index} className="tp-gallery-item mb-30">
                                            <Link href="/products">
                                                <Image style={{ width: "100%", height: "380px", objectFit: "cover", borderRadius: "10px" }} width={599} height={617} className="w-100" src={img} alt="Perfect Printing Product" />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MotionGraphicGallery;

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function SiteLogoLoader() {
    const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("visible");

    useEffect(() => {
        const fadeTimer = setTimeout(() => setPhase("fading"), 420);
        const hideTimer = setTimeout(() => setPhase("hidden"), 650);
        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(hideTimer);
        };
    }, []);

    if (phase === "hidden") return null;

    return (
        <div
            aria-hidden="true"
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 999999,
                backgroundColor: "#ffffff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "16px",
                opacity: phase === "fading" ? 0 : 1,
                pointerEvents: phase === "fading" ? "none" : "auto",
                transition: "opacity 0.22s ease-out",
            }}
        >
            <Image
                src="/assets/images/logo/logo.webp"
                alt="Perfect Printing Solution"
                width={180}
                height={54}
                priority
                style={{ width: "auto", height: "54px", objectFit: "contain" }}
            />
            <div
                style={{
                    width: "140px",
                    height: "3px",
                    borderRadius: "99px",
                    backgroundColor: "#e2e8f0",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                        animation: "ppsLoaderBar 0.42s ease-out forwards",
                        transformOrigin: "left center",
                    }}
                />
            </div>
            <style>{`
                @keyframes ppsLoaderBar {
                    from { transform: scaleX(0.15); }
                    to { transform: scaleX(1); }
                }
            `}</style>
        </div>
    );
}

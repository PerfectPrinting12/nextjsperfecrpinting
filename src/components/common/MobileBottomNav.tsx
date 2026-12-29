"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    {
        label: "Home",
        href: "/",
        icon: "fa-solid fa-house",
    },
    {
        label: "Products",
        href: "/products",
        icon: "fa-solid fa-box-open",
    },
    {
        label: "Bulk Order",
        href: "/bulk-order",
        icon: "fa-solid fa-layer-group",
    },
    {
        label: "Clients",
        href: "/clients",
        icon: "fa-solid fa-award",
    },
    {
        label: "WhatsApp",
        href: "https://api.whatsapp.com/send?phone=923072920710&text=Hi%20Perfect%20Printing%20Solution,%20I%20want%20to%20inquire%20about%20printing.",
        icon: "fa-brands fa-whatsapp",
        external: true,
    },
];

export default function MobileBottomNav() {
    const pathname = usePathname();

    return (
        <>
            <style>{`
                .pps-mobile-bottom-nav {
                    display: none !important;
                }
                @media (max-width: 991px) {
                    .pps-mobile-bottom-nav {
                        position: fixed;
                        bottom: 10px;
                        left: 10px;
                        right: 10px;
                        min-height: 64px;
                        background: rgba(255, 255, 255, 0.96);
                        backdrop-filter: blur(14px);
                        border: 1px solid #e5e7eb;
                        border-radius: 22px;
                        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.14);
                        z-index: 99990;
                        display: grid !important;
                        grid-template-columns: repeat(5, minmax(0, 1fr)) !important;
                        align-items: stretch !important;
                        padding: 6px 6px;
                    }
                }
                .pps-mobile-bottom-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                    text-decoration: none;
                    color: #64748b;
                    font-size: 10.5px;
                    font-weight: 600;
                    padding: 4px 2px;
                    margin: 0;
                    border-radius: 10px;
                    transition: color 0.2s ease;
                    min-width: 0;
                    height: 100%;
                    white-space: nowrap;
                }
                .pps-mobile-bottom-item span {
                    display: block;
                    font-size: 10.5px;
                    line-height: 12px;
                    height: 12px;
                    white-space: nowrap;
                }
                .pps-mobile-bottom-item i {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 22px;
                    height: 20px;
                    line-height: 20px;
                    font-size: 17px;
                    flex-shrink: 0;
                }
                .pps-mobile-bottom-item.active {
                    color: #FF4E8D;
                }
                .pps-mobile-bottom-item.wa-btn {
                    color: #16a34a;
                }
                @media (max-width: 991px) {
                    body {
                        padding-bottom: 84px;
                    }
                    .tp-whatsapp-widget {
                        bottom: 86px !important;
                        right: 12px !important;
                    }
                    .tp-whatsapp-tooltip {
                        display: none !important;
                    }
                    .back-to-top-wrapper {
                        bottom: 86px !important;
                    }
                }
            `}</style>

            <nav className="pps-mobile-bottom-nav d-lg-none" aria-label="Mobile Bottom Navigation">
                {navItems.map((item) => {
                    const isActive =
                        item.href === "/"
                            ? pathname === "/"
                            : pathname?.startsWith(item.href);

                    if (item.external) {
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pps-mobile-bottom-item wa-btn"
                            >
                                <i className={item.icon}></i>
                                <span>{item.label}</span>
                            </a>
                        );
                    }

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`pps-mobile-bottom-item ${isActive ? "active" : ""}`}
                        >
                            <i className={item.icon}></i>
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}

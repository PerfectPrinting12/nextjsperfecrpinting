import { MenuItem } from "@/types/menu-dt";

export const darkMenu: MenuItem[] = [
    {
        id: 1,
        type: "dropdown",
        label: "Home",
        href: "/",
    },
    {
        id: 2,
        type: "dropdown",
        label: "Packages",
        href: "/packages",
        links: [
            { label: "All Tour Packages", href: "/packages" },
            { label: "Hunza Plus Skardu", href: "/packages" },
            { label: "4 in 1 Swat & Kashmir", href: "/packages" },
            { label: "Skardu & Bashu Valley", href: "/packages" },
            { label: "Swat & Kalam", href: "/packages" },
            { label: "Kashmir & Shogran", href: "/packages" },
            { label: "Bali Escape", href: "/packages" },
            { label: "Thailand Escape", href: "/packages" },
            { label: "Malaysia Tour", href: "/packages" },
        ],
    },
    {
        id: 3,
        type: "dropdown",
        label: "About",
        href: "/about",
    },
    {
        id: 4,
        type: "dropdown",
        label: "FAQ",
        href: "/faq",
    },
    {
        id: 5,
        type: "dropdown",
        label: "Contact",
        href: "/contact",
    },
];

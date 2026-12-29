import { MenuItem } from "@/types/menu-dt";

export const lightMenu: MenuItem[] = [
    {
        id: 1,
        type: "dropdown",
        label: "Home",
        href: "/",
    },
    {
        id: 2,
        type: "dropdown",
        label: "About Us",
        href: "/about",
    },
    {
        id: 3,
        type: "dropdown",
        label: "Services",
        href: "/products",
        links: [
            { label: "All Products (29)", href: "/products" },
            { label: "Boxes & Bags", href: "/category/boxes-bags" },
            { label: "Business Stationery", href: "/category/business-stationery" },
            { label: "Wrapping Paper", href: "/category/wrapping-paper" },
            { label: "Stickers & Labels", href: "/category/stickers-labels" },
            { label: "Promotional Items", href: "/category/promotional-items" },
            { label: "Wedding Essentials", href: "/category/wedding-essentials" },
            { label: "Personalized Items", href: "/category/personalized-items" },
        ],
    },
    {
        id: 4,
        type: "dropdown",
        label: "Clients",
        href: "/clients",
    },
    {
        id: 5,
        type: "dropdown",
        label: "Bulk Order",
        href: "/bulk-order",
    },
    {
        id: 6,
        type: "dropdown",
        label: "Blog",
        href: "/blog",
    },
    {
        id: 7,
        type: "dropdown",
        label: "Contact Us",
        href: "/contact",
    },
];

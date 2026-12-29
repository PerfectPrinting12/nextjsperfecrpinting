import { FooterSectionDT } from "@/types/custom-dt";

export const QUICK_LINKS = ["Home", "All Products", "About Us", "FAQs", "Contact Us"];
export const SOCIAL_LINKS = ["WhatsApp", "Facebook", "Instagram"];
export const OFFICE_LOCATIONS = ["Karachi"];

export const footerMenuData: FooterSectionDT[] = [
    {
        id: 1,
        title: "COMPANY",
        delay: ".3",
        links: [
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Clients", href: "/clients" },
            { label: "Bulk Order", href: "/bulk-order" },
            { label: "Blog", href: "/blog" },
        ],
    },
    {
        id: 2,
        title: "CATEGORIES",
        delay: ".5",
        links: [
            { label: "All Products (30)", href: "/products" },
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
        id: 3,
        title: "POPULAR",
        delay: ".7",
        links: [
            { label: "Standees", href: "/product/standee" },
            { label: "White Card Bags", href: "/product/white-card-bags-laminated" },
            { label: "Brown Kraft Bags", href: "/product/brown-kraft-paper-bags" },
            { label: "Visiting Cards", href: "/product/premium-visiting-cards" },
            { label: "Vinyl Stickers", href: "/product/vinyl-stickers" },
            { label: "Butterpaper", href: "/product/butterpaper" },
        ],
    },
    {
        id: 4,
        title: "CONTACT & HELP",
        delay: ".9",
        links: [
            { label: "Contact Us", href: "/contact" },
            { label: "FAQs", href: "/faq" },
            { label: "+92 307 2920710", href: "tel:+923072920710" },
            { label: "info@perfectprintingsolution.com", href: "mailto:info@perfectprintingsolution.com" },
            { label: "WhatsApp Direct", href: "https://api.whatsapp.com/send?phone=923072920710" },
        ],
    },
];
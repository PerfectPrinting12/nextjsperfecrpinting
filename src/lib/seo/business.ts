export const SITE_ORIGIN = "https://www.perfectprintingsolution.com";

export const BUSINESS_INFO = {
    name: "Perfect Printing Solution",
    legalName: "Perfect Printing Solution",
    url: SITE_ORIGIN,
    logoUrl: `${SITE_ORIGIN}/assets/images/logo/favicon.webp`,
    phone: "+92 307 2920710",
    phoneHref: "tel:+923072920710",
    whatsappNumber: "923072920710",
    whatsappUrl: "https://wa.me/923072920710",
    email: "info@perfectprintingsolution.com",
    emailHref: "mailto:info@perfectprintingsolution.com",
    hours: "11:00 AM – 7:00 PM",
    address: {
        streetAddress: "Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali",
        addressLocality: "Karachi",
        addressRegion: "Sindh",
        addressCountry: "PK",
        fullText: "Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi",
        shortText: "Shop 16, Sunny Plaza, New Chali, Karachi",
    },
    areaServed: ["Karachi", "Pakistan"],
    defaultDescription:
        "Custom printing, paper bags, packaging, stickers and corporate stationery in Karachi. Request a printing quotation from Perfect Printing Solution.",
} as const;

export interface CategoryInfo {
    slug: string;
    name: string;
    seoTitle: string;
    seoDescription: string;
    introText: string;
}

export const CATEGORIES: CategoryInfo[] = [
    {
        slug: "boxes-bags",
        name: "Boxes & Bags",
        seoTitle: "Boxes & Bags Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom laminated paper bags, brown kraft bags, courier flyers, non-woven bags, and takeaway bags printed in Karachi, Pakistan. Request a wholesale quote.",
        introText:
            "Explore custom printed paper bags, laminated shopping bags, non-woven bags, courier flyers, and food takeaway bags manufactured in Karachi for retail, apparel, and food brands across Pakistan.",
    },
    {
        slug: "business-stationery",
        name: "Business Stationery",
        seoTitle: "Business Stationery Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Corporate business stationery printing in Karachi including visiting cards, custom envelopes, compliment slips, and company letterheads. Request a quote.",
        introText:
            "Professional corporate stationery printing in Karachi covering visiting cards, custom printed envelopes, compliment slips, and company letterheads with consistent brand color matching.",
    },
    {
        slug: "wrapping-paper",
        name: "Wrapping Paper",
        seoTitle: "Custom Printed Wrapping Paper in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom printed butterpaper and branded wrapping sheets in Karachi for bakeries, restaurants, boutiques, and retail packaging. Request wholesale rates.",
        introText:
            "Custom logo printed butterpaper and branded wrapping sheets tailored for bakeries, cafes, apparel boutiques, and retail unboxing experiences across Pakistan.",
    },
    {
        slug: "stickers-labels",
        name: "Stickers & Labels",
        seoTitle: "Custom Stickers & Labels Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom vinyl stickers, logo stickers, woven clothing labels, and printed labels in Karachi, Pakistan. Request custom die-cut sizes and wholesale quotes.",
        introText:
            "Custom die-cut stickers, vinyl stickers, and woven garment labels produced in Karachi for product packaging, jars, apparel branding, and promotional campaigns.",
    },
    {
        slug: "promotional-items",
        name: "Promotional Items",
        seoTitle: "Corporate Promotional Products in Pakistan | Perfect Printing Solution",
        seoDescription:
            "Custom standees, roll-up banners, branded t-shirts, printed mugs, pens, and corporate notebooks in Karachi, Pakistan. Request bulk corporate quotes.",
        introText:
            "Event displays and corporate merchandise including standees, roll-up banners, branded t-shirts, custom printed mugs, pens, and executive notebooks for businesses across Pakistan.",
    },
    {
        slug: "wedding-essentials",
        name: "Wedding Essentials",
        seoTitle: "Wedding Stationery Printing in Karachi | Perfect Printing Solution",
        seoDescription:
            "Custom wedding invitation cards, wedding menu cards, and thank you cards printed in Karachi with specialty papers and foil finishes. Request a custom quote.",
        introText:
            "Bespoke wedding invitation cards, reception menu cards, and thank you cards crafted in Karachi with custom paper stocks, embossing, and metallic foil options.",
    },
    {
        slug: "personalized-items",
        name: "Personalized Items",
        seoTitle: "Personalized Printed Gifts & Hangtags in Pakistan | Perfect Printing Solution",
        seoDescription:
            "Custom keychains, phone cases, printed calendars, and garment hangtags in Karachi, Pakistan. Request custom quantities and branding quotes.",
        introText:
            "Custom branded keychains, phone cases, annual desk/wall calendars, and apparel hangtags manufactured for retail brands, events, and corporate gifting.",
    },
];

export const CATEGORY_MAP: Record<string, CategoryInfo> = Object.fromEntries(
    CATEGORIES.map((c) => [c.slug, c])
);

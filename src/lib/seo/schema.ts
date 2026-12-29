import { BUSINESS_INFO, SITE_ORIGIN } from "./business";

export function safeJsonLd(data: Record<string, unknown> | Record<string, unknown>[]): string {
    return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationAndLocalBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["Organization", "LocalBusiness"],
                "@id": `${SITE_ORIGIN}/#organization`,
                name: BUSINESS_INFO.name,
                url: SITE_ORIGIN,
                logo: BUSINESS_INFO.logoUrl,
                telephone: BUSINESS_INFO.phone,
                email: BUSINESS_INFO.email,
                address: {
                    "@type": "PostalAddress",
                    streetAddress: BUSINESS_INFO.address.streetAddress,
                    addressLocality: BUSINESS_INFO.address.addressLocality,
                    addressRegion: BUSINESS_INFO.address.addressRegion,
                    addressCountry: BUSINESS_INFO.address.addressCountry,
                },
                openingHoursSpecification: [
                    {
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: [
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                        ],
                        opens: "11:00",
                        closes: "19:00",
                    },
                ],
                areaServed: BUSINESS_INFO.areaServed.map((area) => ({
                    "@type": "Place",
                    name: area,
                })),
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_ORIGIN}/#website`,
                url: SITE_ORIGIN,
                name: BUSINESS_INFO.name,
                publisher: {
                    "@id": `${SITE_ORIGIN}/#organization`,
                },
                inLanguage: "en-PK",
            },
        ],
    };
}

export interface BreadcrumbItem {
    name: string;
    path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: item.name,
            item: item.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${item.path}`,
        })),
    };
}

export function buildCollectionSchema({
    name,
    description,
    path,
    items,
}: {
    name: string;
    description: string;
    path: string;
    items: { name: string; url: string }[];
}) {
    const url = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
    return {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name,
        description,
        url,
        mainEntity: {
            "@type": "ItemList",
            numberOfItems: items.length,
            itemListElement: items.map((item, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: item.name,
                url: item.url.startsWith("http") ? item.url : `${SITE_ORIGIN}${item.url}`,
            })),
        },
    };
}

export function buildProductSchema(product: {
    title: string;
    description: string;
    image: string;
    sku: string;
    slug: string;
    category: string;
    price?: number;
}) {
    const url = `${SITE_ORIGIN}/product/${product.slug}`;
    const imageUrl = product.image.startsWith("http")
        ? product.image
        : `${SITE_ORIGIN}${product.image}`;

    const schema: Record<string, unknown> = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.title,
        description: product.description,
        image: [imageUrl],
        sku: product.sku,
        category: product.category,
        url,
        brand: {
            "@type": "Brand",
            name: BUSINESS_INFO.name,
        },
        manufacturer: {
            "@id": `${SITE_ORIGIN}/#organization`,
        },
    };

    if (typeof product.price === "number" && product.price > 0) {
        schema.offers = {
            "@type": "Offer",
            url,
            priceCurrency: "PKR",
            price: product.price,
            availability: "https://schema.org/InStock",
            seller: {
                "@id": `${SITE_ORIGIN}/#organization`,
            },
        };
    }

    return schema;
}

export function buildFaqSchema(faqs: { question?: string; answer?: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs
            .filter((f): f is { question: string; answer: string } => Boolean(f.question && f.answer))
            .map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: f.answer,
                },
            })),
    };
}

export function buildArticleSchema(article: {
    title: string;
    description: string;
    slug: string;
    image: string;
    publishedAt: string;
    updatedAt: string;
}) {
    const url = `${SITE_ORIGIN}/blog/${article.slug}`;
    const imageUrl = article.image.startsWith("http")
        ? article.image
        : `${SITE_ORIGIN}${article.image}`;
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.description,
        image: [imageUrl],
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": url,
        },
        author: {
            "@type": "Organization",
            name: `${BUSINESS_INFO.name} Editorial Team`,
            url: SITE_ORIGIN,
        },
        publisher: {
            "@id": `${SITE_ORIGIN}/#organization`,
        },
    };
}

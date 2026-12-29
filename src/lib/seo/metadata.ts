import type { Metadata } from "next";
import { BUSINESS_INFO, SITE_ORIGIN } from "./business";

interface PageMetaInput {
    title: string;
    description: string;
    path: string;
    image?: string;
    type?: "website" | "article";
    noIndex?: boolean;
}

export function buildCanonicalUrl(path: string): string {
    if (!path || path === "/") return `${SITE_ORIGIN}/`;
    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${SITE_ORIGIN}${normalized}`;
}

export function buildPageMetadata({
    title,
    description,
    path,
    image = "https://res.cloudinary.com/o5nfnkof/image/upload/f_auto,q_auto/v1797115273/perfectprinting/hero-printing-banner",
    type = "website",
    noIndex = false,
}: PageMetaInput): Metadata {
    const canonical = buildCanonicalUrl(path);
    const imageUrl = image.startsWith("http") ? image : `${SITE_ORIGIN}${image}`;

    return {
        title,
        description,
        alternates: {
            canonical,
        },
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: BUSINESS_INFO.name,
            locale: "en_PK",
            type,
            images: [
                {
                    url: imageUrl,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [imageUrl],
        },
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                  },
              }
            : {
                  robots: {
                      index: true,
                      follow: true,
                      googleBot: {
                          index: true,
                          follow: true,
                          "max-image-preview": "large",
                          "max-snippet": -1,
                      },
                  },
              }),
    };
}

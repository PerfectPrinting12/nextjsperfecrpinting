import PortfolioColFourBreadcrumb from "@/components/breadcrumb/PortfolioColFourBreadcrumb";
import PortfolioColFourArea from "@/components/portfolio/PortfolioColFourArea";
import JsonLd from "@/components/seo/JsonLd";
import productsData from "@/data/product-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "All Custom Printing & Packaging Products | Perfect Printing Solution",
    description:
        "Browse 30+ custom printed packaging, paper bags, business stationery, stickers, promotional items, and wedding cards manufactured in Karachi, Pakistan.",
    path: "/products",
});

export default function ProductsPage() {
    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "All Products", path: "/products" },
    ]);
    const collectionSchema = buildCollectionSchema({
        name: "All Custom Printing & Packaging Products",
        description:
            "Complete wholesale catalogue of custom printed bags, stationery, stickers, wrapping paper, and promotional merchandise from Perfect Printing Solution Karachi.",
        path: "/products",
        items: productsData.map((p) => ({
            name: p.title,
            url: `/product/${p.slug}`,
        })),
    });

    return (
        <main>
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={collectionSchema} />
            <PortfolioColFourBreadcrumb />
            <PortfolioColFourArea />
        </main>
    );
}

import PortfolioColFourBreadcrumb from "@/components/breadcrumb/PortfolioColFourBreadcrumb";
import PortfolioColFourArea from "@/components/portfolio/PortfolioColFourArea";
import JsonLd from "@/components/seo/JsonLd";
import productsData from "@/data/product-data";
import { CATEGORIES, CATEGORY_MAP } from "@/lib/seo/business";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildCollectionSchema } from "@/lib/seo/schema";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const cat = CATEGORY_MAP[slug];
    if (!cat) {
        return { title: "Category Not Found - Perfect Printing Solution" };
    }
    return buildPageMetadata({
        title: cat.seoTitle,
        description: cat.seoDescription,
        path: `/category/${cat.slug}`,
    });
}

export default async function CategoryBySlugPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const cat = CATEGORY_MAP[slug];
    if (!cat) {
        notFound();
    }

    const catProducts = productsData.filter((p) => p.categorySlug === cat.slug);
    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "All Products", path: "/products" },
        { name: cat.name, path: `/category/${cat.slug}` },
    ]);
    const collectionSchema = buildCollectionSchema({
        name: `${cat.name} Printing in Karachi`,
        description: cat.seoDescription,
        path: `/category/${cat.slug}`,
        items: catProducts.map((p) => ({
            name: p.title,
            url: `/product/${p.slug}`,
        })),
    });

    return (
        <main>
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={collectionSchema} />
            <PortfolioColFourBreadcrumb
                title={cat.name}
                highlight="Karachi"
                description={cat.introText}
                breadcrumbLabel={cat.name}
            />
            <PortfolioColFourArea initialCategory={slug} />
        </main>
    );
}

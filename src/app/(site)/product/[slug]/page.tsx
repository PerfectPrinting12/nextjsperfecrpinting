import ShopDetailsRelatedProduct from "@/components/shop/ShopDetailsRelatedProduct";
import ShopDetailsAreaMain from "@/components/shop/ShopDetailsAreaMain";
import ShopTopArea from "@/components/shop/ShopTopArea";
import JsonLd from "@/components/seo/JsonLd";
import productsData from "@/data/product-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildProductSchema } from "@/lib/seo/schema";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

const priorityProductTitles: Record<string, string> = {
    standee: "Standee Printing in Karachi – Sizes & Custom Quotes",
    "wedding-invitation-cards": "Custom Wedding Invitation Cards in Karachi",
    "vinyl-stickers": "Custom Vinyl Sticker Printing in Karachi",
    "non-woven-bags": "Custom Non-Woven Bag Printing in Karachi",
    "brochures-pamphlets": "Brochure & Pamphlet Printing in Karachi",
    stickers: "Custom Logo Sticker Printing in Karachi",
    butterpaper: "Custom Butter Paper Printing in Karachi",
    "company-letterhead": "Company Letterhead Printing in Karachi",
};

export function generateStaticParams() {
    return productsData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const prod = productsData.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
    if (!prod) {
        return { title: "Product Not Found - Perfect Printing Solution" };
    }
    const title =
        priorityProductTitles[prod.slug] ||
        `${prod.title} Printing in Karachi | Custom Manufacturing - Perfect Printing Solution`;
    return buildPageMetadata({
        title,
        description: prod.description,
        path: `/product/${prod.slug}`,
        image: prod.image,
    });
}

export default async function ProductBySlugPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const prod = productsData.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
    if (!prod) {
        notFound();
    }
    if (slug !== prod.slug) {
        permanentRedirect(`/product/${prod.slug}`);
    }

    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "All Products", path: "/products" },
        { name: prod.category, path: `/category/${prod.categorySlug}` },
        { name: prod.title, path: `/product/${prod.slug}` },
    ]);
    const productSchema = buildProductSchema({
        title: prod.title,
        description: prod.description || "",
        image: prod.image,
        sku: prod.sku || `PPS-${prod.slug.toUpperCase()}`,
        slug: prod.slug,
        category: prod.category || "Commercial Printing",
        price: prod.price,
    });

    return (
        <main>
            <JsonLd data={breadcrumbSchema} />
            <JsonLd data={productSchema} />
            <ShopTopArea category2={prod.category} title={prod.title} />
            <ShopDetailsAreaMain id={prod.id} />
            <ShopDetailsRelatedProduct
                currentProductId={prod.id}
                categorySlug={prod.categorySlug}
            />
        </main>
    );
}

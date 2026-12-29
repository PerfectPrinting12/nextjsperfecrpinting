import productsData from "@/data/product-data";
import { notFound, permanentRedirect } from "next/navigation";

export const dynamic = "force-static";

export function generateStaticParams() {
    return productsData.map((p) => ({ id: String(p.id) }));
}

export default async function ProductDetailByIdPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
        notFound();
    }

    const prod = productsData.find((p) => p.id === numericId);
    if (!prod) {
        notFound();
    }

    permanentRedirect(`/product/${prod.slug}`);
}

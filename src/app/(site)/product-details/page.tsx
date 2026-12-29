import ShopDetailsRelatedProduct from "@/components/shop/ShopDetailsRelatedProduct";
import ShopDetailsAreaMain from "@/components/shop/ShopDetailsAreaMain";
import ShopTopArea from "@/components/shop/ShopTopArea";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Product Details - Perfect Printing Solution",
};

export default function ProductDetailsPage() {
    return (
        <main>
            <ShopTopArea category2="Product Details" title="Product Details" />
            <ShopDetailsAreaMain id={1} />
            <ShopDetailsRelatedProduct />
        </main>
    );
}

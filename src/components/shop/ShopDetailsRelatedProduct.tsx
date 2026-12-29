import ProductRelatedSingleItem from "../product/subComponents/ProductRelatedSingleItem";
import productsData from "@/data/product-data";

interface ShopDetailsRelatedProductProps {
    currentProductId?: number;
    categorySlug?: string;
}

const ShopDetailsRelatedProduct = ({
    currentProductId,
    categorySlug,
}: ShopDetailsRelatedProductProps) => {
    const sameCategory = categorySlug
        ? productsData.filter(
              (p) => p.categorySlug === categorySlug && p.id !== currentProductId
          )
        : [];
    const fallback = productsData.filter(
        (p) => p.id !== currentProductId && !sameCategory.some((s) => s.id === p.id)
    );
    const displayProductItem = [...sameCategory, ...fallback].slice(0, 4);

    return (
        <div className="shop-product-area pb-85 pt-140">
            <div className="container-fluid container-1886">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="text-center mb-50">
                            <h2 className="tp-section-title reveal-text">Related Products</h2>
                        </div>
                    </div>
                    {displayProductItem.map((product, index) => (
                        <div className="col-xl-3 col-lg-4 col-md-6" key={`${product.id}-${index}`}>
                            <ProductRelatedSingleItem product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ShopDetailsRelatedProduct;
import SmartLink from "@/components/common/SmartLink";
import { ProductDt } from "@/types/product-dt";
import Image from "next/image";

interface productPropsDt {
    product: ProductDt;
    spacingCls?: string;
}

const ProductRelatedSingleItem: React.FC<productPropsDt> = ({ product, spacingCls = "mb-40" }) => {
    const prodHref = product.slug ? `/product/${product.slug}` : `/product-details/${product.id}`;
    return (
        <div className={`shop-product-item ${spacingCls}`}>
            <div className="shop-product-thumb p-relative mb-25" style={{ borderRadius: "14px", overflow: "hidden", backgroundColor: "#f8fafc" }}>
                <SmartLink href={prodHref}>
                    <Image
                        width={442}
                        height={462}
                        className="img-fluid w-100"
                        src={product.image}
                        alt={product.title}
                        style={{ objectFit: "contain", backgroundColor: "#f8fafc", height: "300px" }}
                    />
                </SmartLink>

                {product.badge && (
                    <div className="shop-product-badge" style={{ top: "14px", left: "14px" }}>
                        <span
                            className="product-new"
                            style={{
                                width: "auto",
                                height: "auto",
                                borderRadius: "50px",
                                padding: "6px 14px",
                                fontSize: "11px",
                                fontWeight: 700,
                                lineHeight: 1.1,
                                whiteSpace: "nowrap",
                                display: "inline-block",
                            }}
                        >
                            {product.badge}
                        </span>
                    </div>
                )}

                <div className="shop-product-btn">
                    <SmartLink href={prodHref} className="tp-btn tp-action-btn">
                        <span>
                            <span className="text-1">View Product</span>
                            <span className="text-2">View Product</span>
                        </span>
                    </SmartLink>
                </div>
            </div>

            <div className="shop-product-content-wrap d-flex justify-content-between align-items-start gap-2">
                <div className="shop-product-content" style={{ minWidth: 0, flex: 1 }}>
                    <h5 className="shop-product-title tp-ff-inter fw-600 mb-1" style={{ fontSize: "16px", lineHeight: 1.3 }}>
                        <SmartLink
                            href={prodHref}
                            className="text-truncate d-block"
                        >
                            {product.title}
                        </SmartLink>
                    </h5>
                    <span className="shop-product-cetagory d-block" style={{ fontSize: "13px" }}>
                        {product.category}
                    </span>
                </div>
                <div className="shop-product-price d-flex align-items-center flex-shrink-0">
                    <ins style={{ textDecoration: "none" }}>
                        <span className="shop-product-new-price fw-600" style={{ fontSize: "15px", whiteSpace: "nowrap" }}>
                            {product.price > 0 ? `Rs. ${product.price.toLocaleString()}` : "Request Quote"}
                        </span>
                    </ins>
                </div>
            </div>
        </div>
    );
};

export default ProductRelatedSingleItem;

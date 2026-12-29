"use client";
import ProductRelatedSingleItem from "./subComponents/ProductRelatedSingleItem";
import productsData from "@/data/product-data";
import SmartLink from "@/components/common/SmartLink";
import Image from "next/image";

const ShopRelatedProduct = () => {
    // Curated mix of 6 featured Perfect Printing Solution products
    const displayProductItem = [
        productsData[0],  // White Card Bags (Laminated)
        productsData[1],  // Brown Kraft Paper Bags
        productsData[10], // Premium Visiting Cards
        productsData[13], // Vinyl Stickers
        productsData[11], // Butterpaper
        productsData[28], // Hangtags
    ].filter(Boolean);

    return (
        <section id="products" className="shop-related-product-area tp-section-bg pps-dark-product-showcase pt-110 pb-115">
            <style>{`
                .pps-dark-product-showcase .shop-product-title a,
                .pps-dark-product-showcase .shop-product-new-price {
                    color: #ffffff !important;
                }
                .pps-dark-product-showcase .shop-product-title {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    max-width: 240px;
                }
                .pps-dark-product-showcase .shop-product-cetagory {
                    color: #94a3b8 !important;
                }
            `}</style>
            <div className="container-fluid container-1886">
                <div className="row align-items-end mb-50">
                    <div className="col-lg-8">
                        <span className="tp-section-subtitle text-uppercase text-white-50 mb-10 d-inline-block">
                            Custom Packaging &amp; Commercial Offset Printing
                        </span>
                        <h2 className="tp-section-title tp-ff-inter fw-600 text-white mb-0">
                            Featured Printing Products
                        </h2>
                    </div>
                    <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
                        <SmartLink href="/products" className="tp-btn tp-btn-border-white">
                            <span>
                                <span className="text-1">View All 29 Products</span>
                                <span className="text-2">View All 29 Products</span>
                            </span>
                        </SmartLink>
                    </div>
                </div>
                <div className="row gx-24">
                    <div className="col-xl-6 col-md-8">
                        <div className="shop-related-product-main-thumb shop-related-product-pin fix mb-25">
                            <Image
                                width={913}
                                height={935}
                                className="img-fluid w-100"
                                src="/assets/images/thumbs/top-categories-new-main-img.webp"
                                alt="Perfect Printing Solution Packaging Showcase"
                                style={{ borderRadius: "12px", objectFit: "cover" }}
                            />
                        </div>
                    </div>
                    <div className="col-xl-6">
                        <div className="row">
                            {displayProductItem.map((product) => (
                                <div className="col-lg-6 col-md-6" key={product.id}>
                                    <ProductRelatedSingleItem product={product} spacingCls="mb-60" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ShopRelatedProduct;

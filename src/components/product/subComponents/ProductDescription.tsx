import { ProductDt } from "@/types/product-dt";

const ProductDescription = ({ product }: { product?: ProductDt }) => {
    return (
        <div className="tp-product-details-desc-item">
            <div className="row">
                <div className="col-lg-12">
                    <div className="tp-product-details-desc-content pt-25">
                        <h3 className="tp-product-details-desc-title">
                            About {product?.title || "Custom Printing Product"}
                        </h3>
                        <p>{product?.description}</p>
                        <p>
                            Manufactured in-house at Perfect Printing Solution (New Chali, Karachi) using German Heidelberg multi-color offset and precision digital presses. We offer full CMYK &amp; Pantone color matching, complimentary 3D digital mockups before mass printing, and strict quality inspection prior to dispatch across Karachi and Pakistan.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDescription;

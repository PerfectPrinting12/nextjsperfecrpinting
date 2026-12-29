"use client";
import { AskQueestionIcon, ShopAddIcon, ShopMinusIcon } from "@/svg/ShopIcons";
import ProductAdditionalInfo from "@/components/product/subComponents/ProductAdditionalInfo";
import ProductDescription from "@/components/product/subComponents/ProductDescription";
import productsData from "@/data/product-data";
import { IdProps } from "@/types/custom-dt";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { trackEvent } from "@/lib/analytics";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import Image from "next/image";

const ShopDetailsAreaMain = ({ id }: IdProps) => {
    const [quantity, setQuantity] = useState(1);
    const [leadName, setLeadName] = useState("");
    const [leadPhone, setLeadPhone] = useState("");
    const [leadNotes, setLeadNotes] = useState("");
    const [leadSubmitting, setLeadSubmitting] = useState(false);

    // Find the product based on the ID
    const product = productsData.find((project) => project.id == id);

    useEffect(() => {
        if (product) {
            trackEvent("product_view", {
                product_id: product.id,
                product_slug: product.slug,
                category: product.categorySlug,
            });
        }
    }, [product]);

    const handleIncrease = () => {
        setQuantity((prev) => prev + 1);
    };

    const handleDecrease = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const handleWhatsAppOrder = () => {
        trackEvent("whatsapp_click", {
            cta_placement: "product_order_button",
            product_id: product?.id,
            product_slug: product?.slug,
        });
        const pricePart =
            product?.price && product.price > 0
                ? `, Starting Rate: Rs. ${product.price.toLocaleString()}`
                : "";
        const msg = `Hi Perfect Printing Solution, I want to order *${product?.title}* (Quantity: ${quantity}${pricePart}).`;
        window.open(`https://wa.me/923072920710?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    };

    const handleWhatsAppQuestion = () => {
        trackEvent("whatsapp_click", {
            cta_placement: "product_question_button",
            product_id: product?.id,
            product_slug: product?.slug,
        });
        const msg = `Hi Perfect Printing Solution, I have a question regarding *${product?.title}* (SKU: ${product?.sku}).`;
        window.open(`https://wa.me/923072920710?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    };

    const handleProductLeadSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!leadName.trim() || !leadPhone.trim() || leadSubmitting) return;
        setLeadSubmitting(true);
        try {
            await addDoc(collection(db, "inquiries"), {
                type: "product-lead",
                name: leadName.trim(),
                phone: leadPhone.trim(),
                products: [product?.title || "Product Inquiry"],
                productSlug: product?.slug || "",
                sku: product?.sku || "",
                quantityTier: String(quantity),
                message: leadNotes.trim() || `Quote request for ${product?.title}`,
                pagePath: typeof window !== "undefined" ? window.location.pathname : "/",
                status: "new",
                createdAt: serverTimestamp(),
            });
            trackEvent("quote_submit_success", {
                cta_placement: "product_detail",
                product_slug: product?.slug,
            });
            toast.success("Quote request saved! Our team will contact you shortly.");
            setLeadName("");
            setLeadPhone("");
            setLeadNotes("");
        } catch (err) {
            console.error("Product lead error:", err);
            toast.error("Could not save request. Please use Order on WhatsApp.");
        } finally {
            setLeadSubmitting(false);
        }
    };

    return (
        <div className="tp-product-details-area pt-130">
            <div className="tp-product-details-top pb-115">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-xxl-10">
                            <div className="row">
                                <div className="col-xl-7 col-lg-6">
                                    <div className="tp-product-details-thumb-wrapper tp-tab">
                                        <div className="tab-content m-img" id="productDetailsNavContent2">
                                            {product?.gallery?.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
                                                    id={`nav-${index + 1}`}
                                                    role="tabpanel"
                                                    aria-labelledby={`nav-${index + 1}-tab`}
                                                >
                                                    <Image
                                                        style={{ width: "100%", height: "auto", objectFit: "contain", backgroundColor: "#f8fafc", borderRadius: "12px" }}
                                                        src={item}
                                                        alt={`${product?.title} image ${index + 1}`}
                                                        width={727}
                                                        height={659}
                                                        priority={index === 0}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <nav>
                                            <div className="nav nav-tab gap-xxl-4 gap-1 mt-3" id="productDetailsNavThumb2" role="tablist">
                                                {product?.gallery?.map((image, index) => (
                                                    <button
                                                        key={index}
                                                        className={`nav-links ${index === 0 ? "active" : ""}`}
                                                        id={`nav-${index + 1}-tab`}
                                                        data-bs-toggle="tab"
                                                        data-bs-target={`#nav-${index + 1}`}
                                                        type="button"
                                                        role="tab"
                                                        aria-controls={`nav-${index + 1}`}
                                                        aria-selected={index === 0 ? "true" : "false"}
                                                    >
                                                        <Image
                                                            width={98}
                                                            height={118}
                                                            src={image}
                                                            alt={`${product?.title} thumbnail ${index + 1}`}
                                                            style={{ objectFit: "contain", backgroundColor: "#f8fafc" }}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </nav>
                                    </div>
                                </div>
                                <div className="col-xl-5 col-lg-6">
                                    <div className="tp-product-details-wrapper">
                                        <div className="tp-product-details-category">
                                            <span>{product?.category}</span>
                                        </div>
                                        <h1 className="tp-product-details-title">{product?.title}</h1>

                                        <div className="tp-product-details-inventory d-flex align-items-center mb-15">
                                            <div className="tp-product-details-stock">
                                                <span>{product?.stock || "Made to Order"}</span>
                                            </div>
                                        </div>

                                        <div className="tp-product-details-sort-desc">
                                            <p>{product?.description}</p>
                                        </div>

                                        <div className="tp-product-details-price-wrapper mb-25">
                                            {product?.price && product.price > 0 ? (
                                                <>
                                                    {product?.oldPrice && product.oldPrice > product.price ? (
                                                        <>
                                                            <span className="tp-product-details-price old-price">
                                                                Rs. {product.oldPrice.toLocaleString()}
                                                            </span>{" "}
                                                        </>
                                                    ) : null}
                                                    <span className="tp-product-details-price new-price">
                                                        Rs. {product.price.toLocaleString()}
                                                    </span>
                                                </>
                                            ) : (
                                                <span className="tp-product-details-price new-price">
                                                    Request Custom Quote
                                                </span>
                                            )}
                                        </div>

                                        <div className="tp-product-details-action-wrapper">
                                            <h3 className="tp-product-details-action-title">Quantity</h3>
                                            <div className="tp-product-details-action-item-wrapper d-flex align-items-center mb-15">
                                                <div className="tp-product-details-quantity">
                                                    <div className="tp-product-quantity mr-15">
                                                        <span className="tp-cart-minus" onClick={handleDecrease}>
                                                            <ShopMinusIcon />
                                                        </span>
                                                        <input
                                                            className="tp-cart-input"
                                                            type="text"
                                                            value={quantity}
                                                            readOnly
                                                        />
                                                        <span className="tp-cart-plus" onClick={handleIncrease}>
                                                            <ShopAddIcon />
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex-grow-1">
                                                    <button
                                                        type="button"
                                                        className="tp-product-details-buy-now-btn w-100 d-inline-flex align-items-center justify-content-center gap-2"
                                                        style={{
                                                            backgroundColor: "#25D366",
                                                            borderColor: "#25D366",
                                                            color: "#ffffff",
                                                        }}
                                                        onClick={handleWhatsAppOrder}
                                                    >
                                                        <i className="fa-brands fa-whatsapp" style={{ fontSize: "18px" }} />
                                                        <span>Order on WhatsApp</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="tp-product-details-action-sm">
                                            <button
                                                type="button"
                                                className="tp-product-details-action-sm-btn"
                                                onClick={handleWhatsAppQuestion}
                                            >
                                                <AskQueestionIcon />{" "}
                                                Ask a question on WhatsApp
                                            </button>
                                        </div>

                                        <div className="tp-product-details-query">
                                            <div className="tp-product-details-query-item d-flex align-items-center">
                                                <span>SKU: </span>
                                                <p>{product?.sku}</p>
                                            </div>
                                            <div className="tp-product-details-query-item d-flex align-items-center">
                                                <span>Category: </span>
                                                <p>{product?.category}</p>
                                            </div>
                                        </div>

                                        <div className="tp-product-details-msg mb-15">
                                            <ul>
                                                <li>{product?.returnPolicy}</li>
                                                <li>{product?.deliveryInfo}</li>
                                            </ul>
                                        </div>

                                        <form
                                            onSubmit={handleProductLeadSubmit}
                                            className="p-3 mt-3"
                                            style={{
                                                backgroundColor: "#f8fafc",
                                                border: "1px solid #e2e8f0",
                                                borderRadius: "12px",
                                            }}
                                        >
                                            <h4 className="h6 fw-bold mb-2">Request Instant Quote</h4>
                                            <div className="row g-2">
                                                <div className="col-sm-6">
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm"
                                                        placeholder="Your Name *"
                                                        value={leadName}
                                                        onChange={(e) => setLeadName(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                <div className="col-sm-6">
                                                    <input
                                                        type="tel"
                                                        className="form-control form-control-sm"
                                                        placeholder="Phone / WhatsApp *"
                                                        value={leadPhone}
                                                        onChange={(e) => setLeadPhone(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                                <div className="col-12">
                                                    <input
                                                        type="text"
                                                        className="form-control form-control-sm"
                                                        placeholder="Size, finish, or quantity details (optional)"
                                                        value={leadNotes}
                                                        onChange={(e) => setLeadNotes(e.target.value)}
                                                    />
                                                </div>
                                                <div className="col-12">
                                                    <button
                                                        type="submit"
                                                        disabled={leadSubmitting}
                                                        className="btn btn-dark btn-sm w-100"
                                                    >
                                                        {leadSubmitting ? "Saving..." : "Submit Quote Request"}
                                                    </button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="tp-product-details-bottom pb-140">
                <div className="container container-1230">
                    <div className="row justify-content-center">
                        <div className="col-xxl-10">
                            <div className="row">
                                <div className="col-xl-12">
                                    <div className="tp-product-details-tab-nav tp-tab">
                                        <nav>
                                            <div className="nav nav-tabs justify-content-center p-relative tp-product-tab" id="navPresentationTab" role="tablist">
                                                <button
                                                    className="nav-link active"
                                                    id="nav-description-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#nav-description"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="nav-description"
                                                    aria-selected="true"
                                                >
                                                    Description
                                                </button>
                                                <button
                                                    className="nav-link"
                                                    id="nav-addInfo-tab"
                                                    data-bs-toggle="tab"
                                                    data-bs-target="#nav-addInfo"
                                                    type="button"
                                                    role="tab"
                                                    aria-controls="nav-addInfo"
                                                    aria-selected="false"
                                                >
                                                    Additional information
                                                </button>
                                                <span id="productTabMarker" className="tp-product-details-tab-line"></span>
                                            </div>
                                        </nav>
                                        <div className="tab-content" id="navPresentationTabContent">
                                            <div
                                                className="tab-pane fade show active"
                                                id="nav-description"
                                                role="tabpanel"
                                                aria-labelledby="nav-description-tab"
                                                tabIndex={0}
                                            >
                                                <div className="tp-product-details-desc-wrapper pt-50">
                                                    <div className="row justify-content-center">
                                                        <div className="col-xl-10">
                                                            <ProductDescription product={product} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div
                                                className="tab-pane fade"
                                                id="nav-addInfo"
                                                role="tabpanel"
                                                aria-labelledby="nav-addInfo-tab"
                                                tabIndex={0}
                                            >
                                                <div className="tp-product-details-additional-info">
                                                    <div className="row justify-content-center">
                                                        <div className="col-xl-10">
                                                            <ProductAdditionalInfo product={product} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShopDetailsAreaMain;

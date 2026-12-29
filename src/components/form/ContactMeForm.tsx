"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { trackEvent } from "@/lib/analytics";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

type ContactFormValues = {
    name: string;
    company?: string;
    phone: string;
    email?: string;
    service: string;
    quantity: string;
    message?: string;
};

interface ContactMeFormProps {
    inquiryType?: "contact" | "bulk-order";
}

const serviceOptions = [
    "Boxes & Bags",
    "Business Stationery",
    "Wrapping Paper",
    "Stickers & Labels",
    "Promotional Items",
    "Wedding Essentials",
    "Personalized Items",
    "Standees & Displays",
];

const ContactMeForm = ({ inquiryType = "contact" }: ContactMeFormProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<ContactFormValues>({
        defaultValues: {
            service: "",
        },
    });

    const startedRef = useRef(false);

    const handleFormFocus = () => {
        if (!startedRef.current) {
            startedRef.current = true;
            trackEvent("quote_form_start", { cta_placement: inquiryType });
        }
    };

    const onSubmit = async (data: ContactFormValues) => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            await addDoc(collection(db, "inquiries"), {
                type: inquiryType,
                name: data.name.trim(),
                phone: data.phone.trim(),
                email: data.email?.trim() || "",
                company: data.company?.trim() || "",
                products: [data.service],
                quantityTier: data.quantity.trim(),
                message: data.message?.trim() || "",
                pagePath: typeof window !== "undefined" ? window.location.pathname : "/",
                status: "new",
                createdAt: serverTimestamp(),
            });

            trackEvent("quote_submit_success", {
                cta_placement: inquiryType,
                service: data.service,
                order_quantity: data.quantity,
            });
            toast.success("Inquiry saved! Opening WhatsApp...");
        } catch (err) {
            console.error("Failed to save inquiry:", err);
            toast.info("Opening WhatsApp to send your inquiry...");
        } finally {
            setIsSubmitting(false);
        }

        const msg = `Hi Perfect Printing Solution (${inquiryType === "bulk-order" ? "Bulk Order" : "Inquiry"}), I would like a printing quote.\nName: ${data.name}\nCompany: ${data.company || "-"}\nPhone: ${data.phone}\nEmail: ${data.email || "-"}\nService: ${data.service}\nQuantity: ${data.quantity}\nDetails: ${data.message || "-"}`;
        window.open(
            `https://wa.me/923072920710?text=${encodeURIComponent(msg)}`,
            "_blank",
            "noopener,noreferrer"
        );
        reset();
    };

    const inputStyle: React.CSSProperties = {
        borderRadius: "10px",
        border: "1px solid #e2e8f0",
        padding: "11px 14px",
        fontSize: "14px",
        backgroundColor: "#ffffff",
        color: "#0f172a",
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            onFocus={handleFormFocus}
            className="p-4 p-md-4 bg-white"
            style={{
                borderRadius: "16px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)",
            }}
        >
            <div className="row g-3">
                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Full Name *
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        placeholder="Muhammad Ali"
                        {...register("name", { required: "Full name is required" })}
                    />
                    {errors.name && <span className="form-error">{errors.name.message}</span>}
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Company / Institution
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        placeholder="ABC Corporation"
                        {...register("company")}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        className="form-control"
                        style={inputStyle}
                        placeholder="03XX XXXXXXX"
                        {...register("phone", { required: "Phone number is required" })}
                    />
                    {errors.phone && <span className="form-error">{errors.phone.message}</span>}
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Email Address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        style={inputStyle}
                        placeholder="info@company.com"
                        {...register("email")}
                    />
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Required Service *
                    </label>
                    <select
                        className="form-select"
                        style={inputStyle}
                        {...register("service", { required: "Please select a service" })}
                    >
                        <option value="">Select a service</option>
                        {serviceOptions.map((srv) => (
                            <option key={srv} value={srv}>
                                {srv}
                            </option>
                        ))}
                    </select>
                    {errors.service && <span className="form-error">{errors.service.message}</span>}
                </div>

                <div className="col-md-6">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Estimated Quantity *
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        style={inputStyle}
                        placeholder="e.g. 500"
                        {...register("quantity", { required: "Estimated quantity is required" })}
                    />
                    {errors.quantity && <span className="form-error">{errors.quantity.message}</span>}
                </div>

                <div className="col-12">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: "13px", color: "#0f172a" }}>
                        Additional Details
                    </label>
                    <textarea
                        rows={4}
                        className="form-control"
                        style={inputStyle}
                        placeholder="Tell us about your project requirements, sizes, paper type, etc."
                        {...register("message")}
                    />
                </div>

                <div className="col-12 pt-1">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn w-100 py-3 fw-semibold text-white d-flex align-items-center justify-content-center gap-2"
                        style={{
                            backgroundColor: "#0f172a",
                            borderRadius: "10px",
                            fontSize: "15px",
                        }}
                    >
                        <span>{isSubmitting ? "Sending..." : "Send via WhatsApp"}</span>
                        <i className="fa-regular fa-paper-plane" />
                    </button>
                </div>
            </div>
        </form>
    );
};

export default ContactMeForm;

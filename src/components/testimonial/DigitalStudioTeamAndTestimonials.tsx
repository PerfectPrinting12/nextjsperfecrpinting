"use client";
import Link from "next/link";

const capabilityHighlights = [
    {
        id: 1,
        label: "Prepress & Proofing",
        quote: "Every custom order starts with artwork verification, vector dieline checks, and digital mockup approval before press plates are made.",
        detail: "CMYK & Pantone Color Matching",
    },
    {
        id: 2,
        label: "Offset & Finishing",
        quote: "In-house multi-color offset printing paired with matte, gloss, and soft-touch lamination, metallic foil stamping, spot UV, and die-cutting.",
        detail: "Commercial Scale & Consistency",
    },
    {
        id: 3,
        label: "Karachi & Nationwide",
        quote: "Located at New Chali, Karachi with direct factory dispatch across Karachi and cargo delivery to Lahore, Islamabad, and cities nationwide.",
        detail: "Wholesale & Corporate Orders",
    },
];

const DigitalStudioTeamAndTestimonials = () => {
    return (
        <div className="ca-testimonial-spacing tp-section-bg" style={{ marginBottom: "40px" }}>
            <div className="ca-testimonial-area pt-115 pb-115">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-xl-5">
                            <div className="ca-testimonial-title-wrap mb-20">
                                <span className="ca-testimonial-review-count d-block mb-15 text-uppercase">
                                    Production Standards
                                </span>
                                <h2 className="ca-section-title fs-52 text-white mb-35 reveal-text">
                                    Built for consistent
                                    <br /> commercial print &amp;
                                    <br /> custom packaging.
                                </h2>
                                <div className="d-flex flex-wrap gap-3">
                                    <Link href="/bulk-order" className="tp-btn tp-btn-border-white">
                                        <span>
                                            <span className="text-1">Request Bulk Quote</span>
                                            <span className="text-2">Request Bulk Quote</span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-7">
                            <div className="row g-4">
                                {capabilityHighlights.map((item) => (
                                    <div key={item.id} className="col-md-12">
                                        <div
                                            className="p-4"
                                            style={{
                                                background: "#131416",
                                                borderRadius: "20px",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                            }}
                                        >
                                            <span className="ca-testimonial-reviewed d-block mb-2">
                                                {item.label}
                                            </span>
                                            <p className="text-white mb-2" style={{ fontSize: "17px", lineHeight: 1.55 }}>
                                                {item.quote}
                                            </p>
                                            <span style={{ fontSize: "13px", color: "#94a3b8" }}>
                                                {item.detail}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DigitalStudioTeamAndTestimonials;

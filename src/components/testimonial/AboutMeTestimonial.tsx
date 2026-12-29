"use client";
import Link from "next/link";

const qualityPillars = [
    {
        title: "Prepress & Proofing",
        description:
            "Digital artwork checks, bleed verification, and dieline proofing prior to offset plate production.",
    },
    {
        title: "Custom Finishes",
        description:
            "Matte, gloss, and soft-touch lamination, gold/silver foil stamping, spot UV, and die-cutting.",
    },
    {
        title: "Nationwide Dispatch",
        description:
            "Direct dispatch in Karachi from our New Chali facility and scheduled cargo across Pakistan.",
    },
];

const AboutMeTestimonial = () => {
    return (
        <div className="tp-testimonial-area pt-100 pb-110">
            <div className="container">
                <div className="row justify-content-center mb-50">
                    <div className="col-xl-8 text-center">
                        <span className="text-uppercase fw-600 d-block mb-10" style={{ letterSpacing: "0.08em", color: "#64748b" }}>
                            Production &amp; Quality Assurance
                        </span>
                        <h2 className="tp-section-title tp-ff-inter fw-600 mb-20">
                            Consistent Print Quality for Pakistani Brands
                        </h2>
                        <p style={{ color: "#475569" }}>
                            From retail paper bags and corporate stationery to stickers and promotional displays, every order is reviewed for color accuracy and finishing consistency.
                        </p>
                    </div>
                </div>
                <div className="row g-4 justify-content-center">
                    {qualityPillars.map((pillar) => (
                        <div key={pillar.title} className="col-lg-4 col-md-6">
                            <div
                                className="p-4 h-100"
                                style={{
                                    border: "1px solid #e2e8f0",
                                    borderRadius: "16px",
                                    backgroundColor: "#f8fafc",
                                }}
                            >
                                <h3 className="h5 fw-600 mb-2">{pillar.title}</h3>
                                <p className="mb-0" style={{ color: "#475569", fontSize: "15px" }}>
                                    {pillar.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-40">
                    <Link href="/bulk-order" className="tp-btn">
                        <span>
                            <span className="text-1">Request a Custom Quote</span>
                            <span className="text-2">Request a Custom Quote</span>
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AboutMeTestimonial;
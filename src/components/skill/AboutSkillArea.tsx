import Image from "next/image";

type BrandItem = {
    id: number;
    name: string;
    icon: string;
    delay: number;
};

const brands: BrandItem[] = [
    { id: 1, name: "HBL", icon: "/assets/images/clients/hbl-logo.webp", delay: 0.3 },
    { id: 2, name: "Meezan Bank", icon: "/assets/images/clients/meezan-bank-logo.webp", delay: 0.4 },
    { id: 3, name: "TCS", icon: "/assets/images/clients/tcs.webp", delay: 0.5 },
    { id: 4, name: "Dawlance", icon: "/assets/images/clients/dawlance-logo.webp", delay: 0.6 },
    { id: 5, name: "Engro", icon: "/assets/images/clients/engro-logo.webp", delay: 0.7 },
    { id: 6, name: "Bykea", icon: "/assets/images/clients/bykea-logo.webp", delay: 0.8 },
    { id: 7, name: "Jazz", icon: "/assets/images/clients/jazz-logo.webp", delay: 0.3 },
    { id: 8, name: "Foodpanda", icon: "/assets/images/clients/foodpanda-logo.webp", delay: 0.4 },
    { id: 9, name: "National Foods", icon: "/assets/images/clients/national-foods.webp", delay: 0.5 },
    { id: 10, name: "Shan Foods", icon: "/assets/images/clients/shan.webp", delay: 0.6 },
    { id: 11, name: "Maria B", icon: "/assets/images/clients/maria-b.webp", delay: 0.7 },
    { id: 12, name: "Sana Safinaz", icon: "/assets/images/clients/sana-safinaz.webp", delay: 0.8 },
];

const AboutSkillArea = () => {
    return (
        <div className="tp-skill-area pt-120">
            <div className="container">
                <div className="row justify-content-center mb-45">
                    <div className="col-lg-9 text-center">
                        <span className="ca-team-subtitle text-uppercase d-inline-block mb-15">
                            <span>[ </span>Our Valued Clients<span> ]</span>
                        </span>
                        <h2
                            className="tp-section-title tp-ff-sequel-semi-bold mb-15"
                            style={{ fontSize: "clamp(26px, 3.6vw, 48px)", lineHeight: 1.2 }}
                        >
                            Trusted by Leading{" "}
                            <span
                                style={{
                                    background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                Brands &amp; Enterprises
                            </span>
                        </h2>
                        <p className="mb-0 mx-auto" style={{ color: "#64748b", maxWidth: "640px", fontSize: "15.5px" }}>
                            Featured corporate, banking, logistics, fashion, and FMCG partners we serve across Pakistan.
                        </p>
                    </div>
                </div>
                <div className="row">
                    {brands.map((brand) => (
                        <div
                            key={brand.id}
                            className="col-xl-2 col-lg-4 col-md-4 col-sm-6"
                        >
                            <div
                                className="tp-skill-item d-flex flex-column mb-25 align-items-center tp_fade_anim"
                                data-delay={brand.delay}
                            >
                                <div className="tp-skill-icon mb-20 d-flex align-items-center justify-content-center" style={{ width: "84px", height: "64px" }}>
                                    <Image
                                        className="img-fluid"
                                        width={84}
                                        height={64}
                                        src={brand.icon}
                                        alt={brand.name}
                                        style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }}
                                    />
                                </div>
                                <span className="tp-skill-text">{brand.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutSkillArea;

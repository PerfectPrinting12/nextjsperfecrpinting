import AboutSkillArea from "@/components/skill/AboutSkillArea";
import DigitalStudioBrand from "@/components/brand/DigitalStudioBrand";
import AboutMeTestimonial from "@/components/testimonial/AboutMeTestimonial";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Our Clients & Partners - Perfect Printing Solution Karachi",
    description:
        "Commercial printing and custom packaging portfolio serving corporate, retail, food, and apparel brands across Karachi and Pakistan.",
    path: "/clients",
});

export default function ClientsPage() {
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Clients", path: "/clients" },
    ]);

    return (
        <main style={{ paddingTop: "140px" }}>
            <JsonLd data={breadcrumb} />
            <div className="container pt-50">
                <div className="text-center mb-20">
                    <span className="tp-about-subtitle text-uppercase d-inline-block mb-10">
                        [ Our Partners ]
                    </span>
                    <h1 className="tp-section-title tp-ff-sequel-semi-bold fs-72">
                        Trusted Brands &amp; Clients
                    </h1>
                </div>
            </div>
            <AboutSkillArea />
            <DigitalStudioBrand />
            <AboutMeTestimonial />
        </main>
    );
}

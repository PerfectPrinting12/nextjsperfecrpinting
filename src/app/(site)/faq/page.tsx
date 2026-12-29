import FaqBreadcrumb from "@/components/breadcrumb/FaqBreadcrumb";
import FaqArea from "@/components/faq/FaqArea";
import AboutMeTestimonial from "@/components/testimonial/AboutMeTestimonial";
import JsonLd from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Printing & Packaging FAQs — Perfect Printing Solution Karachi",
    description:
        "Answers to common questions about custom printing MOQ, 3D mockups, finishing options, turnaround times, and nationwide delivery from Perfect Printing Solution.",
    path: "/faq",
});

export default function FaqPage() {
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
    ]);
    const faqSchema = buildFaqSchema(faqItems);

    return (
        <main>
            <JsonLd data={breadcrumb} />
            <JsonLd data={faqSchema} />
            <FaqBreadcrumb />
            <FaqArea />
            <AboutMeTestimonial />
        </main>
    );
}

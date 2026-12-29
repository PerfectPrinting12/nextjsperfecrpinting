import ContactMeArea from "@/components/contact/ContactMeArea";
import FaqArea from "@/components/faq/FaqArea";
import JsonLd from "@/components/seo/JsonLd";
import { faqItems } from "@/data/faq-data";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Bulk Order Inquiry - Wholesale Printing Rates | Perfect Printing Solution Karachi",
    description:
        "Request direct factory wholesale rates for bulk custom paper bags, packaging, visiting cards, stickers, and corporate stationery in Karachi, Pakistan.",
    path: "/bulk-order",
});

export default function BulkOrderPage() {
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Bulk Order", path: "/bulk-order" },
    ]);
    const faqSchema = buildFaqSchema(faqItems);

    return (
        <main>
            <JsonLd data={breadcrumb} />
            <JsonLd data={faqSchema} />
            <ContactMeArea
                title="Bulk Printing & Wholesale Quote."
                breadcrumb="Bulk Order"
                inquiryType="bulk-order"
            />
            <FaqArea />
        </main>
    );
}

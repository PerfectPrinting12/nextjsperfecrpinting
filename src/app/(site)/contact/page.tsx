import ContactMeArea from "@/components/contact/ContactMeArea";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildOrganizationAndLocalBusinessSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Contact Perfect Printing Solution — New Chali, Karachi",
    description:
        "Contact Perfect Printing Solution at Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi. Call or WhatsApp +92 307 2920710 for custom printing quotes.",
    path: "/contact",
});

export default function ContactPage() {
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact Us", path: "/contact" },
    ]);
    const localSchema = buildOrganizationAndLocalBusinessSchema();

    return (
        <main>
            <JsonLd data={breadcrumb} />
            <JsonLd data={localSchema} />
            <ContactMeArea />
        </main>
    );
}

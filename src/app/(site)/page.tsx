import PrintopHeroSection from "@/components/hero/PrintopHeroSection";
import DigitalStudioBrand from "@/components/brand/DigitalStudioBrand";
import PersonalPortfolioAbout from "@/components/about/PersonalPortfolioAbout";
import MotionGraphicPortfolio from "@/components/portfolio/MotionGraphicPortfolio";
import ShopRelatedProduct from "@/components/product/ShopRelatedProduct";
import MotionGraphicAward from "@/components/award/MotionGraphicAward";
import MotionGraphicGallery from "@/components/gallery/MotionGraphicGallery";
import DigitalStudioTeamAndTestimonials from "@/components/testimonial/DigitalStudioTeamAndTestimonials";
import JsonLd from "@/components/seo/JsonLd";
import { BUSINESS_INFO } from "@/lib/seo/business";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildOrganizationAndLocalBusinessSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "Printing Press in Karachi — Perfect Printing Solution",
    description: BUSINESS_INFO.defaultDescription,
    path: "/",
});

export default function HomePage() {
    const orgSchema = buildOrganizationAndLocalBusinessSchema();
    return (
        <main>
            <JsonLd data={orgSchema} />
            <PrintopHeroSection />
            <DigitalStudioBrand />
            <PersonalPortfolioAbout />
            <MotionGraphicPortfolio />
            <ShopRelatedProduct />
            <MotionGraphicAward />
            <MotionGraphicGallery />
            <DigitalStudioTeamAndTestimonials />
        </main>
    );
}

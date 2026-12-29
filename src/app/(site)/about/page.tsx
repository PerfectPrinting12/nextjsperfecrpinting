import AboutMeTestimonial from "@/components/testimonial/AboutMeTestimonial";
import AboutMeResumeTwo from "@/components/resume/AboutMeResumeTwo";
import AboutSkillArea from "@/components/skill/AboutSkillArea";
import AboutMeResume from "@/components/resume/AboutMeResume";
import AboutMeArea from "@/components/about/AboutMeArea";
import MotionGraphicAbout from "@/components/about/MotionGraphicAbout";
import AboutMeBlog from "@/components/blog/AboutMeBlog";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";
import { Metadata } from "next";

export const metadata: Metadata = buildPageMetadata({
    title: "About Perfect Printing Solution — Karachi Printing & Packaging",
    description:
        "Learn about Perfect Printing Solution in New Chali, Karachi — commercial offset and digital printing, custom paper bags, stationery, and packaging across Pakistan.",
    path: "/about",
});

export default function AboutPage() {
    const breadcrumb = buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
    ]);

    return (
        <main>
            <JsonLd data={breadcrumb} />
            <AboutMeArea />
            <MotionGraphicAbout />
            <AboutMeResume />
            <AboutSkillArea />
            <AboutMeResumeTwo />
            <AboutMeTestimonial />
            <AboutMeBlog />
        </main>
    );
}

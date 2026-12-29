import productsData from "@/data/product-data";
import { BUSINESS_INFO, CATEGORIES } from "@/lib/seo/business";
import { computeReadabilityStats, sanitizeCliches } from "./humanizer";
import { validateSeoDraft, ValidationResult } from "./validator";

export interface TopicQueueItem {
    id: string;
    cluster: string;
    title: string;
    primaryKeyword: string;
    slug: string;
    proposedPath: string;
    targetPath: string;
    relatedImageBrief: string;
    month: number;
    status: string;
    searchIntent: string;
}

export interface GeneratedDraft {
    slug: string;
    title: string;
    description: string;
    category: string;
    primaryKeyword: string;
    targetPath: string;
    image: string;
    imageAlt: string;
    readTime: string;
    sections: { heading: string; body: string[] }[];
    faqs: { question: string; answer: string }[];
    relatedLinks: { label: string; href: string }[];
    humanizerStats: {
        clichesRemoved: number;
        avgSentenceWords: number;
        sentenceLengthSpread: number;
    };
    validation: ValidationResult;
    generationMode: "llm" | "verified-template";
}

export function normalizeTargetPath(rawPath: string): string {
    if (rawPath === "/product/brouchers-pamphlets") return "/product/brochures-pamphlets";
    if (rawPath === "/product/courier-Bags-Flyers") return "/product/courier-bags-flyers";
    if (rawPath === "/product/business-cards") return "/product/premium-visiting-cards";
    return rawPath;
}

export function selectVerifiedProductContext(targetPath: string, cluster: string) {
    const normalized = normalizeTargetPath(targetPath);
    const slugMatch = normalized.startsWith("/product/")
        ? productsData.find((p) => p.slug === normalized.replace("/product/", ""))
        : undefined;

    const catSlug = normalized.startsWith("/category/")
        ? normalized.replace("/category/", "")
        : slugMatch?.categorySlug;

    const catProducts = catSlug
        ? productsData.filter((p) => p.categorySlug === catSlug)
        : productsData.filter(
              (p) =>
                  p.title.toLowerCase().includes(cluster.toLowerCase()) ||
                  p.category.toLowerCase().includes(cluster.toLowerCase())
          );

    const primaryProduct = slugMatch || catProducts[0] || productsData[0];
    const categoryInfo = CATEGORIES.find((c) => c.slug === (catSlug || primaryProduct.categorySlug));

    const relatedLinks: { label: string; href: string }[] = [];
    if (slugMatch) {
        relatedLinks.push({ label: slugMatch.title, href: `/product/${slugMatch.slug}` });
    }
    if (categoryInfo) {
        relatedLinks.push({ label: categoryInfo.name, href: `/category/${categoryInfo.slug}` });
    }
    for (const p of catProducts.slice(0, 2)) {
        const href = `/product/${p.slug}`;
        if (!relatedLinks.some((l) => l.href === href)) {
            relatedLinks.push({ label: p.title, href });
        }
    }
    relatedLinks.push({ label: "Request Custom Quote", href: "/bulk-order" });

    return {
        normalizedTargetPath: normalized,
        primaryProduct,
        categoryName: categoryInfo?.name || primaryProduct.category,
        relatedLinks: relatedLinks.slice(0, 4),
    };
}

export async function draftSeoArticle(
    topic: TopicQueueItem,
    existingSlugs: string[],
    existingKeywords: string[]
): Promise<GeneratedDraft> {
    const ctx = selectVerifiedProductContext(topic.targetPath, topic.cluster);
    const prod = ctx.primaryProduct;

    let sections: { heading: string; body: string[] }[] = [
        {
            heading: `Direct Answer: ${topic.title}`,
            body: [
                `For businesses in Karachi and across Pakistan evaluating ${topic.primaryKeyword}, the right choice depends on order quantity, surface durability, and finishing requirements. ${prod.description}`,
                `At ${BUSINESS_INFO.name} (${BUSINESS_INFO.address.shortText}), our prepress team reviews your artwork dimensions, bleed margins, and material options before offset or digital production begins.`,
            ],
        },
        {
            heading: "Key Specifications & Material Considerations",
            body: [
                `When preparing an order for ${ctx.categoryName.toLowerCase()}, confirm finished dimensions, paper or substrate thickness, lamination (matte or gloss), and quantity tier early in the quotation stage.`,
                `Requesting a digital proof or vector dieline before press plates are made helps prevent trimming errors and ensures consistent CMYK or Pantone color reproduction across repeat batches.`,
            ],
        },
        {
            heading: "Artwork & Ordering Checklist for Karachi & Nationwide Delivery",
            body: [
                `Export print-ready artwork as high-resolution PDF, AI, or CorelDraw files with outlined fonts and standard bleed margins. Share your target quantity and delivery city when requesting a quotation so our team can confirm production lead times.`,
                `For wholesale or custom branding inquiries, reach our New Chali team on ${BUSINESS_INFO.phone} or submit specifications through our bulk order page.`,
            ],
        },
    ];

    let faqs: { question: string; answer: string }[] = [
        {
            question: `What artwork format is required for ${prod.title.toLowerCase()}?`,
            answer: "Submit vector PDF, AI, EPS, or CorelDraw files with fonts converted to curves and CMYK color mode.",
        },
        {
            question: `How can I request a quote for ${topic.primaryKeyword}?`,
            answer: `Share your dimensions, quantity, and finish preferences via our Bulk Order form or WhatsApp (${BUSINESS_INFO.phone}) for an accurate quotation.`,
        },
    ];

    let description = `Practical buyer guide on ${topic.primaryKeyword} for Pakistani businesses — material options, artwork preparation, and custom ordering tips from ${BUSINESS_INFO.name} Karachi.`;
    if (description.length > 165) {
        description = description.slice(0, 162).trim() + "...";
    }

    let generationMode: "llm" | "verified-template" = "verified-template";

    // Optional server-side Gemini drafting if GEMINI_API_KEY is configured
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
        try {
            const prompt = `Write a factual, concise, helpful B2B printing guide in natural English for Pakistani businesses.
Title: ${topic.title}
Primary keyword: ${topic.primaryKeyword}
Verified product context: ${prod.title} — ${prod.description}
Verified business: ${BUSINESS_INFO.name}, ${BUSINESS_INFO.address.fullText}, Phone: ${BUSINESS_INFO.phone}.
Rules: Do NOT invent any prices, Rs./PKR numbers, fake reviews, ISO certifications, or unsupported guarantees.
Return strict JSON with keys: description (110-155 chars), sections (array of 3 objects {heading, body: string[]}), faqs (array of 2 objects {question, answer}).`;

            const res = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }],
                        generationConfig: { responseMimeType: "application/json" },
                    }),
                }
            );
            if (res.ok) {
                const json = await res.json();
                const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (rawText) {
                    const parsed = JSON.parse(rawText);
                    if (Array.isArray(parsed.sections) && parsed.sections.length >= 3) {
                        sections = parsed.sections;
                        if (typeof parsed.description === "string" && parsed.description.length >= 70) {
                            description = parsed.description.slice(0, 165);
                        }
                        if (Array.isArray(parsed.faqs) && parsed.faqs.length >= 1) {
                            faqs = parsed.faqs;
                        }
                        generationMode = "llm";
                    }
                }
            }
        } catch {
            // Fall back safely to verified-template
        }
    }

    // Run local zero-credit Cliche Sanitizer (F:\latest\formation inspired)
    let totalCliches = 0;
    const descClean = sanitizeCliches(description);
    description = descClean.cleaned;
    totalCliches += descClean.replacementsCount;

    sections = sections.map((sec) => ({
        heading: sanitizeCliches(sec.heading).cleaned,
        body: sec.body.map((para) => {
            const c = sanitizeCliches(para);
            totalCliches += c.replacementsCount;
            return c.cleaned;
        }),
    }));

    const fullText = sections.flatMap((s) => s.body).join(" ");
    const readability = computeReadabilityStats(fullText);

    const validation = validateSeoDraft({
        slug: topic.slug,
        title: topic.title,
        description,
        primaryKeyword: topic.primaryKeyword,
        targetPath: ctx.normalizedTargetPath,
        sections,
        relatedLinks: ctx.relatedLinks,
        existingSlugs,
        existingKeywords,
    });

    return {
        slug: topic.slug,
        title: topic.title,
        description,
        category: ctx.categoryName,
        primaryKeyword: topic.primaryKeyword,
        targetPath: ctx.normalizedTargetPath,
        image: prod.image,
        imageAlt: `${prod.title} — ${topic.title}`,
        readTime: "4 min read",
        sections,
        faqs,
        relatedLinks: ctx.relatedLinks,
        humanizerStats: {
            clichesRemoved: totalCliches,
            avgSentenceWords: readability.avgSentenceWords,
            sentenceLengthSpread: readability.sentenceLengthSpread,
        },
        validation,
        generationMode,
    };
}

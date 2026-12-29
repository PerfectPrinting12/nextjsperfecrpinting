import { blogArticles } from "@/content/blog/posts";

export interface DraftValidationInput {
    slug: string;
    title: string;
    description: string;
    primaryKeyword: string;
    targetPath: string;
    sections: { heading: string; body: string[] }[];
    relatedLinks: { label: string; href: string }[];
    existingSlugs?: string[];
    existingKeywords?: string[];
}

export interface ValidationResult {
    passed: boolean;
    errors: string[];
    warnings: string[];
}

const FORBIDDEN_PATTERNS: { pattern: RegExp; reason: string }[] = [
    { pattern: /\b(TODO|TBD|FIXME|lorem ipsum|Cunnet|Jessica Lindstrom|Velmora)\b/i, reason: "Contains placeholder or legacy template text" },
    { pattern: /\b(4\.9\s*\/\s*5|84\s*reviews|4\.8\s*\/\s*5|86\+\s*reviews)\b/i, reason: "Contains unverified legacy review counts" },
    { pattern: /\b(Rs\.?|PKR|\$)\s*\d[\d,]*/i, reason: "Contains hardcoded price claim (quote-only/verified pricing policy)" },
    { pattern: /\b(100%\s*guaranteed\s*#1|lowest\s*price\s*in\s*world|ISO\s*9001\s*certified)\b/i, reason: "Contains unverified manufacturing/ranking claim" },
];

export function validateSeoDraft(input: DraftValidationInput): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    // 1. Duplicate slug / cannibalization check
    const staticSlugs = new Set(blogArticles.map((a) => a.slug.toLowerCase()));
    const allExistingSlugs = new Set([
        ...staticSlugs,
        ...(input.existingSlugs || []).map((s) => s.toLowerCase()),
    ]);

    if (allExistingSlugs.has(input.slug.toLowerCase())) {
        errors.push(`Duplicate slug detected: "${input.slug}" already exists.`);
    }

    const kwNorm = input.primaryKeyword.trim().toLowerCase();
    if (
        (input.existingKeywords || []).some((k) => k.trim().toLowerCase() === kwNorm)
    ) {
        errors.push(`Keyword cannibalization: "${input.primaryKeyword}" is already targeted by another article.`);
    }

    // 2. Structural & SEO completeness
    if (!input.title || input.title.length < 15 || input.title.length > 90) {
        warnings.push("Title length should ideally be between 15 and 90 characters.");
    }
    if (!input.description || input.description.length < 70 || input.description.length > 170) {
        warnings.push("Meta description should ideally be between 70 and 170 characters.");
    }
    if (!input.sections || input.sections.length < 3) {
        errors.push("Article must contain at least 3 structured sections (including Direct Answer & FAQ/Checklist).");
    }
    if (!input.relatedLinks || input.relatedLinks.length < 2) {
        errors.push("Article must include at least 2 internal product/category links.");
    }
    if (!input.relatedLinks.some((l) => l.href === input.targetPath || l.href.startsWith("/product/") || l.href.startsWith("/category/"))) {
        errors.push("Article must link to at least one commercial product or category page.");
    }

    // 3. Factual accuracy & anti-fabrication scan
    const fullText = [
        input.title,
        input.description,
        ...input.sections.flatMap((s) => [s.heading, ...s.body]),
    ].join("\n");

    for (const rule of FORBIDDEN_PATTERNS) {
        if (rule.pattern.test(fullText)) {
            errors.push(`Quality gate failed: ${rule.reason}`);
        }
    }

    const wordCount = fullText.split(/\s+/).filter(Boolean).length;
    if (wordCount < 180) {
        errors.push(`Article too thin (${wordCount} words). Minimum 180 words required.`);
    }

    return {
        passed: errors.length === 0,
        errors,
        warnings,
    };
}

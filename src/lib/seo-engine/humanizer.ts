/**
 * Local zero-credit Cliche Sanitizer & Readability Enhancer
 * Adapted from F:\latest\formation\cliche_sanitizer.py & burstiness_enhancer.py
 */

const AI_CLICHE_REPLACEMENTS: [RegExp, string][] = [
    [/\bin today['’]s fast-paced (world|digital landscape|business environment|market),?\s*/gi, "In Pakistan's retail and corporate market, "],
    [/\bdelve into\b/gi, "examine"],
    [/\bdelve\b/gi, "review"],
    [/\btapestry of\b/gi, "mix of"],
    [/\bunlock the (power|potential|secrets) of\b/gi, "get practical results from"],
    [/\bgame-changer\b/gi, "practical upgrade"],
    [/\bgame-changing\b/gi, "practical"],
    [/\belevate your brand\b/gi, "improve your brand presentation"],
    [/\belevate\b/gi, "improve"],
    [/\bseamless(ly)?\b/gi, "smooth$1"],
    [/\bleverage\b/gi, "use"],
    [/\bmoreover,?\s*/gi, "Also, "],
    [/\bfurthermore,?\s*/gi, "In addition, "],
    [/\bin conclusion,?\s*/gi, "To summarize, "],
    [/\bultimately,?\s*/gi, "In practice, "],
    [/\btestament to\b/gi, "clear sign of"],
    [/\bcutting-edge\b/gi, "modern"],
    [/\bstate-of-the-art\b/gi, "commercial-grade"],
    [/\bholistic approach\b/gi, "complete workflow"],
];

export function stripUnsafeHtml(text: string): string {
    return text
        .replace(/<script[\s\S]*?<\/script>/gi, "")
        .replace(/<style[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\bon\w+\s*=\s*["'][^"']*["']/gi, "")
        .replace(/javascript:/gi, "");
}

export function sanitizeCliches(text: string): { cleaned: string; replacementsCount: number } {
    let cleaned = stripUnsafeHtml(text);
    let replacementsCount = 0;

    for (const [pattern, replacement] of AI_CLICHE_REPLACEMENTS) {
        const matches = cleaned.match(pattern);
        if (matches) {
            replacementsCount += matches.length;
            cleaned = cleaned.replace(pattern, replacement);
        }
    }

    cleaned = cleaned.replace(/\s{2,}/g, " ").trim();
    return { cleaned, replacementsCount };
}

export function computeReadabilityStats(text: string) {
    const sentences = text
        .split(/[.!?]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    const lengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
    const avgLength = lengths.length
        ? lengths.reduce((a, b) => a + b, 0) / lengths.length
        : 0;
    const minLen = lengths.length ? Math.min(...lengths) : 0;
    const maxLen = lengths.length ? Math.max(...lengths) : 0;

    return {
        sentenceCount: sentences.length,
        avgSentenceWords: Number(avgLength.toFixed(1)),
        sentenceLengthSpread: maxLen - minLen,
    };
}

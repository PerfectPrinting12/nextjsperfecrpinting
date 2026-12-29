import crypto from "node:crypto";

export type SearchIntent = "informational" | "commercial" | "transactional" | "navigational";

export function classifySearchIntent(query: string): SearchIntent {
    const q = query.toLowerCase();
    if (/perfect printing|contact|address|phone|location|new chali/.test(q)) {
        return "navigational";
    }
    if (/price|cost|quote|bulk|wholesale|order|buy|near me|rates/.test(q)) {
        return "transactional";
    }
    if (/vs|size|guide|checklist|how to|what|difference|gsm|wording|design/.test(q)) {
        return "informational";
    }
    return "commercial";
}

export interface GscStatusResult {
    configured: boolean;
    siteUrl?: string;
    reason?: string;
    rows?: {
        keys: string[];
        clicks: number;
        impressions: number;
        ctr: number;
        position: number;
    }[];
}

async function getGoogleAccessToken(serviceAccountJson: string): Promise<string> {
    const sa = JSON.parse(serviceAccountJson);
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
    const claimSet = Buffer.from(
        JSON.stringify({
            iss: sa.client_email,
            scope: "https://www.googleapis.com/auth/webmasters.readonly",
            aud: "https://oauth2.googleapis.com/token",
            exp: now + 3600,
            iat: now,
        })
    ).toString("base64url");

    const signInput = `${header}.${claimSet}`;
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(signInput);
    const signature = signer.sign(sa.private_key, "base64url");
    const jwt = `${signInput}.${signature}`;

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: jwt,
        }),
    });
    const tokenJson = await tokenRes.json();
    if (!tokenRes.ok || !tokenJson.access_token) {
        throw new Error(tokenJson.error_description || "Failed to obtain Google OAuth token");
    }
    return tokenJson.access_token;
}

export async function fetchGscSearchAnalytics(days = 28): Promise<GscStatusResult> {
    const saJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
    const siteUrl = process.env.GSC_SITE_URL;

    if (!saJson || !siteUrl) {
        return {
            configured: false,
            reason: "GOOGLE_SERVICE_ACCOUNT_JSON and GSC_SITE_URL environment variables are not configured.",
        };
    }

    try {
        const accessToken = await getGoogleAccessToken(saJson);
        const end = new Date();
        const start = new Date(end.getTime() - days * 86400 * 1000);
        const fmt = (d: Date) => d.toISOString().slice(0, 10);

        const apiUrl = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
            siteUrl
        )}/searchAnalytics/query`;

        const res = await fetch(apiUrl, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                startDate: fmt(start),
                endDate: fmt(end),
                dimensions: ["query", "page"],
                rowLimit: 100,
            }),
        });
        const data = await res.json();
        if (!res.ok) {
            return {
                configured: true,
                siteUrl,
                reason: data?.error?.message || "GSC API request failed",
            };
        }

        return {
            configured: true,
            siteUrl,
            rows: data.rows || [],
        };
    } catch (err: unknown) {
        return {
            configured: true,
            siteUrl,
            reason: err instanceof Error ? err.message : "GSC API error",
        };
    }
}

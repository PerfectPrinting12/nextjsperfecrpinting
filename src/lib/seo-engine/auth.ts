import { NextRequest } from "next/server";

export interface VerifiedAdminUser {
    uid: string;
    email: string;
}

/**
 * Verifies a Firebase Auth ID token sent in Authorization: Bearer <token>
 * using Firebase Identity Toolkit accounts:lookup (server-side).
 */
export async function verifyAdminRequest(req: NextRequest): Promise<VerifiedAdminUser | null> {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) return null;

    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) return null;

    try {
        const res = await fetch(
            `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idToken: token }),
            }
        );
        if (!res.ok) return null;
        const data = await res.json();
        const user = data?.users?.[0];
        if (!user?.email) return null;

        const email = String(user.email).toLowerCase();
        const isAllowed =
            email.startsWith("admin@") || email === "info@perfectprintingsolution.com";
        if (!isAllowed) return null;

        return { uid: user.localId, email };
    } catch {
        return null;
    }
}

export function verifyCronRequest(req: NextRequest): boolean {
    const secret = process.env.CRON_SECRET;
    if (!secret) return false;
    const auth = req.headers.get("authorization") || "";
    const headerSecret = req.headers.get("x-cron-secret") || "";
    return auth === `Bearer ${secret}` || headerSecret === secret;
}

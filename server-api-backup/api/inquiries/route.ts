import { NextRequest, NextResponse } from "next/server";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { checkRateLimit, getClientIp } from "@/lib/seo-engine/rate-limit";

const ALLOWED_TYPES = new Set(["contact", "bulk-order", "product-lead"]);

export async function POST(req: NextRequest) {
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`inquiries:${ip}`, 10, 60_000)) {
        return NextResponse.json(
            { error: "Too many inquiry requests. Please wait a minute and try again." },
            { status: 429 }
        );
    }

    try {
        const body = (await req.json()) as Record<string, unknown>;

        // Honeypot spam check
        if (typeof body.website_hp === "string" && body.website_hp.trim().length > 0) {
            return NextResponse.json({ ok: true });
        }

        const type = String(body.type || "contact");
        const name = String(body.name || "").trim();
        const phone = String(body.phone || "").trim();
        const email = String(body.email || "").trim();
        const company = String(body.company || "").trim();
        const quantityTier = String(body.quantityTier || "").trim();
        const message = String(body.message || "").trim();
        const pagePath = String(body.pagePath || "/").slice(0, 200);
        const productSlug = String(body.productSlug || "").slice(0, 140);
        const sku = String(body.sku || "").slice(0, 100);
        const rawProducts = Array.isArray(body.products) ? body.products : [];
        const products = rawProducts
            .map((p) => String(p).trim().slice(0, 120))
            .filter(Boolean)
            .slice(0, 15);

        if (!ALLOWED_TYPES.has(type)) {
            return NextResponse.json({ error: "Invalid inquiry type." }, { status: 400 });
        }
        if (name.length < 2 || name.length > 120) {
            return NextResponse.json({ error: "Name must be between 2 and 120 characters." }, { status: 400 });
        }
        if (phone.length < 7 || phone.length > 30) {
            return NextResponse.json({ error: "Valid phone/WhatsApp number is required." }, { status: 400 });
        }
        if (email && !/^\S+@\S+\.\S+$/.test(email)) {
            return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
        }
        if (products.length === 0) {
            return NextResponse.json({ error: "At least one product or service is required." }, { status: 400 });
        }
        if (message.length > 2000) {
            return NextResponse.json({ error: "Message is too long (max 2000 characters)." }, { status: 400 });
        }

        await addDoc(collection(db, "inquiries"), {
            type,
            status: "new",
            name,
            phone,
            email: email.slice(0, 150),
            company: company.slice(0, 150),
            products,
            quantityTier: quantityTier.slice(0, 60),
            productSlug,
            sku,
            message,
            pagePath,
            createdAt: serverTimestamp(),
        });

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Inquiry submission error:", err);
        return NextResponse.json({ error: "Failed to save inquiry." }, { status: 500 });
    }
}

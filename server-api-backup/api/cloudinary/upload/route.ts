import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/seo-engine/auth";
import { checkRateLimit, getClientIp } from "@/lib/seo-engine/rate-limit";

export async function POST(request: NextRequest) {
    const admin = await verifyAdminRequest(request);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const ip = getClientIp(request.headers);
    if (!checkRateLimit(`upload:${ip}`, 15, 60_000)) {
        return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    try {
        const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
        const apiKey = process.env.CLOUDINARY_API_KEY;
        const apiSecret = process.env.CLOUDINARY_API_SECRET;

        if (!cloudName || !apiKey || !apiSecret) {
            return NextResponse.json(
                { error: "Cloudinary credentials are not configured on the server." },
                { status: 500 }
            );
        }

        const formData = await request.formData();
        const file = formData.get("file");
        if (!(file instanceof File)) {
            return NextResponse.json({ error: "No image file provided." }, { status: 400 });
        }

        const folder = "perfectprinting/admin-uploads";
        const timestamp = Math.floor(Date.now() / 1000);
        const sigStr = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
        const signature = crypto.createHash("sha1").update(sigStr).digest("hex");

        const uploadForm = new FormData();
        uploadForm.append("file", file);
        uploadForm.append("api_key", apiKey);
        uploadForm.append("timestamp", String(timestamp));
        uploadForm.append("folder", folder);
        uploadForm.append("signature", signature);

        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
            method: "POST",
            body: uploadForm,
        });
        const data = await res.json();
        if (!res.ok) {
            return NextResponse.json(
                { error: data?.error?.message || "Cloudinary upload failed." },
                { status: res.status }
            );
        }

        const optimizedUrl = `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto/v${data.version}/${data.public_id}`;
        return NextResponse.json({ url: optimizedUrl, publicId: data.public_id });
    } catch (err) {
        console.error("Cloudinary upload error:", err);
        return NextResponse.json({ error: "Upload failed." }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { collection, doc, getDoc, getDocs, query, serverTimestamp, setDoc, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { verifyCronRequest } from "@/lib/seo-engine/auth";

function getKarachiDateString(date = new Date()): string {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Karachi",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(date);
}

export async function POST(req: NextRequest) {
    if (!verifyCronRequest(req)) {
        return NextResponse.json({ error: "Unauthorized cron request" }, { status: 401 });
    }

    try {
        const cfgSnap = await getDoc(doc(db, "seo_settings", "config"));
        const cfg = cfgSnap.exists() ? cfgSnap.data() : {};
        const maxPerRun = Number(cfg.maxDailyPublish || 2);

        const scheduledSnap = await getDocs(
            query(collection(db, "blogs"), where("status", "==", "scheduled"))
        );

        const now = Date.now();
        const due = scheduledSnap.docs
            .map((d) => ({ id: d.id, ...d.data() } as Record<string, unknown> & { id: string }))
            .filter((b) => {
                if (!b.approvedBy) return false; // Never publish unapproved content
                const rawSched = b.scheduledAt ? String(b.scheduledAt) : "";
                // Date-only values (YYYY-MM-DD) are evaluated at 00:00 Asia/Karachi (+05:00)
                const normalizedSched = /^\d{4}-\d{2}-\d{2}$/.test(rawSched)
                    ? `${rawSched}T00:00:00+05:00`
                    : rawSched;
                const ts = normalizedSched ? Date.parse(normalizedSched) : NaN;
                return !Number.isNaN(ts) && ts <= now;
            })
            .slice(0, maxPerRun);

        const karachiDate = getKarachiDateString();
        const publishedSlugs: string[] = [];

        for (const item of due) {
            await setDoc(
                doc(db, "blogs", item.id),
                {
                    status: "published",
                    publishedAt: karachiDate,
                    publishedBy: "scheduled-cron",
                    updatedAt: serverTimestamp(),
                },
                { merge: true }
            );
            if (item.topicId) {
                await setDoc(
                    doc(db, "seo_topics", String(item.topicId)),
                    { status: "published", updatedAt: serverTimestamp() },
                    { merge: true }
                );
            }
            revalidatePath(`/blog/${item.id}`);
            publishedSlugs.push(item.id);
        }

        if (publishedSlugs.length > 0) {
            revalidateTag("published-blogs", "max");
            revalidatePath("/blog");
            revalidatePath("/sitemap.xml");
            revalidatePath("/llms.txt");
        }

        await setDoc(doc(collection(db, "seo_logs")), {
            action: "cron_publish_run",
            karachiDate,
            publishedCount: publishedSlugs.length,
            publishedSlugs,
            createdAt: serverTimestamp(),
        });

        return NextResponse.json({
            ok: true,
            timezone: "Asia/Karachi",
            karachiDate,
            publishedCount: publishedSlugs.length,
            publishedSlugs,
        });
    } catch (err: unknown) {
        console.error("Cron publish error:", err);
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Cron publish failed" },
            { status: 500 }
        );
    }
}

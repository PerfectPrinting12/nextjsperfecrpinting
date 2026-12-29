import { NextRequest, NextResponse } from "next/server";
import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { verifyAdminRequest } from "@/lib/seo-engine/auth";
import { checkRateLimit, getClientIp } from "@/lib/seo-engine/rate-limit";
import { draftSeoArticle, TopicQueueItem } from "@/lib/seo-engine/drafter";

export async function POST(req: NextRequest) {
    const admin = await verifyAdminRequest(req);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`seo-draft:${ip}`, 20, 60_000)) {
        return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    try {
        const { topicId } = (await req.json()) as { topicId?: string };
        if (!topicId) {
            return NextResponse.json({ error: "topicId is required" }, { status: 400 });
        }

        const topicRef = doc(db, "seo_topics", topicId);
        const topicSnap = await getDoc(topicRef);
        if (!topicSnap.exists()) {
            return NextResponse.json({ error: "Topic not found in queue" }, { status: 404 });
        }
        const topic = topicSnap.data() as TopicQueueItem;

        // Check configurable limits
        const cfgSnap = await getDoc(doc(db, "seo_settings", "config"));
        const cfg = cfgSnap.exists() ? cfgSnap.data() : {};
        const maxDraftsPerRun = Number(cfg.maxDailyDrafts || 10);

        const [blogsSnap, topicsSnap] = await Promise.all([
            getDocs(collection(db, "blogs")),
            getDocs(collection(db, "seo_topics")),
        ]);

        const existingSlugs = blogsSnap.docs.map((d) => d.id);
        const existingKeywords = blogsSnap.docs
            .map((d) => String(d.data().primaryKeyword || ""))
            .filter(Boolean);

        // Allow re-drafting same topic slug if it's already in draft/planned
        const filteredSlugs = existingSlugs.filter((s) => s !== topic.slug);
        const filteredKeywords = existingKeywords.filter(
            (k) => k.toLowerCase() !== topic.primaryKeyword.toLowerCase()
        );

        const draft = await draftSeoArticle(topic, filteredSlugs, filteredKeywords);
        if (!draft.validation.passed) {
            await setDoc(doc(collection(db, "seo_logs")), {
                action: "draft_validation_failed",
                topicId: topic.id,
                slug: topic.slug,
                actor: admin.email,
                errors: draft.validation.errors,
                createdAt: serverTimestamp(),
            });
            return NextResponse.json(
                { error: "Draft failed quality/accuracy validation", validation: draft.validation },
                { status: 422 }
            );
        }

        const nowIso = new Date().toISOString().slice(0, 10);
        await setDoc(
            doc(db, "blogs", draft.slug),
            {
                ...draft,
                topicId: topic.id,
                month: topic.month,
                status: "draft",
                approvedBy: null,
                scheduledAt: null,
                publishedAt: nowIso,
                updatedAt: serverTimestamp(),
                previousVersion: null,
            },
            { merge: true }
        );

        await setDoc(
            topicRef,
            {
                status: "draft",
                lastDraftAt: serverTimestamp(),
                maxDailyDraftsApplied: maxDraftsPerRun,
            },
            { merge: true }
        );

        await setDoc(doc(collection(db, "seo_logs")), {
            action: "draft_generated",
            topicId: topic.id,
            slug: draft.slug,
            generationMode: draft.generationMode,
            clichesRemoved: draft.humanizerStats.clichesRemoved,
            actor: admin.email,
            createdAt: serverTimestamp(),
        });

        return NextResponse.json({
            ok: true,
            draft,
            totalTopicsInQueue: topicsSnap.size,
        });
    } catch (err: unknown) {
        console.error("SEO draft error:", err);
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Failed to generate draft" },
            { status: 500 }
        );
    }
}

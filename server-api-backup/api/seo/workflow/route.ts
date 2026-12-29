import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { collection, doc, runTransaction, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { verifyAdminRequest } from "@/lib/seo-engine/auth";
import { checkRateLimit, getClientIp } from "@/lib/seo-engine/rate-limit";

type WorkflowAction = "approve" | "schedule" | "publish" | "unpublish" | "rollback";

export async function POST(req: NextRequest) {
    const admin = await verifyAdminRequest(req);
    if (!admin) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const ip = getClientIp(req.headers);
    if (!checkRateLimit(`seo-workflow:${ip}`, 30, 60_000)) {
        return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
    }

    try {
        const { slug, topicId, action, scheduledAt } = (await req.json()) as {
            slug?: string;
            topicId?: string;
            action?: WorkflowAction;
            scheduledAt?: string;
        };

        if (!slug || !action) {
            return NextResponse.json({ error: "slug and action are required" }, { status: 400 });
        }

        const blogRef = doc(db, "blogs", slug);
        const lockRef = doc(db, "seo_locks", "publisher");

        const result = await runTransaction(db, async (tx) => {
            const blogSnap = await tx.get(blogRef);
            if (!blogSnap.exists()) {
                throw new Error("Article draft not found in Firestore.");
            }
            const current = blogSnap.data();
            const currentStatus = String(current.status || "draft");

            // Acquire transactional lock check
            const lockSnap = await tx.get(lockRef);
            const lockUntil = lockSnap.exists() ? Number(lockSnap.data().lockedUntil || 0) : 0;
            if (lockUntil > Date.now() && lockSnap.data()?.holder !== admin.uid) {
                throw new Error("Publishing lock is currently held by another operation. Retry shortly.");
            }

            tx.set(lockRef, {
                holder: admin.uid,
                lockedUntil: Date.now() + 10_000,
                updatedAt: serverTimestamp(),
            });

            let nextStatus = currentStatus;
            const updateData: Record<string, unknown> = {
                updatedAt: serverTimestamp(),
                previousVersion: {
                    status: currentStatus,
                    title: current.title,
                    description: current.description,
                },
            };

            if (action === "approve") {
                nextStatus = "approved";
                updateData.status = "approved";
                updateData.approvedBy = admin.email;
                updateData.approvedAt = serverTimestamp();
            } else if (action === "schedule") {
                if (currentStatus !== "approved" && currentStatus !== "scheduled") {
                    throw new Error("Only approved articles can be scheduled.");
                }
                if (!scheduledAt) {
                    throw new Error("scheduledAt ISO timestamp is required.");
                }
                nextStatus = "scheduled";
                updateData.status = "scheduled";
                updateData.scheduledAt = scheduledAt;
            } else if (action === "publish") {
                if (currentStatus !== "approved" && currentStatus !== "scheduled" && currentStatus !== "published") {
                    throw new Error("Editorial gate: article must be approved before publishing.");
                }
                nextStatus = "published";
                updateData.status = "published";
                updateData.publishedAt = new Date().toISOString().slice(0, 10);
                updateData.publishedBy = admin.email;
            } else if (action === "unpublish") {
                nextStatus = "approved";
                updateData.status = "approved";
            } else if (action === "rollback") {
                const prev = current.previousVersion;
                if (!prev) {
                    throw new Error("No previous version snapshot available to rollback.");
                }
                nextStatus = prev.status || "draft";
                updateData.status = nextStatus;
                updateData.title = prev.title || current.title;
                updateData.description = prev.description || current.description;
            }

            tx.set(blogRef, updateData, { merge: true });

            if (topicId) {
                tx.set(
                    doc(db, "seo_topics", topicId),
                    { status: nextStatus, updatedAt: serverTimestamp() },
                    { merge: true }
                );
            }

            tx.set(lockRef, { holder: null, lockedUntil: 0, updatedAt: serverTimestamp() });
            return { slug, nextStatus };
        });

        await setDoc(doc(collection(db, "seo_logs")), {
            action: `workflow_${action}`,
            slug: result.slug,
            nextStatus: result.nextStatus,
            actor: admin.email,
            createdAt: serverTimestamp(),
        });

        // Cache revalidation after publishing/unpublishing
        revalidateTag("published-blogs", "max");
        revalidatePath("/blog");
        revalidatePath(`/blog/${slug}`);
        revalidatePath("/sitemap.xml");
        revalidatePath("/llms.txt");

        return NextResponse.json({ ok: true, ...result });
    } catch (err: unknown) {
        console.error("Workflow error:", err);
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Workflow update failed" },
            { status: 400 }
        );
    }
}

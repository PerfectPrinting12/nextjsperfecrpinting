"use client";

import { useCallback, useEffect, useState } from "react";
import { addDoc, collection, doc, getDoc, getDocs, limit, orderBy, query, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { auth, db } from "@/lib/firebase";

interface TopicRow {
    id: string;
    cluster: string;
    title: string;
    primaryKeyword: string;
    slug: string;
    targetPath: string;
    month: number;
    status: string;
    searchIntent: string;
}

interface SeoLogRow {
    id: string;
    action: string;
    slug?: string;
    topicId?: string;
    actor?: string;
    nextStatus?: string;
    clichesRemoved?: number;
}

interface GscRecommendation {
    query: string;
    clicks: number;
    impressions: number;
    ctr: string;
    position: number;
    targetPath: string;
    intent: string;
    recommendation: string;
}

interface AiVisibilityRow {
    id: string;
    prompt: string;
    engine: string;
    citedUrl: string;
    accurate: boolean;
    checkedDate: string;
}

const DEFAULT_PROMPTS = [
    "printing press in Karachi",
    "where to get custom standees in Karachi",
    "bulk printed paper bags Pakistan",
    "vinyl sticker printing Karachi",
    "business card printer Karachi",
    "custom wedding invitations Karachi",
];

export default function AdminSeoEnginePage() {
    const [tab, setTab] = useState<"queue" | "gsc" | "ai" | "settings">("queue");
    const [topics, setTopics] = useState<TopicRow[]>([]);
    const [logs, setLogs] = useState<SeoLogRow[]>([]);
    const [aiChecks, setAiChecks] = useState<AiVisibilityRow[]>([]);
    const [monthFilter, setMonthFilter] = useState<number | "all">(1);
    const [statusFilter, setStatusFilter] = useState("all");
    const [busyId, setBusyId] = useState<string | null>(null);
    const [scheduleInputs, setScheduleInputs] = useState<Record<string, string>>({});

    const [gscState, setGscState] = useState<{
        configured: boolean;
        reason?: string;
        recommendations: GscRecommendation[];
    }>({ configured: false, recommendations: [] });

    const [limits, setLimits] = useState({
        month1Cap: 12,
        month2Cap: 16,
        month3Cap: 20,
        maxDailyDrafts: 10,
        maxDailyPublish: 2,
    });

    const [aiForm, setAiForm] = useState({
        prompt: DEFAULT_PROMPTS[0],
        engine: "ChatGPT Search",
        citedUrl: "",
        accurate: true,
    });

    const getAuthHeaders = async () => {
        const token = await auth.currentUser?.getIdToken();
        return {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        };
    };

    const loadAll = useCallback(async () => {
        try {
            const [topicSnap, logSnap, cfgSnap, aiSnap] = await Promise.all([
                getDocs(collection(db, "seo_topics")),
                getDocs(query(collection(db, "seo_logs"), orderBy("createdAt", "desc"), limit(30))),
                getDoc(doc(db, "seo_settings", "config")),
                getDocs(query(collection(db, "ai_visibility_checks"), orderBy("createdAt", "desc"), limit(25))),
            ]);

            const tList = topicSnap.docs.map((d) => d.data() as TopicRow);
            tList.sort((a, b) => a.id.localeCompare(b.id));
            setTopics(tList);

            setLogs(logSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SeoLogRow, "id">) })));
            if (cfgSnap.exists()) {
                setLimits((prev) => ({ ...prev, ...(cfgSnap.data() as Partial<typeof limits>) }));
            }
            setAiChecks(aiSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AiVisibilityRow, "id">) })));
        } catch (err) {
            console.error(err);
            toast.error("Failed to load SEO Engine data.");
        }
    }, []);

    const loadGsc = useCallback(async () => {
        try {
            const headers = await getAuthHeaders();
            const res = await fetch("/api/seo/gsc", { headers });
            if (res.ok) {
                const data = await res.json();
                setGscState({
                    configured: Boolean(data.gsc?.configured),
                    reason: data.gsc?.reason,
                    recommendations: data.baselineRecommendations || [],
                });
            }
        } catch (err) {
            console.error(err);
        }
    }, []);

    useEffect(() => {
        Promise.resolve().then(() => {
            void loadAll();
            void loadGsc();
        });
    }, [loadAll, loadGsc]);

    const handleDraft = async (topicId: string) => {
        setBusyId(topicId);
        try {
            const headers = await getAuthHeaders();
            const res = await fetch("/api/seo/draft", {
                method: "POST",
                headers,
                body: JSON.stringify({ topicId }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Draft failed");
            toast.success(
                `Draft generated (${data.draft.generationMode}, clichés removed: ${data.draft.humanizerStats.clichesRemoved})`
            );
            await loadAll();
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Failed to draft");
        } finally {
            setBusyId(null);
        }
    };

    const handleWorkflow = async (
        topic: TopicRow,
        action: "approve" | "schedule" | "publish" | "unpublish" | "rollback"
    ) => {
        setBusyId(topic.id);
        try {
            const headers = await getAuthHeaders();
            const scheduledAt = scheduleInputs[topic.id] || new Date(Date.now() + 86400_000).toISOString();
            const res = await fetch("/api/seo/workflow", {
                method: "POST",
                headers,
                body: JSON.stringify({ slug: topic.slug, topicId: topic.id, action, scheduledAt }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Workflow failed");
            toast.success(`Topic ${topic.id} -> ${data.nextStatus}`);
            await loadAll();
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Workflow error");
        } finally {
            setBusyId(null);
        }
    };

    const handleSaveLimits = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await setDoc(doc(db, "seo_settings", "config"), { ...limits, updatedAt: serverTimestamp() }, { merge: true });
            toast.success("SEO publishing limits saved!");
        } catch {
            toast.error("Failed to save limits.");
        }
    };

    const handleAddAiCheck = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, "ai_visibility_checks"), {
                ...aiForm,
                checkedDate: new Date().toISOString().slice(0, 10),
                createdAt: serverTimestamp(),
            });
            toast.success("AI visibility observation logged.");
            setAiForm({ ...aiForm, citedUrl: "" });
            await loadAll();
        } catch {
            toast.error("Failed to log AI observation.");
        }
    };

    const filteredTopics = topics.filter((t) => {
        if (monthFilter !== "all" && t.month !== monthFilter) return false;
        if (statusFilter !== "all" && t.status !== statusFilter) return false;
        return true;
    });

    const counts = {
        total: topics.length,
        draft: topics.filter((t) => t.status === "draft").length,
        approved: topics.filter((t) => t.status === "approved" || t.status === "scheduled").length,
        published: topics.filter((t) => t.status === "published").length,
    };

    return (
        <div className="container-fluid p-0">
            {/* Summary Cards */}
            <div className="row g-3 mb-4">
                <div className="col-md-3 col-6">
                    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                        <span className="small text-muted text-uppercase fw-semibold">48-Topic Queue</span>
                        <h2 className="h3 fw-bold mb-0">{counts.total}</h2>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                        <span className="small text-muted text-uppercase fw-semibold">Drafts Ready</span>
                        <h2 className="h3 fw-bold mb-0 text-primary">{counts.draft}</h2>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                        <span className="small text-muted text-uppercase fw-semibold">Approved / Scheduled</span>
                        <h2 className="h3 fw-bold mb-0 text-warning">{counts.approved}</h2>
                    </div>
                </div>
                <div className="col-md-3 col-6">
                    <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
                        <span className="small text-muted text-uppercase fw-semibold">Published Live</span>
                        <h2 className="h3 fw-bold mb-0 text-success">{counts.published}</h2>
                    </div>
                </div>
            </div>

            {/* Sub-navigation tabs */}
            <div className="btn-group mb-4">
                {[
                    { key: "queue", label: "48-Blog Queue & Workflow" },
                    { key: "gsc", label: "GSC & Opportunities" },
                    { key: "ai", label: "AI Visibility Monitor" },
                    { key: "settings", label: "Limits & Audit Logs" },
                ].map((t) => (
                    <button
                        key={t.key}
                        type="button"
                        className={`btn btn-sm ${tab === t.key ? "btn-dark" : "btn-outline-dark"}`}
                        onClick={() => setTab(t.key as typeof tab)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === "queue" && (
                <>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                        <select
                            className="form-select form-select-sm"
                            style={{ width: "auto" }}
                            value={monthFilter}
                            onChange={(e) => setMonthFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
                        >
                            <option value="all">All Months ({topics.length})</option>
                            <option value={1}>Month 1 (Target: 12)</option>
                            <option value={2}>Month 2 (Target: 16)</option>
                            <option value={3}>Month 3 (Target: 20)</option>
                        </select>
                        <select
                            className="form-select form-select-sm"
                            style={{ width: "auto" }}
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="all">All Statuses</option>
                            <option value="planned">Planned</option>
                            <option value="draft">Draft</option>
                            <option value="approved">Approved</option>
                            <option value="scheduled">Scheduled</option>
                            <option value="published">Published</option>
                        </select>
                    </div>

                    <div className="card border-0 shadow-sm rounded-4 bg-white">
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="ps-4">ID / Month</th>
                                        <th>Topic &amp; Primary Keyword</th>
                                        <th>Target Link</th>
                                        <th>Status</th>
                                        <th className="pe-4 text-end">Editorial Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTopics.map((t) => (
                                        <tr key={t.id}>
                                            <td className="ps-4">
                                                <div className="fw-semibold">{t.id}</div>
                                                <small className="text-muted">Month {t.month}</small>
                                            </td>
                                            <td>
                                                <div className="fw-semibold">{t.title}</div>
                                                <small className="text-muted">
                                                    {t.primaryKeyword} &bull; {t.searchIntent}
                                                </small>
                                            </td>
                                            <td className="small text-muted">{t.targetPath}</td>
                                            <td>
                                                <span
                                                    className={`badge text-uppercase ${
                                                        t.status === "published"
                                                            ? "bg-success"
                                                            : t.status === "approved" || t.status === "scheduled"
                                                            ? "bg-warning text-dark"
                                                            : t.status === "draft"
                                                            ? "bg-primary"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {t.status}
                                                </span>
                                            </td>
                                            <td className="pe-4 text-end">
                                                <div className="d-flex flex-wrap justify-content-end gap-1">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        disabled={busyId === t.id}
                                                        onClick={() => handleDraft(t.id)}
                                                    >
                                                        {busyId === t.id ? "..." : "Draft"}
                                                    </button>
                                                    {t.status === "draft" && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-warning"
                                                            disabled={busyId === t.id}
                                                            onClick={() => handleWorkflow(t, "approve")}
                                                        >
                                                            Approve
                                                        </button>
                                                    )}
                                                    {(t.status === "approved" || t.status === "scheduled") && (
                                                        <>
                                                            <input
                                                                type="date"
                                                                className="form-control form-control-sm"
                                                                style={{ width: "135px" }}
                                                                value={scheduleInputs[t.id] || ""}
                                                                onChange={(e) =>
                                                                    setScheduleInputs({ ...scheduleInputs, [t.id]: e.target.value })
                                                                }
                                                            />
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-outline-dark"
                                                                disabled={busyId === t.id}
                                                                onClick={() => handleWorkflow(t, "schedule")}
                                                            >
                                                                Schedule
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-sm btn-success"
                                                                disabled={busyId === t.id}
                                                                onClick={() => handleWorkflow(t, "publish")}
                                                            >
                                                                Publish
                                                            </button>
                                                        </>
                                                    )}
                                                    {t.status === "published" && (
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            disabled={busyId === t.id}
                                                            onClick={() => handleWorkflow(t, "unpublish")}
                                                        >
                                                            Unpublish
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}

            {tab === "gsc" && (
                <div className="d-flex flex-column gap-4">
                    <div className={`alert ${gscState.configured ? "alert-success" : "alert-warning"} rounded-4 mb-0`}>
                        <strong>Google Search Console API Status:</strong>{" "}
                        {gscState.configured
                            ? "Connected"
                            : `Not configured (${gscState.reason || "Add GOOGLE_SERVICE_ACCOUNT_JSON and GSC_SITE_URL in server env."})`}
                    </div>

                    <div className="card border-0 shadow-sm rounded-4 bg-white">
                        <div className="card-header bg-white border-bottom px-4 py-3">
                            <h3 className="h6 fw-bold mb-0">High-Impression Content Update Recommendations</h3>
                        </div>
                        <div className="table-responsive">
                            <table className="table table-hover align-middle mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th className="ps-4">Query</th>
                                        <th>Intent</th>
                                        <th>Impressions / Clicks</th>
                                        <th>Target Page</th>
                                        <th className="pe-4">Recommendation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {gscState.recommendations.map((r) => (
                                        <tr key={r.query}>
                                            <td className="ps-4 fw-semibold">{r.query}</td>
                                            <td><span className="badge bg-info text-dark">{r.intent}</span></td>
                                            <td className="small">{r.impressions} imp / {r.clicks} clicks ({r.ctr})</td>
                                            <td className="small text-muted">{r.targetPath}</td>
                                            <td className="pe-4 small">{r.recommendation}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {tab === "ai" && (
                <div className="row g-4">
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h3 className="h6 fw-bold mb-3">Log AI Brand Visibility Check</h3>
                            <form onSubmit={handleAddAiCheck} className="d-flex flex-column gap-3">
                                <div>
                                    <label className="form-label small fw-semibold">Target Prompt</label>
                                    <select
                                        className="form-select"
                                        value={aiForm.prompt}
                                        onChange={(e) => setAiForm({ ...aiForm, prompt: e.target.value })}
                                    >
                                        {DEFAULT_PROMPTS.map((p) => (
                                            <option key={p} value={p}>{p}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label small fw-semibold">AI Engine</label>
                                    <select
                                        className="form-select"
                                        value={aiForm.engine}
                                        onChange={(e) => setAiForm({ ...aiForm, engine: e.target.value })}
                                    >
                                        <option>ChatGPT Search</option>
                                        <option>Google AI Overviews</option>
                                        <option>Perplexity</option>
                                        <option>Claude</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="form-label small fw-semibold">Cited URL (if any)</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="https://www.perfectprintingsolution.com/..."
                                        value={aiForm.citedUrl}
                                        onChange={(e) => setAiForm({ ...aiForm, citedUrl: e.target.value })}
                                    />
                                </div>
                                <div className="form-check">
                                    <input
                                        id="ai-accurate"
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={aiForm.accurate}
                                        onChange={(e) => setAiForm({ ...aiForm, accurate: e.target.checked })}
                                    />
                                    <label htmlFor="ai-accurate" className="form-check-label small">
                                        Business facts &amp; contact details accurate
                                    </label>
                                </div>
                                <button type="submit" className="btn btn-dark">Save Observation</button>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4 bg-white">
                            <div className="card-header bg-white border-bottom px-4 py-3">
                                <h3 className="h6 fw-bold mb-0">Recent AI Visibility Observations</h3>
                            </div>
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4">Prompt</th>
                                            <th>Engine</th>
                                            <th>Cited URL</th>
                                            <th className="pe-4">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {aiChecks.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="text-center py-4 text-muted">
                                                    No AI visibility observations logged yet.
                                                </td>
                                            </tr>
                                        ) : (
                                            aiChecks.map((c) => (
                                                <tr key={c.id}>
                                                    <td className="ps-4 small fw-semibold">{c.prompt}</td>
                                                    <td className="small">{c.engine}</td>
                                                    <td className="small text-truncate" style={{ maxWidth: "180px" }}>{c.citedUrl || "Not cited"}</td>
                                                    <td className="pe-4 small text-muted">{c.checkedDate}</td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {tab === "settings" && (
                <div className="row g-4">
                    <div className="col-lg-5">
                        <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                            <h3 className="h6 fw-bold mb-3">Publishing &amp; Spending Limits</h3>
                            <form onSubmit={handleSaveLimits} className="row g-3">
                                <div className="col-4">
                                    <label className="form-label small fw-semibold">Month 1 Cap</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={limits.month1Cap}
                                        onChange={(e) => setLimits({ ...limits, month1Cap: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="col-4">
                                    <label className="form-label small fw-semibold">Month 2 Cap</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={limits.month2Cap}
                                        onChange={(e) => setLimits({ ...limits, month2Cap: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="col-4">
                                    <label className="form-label small fw-semibold">Month 3 Cap</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={limits.month3Cap}
                                        onChange={(e) => setLimits({ ...limits, month3Cap: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="col-6">
                                    <label className="form-label small fw-semibold">Max Daily Drafts</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={limits.maxDailyDrafts}
                                        onChange={(e) => setLimits({ ...limits, maxDailyDrafts: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="col-6">
                                    <label className="form-label small fw-semibold">Max Cron Publish / Run</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={limits.maxDailyPublish}
                                        onChange={(e) => setLimits({ ...limits, maxDailyPublish: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="col-12">
                                    <button type="submit" className="btn btn-dark">Save Limits</button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-7">
                        <div className="card border-0 shadow-sm rounded-4 bg-white">
                            <div className="card-header bg-white border-bottom px-4 py-3">
                                <h3 className="h6 fw-bold mb-0">Recent SEO Engine Logs</h3>
                            </div>
                            <div className="table-responsive">
                                <table className="table align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4">Action</th>
                                            <th>Slug / Topic</th>
                                            <th className="pe-4">Actor</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {logs.length === 0 ? (
                                            <tr>
                                                <td colSpan={3} className="text-center py-4 text-muted">No logs yet.</td>
                                            </tr>
                                        ) : (
                                            logs.map((l) => (
                                                <tr key={l.id}>
                                                    <td className="ps-4 small fw-semibold">{l.action}</td>
                                                    <td className="small text-muted">{l.slug || l.topicId || "—"}</td>
                                                    <td className="pe-4 small text-muted">{l.actor || "system"}</td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

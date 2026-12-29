"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, orderBy, query, updateDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "@/lib/firebase";

interface InquiryDoc {
    id: string;
    type?: "contact" | "bulk-order" | "product-lead";
    status?: string;
    name?: string;
    phone?: string;
    email?: string;
    company?: string;
    products?: string[];
    quantityTier?: string;
    targetBudget?: string;
    timeline?: string;
    message?: string;
    pagePath?: string;
}

const statuses = ["new", "in-progress", "quoted", "completed"];

export default function AdminInquiriesPage() {
    const [items, setItems] = useState<InquiryDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [typeFilter, setTypeFilter] = useState("all");

    const fetchInquiries = async () => {
        try {
            const snap = await getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc")));
            setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InquiryDoc, "id">) })));
        } catch (err) {
            console.error(err);
            toast.error("Failed to load inquiries.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => { void fetchInquiries(); });
    }, []);

    const handleStatusChange = async (id: string, status: string) => {
        try {
            await updateDoc(doc(db, "inquiries", id), { status });
            setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
            toast.success(`Status updated to ${status}`);
        } catch (err) {
            console.error(err);
            toast.error("Could not update status.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this inquiry permanently?")) return;
        try {
            await deleteDoc(doc(db, "inquiries", id));
            setItems((prev) => prev.filter((it) => it.id !== id));
            toast.success("Inquiry deleted.");
        } catch (err) {
            console.error(err);
            toast.error("Could not delete inquiry.");
        }
    };

    const filtered = items.filter((it) => typeFilter === "all" || it.type === typeFilter);

    const handleDownloadCsv = () => {
        if (filtered.length === 0) {
            toast.info("No leads to export.");
            return;
        }
        const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
        const headers = ["Name", "Phone", "Email", "Company", "Type", "Products", "Quantity", "Status", "Message", "Page"];
        const rows = filtered.map((it) => [
            esc(it.name),
            esc(it.phone),
            esc(it.email),
            esc(it.company),
            esc(it.type || "contact"),
            esc((it.products || []).join("; ")),
            esc(it.quantityTier),
            esc(it.status || "new"),
            esc(it.message),
            esc(it.pagePath),
        ].join(","));
        const csv = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `perfect-printing-leads-${new Date().toISOString().slice(0, 10)}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success(`Exported ${filtered.length} leads to CSV.`);
    };

    return (
        <div className="container-fluid p-0">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <div className="btn-group">
                    {[
                        { key: "all", label: `All (${items.length})` },
                        { key: "contact", label: "Contact" },
                        { key: "bulk-order", label: "Bulk Order" },
                        { key: "product-lead", label: "Product Leads" },
                    ].map((f) => (
                        <button
                            key={f.key}
                            type="button"
                            className={`btn btn-sm ${typeFilter === f.key ? "btn-dark" : "btn-outline-dark"}`}
                            onClick={() => setTypeFilter(f.key)}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
                <div className="d-flex gap-2">
                    <button type="button" className="btn btn-sm btn-success" onClick={handleDownloadCsv}>
                        <i className="fa-solid fa-download me-1" /> Export Leads (CSV)
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={fetchInquiries}>
                        Refresh
                    </button>
                </div>
            </div>

            <div className="card border-0 shadow-sm rounded-4 bg-white">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">Customer</th>
                                <th>Type</th>
                                <th>Products &amp; Qty</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th className="pe-4 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-4 text-muted">
                                        Loading inquiries...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-4 text-muted">
                                        No inquiries found.
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((item) => {
                                    const waNum = (item.phone || "").replace(/[^0-9]/g, "");
                                    const waHref = waNum
                                        ? `https://wa.me/${waNum}?text=${encodeURIComponent(
                                              `Hi ${item.name || ""}, thank you for contacting Perfect Printing Solution regarding ${(item.products || []).join(", ")}.`
                                          )}`
                                        : "";
                                    return (
                                        <tr key={item.id}>
                                            <td className="ps-4">
                                                <div className="fw-semibold">{item.name}</div>
                                                <div className="small text-muted">{item.phone}</div>
                                                <div className="small text-muted">{item.email}</div>
                                                {item.company && <div className="small text-primary">{item.company}</div>}
                                            </td>
                                            <td>
                                                <span
                                                    className={`badge ${
                                                        item.type === "bulk-order"
                                                            ? "bg-primary"
                                                            : item.type === "product-lead"
                                                            ? "bg-info text-dark"
                                                            : "bg-secondary"
                                                    }`}
                                                >
                                                    {item.type === "bulk-order"
                                                        ? "Bulk Order"
                                                        : item.type === "product-lead"
                                                        ? "Product Lead"
                                                        : "Contact"}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="small fw-medium">{(item.products || []).join(", ") || "—"}</div>
                                                <div className="small text-muted">Qty: {item.quantityTier || "—"}</div>
                                                {item.timeline && <div className="small text-muted">Timeline: {item.timeline}</div>}
                                            </td>
                                            <td style={{ maxWidth: "260px" }}>
                                                <p className="small mb-0 text-wrap">{item.message}</p>
                                            </td>
                                            <td>
                                                <select
                                                    className="form-select form-select-sm"
                                                    value={item.status || "new"}
                                                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                                                >
                                                    {statuses.map((s) => (
                                                        <option key={s} value={s}>
                                                            {s}
                                                        </option>
                                                    ))}
                                                </select>
                                            </td>
                                            <td className="pe-4 text-end">
                                                <div className="d-flex justify-content-end gap-2">
                                                    {waHref && (
                                                        <a
                                                            href={waHref}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="btn btn-sm btn-success"
                                                            title="Reply on WhatsApp"
                                                        >
                                                            <i className="fa-brands fa-whatsapp" />
                                                        </a>
                                                    )}
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleDelete(item.id)}
                                                        title="Delete"
                                                    >
                                                        <i className="fa-solid fa-trash" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

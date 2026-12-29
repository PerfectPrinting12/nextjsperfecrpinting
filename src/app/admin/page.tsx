"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface InquiryRow {
    id: string;
    type?: string;
    status?: string;
    name?: string;
    phone?: string;
    email?: string;
    quantityTier?: string;
    products?: string[];
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState({
        inquiries: 0,
        newInquiries: 0,
        products: 0,
        categories: 0,
        faqs: 0,
    });
    const [recentInquiries, setRecentInquiries] = useState<InquiryRow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const [inqSnap, prodSnap, catSnap, faqSnap] = await Promise.all([
                    getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc"), limit(50))),
                    getDocs(collection(db, "products")),
                    getDocs(collection(db, "categories")),
                    getDocs(collection(db, "faqs")),
                ]);

                const inqList: InquiryRow[] = inqSnap.docs.map((d) => ({
                    id: d.id,
                    ...(d.data() as Omit<InquiryRow, "id">),
                }));

                setStats({
                    inquiries: inqList.length,
                    newInquiries: inqList.filter((i) => i.status === "new" || !i.status).length,
                    products: prodSnap.size,
                    categories: catSnap.size,
                    faqs: faqSnap.size,
                });
                setRecentInquiries(inqList.slice(0, 8));
            } catch (err) {
                console.error("Dashboard load error:", err);
            } finally {
                setLoading(false);
            }
        }
        loadDashboard();
    }, []);

    return (
        <div className="container-fluid p-0">
            {/* Stat Cards */}
            <div className="row g-4 mb-4">
                <div className="col-xl-3 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                        <span className="text-muted fw-semibold text-uppercase mb-2" style={{ fontSize: "12px" }}>
                            Total Inquiries
                        </span>
                        <h2 className="fw-bold text-dark mb-1">{loading ? "..." : stats.inquiries}</h2>
                        <span className="text-danger fw-medium" style={{ fontSize: "13px" }}>
                            {stats.newInquiries} New / Unread
                        </span>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                        <span className="text-muted fw-semibold text-uppercase mb-2" style={{ fontSize: "12px" }}>
                            Products
                        </span>
                        <h2 className="fw-bold text-dark mb-1">{loading ? "..." : stats.products}</h2>
                        <span className="text-muted" style={{ fontSize: "13px" }}>
                            Synced with Firestore
                        </span>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                        <span className="text-muted fw-semibold text-uppercase mb-2" style={{ fontSize: "12px" }}>
                            Categories
                        </span>
                        <h2 className="fw-bold text-dark mb-1">{loading ? "..." : stats.categories}</h2>
                        <span className="text-muted" style={{ fontSize: "13px" }}>
                            Active product groups
                        </span>
                    </div>
                </div>
                <div className="col-xl-3 col-md-6">
                    <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
                        <span className="text-muted fw-semibold text-uppercase mb-2" style={{ fontSize: "12px" }}>
                            FAQs
                        </span>
                        <h2 className="fw-bold text-dark mb-1">{loading ? "..." : stats.faqs}</h2>
                        <span className="text-muted" style={{ fontSize: "13px" }}>
                            Published on FAQ &amp; Bulk Order
                        </span>
                    </div>
                </div>
            </div>

            {/* Recent Inquiries Table */}
            <div className="card border-0 shadow-sm rounded-4 bg-white">
                <div className="card-header bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between">
                    <h3 className="h6 mb-0 fw-bold">Recent Contact &amp; Bulk Order Inquiries</h3>
                    <Link href="/admin/inquiries" className="btn btn-sm btn-dark">
                        View All Inquiries
                    </Link>
                </div>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">Customer</th>
                                <th>Type</th>
                                <th>Phone</th>
                                <th>Products</th>
                                <th>Quantity</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-4 text-muted">
                                        Loading inquiries...
                                    </td>
                                </tr>
                            ) : recentInquiries.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-4 text-muted">
                                        No inquiries yet. Submissions from /contact and /bulk-order will appear here.
                                    </td>
                                </tr>
                            ) : (
                                recentInquiries.map((item) => (
                                    <tr key={item.id}>
                                        <td className="ps-4">
                                            <div className="fw-semibold">{item.name || "—"}</div>
                                            <small className="text-muted">{item.email}</small>
                                        </td>
                                        <td>
                                            <span className={`badge ${item.type === "bulk-order" ? "bg-primary" : "bg-secondary"}`}>
                                                {item.type === "bulk-order" ? "Bulk Order" : "Contact"}
                                            </span>
                                        </td>
                                        <td>{item.phone || "—"}</td>
                                        <td style={{ maxWidth: "240px" }} className="text-truncate">
                                            {(item.products || []).join(", ") || "—"}
                                        </td>
                                        <td>{item.quantityTier || "—"}</td>
                                        <td>
                                            <span className="badge bg-warning text-dark text-uppercase">
                                                {item.status || "new"}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

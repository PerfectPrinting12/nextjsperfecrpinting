"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "@/lib/firebase";

interface CategoryDoc {
    slug: string;
    name: string;
    order?: number;
    seoTitle?: string;
    seoDescription?: string;
}

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<CategoryDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<CategoryDoc | null>(null);

    const loadCategories = async () => {
        try {
            const snap = await getDocs(collection(db, "categories"));
            const list = snap.docs.map((d) => d.data() as CategoryDoc);
            list.sort((a, b) => (a.order || 0) - (b.order || 0));
            setCategories(list);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load categories.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => { void loadCategories(); });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editing) return;
        try {
            await setDoc(
                doc(db, "categories", editing.slug),
                { ...editing, updatedAt: serverTimestamp() },
                { merge: true }
            );
            toast.success("Category updated!");
            setEditing(null);
            loadCategories();
        } catch (err) {
            console.error(err);
            toast.error("Failed to update category.");
        }
    };

    return (
        <div className="container-fluid p-0">
            {editing && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                    <h3 className="h6 fw-bold mb-3">Edit Category: {editing.name}</h3>
                    <form onSubmit={handleSave} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label small fw-semibold">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.name}
                                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label small fw-semibold">SEO Title</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.seoTitle || ""}
                                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                            />
                        </div>
                        <div className="col-12">
                            <label className="form-label small fw-semibold">SEO Description</label>
                            <textarea
                                rows={2}
                                className="form-control"
                                value={editing.seoDescription || ""}
                                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-dark">Save</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setEditing(null)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card border-0 shadow-sm rounded-4 bg-white">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">Category</th>
                                <th>Slug</th>
                                <th>SEO Title</th>
                                <th className="pe-4 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="text-center py-4 text-muted">Loading categories...</td>
                                </tr>
                            ) : (
                                categories.map((c) => (
                                    <tr key={c.slug}>
                                        <td className="ps-4 fw-semibold">{c.name}</td>
                                        <td>/category/{c.slug}</td>
                                        <td className="small text-muted">{c.seoTitle}</td>
                                        <td className="pe-4 text-end">
                                            <button type="button" className="btn btn-sm btn-outline-dark" onClick={() => setEditing(c)}>
                                                Edit
                                            </button>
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

"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { auth, db } from "@/lib/firebase";

interface BlogDoc {
    slug: string;
    title: string;
    description: string;
    category: string;
    image: string;
    readTime: string;
    publishedAt: string;
    updatedAt?: unknown;
}

const emptyBlog: BlogDoc = {
    slug: "",
    title: "",
    description: "",
    category: "Printing Guides",
    image: "",
    readTime: "4 min read",
    publishedAt: new Date().toISOString().slice(0, 10),
};

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<BlogDoc | null>(null);
    const [uploading, setUploading] = useState(false);

    const loadPosts = async () => {
        try {
            const snap = await getDocs(collection(db, "blogs"));
            setPosts(snap.docs.map((d) => d.data() as BlogDoc));
        } catch (err) {
            console.error(err);
            toast.error("Failed to load blog posts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => { void loadPosts(); });
    }, []);

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !editing) return;
        setUploading(true);
        try {
            const token = await auth.currentUser?.getIdToken();
            const fd = new FormData();
            fd.append("file", file);
            const res = await fetch("/api/cloudinary/upload", {
                method: "POST",
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                body: fd,
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || "Upload failed");
            setEditing({ ...editing, image: data.url });
            toast.success("Cover image uploaded to Cloudinary!");
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editing) return;
        const cleanSlug = editing.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-");
        if (!cleanSlug || !editing.title.trim()) {
            toast.error("Title and slug are required.");
            return;
        }
        try {
            await setDoc(
                doc(db, "blogs", cleanSlug),
                { ...editing, slug: cleanSlug, updatedAt: serverTimestamp() },
                { merge: true }
            );
            toast.success("Blog guide saved!");
            setEditing(null);
            loadPosts();
        } catch (err) {
            console.error(err);
            toast.error("Failed to save blog guide.");
        }
    };

    const handleDelete = async (slug: string) => {
        if (!confirm(`Delete blog "${slug}"?`)) return;
        try {
            await deleteDoc(doc(db, "blogs", slug));
            setPosts((prev) => prev.filter((p) => p.slug !== slug));
            toast.success("Blog guide deleted.");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete blog guide.");
        }
    };

    return (
        <div className="container-fluid p-0">
            <div className="d-flex justify-content-end mb-4">
                <button type="button" className="btn btn-dark" onClick={() => setEditing({ ...emptyBlog })}>
                    + Add Blog Guide
                </button>
            </div>

            {editing && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                    <form onSubmit={handleSave} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label small fw-semibold">Title *</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.title}
                                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-6">
                            <label className="form-label small fw-semibold">Slug *</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.slug}
                                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label small fw-semibold">Category</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.category}
                                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                            />
                        </div>
                        <div className="col-md-8">
                            <label className="form-label small fw-semibold">Cover Image URL (or Upload)</label>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editing.image}
                                    onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                                />
                                <label className="btn btn-outline-primary mb-0">
                                    {uploading ? "Uploading..." : "Upload"}
                                    <input type="file" accept="image/*" hidden onChange={handleImageUpload} disabled={uploading} />
                                </label>
                            </div>
                        </div>
                        <div className="col-12">
                            <label className="form-label small fw-semibold">Meta Description / Summary</label>
                            <textarea
                                rows={3}
                                className="form-control"
                                value={editing.description}
                                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-dark" disabled={uploading}>Save</button>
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
                                <th className="ps-4">Guide Title</th>
                                <th>Category</th>
                                <th>Slug</th>
                                <th className="pe-4 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="text-center py-4 text-muted">Loading guides...</td>
                                </tr>
                            ) : posts.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center py-4 text-muted">No blog guides in Firestore yet.</td>
                                </tr>
                            ) : (
                                posts.map((p) => (
                                    <tr key={p.slug}>
                                        <td className="ps-4 fw-semibold">{p.title}</td>
                                        <td>{p.category}</td>
                                        <td className="small text-muted">/blog/{p.slug}</td>
                                        <td className="pe-4 text-end">
                                            <button type="button" className="btn btn-sm btn-outline-dark me-2" onClick={() => setEditing(p)}>
                                                Edit
                                            </button>
                                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.slug)}>
                                                Delete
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

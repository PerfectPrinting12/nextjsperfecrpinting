"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { auth, db } from "@/lib/firebase";
import { CATEGORIES } from "@/lib/seo/business";

interface ProductDoc {
    id: number;
    slug: string;
    title: string;
    category: string;
    categorySlug: string;
    sku: string;
    image: string;
    price: number;
    stock: string;
    badge?: string;
    description: string;
}

const emptyForm: ProductDoc = {
    id: 0,
    slug: "",
    title: "",
    category: "Boxes & Bags",
    categorySlug: "boxes-bags",
    sku: "",
    image: "",
    price: 0,
    stock: "In Stock",
    badge: "",
    description: "",
};

export default function AdminProductsPage() {
    const [products, setProducts] = useState<ProductDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [editing, setEditing] = useState<ProductDoc | null>(null);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false);

    const loadProducts = async () => {
        try {
            const snap = await getDocs(collection(db, "products"));
            const list = snap.docs.map((d) => d.data() as ProductDoc);
            list.sort((a, b) => (a.id || 0) - (b.id || 0));
            setProducts(list);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load products from Firestore.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => { void loadProducts(); });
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
            toast.success("Image uploaded to Cloudinary!");
        } catch (err: unknown) {
            toast.error(err instanceof Error ? err.message : "Image upload failed.");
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
        setSaving(true);
        try {
            const catObj = CATEGORIES.find((c) => c.slug === editing.categorySlug);
            const payload = {
                ...editing,
                id: editing.id || products.length + 1,
                slug: cleanSlug,
                category: catObj?.name || editing.category,
                categories: [catObj?.name || editing.category],
                sku: editing.sku || `PPS-${cleanSlug.toUpperCase()}`,
                gallery: editing.image ? [editing.image] : [],
                updatedAt: serverTimestamp(),
            };
            await setDoc(doc(db, "products", cleanSlug), payload, { merge: true });
            toast.success("Product saved to Firestore!");
            setEditing(null);
            await loadProducts();
        } catch (err) {
            console.error(err);
            toast.error("Failed to save product.");
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (slug: string) => {
        if (!confirm(`Delete product "${slug}" from Firestore?`)) return;
        try {
            await deleteDoc(doc(db, "products", slug));
            setProducts((prev) => prev.filter((p) => p.slug !== slug));
            toast.success("Product deleted.");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete product.");
        }
    };

    const filtered = products.filter(
        (p) =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.category.toLowerCase().includes(search.toLowerCase()) ||
            p.slug.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container-fluid p-0">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                <input
                    type="search"
                    className="form-control"
                    style={{ maxWidth: "320px" }}
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => setEditing({ ...emptyForm, id: products.length + 1 })}
                >
                    + Add New Product
                </button>
            </div>

            {editing && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
                    style={{ backgroundColor: "rgba(15, 23, 42, 0.65)", zIndex: 1060, overflowY: "auto" }}
                >
                    <div
                        className="card border-0 shadow-lg rounded-4 p-4 bg-white w-100"
                        style={{ maxWidth: "780px", maxHeight: "92vh", overflowY: "auto" }}
                    >
                        <div className="d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom">
                            <h3 className="h5 fw-bold mb-0">
                                {products.some((p) => p.slug === editing.slug) ? `Edit: ${editing.title}` : "Add New Product"}
                            </h3>
                            <button
                                type="button"
                                className="btn-close"
                                aria-label="Close"
                                onClick={() => setEditing(null)}
                            />
                        </div>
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
                                <label className="form-label small fw-semibold">URL Slug *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. rigid-gift-boxes"
                                    value={editing.slug}
                                    onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label small fw-semibold">Category</label>
                                <select
                                    className="form-select"
                                    value={editing.categorySlug}
                                    onChange={(e) => {
                                        const cat = CATEGORIES.find((c) => c.slug === e.target.value);
                                        setEditing({
                                            ...editing,
                                            categorySlug: e.target.value,
                                            category: cat?.name || e.target.value,
                                        });
                                    }}
                                >
                                    {CATEGORIES.map((c) => (
                                        <option key={c.slug} value={c.slug}>
                                            {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-4">
                                <label className="form-label small fw-semibold">Price (Rs. / 0 = Quote)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={editing.price}
                                    onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) || 0 })}
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label small fw-semibold">Stock Status</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={editing.stock}
                                    onChange={(e) => setEditing({ ...editing, stock: e.target.value })}
                                />
                            </div>
                            <div className="col-12">
                                <label className="form-label small fw-semibold">Product Image (Cloudinary / URL)</label>
                                <div className="d-flex flex-wrap align-items-center gap-2">
                                    {editing.image && (
                                        <img
                                            src={editing.image}
                                            alt={editing.title || "Preview"}
                                            width={48}
                                            height={48}
                                            style={{ objectFit: "contain", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}
                                        />
                                    )}
                                    <input
                                        type="text"
                                        className="form-control flex-grow-1"
                                        style={{ minWidth: "220px", width: "auto" }}
                                        value={editing.image}
                                        onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                                    />
                                    <label className="btn btn-outline-primary mb-0 flex-shrink-0">
                                        {uploading ? "Uploading..." : "Upload Image"}
                                        <input type="file" accept="image/*" hidden onChange={handleImageUpload} disabled={uploading} />
                                    </label>
                                </div>
                            </div>
                            <div className="col-12">
                                <label className="form-label small fw-semibold">Description</label>
                                <textarea
                                    rows={3}
                                    className="form-control"
                                    value={editing.description}
                                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                                />
                            </div>
                            <div className="col-12 d-flex justify-content-end gap-2 pt-2 border-top">
                                <button type="button" className="btn btn-outline-secondary" onClick={() => setEditing(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-dark px-4" disabled={saving || uploading}>
                                    {saving ? "Saving..." : "Save Product"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="card border-0 shadow-sm rounded-4 bg-white">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="ps-4">Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th className="pe-4 text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-4 text-muted">
                                        Loading products...
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((p) => (
                                    <tr key={p.slug}>
                                        <td className="ps-4">
                                            <div className="d-flex align-items-center gap-3">
                                                {p.image && (
                                                    <img
                                                        src={p.image}
                                                        alt={p.title}
                                                        width={44}
                                                        height={44}
                                                        style={{ objectFit: "contain", background: "#f8fafc", borderRadius: "8px" }}
                                                    />
                                                )}
                                                <div>
                                                    <div className="fw-semibold">{p.title}</div>
                                                    <small className="text-muted">/product/{p.slug}</small>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{p.category}</td>
                                        <td>{p.price > 0 ? `Rs. ${p.price.toLocaleString()}` : "Quote Only"}</td>
                                        <td>
                                            <span className="badge bg-success bg-opacity-10 text-success">{p.stock}</span>
                                        </td>
                                        <td className="pe-4 text-end">
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-dark me-2"
                                                onClick={() => setEditing(p)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDelete(p.slug)}
                                            >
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

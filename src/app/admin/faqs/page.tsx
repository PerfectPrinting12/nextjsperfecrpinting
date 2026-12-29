"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "@/lib/firebase";

interface FaqDoc {
    id: string;
    order?: number;
    question: string;
    answer: string;
}

export default function AdminFaqsPage() {
    const [faqs, setFaqs] = useState<FaqDoc[]>([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState<FaqDoc | null>(null);

    const loadFaqs = async () => {
        try {
            const snap = await getDocs(collection(db, "faqs"));
            const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FaqDoc, "id">) }));
            list.sort((a, b) => (a.order || 0) - (b.order || 0));
            setFaqs(list);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load FAQs.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => { void loadFaqs(); });
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editing) return;
        const id = editing.id || `faq-${Date.now()}`;
        try {
            await setDoc(doc(db, "faqs", id), { ...editing, id, updatedAt: serverTimestamp() }, { merge: true });
            toast.success("FAQ saved!");
            setEditing(null);
            loadFaqs();
        } catch (err) {
            console.error(err);
            toast.error("Failed to save FAQ.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this FAQ?")) return;
        try {
            await deleteDoc(doc(db, "faqs", id));
            setFaqs((prev) => prev.filter((f) => f.id !== id));
            toast.success("FAQ deleted.");
        } catch (err) {
            console.error(err);
            toast.error("Failed to delete FAQ.");
        }
    };

    return (
        <div className="container-fluid p-0">
            <div className="d-flex justify-content-end mb-4">
                <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => setEditing({ id: "", order: faqs.length + 1, question: "", answer: "" })}
                >
                    + Add FAQ
                </button>
            </div>

            {editing && (
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                    <form onSubmit={handleSave} className="row g-3">
                        <div className="col-12">
                            <label className="form-label small fw-semibold">Question</label>
                            <input
                                type="text"
                                className="form-control"
                                value={editing.question}
                                onChange={(e) => setEditing({ ...editing, question: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12">
                            <label className="form-label small fw-semibold">Answer</label>
                            <textarea
                                rows={3}
                                className="form-control"
                                value={editing.answer}
                                onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-12 d-flex gap-2">
                            <button type="submit" className="btn btn-dark">Save FAQ</button>
                            <button type="button" className="btn btn-outline-secondary" onClick={() => setEditing(null)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="d-flex flex-column gap-3">
                {loading ? (
                    <div className="card border-0 shadow-sm rounded-4 p-4 text-center text-muted">Loading FAQs...</div>
                ) : (
                    faqs.map((f) => (
                        <div key={f.id} className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                            <div className="d-flex justify-content-between align-items-start gap-3">
                                <div>
                                    <h3 className="h6 fw-bold mb-2">{f.question}</h3>
                                    <p className="mb-0 text-muted small">{f.answer}</p>
                                </div>
                                <div className="d-flex gap-2 flex-shrink-0">
                                    <button type="button" className="btn btn-sm btn-outline-dark" onClick={() => setEditing(f)}>
                                        Edit
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(f.id)}>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "@/lib/firebase";

interface BusinessSettings {
    name: string;
    url: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    hours?: string;
    cloudinaryCloudName: string;
    gaMeasurementId: string;
}

export default function AdminSettingsPage() {
    const [form, setForm] = useState<BusinessSettings>({
        name: "Perfect Printing Solution",
        url: "https://www.perfectprintingsolution.com",
        phone: "+92 307 2920710",
        whatsapp: "923072920710",
        email: "info@perfectprintingsolution.com",
        address: "Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi",
        hours: "",
        cloudinaryCloudName: "o5nfnkof",
        gaMeasurementId: "G-239VWYVG46",
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        async function load() {
            try {
                const snap = await getDoc(doc(db, "settings", "business"));
                if (snap.exists()) {
                    setForm((prev) => ({ ...prev, ...(snap.data() as Partial<BusinessSettings>) }));
                }
            } catch (err) {
                console.error(err);
            }
        }
        load();
    }, []);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await setDoc(
                doc(db, "settings", "business"),
                { ...form, updatedAt: serverTimestamp() },
                { merge: true }
            );
            toast.success("Business settings saved to Firestore!");
        } catch (err) {
            console.error(err);
            toast.error("Failed to save settings.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="container-fluid p-0">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: "820px" }}>
                <h2 className="h5 fw-bold mb-4">Business &amp; Integration Settings</h2>
                <form onSubmit={handleSave} className="row g-3">
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Business Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Canonical URL</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.url}
                            onChange={(e) => setForm({ ...form, url: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Phone</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">WhatsApp Number (digits only)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.whatsapp}
                            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Business Hours</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="e.g. Mon-Sat 10:00 AM - 8:00 PM"
                            value={form.hours || ""}
                            onChange={(e) => setForm({ ...form, hours: e.target.value })}
                        />
                    </div>
                    <div className="col-12">
                        <label className="form-label small fw-semibold">Address</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.address}
                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">Cloudinary Cloud Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.cloudinaryCloudName}
                            onChange={(e) => setForm({ ...form, cloudinaryCloudName: e.target.value })}
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label small fw-semibold">GA4 / Firebase Measurement ID</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.gaMeasurementId}
                            onChange={(e) => setForm({ ...form, gaMeasurementId: e.target.value })}
                        />
                    </div>
                    <div className="col-12 pt-2">
                        <button type="submit" className="btn btn-dark" disabled={saving}>
                            {saving ? "Saving..." : "Save Settings"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

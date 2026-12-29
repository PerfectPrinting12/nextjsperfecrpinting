"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function AdminLoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [resetMessage, setResetMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleResetPassword = async () => {
        setErrorMessage("");
        setResetMessage("");
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail || (!cleanEmail.startsWith("admin@") && cleanEmail !== "info@perfectprintingsolution.com")) {
            setErrorMessage("Enter your admin@... or info@perfectprintingsolution.com email first.");
            return;
        }
        setLoading(true);
        try {
            await sendPasswordResetEmail(auth, cleanEmail);
            setResetMessage(`Password reset email sent to ${cleanEmail}. Check your inbox/spam.`);
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Could not send reset email.";
            setErrorMessage(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage("");
        setLoading(true);
        try {
            const cleanEmail = email.trim().toLowerCase();
            if (!cleanEmail.startsWith("admin@") && cleanEmail !== "info@perfectprintingsolution.com") {
                throw new Error("Unauthorized email. Use your admin@... or info@perfectprintingsolution.com account.");
            }
            await signInWithEmailAndPassword(auth, cleanEmail, password);
            router.replace("/admin");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Login failed. Check your credentials.";
            setErrorMessage(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center p-3 position-relative overflow-hidden"
            style={{
                background: "radial-gradient(circle at top right, #1e293b 0%, #0f172a 55%, #09090b 100%)",
            }}
        >
            <div
                className="p-4 p-md-5 rounded-4 shadow-lg text-center w-100"
                style={{
                    maxWidth: "440px",
                    background: "rgba(15, 23, 42, 0.88)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    backdropFilter: "blur(16px)",
                }}
            >
                <div className="mb-4">
                    <h1 className="h3 fw-bold text-white mb-1">
                        Perfect{" "}
                        <span
                            style={{
                                background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            Printing
                        </span>
                    </h1>
                    <span className="text-uppercase" style={{ fontSize: "12px", color: "#94a3b8", letterSpacing: "0.1em" }}>
                        Control Panel Login
                    </span>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3 text-start">
                        <label htmlFor="admin-email" className="form-label fw-semibold" style={{ color: "#cbd5e1", fontSize: "13px" }}>
                            Admin Email
                        </label>
                        <input
                            id="admin-email"
                            type="email"
                            className="form-control bg-dark text-white border-secondary"
                            placeholder="admin@perfectprintingsolution.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <label htmlFor="admin-password" className="form-label fw-semibold mb-0" style={{ color: "#cbd5e1", fontSize: "13px" }}>
                                Password
                            </label>
                            <button
                                type="button"
                                onClick={handleResetPassword}
                                disabled={loading}
                                className="btn btn-link p-0 text-decoration-none"
                                style={{ fontSize: "12px", color: "#93c5fd" }}
                            >
                                Forgot / Reset Password?
                            </button>
                        </div>
                        <input
                            id="admin-password"
                            type="password"
                            className="form-control bg-dark text-white border-secondary"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {resetMessage && (
                        <div className="alert alert-success py-2 text-start" style={{ fontSize: "13px" }} role="status">
                            {resetMessage}
                        </div>
                    )}

                    {errorMessage && (
                        <div className="alert alert-danger py-2 text-start" style={{ fontSize: "13px" }} role="alert">
                            {errorMessage}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn w-100 py-2 fw-bold text-white border-0"
                        style={{
                            background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                            borderRadius: "10px",
                        }}
                    >
                        {loading ? "Signing in..." : "Log In to Control Panel"}
                    </button>
                </form>

                <div className="mt-4 pt-3 border-top border-secondary border-opacity-25">
                    <Link href="/" className="text-decoration-none" style={{ fontSize: "13px", color: "#94a3b8" }}>
                        &larr; Back to main website
                    </Link>
                </div>
            </div>
        </div>
    );
}

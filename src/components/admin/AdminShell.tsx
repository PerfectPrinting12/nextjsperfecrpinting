"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

const navItems = [
    { title: "Dashboard", path: "/admin", icon: "fa-solid fa-gauge" },
    { title: "SEO Engine (48)", path: "/admin/seo", icon: "fa-solid fa-wand-magic-sparkles" },
    { title: "Inquiries & Quotes", path: "/admin/inquiries", icon: "fa-solid fa-envelope" },
    { title: "Products", path: "/admin/products", icon: "fa-solid fa-box-open" },
    { title: "Categories", path: "/admin/categories", icon: "fa-solid fa-layer-group" },
    { title: "Blog Guides", path: "/admin/blog", icon: "fa-solid fa-newspaper" },
    { title: "FAQs", path: "/admin/faqs", icon: "fa-solid fa-circle-question" },
    { title: "Settings", path: "/admin/settings", icon: "fa-solid fa-gear" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const isLoginPage = pathname === "/admin/login";
    const [user, setUser] = useState<User | null>(null);
    const [checking, setChecking] = useState(!isLoginPage);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (isLoginPage) return;
        const unsub = onAuthStateChanged(auth, (firebaseUser) => {
            if (!firebaseUser) {
                setUser(null);
                setChecking(false);
                router.replace("/admin/login");
            } else {
                setUser(firebaseUser);
                setChecking(false);
            }
        });
        return () => unsub();
    }, [isLoginPage, router]);

    const handleLogout = async () => {
        await signOut(auth);
        router.replace("/admin/login");
    };

    if (isLoginPage) {
        return <>{children}</>;
    }

    if (checking || !user) {
        return (
            <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status" />
                    <p className="text-muted mb-0">Verifying admin session...</p>
                </div>
            </div>
        );
    }

    const activeNav =
        navItems.find((n) => (n.path === "/admin" ? pathname === "/admin" : pathname.startsWith(n.path))) ||
        navItems[0];

    return (
        <div className="pps-admin-wrapper d-flex min-vh-100" style={{ backgroundColor: "#f1f5f9" }}>
            <style>{`
                .pps-admin-sidebar {
                    width: 260px;
                    min-width: 260px;
                    background: #09090b;
                    border-right: 1px solid rgba(255, 255, 255, 0.08);
                    position: fixed;
                    top: 0;
                    left: 0;
                    bottom: 0;
                    z-index: 1050;
                    transition: transform 0.25s ease;
                }
                .pps-admin-main {
                    flex: 1 1 auto;
                    min-width: 0;
                    margin-left: 260px;
                    display: flex;
                    flex-direction: column;
                }
                @media (max-width: 767.98px) {
                    .pps-admin-sidebar {
                        transform: translateX(-100%);
                    }
                    .pps-admin-sidebar.open {
                        transform: translateX(0);
                    }
                    .pps-admin-main {
                        margin-left: 0;
                    }
                }
                .pps-admin-main .form-control,
                .pps-admin-main .form-select {
                    border-radius: 10px;
                    border-color: #cbd5e1;
                    padding: 0.55rem 0.85rem;
                    font-size: 14px;
                }
                .pps-admin-main .form-control:focus,
                .pps-admin-main .form-select:focus {
                    border-color: #5B6CFA;
                    box-shadow: 0 0 0 3px rgba(91, 108, 250, 0.15);
                }
                .pps-admin-main .table th {
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.04em;
                    color: #64748b;
                    font-weight: 600;
                    padding-top: 14px;
                    padding-bottom: 14px;
                }
                .pps-admin-main .table td {
                    padding-top: 14px;
                    padding-bottom: 14px;
                }
            `}</style>

            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="position-fixed top-0 start-0 w-100 h-100 d-md-none"
                    style={{ background: "rgba(0,0,0,0.45)", zIndex: 1040 }}
                />
            )}

            {/* Velmora-style Fixed Dark Sidebar */}
            <aside className={`pps-admin-sidebar d-flex flex-column justify-content-between text-white ${sidebarOpen ? "open" : ""}`}>
                <div>
                    <div className="d-flex align-items-center justify-content-between px-4 py-4 border-bottom border-secondary border-opacity-25">
                        <Link href="/admin" className="text-decoration-none">
                            <span className="fs-5 fw-bold text-white">
                                Perfect{" "}
                                <span
                                    style={{
                                        background: "linear-gradient(90deg, #FF4E8D 0%, #5B6CFA 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                    }}
                                >
                                    Admin
                                </span>
                            </span>
                        </Link>
                        <button
                            type="button"
                            className="btn btn-sm text-white d-md-none"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Close sidebar"
                        >
                            <i className="fa-solid fa-xmark" />
                        </button>
                    </div>

                    <nav className="p-3">
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                            {navItems.map((item) => {
                                const isActive =
                                    item.path === "/admin"
                                        ? pathname === "/admin"
                                        : pathname.startsWith(item.path);
                                return (
                                    <li key={item.path}>
                                        <Link
                                            href={item.path}
                                            onClick={() => setSidebarOpen(false)}
                                            className="d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none"
                                            style={{
                                                color: isActive ? "#ffffff" : "#94a3b8",
                                                background: isActive
                                                    ? "linear-gradient(90deg, rgba(255,78,141,0.22) 0%, rgba(91,108,250,0.28) 100%)"
                                                    : "transparent",
                                                borderLeft: isActive ? "3px solid #5B6CFA" : "3px solid transparent",
                                                fontWeight: isActive ? 600 : 500,
                                                fontSize: "14px",
                                            }}
                                        >
                                            <i className={item.icon} style={{ width: "18px" }} />
                                            <span>{item.title}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>

                {/* User Footer */}
                <div className="p-3 border-top border-secondary border-opacity-25">
                    <div className="d-flex align-items-center justify-content-between gap-2">
                        <div className="d-flex align-items-center gap-2 overflow-hidden">
                            <div
                                className="rounded-circle bg-white text-dark fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{ width: "34px", height: "34px", fontSize: "14px" }}
                            >
                                {(user.email?.[0] || "A").toUpperCase()}
                            </div>
                            <div className="text-truncate">
                                <div className="text-white fw-medium text-truncate" style={{ fontSize: "13px" }}>
                                    {user.email}
                                </div>
                                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Administrator</div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="btn btn-sm btn-outline-danger border-0"
                            title="Logout"
                        >
                            <i className="fa-solid fa-right-from-bracket" />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Panel */}
            <div className="pps-admin-main">
                <header
                    className="bg-white border-bottom px-3 px-md-4 py-3 d-flex align-items-center justify-content-between"
                    style={{ position: "sticky", top: 0, zIndex: 1020 }}
                >
                    <div className="d-flex align-items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="btn btn-light border d-md-none"
                            aria-label="Open menu"
                        >
                            <i className="fa-solid fa-bars" />
                        </button>
                        <h1 className="h5 mb-0 fw-semibold text-dark">{activeNav.title}</h1>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                        <Link
                            href="/"
                            target="_blank"
                            className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-2"
                        >
                            <i className="fa-solid fa-globe" />
                            <span className="d-none d-sm-inline">Visit Site</span>
                        </Link>
                        <Link href="/admin/products" className="btn btn-sm btn-dark">
                            + Manage Products
                        </Link>
                    </div>
                </header>

                <main className="p-3 p-md-4 flex-grow-1">{children}</main>
            </div>
        </div>
    );
}

"use client";

const items = [
    {
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
        ),
        text: "Karachi, Pakistan | 11AM - 7PM",
    },
    {
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
        ),
        text: "Delivery Across Pakistan (Karachi, Lahore, Islamabad & Nationwide)",
    },
    {
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#22c55e">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
            </svg>
        ),
        text: "Direct WhatsApp: +92 307 2920710",
        href: "https://api.whatsapp.com/send/?phone=923072920710&text=Hi%20Perfect%20Printing%20Solution,%20I%20have%20an%20inquiry",
    },
    {
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 6 2 18 2 18 9" />
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <rect x="6" y="14" width="12" height="8" />
            </svg>
        ),
        text: "Heidelberg 4-Color Offset & Precision Digital Printing",
    },
    {
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        text: "Quick 15-Minute Response Time",
    },
];

export default function TopAnnouncementBar() {
    const loopItems = [...items, ...items, ...items];

    return (
        <div
            className="pps-announcement-bar"
            style={{
                background: "#09090b",
                color: "#ffffff",
                height: "38px",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                position: "relative",
                zIndex: 100,
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                fontSize: "13px",
                fontWeight: 500,
            }}
        >
            <style>{`
                @keyframes ppsMarqueeScroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.333%); }
                }
                .pps-announcement-track {
                    display: flex;
                    align-items: center;
                    white-space: nowrap;
                    width: max-content;
                    animation: ppsMarqueeScroll 38s linear infinite;
                }
                .pps-announcement-bar:hover .pps-announcement-track {
                    animation-play-state: paused;
                }
            `}</style>

            <div className="pps-announcement-track">
                {loopItems.map((item, idx) => (
                    <span
                        key={idx}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "0 18px",
                        }}
                    >
                        <span style={{ display: "inline-flex", alignItems: "center" }}>{item.icon}</span>
                        {item.href ? (
                            <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: "#ffffff", textDecoration: "none", fontWeight: 600 }}
                            >
                                {item.text}
                            </a>
                        ) : (
                            <span>{item.text}</span>
                        )}
                        <span style={{ color: "#64748b", marginLeft: "18px" }}>•</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

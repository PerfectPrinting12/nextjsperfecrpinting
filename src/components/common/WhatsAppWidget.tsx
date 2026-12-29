"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function WhatsAppWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const [message, setMessage] = useState("Hello Perfect Printing Solution, I would like a quote for custom printing/packaging.");

    const primaryNumber = "923072920710"; // +92 307 2920710

    useEffect(() => {
        // Show tooltip briefly after 3 seconds to catch user attention
        const timer = setTimeout(() => {
            setShowTooltip(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const handleQuickChip = (text: string) => {
        setMessage(text);
        const encoded = encodeURIComponent(text);
        window.open(`https://wa.me/${primaryNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    };

    const handleSendMessage = () => {
        const encoded = encodeURIComponent(message || "Hello Perfect Printing Solution!");
        window.open(`https://wa.me/${primaryNumber}?text=${encoded}`, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="tp-whatsapp-widget">
            {/* Tooltip when popup is closed */}
            {!isOpen && showTooltip && (
                <div className="tp-whatsapp-tooltip">
                    <span onClick={() => setIsOpen(true)} style={{ cursor: "pointer" }}>
                        Need help? Chat with us
                    </span>
                    <button
                        type="button"
                        className="tp-whatsapp-tooltip-close"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowTooltip(false);
                        }}
                        aria-label="Dismiss chat prompt"
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* Chat Popup Box */}
            {isOpen && (
                <div className="tp-whatsapp-popup">
                    {/* Header */}
                    <div className="tp-whatsapp-popup-header">
                        <div className="tp-whatsapp-header-info">
                            <div className="tp-whatsapp-avatar">
                                <Image
                                    src="/assets/images/logo/favicon.webp"
                                    alt="Perfect Printing Support"
                                    width={44}
                                    height={44}
                                />
                                <span className="tp-online-dot"></span>
                            </div>
                            <div>
                                <h5>Perfect Printing Support</h5>
                                <span className="d-inline-flex align-items-center gap-1">
                                    <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#22c55e", display: "inline-block" }}></span>
                                    <span>Online | Replies in minutes</span>
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="tp-whatsapp-close"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close WhatsApp chat"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Body */}
                    <div className="tp-whatsapp-popup-body">
                        {/* Chat bubble */}
                        <div className="tp-whatsapp-chat-bubble">
                            <p>
                                <strong>Assalam-o-Alaikum!</strong>
                            </p>
                            <p>
                                Welcome to <strong>Perfect Printing Solution</strong>. How can we help you with custom printing &amp; packaging today?
                            </p>
                            <span className="tp-chat-time">Just now</span>
                        </div>

                        {/* Quick Prompt Chips */}
                        <div className="tp-whatsapp-chips">
                            <button
                                type="button"
                                className="d-inline-flex align-items-center"
                                onClick={() =>
                                    handleQuickChip(
                                        "Hi Perfect Printing Solution, I want a quote for Custom Boxes & Paper Bags."
                                    )
                                }
                            >
                                <span>Boxes &amp; Paper Bags Quote</span>
                            </button>
                            <button
                                type="button"
                                className="d-inline-flex align-items-center"
                                onClick={() =>
                                    handleQuickChip(
                                        "Hi Perfect Printing Solution, I want a quote for Business Stationery & Visiting Cards."
                                    )
                                }
                            >
                                <span>Visiting Cards &amp; Stationery</span>
                            </button>
                            <button
                                type="button"
                                className="d-inline-flex align-items-center"
                                onClick={() =>
                                    handleQuickChip(
                                        "Hi Perfect Printing Solution, I want to place a Bulk Wholesale Order."
                                    )
                                }
                            >
                                <span>Bulk Wholesale Order</span>
                            </button>
                        </div>

                        {/* Custom message input */}
                        <div className="tp-whatsapp-input-group mb-3">
                            <input
                                type="text"
                                className="form-control tp-whatsapp-input"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your message..."
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") handleSendMessage();
                                }}
                            />
                        </div>

                        {/* CTA Button */}
                        <button
                            type="button"
                            className="tp-whatsapp-cta-btn"
                            onClick={handleSendMessage}
                        >
                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            <span>Start WhatsApp Chat</span>
                        </button>

                        <div className="text-center mt-2" style={{ fontSize: "11px", color: "#667781" }}>
                            Or call directly: <strong>0325-3410758</strong> / <strong>0310-0979528</strong>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Floating Trigger Button */}
            <button
                type="button"
                className="tp-whatsapp-btn"
                onClick={() => {
                    setIsOpen(!isOpen);
                    setShowTooltip(false);
                }}
                onMouseEnter={() => setShowTooltip(true)}
                onMouseLeave={() => setShowTooltip(false)}
                aria-label="Open WhatsApp Support"
            >
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="tp-whatsapp-badge"></span>
            </button>
        </div>
    );
}

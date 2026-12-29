"use client";

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

export type AnalyticsEventName =
    | "quote_form_start"
    | "quote_submit_success"
    | "whatsapp_click"
    | "phone_click"
    | "email_click"
    | "product_view";

export function trackEvent(
    eventName: AnalyticsEventName,
    params?: Record<string, string | number | boolean | undefined>
) {
    if (typeof window === "undefined") return;
    if (typeof window.gtag === "function") {
        window.gtag("event", eventName, {
            page_path: window.location.pathname,
            ...params,
        });
    }
}

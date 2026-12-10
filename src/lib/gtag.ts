export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-JGCQ18685Y";
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const CALL_SEND_TO = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_SEND_TO || "";
export const WHATSAPP_SEND_TO = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_SEND_TO || "";
export const CONSENT_KEY = "veral_cookie_consent";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

export function hasAnalyticsConsent(): boolean {
    if (typeof window === "undefined") return false;
    try {
        return (
            localStorage.getItem(CONSENT_KEY) === "accepted" ||
            localStorage.getItem("cookie-consent") === "accepted"
        );
    } catch {
        return false;
    }
}

let lastPageViewKey = "";

export function updateConsent(accepted: boolean) {
    if (typeof window === "undefined" || !window.gtag) return;
    const v = accepted ? "granted" : "denied";
    window.gtag("consent", "update", {
        ad_storage: v,
        ad_user_data: v,
        ad_personalization: v,
        analytics_storage: v,
    });
    if (!accepted || !GA_ID) return;
    window.gtag("config", GA_ID, { send_page_view: false });
    lastPageViewKey = "";
    trackPageView();
}

export function trackPageView() {
    if (typeof window === "undefined" || !window.gtag) return;
    if (!hasAnalyticsConsent()) return;
    const page_path = window.location.pathname;
    const page_location = window.location.href;
    if (page_location === lastPageViewKey) return;
    lastPageViewKey = page_location;
    window.gtag("event", "page_view", {
        page_path,
        page_location,
        page_title: document.title,
    });
}

export function classifyContactHref(href: string): "phone_click" | "whatsapp_click" | null {
    const h = href.replace(/\s/g, "");
    if (/^tel:\+?905071651315(?:[?#]|$)/i.test(h)) return "phone_click";
    if (
        /^https?:\/\/wa\.me\/905071651315(?:[/?#&]|$)/i.test(h) ||
        /^https?:\/\/api\.whatsapp\.com\/send\?phone=905071651315(?:[/?#&]|$)/i.test(h)
    ) {
        return "whatsapp_click";
    }
    return null;
}

export function trackContactClick(type: "phone_click" | "whatsapp_click") {
    if (typeof window === "undefined" || !window.gtag) return;
    const page_path = window.location.pathname;
    window.gtag("event", type, { page_path });
    const sendTo = type === "phone_click" ? CALL_SEND_TO : WHATSAPP_SEND_TO;
    if (sendTo) window.gtag("event", "conversion", { send_to: sendTo, page_path });
}

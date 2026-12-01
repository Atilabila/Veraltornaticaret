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

export function updateConsent(accepted: boolean) {
    if (typeof window === "undefined" || !window.gtag) return;
    const v = accepted ? "granted" : "denied";
    window.gtag("consent", "update", {
        ad_storage: v,
        ad_user_data: v,
        ad_personalization: v,
        analytics_storage: v,
    });
}

export function trackContactClick(type: "phone_click" | "whatsapp_click") {
    if (typeof window === "undefined" || !window.gtag) return;
    const page_path = window.location.pathname;
    window.gtag("event", type, { page_path });
    const sendTo = type === "phone_click" ? CALL_SEND_TO : WHATSAPP_SEND_TO;
    if (sendTo) window.gtag("event", "conversion", { send_to: sendTo, page_path });
}

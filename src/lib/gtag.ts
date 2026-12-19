export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-JGCQ18685Y";
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const CALL_SEND_TO = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_SEND_TO || "";
export const WHATSAPP_SEND_TO = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_SEND_TO || "";
export const CONSENT_KEY = "veral_cookie_consent";
export const COOKIE_BANNER_EVENT = "veral:cookie-banner";
export const CONSENT_UPDATED_EVENT = "veral:consent-updated";

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

const lastContactEventAt: Record<string, number> = {};

function ensureGtag(): ((...args: unknown[]) => void) | null {
    if (typeof window === "undefined") return null;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
        // Google gtag.js requires the native Arguments object in dataLayer.
        const fallbackGtag = function gtag() {
            // eslint-disable-next-line prefer-rest-params
            window.dataLayer!.push(arguments);
        } as (...args: unknown[]) => void;
        window.gtag = fallbackGtag;
    }
    return window.gtag;
}

export function getGtagInitScript(): string {
    return `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
gtag('set','url_passthrough',true);
gtag('set','ads_data_redaction',true);
try{
  var c=localStorage.getItem('${CONSENT_KEY}')||localStorage.getItem('cookie-consent');
  if(c==='accepted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}
}catch(e){}
gtag('js',new Date());
gtag('config','${GA_ID}',{send_page_view:true,url_passthrough:true});
${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}
`;
}

export function inferServiceFromPath(pathname: string, hint?: string): string {
    const cleanHint = (hint || "").trim();
    if (cleanHint) return cleanHint;

    const path = (pathname || "/").toLowerCase();
    const serviceMatch = path.match(/^\/hizmetler\/([^/?#]+)/);
    if (serviceMatch?.[1]) return serviceMatch[1];

    if (path.includes("dosya-teli")) return "dosya-teli";
    if (path.includes("metal-poster") || path.includes("miknatisli-magnet")) return "metal-poster";
    if (path.includes("takvim-tenekesi")) return "takvim-tenekesi";
    if (path.includes("giyotin-kesim")) return "giyotin-kesim";
    if (path.includes("rulo-dilimleme")) return "rulo-dilimleme";
    if (path.includes("tef-zili")) return "tef-zili";
    if (path.includes("torna")) return "torna";
    if (path.startsWith("/blog")) return "blog";
    if (path.startsWith("/teklif-al")) return "teklif-al";
    if (path.startsWith("/sss")) return "sss";
    if (path.startsWith("/iletisim")) return "iletisim";
    if (path === "/") return "anasayfa";
    return "genel";
}

export function updateConsent(accepted: boolean) {
    const gtag = ensureGtag();
    if (!gtag) return;
    const v = accepted ? "granted" : "denied";
    gtag("consent", "update", {
        ad_storage: v,
        ad_user_data: v,
        ad_personalization: v,
        analytics_storage: v,
    });
    if (typeof window !== "undefined") {
        window.dispatchEvent(
            new CustomEvent(CONSENT_UPDATED_EVENT, { detail: { accepted } })
        );
    }
}

export function trackPageView(pagePath: string) {
    const gtag = ensureGtag();
    if (!gtag || typeof window === "undefined") return;
    gtag("event", "page_view", {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
    });
}

export function trackContactClick(
    type: "phone_click" | "whatsapp_click",
    opts?: { service?: string; pagePath?: string }
) {
    const gtag = ensureGtag();
    if (!gtag || typeof window === "undefined") return;

    const now = Date.now();
    if (now - (lastContactEventAt[type] || 0) < 500) return;
    lastContactEventAt[type] = now;

    const page_path = opts?.pagePath || window.location.pathname;
    const service = inferServiceFromPath(page_path, opts?.service);

    gtag("event", type, {
        event_category: "lead",
        page_path,
        service,
    });

    const sendTo = type === "phone_click" ? CALL_SEND_TO : WHATSAPP_SEND_TO;
    if (sendTo) {
        gtag("event", "conversion", {
            send_to: sendTo,
            event_category: "lead",
            page_path,
            service,
        });
    }
}

export function trackGenerateLead(opts?: {
    service?: string;
    quoteNumber?: string;
    source?: string;
    pagePath?: string;
}) {
    const gtag = ensureGtag();
    if (!gtag || typeof window === "undefined") return;

    const quoteNumber = (opts?.quoteNumber || "").trim();
    const dedupeKey = quoteNumber
        ? `veral_lead_sent:${quoteNumber}`
        : "veral_lead_sent:session";

    try {
        if (sessionStorage.getItem(dedupeKey)) return;
        const lastTs = Number(sessionStorage.getItem("veral_lead_last_ts") || "0");
        if (!quoteNumber && lastTs && Date.now() - lastTs < 5 * 60 * 1000) return;
        sessionStorage.setItem(dedupeKey, "1");
        sessionStorage.setItem("veral_lead_last_ts", String(Date.now()));
    } catch {
        // sessionStorage may be unavailable in strict privacy modes
    }

    const page_path = opts?.pagePath || window.location.pathname;
    const service = inferServiceFromPath(page_path, opts?.service);

    gtag("event", "generate_lead", {
        event_category: "lead",
        page_path,
        service,
        lead_source: opts?.source || "quote_form",
        ...(quoteNumber ? { quote_number: quoteNumber } : {}),
    });
}

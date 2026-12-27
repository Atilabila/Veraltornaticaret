/** Yayın adresi, marka kimliği ve sitede görünen kurumsal iletişim bilgileri. */

export const SITE_ORIGIN = "https://www.veralteneketicaret.com";
export const SITE_NAME = "Veral Torna & Teneke Ticaret";
export const SITE_FOUNDING_YEAR = "1983";
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const SITE_PHONE_DISPLAY = "0507 165 13 15";
export const SITE_PHONE_E164 = "+905071651315";
export const SITE_WHATSAPP = "905071651315";
export const SITE_EMAIL = "veraltornatic@hotmail.com";
export const SITE_INSTAGRAM_HANDLE = "veralteneketicaret";
export const SITE_INSTAGRAM = "https://www.instagram.com/veralteneketicaret/";

/** CMS veya eski @veralticaret tutamağını doğrulanmış Instagram hesabına çevirir. */
export function canonicalInstagramHandle(raw?: string | null): string {
    const handle = (raw || "").replace(/^@/, "").trim();
    if (!handle || handle.toLowerCase() === "veralticaret") {
        return SITE_INSTAGRAM_HANDLE;
    }
    return handle;
}

export const SITE_MAP = "https://maps.app.goo.gl/QqWJ6pVDPwgcFDDb9";
export const SITE_OPENS = "08:30";
export const SITE_CLOSES = "18:30";
export const SITE_HOURS_LABEL = `Pazartesi - Cumartesi ${SITE_OPENS} - ${SITE_CLOSES}`;

export const PRIVATE_PATHS = [
    "/admin",
    "/admin/",
    "/admin-login",
    "/api/admin/",
    "/api/auth/",
    "/api/indexnow",
    "/test",
    "/test-supabase",
    "/ui-playground",
    "/hesabim",
    "/siparis-sorgula",
    "/teklif-al/basarili",
];

export function absUrl(path: string): string {
    if (!path || path === "/") return SITE_ORIGIN;
    if (/^https?:\/\//i.test(path)) {
        return path
            .replace(/^https?:\/\/(?:www\.)?veralteneketicaret\.com/i, SITE_ORIGIN)
            .replace(/\/$/, "") || SITE_ORIGIN;
    }
    const clean = (path.startsWith("/") ? path : `/${path}`).replace(/\/$/, "");
    return `${SITE_ORIGIN}${clean}`;
}

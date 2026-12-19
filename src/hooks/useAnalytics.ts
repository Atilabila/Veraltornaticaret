"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, CONSENT_UPDATED_EVENT } from "@/lib/gtag";

function getSessionId(): string {
    if (typeof window === "undefined") return "";
    let sid = sessionStorage.getItem("veral_sid");
    if (!sid) {
        sid = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
        sessionStorage.setItem("veral_sid", sid);
    }
    return sid;
}

function hasAnalyticsConsent(): boolean {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(CONSENT_KEY) === "accepted" || localStorage.getItem("cookie-consent") === "accepted";
}

export function useAnalytics() {
    const pathname = usePathname();
    const lastPath = useRef("");

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;

        const recordVisit = () => {
            if (!hasAnalyticsConsent()) return;
            if (pathname === lastPath.current) return;
            lastPath.current = pathname;

            timer = setTimeout(() => {
                fetch("/api/visit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        pagePath: pathname,
                        pageTitle: document.title,
                        referrer: document.referrer || null,
                        sessionId: getSessionId(),
                    }),
                }).catch(() => { });
            }, 300);
        };

        recordVisit();

        const onConsentUpdated = (event: Event) => {
            const accepted = (event as CustomEvent<{ accepted?: boolean }>).detail?.accepted;
            if (accepted) recordVisit();
        };
        window.addEventListener(CONSENT_UPDATED_EVENT, onConsentUpdated);

        return () => {
            if (timer) clearTimeout(timer);
            window.removeEventListener(CONSENT_UPDATED_EVENT, onConsentUpdated);
        };
    }, [pathname]);
}

"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { GA_ID, trackContactClick, trackPageView } from "@/lib/gtag";

function classify(href: string): "phone_click" | "whatsapp_click" | null {
    const h = href.trim().replace(/\s/g, "");
    if (/^tel:/i.test(h)) return "phone_click";
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(h)) return "whatsapp_click";
    return null;
}

function extractServiceHint(el: Element | null, href: string): string | undefined {
    const attrService =
        el?.getAttribute("data-service") ||
        el?.closest?.("[data-service]")?.getAttribute("data-service");
    if (attrService) return attrService;

    try {
        const parsed = new URL(href, window.location.origin);
        const text = (parsed.searchParams.get("text") || "").toLowerCase();
        if (text.includes("dosya teli") || text.includes("akrep")) return "dosya-teli";
        if (text.includes("metal poster") || text.includes("uv") || text.includes("magnet")) return "metal-poster";
        if (text.includes("takvim")) return "takvim-tenekesi";
        if (text.includes("giyotin") || text.includes("sac kesim")) return "giyotin-kesim";
        if (text.includes("dilimleme") || text.includes("rulo")) return "rulo-dilimleme";
        if (text.includes("tef zili")) return "tef-zili";
        if (text.includes("torna")) return "torna";
    } catch {
        // Ignore malformed URLs (e.g. tel:)
    }
    return undefined;
}

export function Analytics() {
    const pathname = usePathname();
    const lastTrackedPath = useRef<string | null>(null);

    useEffect(() => {
        // Initial load page_view is fired reliably by gtag('config', GA_ID, { send_page_view: true })
        // from the synchronous head bootstrap script. Only emit SPA transitions here.
        if (lastTrackedPath.current === null) {
            lastTrackedPath.current = pathname;
            return;
        }
        if (lastTrackedPath.current === pathname) return;
        lastTrackedPath.current = pathname;
        trackPageView(pathname);
    }, [pathname]);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.("a[href]");
            if (!a) return;
            const href = a.getAttribute("href") || "";
            const type = classify(href);
            if (type) {
                trackContactClick(type, {
                    service: extractServiceHint(a, href),
                });
            }
        };
        document.addEventListener("click", onClick, true);

        const originalOpen = window.open;
        window.open = function (url?: string | URL, ...rest: unknown[]) {
            if (url) {
                const urlStr = String(url);
                const type = classify(urlStr);
                if (type) {
                    trackContactClick(type, {
                        service: extractServiceHint(null, urlStr),
                    });
                }
            }
            return (originalOpen as (...a: unknown[]) => Window | null).call(window, url, ...rest);
        } as typeof window.open;

        return () => {
            document.removeEventListener("click", onClick, true);
            window.open = originalOpen;
        };
    }, []);

    return (
        <Script
            id="gtag-js"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
        />
    );
}

"use client";

import Script from "next/script";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADS_ID, CONSENT_KEY, GA_ID, trackContactClick } from "@/lib/gtag";

const inlineInit = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{
  var c=localStorage.getItem('${CONSENT_KEY}')||localStorage.getItem('cookie-consent');
  if(c==='accepted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}
}catch(e){}
gtag('js',new Date());
gtag('config','${GA_ID}',{send_page_view:false});
${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}
`;

function classify(href: string): "phone_click" | "whatsapp_click" | null {
    const h = href.replace(/\s/g, "");
    if (/^tel:\+?905071651315$/i.test(h)) return "phone_click";
    if (/^https?:\/\/wa\.me\/905071651315/i.test(h)) return "whatsapp_click";
    return null;
}

export function Analytics() {
    const pathname = usePathname();

    useEffect(() => {
        window.gtag?.("event", "page_view", {
            page_path: pathname,
            page_location: window.location.href,
        });
    }, [pathname]);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.("a[href]");
            if (!a) return;
            const type = classify(a.getAttribute("href") || "");
            if (type) trackContactClick(type);
        };
        document.addEventListener("click", onClick, true);

        const originalOpen = window.open;
        window.open = function (url?: string | URL, ...rest: unknown[]) {
            if (url && classify(String(url)) === "whatsapp_click") {
                trackContactClick("whatsapp_click");
            }
            return (originalOpen as (...a: unknown[]) => Window | null).call(window, url, ...rest);
        } as typeof window.open;

        return () => {
            document.removeEventListener("click", onClick, true);
            window.open = originalOpen;
        };
    }, []);

    return (
        <>
            <Script id="gtag-init" strategy="afterInteractive">
                {inlineInit}
            </Script>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
                strategy="afterInteractive"
            />
        </>
    );
}

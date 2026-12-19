"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useContentStore } from "@/store/useContentStore";
import { publicWhatsappNumber } from "@/lib/contact";
import { COOKIE_BANNER_EVENT, trackContactClick } from "@/lib/gtag";

/** Masaüstünde floating; mobilde sticky bar’da WhatsApp var */
export const WhatsAppButton = () => {
    const { content } = useContentStore();
    const [bannerOpen, setBannerOpen] = useState(false);

    useEffect(() => {
        setBannerOpen(document.documentElement.dataset.cookieBanner === "open");
        const onBannerToggle = (event: Event) => {
            const visible = Boolean((event as CustomEvent<{ visible?: boolean }>).detail?.visible);
            setBannerOpen(visible);
        };
        window.addEventListener(COOKIE_BANNER_EVENT, onBannerToggle);
        return () => window.removeEventListener(COOKIE_BANNER_EVENT, onBannerToggle);
    }, []);

    const handleClick = () => {
        const phoneNumber = publicWhatsappNumber(content.whatsappNumber);
        const message = encodeURIComponent(
            content.whatsappMessage || "Merhaba, toptan seri ve özel üretim hakkında bilgi almak istiyorum."
        );
        trackContactClick("whatsapp_click");
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank", "noopener,noreferrer");
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            className={`whatsapp-button-perf group fixed right-4 z-[60] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#20BA5A] lg:flex ${
                bannerOpen ? "bottom-24 md:bottom-24" : "bottom-20 md:bottom-6"
            }`}
            aria-label="WhatsApp ile iletişime geç"
            style={{ transform: "translateZ(0)" }}
        >
            <MessageCircle className="h-7 w-7 transition-transform group-hover:scale-110" />
            <span className="whatsapp-pulse" aria-hidden />
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                @keyframes soft-pulse {
                    0% { transform: scale(1); opacity: 0.2; }
                    50% { transform: scale(1.2); opacity: 0.1; }
                    100% { transform: scale(1.4); opacity: 0; }
                }
                .whatsapp-pulse {
                    position: absolute;
                    inset: 0;
                    border-radius: 9999px;
                    background-color: #25D366;
                    animation: soft-pulse 3s infinite;
                    pointer-events: none;
                }
                @media (prefers-reduced-motion: reduce) {
                    .whatsapp-pulse { animation: none; }
                }
            `,
                }}
            />
        </button>
    );
};

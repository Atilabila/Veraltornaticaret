"use client";

import React, { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { ShieldCheck, X } from 'lucide-react';
import { COOKIE_BANNER_EVENT, CONSENT_KEY, updateConsent } from '@/lib/gtag';

function notifyBannerVisibility(visible: boolean) {
    if (typeof window === "undefined") return;
    document.documentElement.dataset.cookieBanner = visible ? "open" : "closed";
    window.dispatchEvent(
        new CustomEvent(COOKIE_BANNER_EVENT, { detail: { visible } })
    );
}

export const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(CONSENT_KEY) || localStorage.getItem('cookie-consent');
        if (!consent) {
            const timer = setTimeout(() => setIsVisible(true), 2000);
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        notifyBannerVisibility(isVisible);
        return () => {
            if (isVisible) notifyBannerVisibility(false);
        };
    }, [isVisible]);

    const handleAccept = () => {
        localStorage.setItem(CONSENT_KEY, 'accepted');
        updateConsent(true);
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem(CONSENT_KEY, 'declined');
        updateConsent(false);
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <m.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed bottom-0 left-0 right-0 z-[1000] pb-[env(safe-area-inset-bottom)]"
                >
                    <div className="bg-black/95 backdrop-blur-md border-t border-[var(--color-brand-accent)]/20 py-3 px-4 lg:px-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
                        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6">

                            <div className="flex items-center gap-3 text-center md:text-left flex-1">
                                <ShieldCheck className="w-5 h-5 text-[var(--color-brand-accent)] flex-shrink-0 hidden md:block" />
                                <p className="text-sm text-white/80 leading-snug">
                                    Çerezler siteyi çalıştırmak, ziyareti hatırlamak ve istatistik ölçümü için kullanılır.{" "}
                                    <a href="/cerez" className="underline underline-offset-2 hover:text-white">Çerez politikası</a>
                                </p>
                            </div>

                            <div className="flex items-center gap-2 w-full md:w-auto flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={handleDecline}
                                    className="inline-flex min-h-11 flex-1 items-center justify-center px-4 text-xs font-semibold text-white/80 hover:text-white transition-colors border border-white/20 hover:bg-atl-surface-2 md:flex-none"
                                >
                                    REDDET
                                </button>
                                <button
                                    type="button"
                                    onClick={handleAccept}
                                    className="inline-flex min-h-11 flex-1 items-center justify-center bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg hover:bg-atl-brass-light transition-colors md:flex-none"
                                >
                                    KABUL ET
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsVisible(false)}
                                    className="hidden h-11 w-11 items-center justify-center text-white/70 hover:text-white transition-colors md:inline-flex"
                                    aria-label="Kapat"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                        </div>
                    </div>
                </m.div>
            )}
        </AnimatePresence>
    );
};

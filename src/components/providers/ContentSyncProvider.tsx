"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useContentStore } from "@/store/useContentStore";
import { isSupabaseConfigured } from "@/lib/supabase/client";

/**
 * Content Sync Provider
 * Automatically fetches fresh content from Supabase on mount when a live backend is configured.
 * Short-circuits cleanly when Supabase is unconfigured or points to a decommissioned host.
 */
export function ContentSyncProvider({ children }: { children: React.ReactNode }) {
    const fetchContent = useContentStore((state) => state.fetchContent);
    const pathname = usePathname();

    useEffect(() => {
        if (!isSupabaseConfigured) return;

        // Fetch fresh content on mount
        fetchContent();

        // Don't poll on admin pages to prevent overwriting unsaved work
        // Admin pages manage their own state and syncing
        if (pathname?.startsWith("/admin")) return;

        // Set up periodic refresh (every 30 seconds)
        const interval = setInterval(() => {
            fetchContent();
        }, 30000);

        return () => clearInterval(interval);
    }, [fetchContent, pathname]);

    return <>{children}</>;
}

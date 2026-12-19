"use client";

import { useEffect } from 'react';
import { useContentStore, SiteContent } from '@/store/useContentStore';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export const ContentProvider = ({
    children,
    initialContent
}: {
    children: React.ReactNode,
    initialContent?: Partial<SiteContent>
}) => {
    const { fetchContent, updateContent } = useContentStore();

    useEffect(() => {
        if (initialContent) {
            updateContent(initialContent);
        }
        if (!isSupabaseConfigured) return;
        // Site yüklendiğinde en güncel içeriği Supabase'den çek
        fetchContent();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <>{children}</>;
};

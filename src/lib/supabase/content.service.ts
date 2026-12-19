import { isSupabaseConfigured, supabase } from './client';
import { SiteContent } from '@/store/useContentStore';

type SiteContentRow = {
    key: string;
    data: Partial<SiteContent> | null;
    updated_at?: string;
};

export class ContentService {
    static async getContent(): Promise<Partial<SiteContent> | null> {
        if (!isSupabaseConfigured) {
            return null;
        }

        try {
            const { data, error } = await supabase
                .from('site_content')
                .select('data')
                .eq('key', 'main_config')
                .single();

            if (error) {
                return null;
            }

            const row = data as SiteContentRow | null;
            return row?.data ?? null;
        } catch {
            return null;
        }
    }

    static async saveContent(content: SiteContent): Promise<boolean> {
        if (!isSupabaseConfigured) {
            return false;
        }

        try {
            const payload: SiteContentRow = {
                key: 'main_config',
                data: content,
                updated_at: new Date().toISOString(),
            };
            const { error } = await supabase
                .from('site_content')
                .upsert(payload as never, { onConflict: 'key' });

            if (error) {
                return false;
            }

            return true;
        } catch {
            return false;
        }
    }
}

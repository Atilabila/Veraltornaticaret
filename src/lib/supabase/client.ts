import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/** Decommissioned Supabase project hosts that fail DNS resolution (ERR_NAME_NOT_RESOLVED). */
const DEAD_SUPABASE_HOSTS = ['wswlhtglwpyragymrdhl.supabase.co'];

export function isSupabaseUrlValid(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return false;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (
      DEAD_SUPABASE_HOSTS.some(
        (dead) => hostname === dead || hostname.endsWith(`.${dead}`)
      )
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export const isSupabaseConfigured =
  isSupabaseUrlValid(supabaseUrl) && Boolean(supabaseAnonKey.trim());

// Never fire browser network requests to missing or dead Supabase hosts.
const noopFetch: typeof fetch = async () =>
  new Response(
    JSON.stringify({ message: 'Supabase client disabled (unconfigured or dead host)' }),
    {
      status: 503,
      headers: { 'content-type': 'application/json' },
    }
  );

export const supabase = isSupabaseConfigured
  ? createClient<Database, 'public'>(supabaseUrl, supabaseAnonKey)
  : createClient<Database, 'public'>(
      'https://disabled.supabase.invalid',
      'disabled-anon-key',
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
        global: {
          fetch: noopFetch,
        },
      }
    );


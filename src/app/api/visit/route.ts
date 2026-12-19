import { NextResponse } from "next/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { isSupabaseUrlValid } from "@/lib/supabase/client";

let cachedClient: SupabaseClient | null | undefined;

function getVisitSupabaseClient(): SupabaseClient | null {
    if (cachedClient !== undefined) {
        return cachedClient;
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
    const key =
        process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
        "";

    if (!isSupabaseUrlValid(url) || !key.trim()) {
        cachedClient = null;
        return null;
    }

    cachedClient = createClient(url, key, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    });
    return cachedClient;
}

function getDeviceType(ua: string): string {
    if (/mobile|android|iphone|ipad|ipod/i.test(ua)) return "mobile";
    if (/tablet|ipad/i.test(ua)) return "tablet";
    return "desktop";
}

function getBrowser(ua: string): string {
    if (/edg/i.test(ua)) return "Edge";
    if (/chrome/i.test(ua)) return "Chrome";
    if (/firefox/i.test(ua)) return "Firefox";
    if (/safari/i.test(ua)) return "Safari";
    if (/opera|opr/i.test(ua)) return "Opera";
    return "Other";
}

export async function POST(request: Request) {
    try {
        const supabase = getVisitSupabaseClient();
        if (!supabase) {
            return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
        }

        const body = await request.json().catch(() => null);
        if (!body || typeof body !== "object") {
            return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
        }

        const { pagePath, pageTitle, referrer, sessionId } = body as {
            pagePath?: string;
            pageTitle?: string;
            referrer?: string;
            sessionId?: string;
        };

        if (!pagePath) {
            return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
        }

        const userAgent = request.headers.get("user-agent") || "";
        const forwarded = request.headers.get("x-forwarded-for");
        const ip = forwarded
            ? forwarded.split(",")[0].trim()
            : request.headers.get("x-real-ip") || "0.0.0.0";

        // Skip bots
        if (/bot|crawler|spider|googlebot|bingbot/i.test(userAgent)) {
            return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
        }

        const { error } = await supabase.from("page_views").insert({
            page_path: pagePath,
            page_title: pageTitle || null,
            referrer: referrer || null,
            user_agent: userAgent,
            ip_address: ip,
            device_type: getDeviceType(userAgent),
            browser: getBrowser(userAgent),
            session_id: sessionId || null,
        });

        if (error) {
            return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
        }

        return NextResponse.json({ ok: true }, { status: 200 });
    } catch {
        return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
    }
}

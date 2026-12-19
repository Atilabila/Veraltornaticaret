import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import sitemap from "@/app/sitemap";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { SITE_ORIGIN } from "@/lib/site";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const DEFAULT_INDEXNOW_KEY = "e7b4c9a12f684d30b5198e3a7c2d6f41";
const CANONICAL_HOST = new URL(SITE_ORIGIN).host;

function getIndexNowKey(): string {
    return (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
}

function getKeyLocation(): string {
    return `${SITE_ORIGIN}/veral-indexnow-key.txt`;
}

function safeSecretMatch(provided: string, expected: string): boolean {
    const a = Buffer.from(provided);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
}

async function authorizeRequest(
    request: Request
): Promise<{ authorized: true } | { authorized: false; status: 401 | 403; message: string }> {
    const secret = process.env.INDEXNOW_SECRET?.trim();
    const authHeader = request.headers.get("authorization") || "";
    const bearer = authHeader.toLowerCase().startsWith("bearer ")
        ? authHeader.slice(7).trim()
        : "";
    const headerSecret = request.headers.get("x-indexnow-secret")?.trim() || "";
    const candidate = bearer || headerSecret;

    if (secret && candidate && safeSecretMatch(candidate, secret)) {
        return { authorized: true };
    }

    try {
        await requireAdmin();
        return { authorized: true };
    } catch (error) {
        const msg = error instanceof Error ? error.message : "UNAUTHORIZED";
        if (msg === "FORBIDDEN") {
            return { authorized: false, status: 403, message: "Admin access required." };
        }
        return { authorized: false, status: 401, message: "Authentication required." };
    }
}

export async function GET() {
    return NextResponse.json(
        {
            ok: true,
            service: "indexnow",
            host: CANONICAL_HOST,
            keyLocation: getKeyLocation(),
            secretConfigured: Boolean(process.env.INDEXNOW_SECRET?.trim()),
        },
        { status: 200 }
    );
}

export async function POST(request: Request) {
    const auth = await authorizeRequest(request);
    if (!auth.authorized) {
        return NextResponse.json(
            { ok: false, error: auth.message },
            { status: auth.status }
        );
    }

    let customUrls: string[] | null = null;
    try {
        const rawText = await request.text();
        if (rawText.trim()) {
            const parsed = JSON.parse(rawText) as { urls?: unknown };
            if (Array.isArray(parsed.urls)) {
                customUrls = parsed.urls
                    .filter((u): u is string => typeof u === "string" && u.startsWith(SITE_ORIGIN))
                    .map((u) => u.trim());
            }
        }
    } catch {
        return NextResponse.json(
            { ok: false, error: "Invalid JSON payload." },
            { status: 400 }
        );
    }

    let urlList: string[];
    if (customUrls && customUrls.length > 0) {
        urlList = Array.from(new Set(customUrls));
    } else {
        const entries = await sitemap();
        urlList = Array.from(
            new Set(
                entries
                    .map((entry) => entry.url)
                    .filter((url) => url.startsWith(SITE_ORIGIN))
            )
        );
    }

    if (urlList.length === 0) {
        return NextResponse.json(
            { ok: false, error: "No canonical URLs available to submit." },
            { status: 400 }
        );
    }

    const payload = {
        host: CANONICAL_HOST,
        key: getIndexNowKey(),
        keyLocation: getKeyLocation(),
        urlList,
    };

    try {
        const upstream = await fetch(INDEXNOW_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json; charset=utf-8",
            },
            body: JSON.stringify(payload),
        });

        const responseText = await upstream.text().catch(() => "");
        return NextResponse.json(
            {
                ok: upstream.ok,
                upstreamStatus: upstream.status,
                submittedCount: urlList.length,
                host: CANONICAL_HOST,
                keyLocation: payload.keyLocation,
                upstreamBody: responseText ? responseText.slice(0, 300) : undefined,
            },
            { status: upstream.ok ? 200 : 502 }
        );
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Failed to reach IndexNow endpoint.";
        return NextResponse.json(
            { ok: false, error: message, submittedCount: 0 },
            { status: 502 }
        );
    }
}

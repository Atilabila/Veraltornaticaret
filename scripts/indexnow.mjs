/**
 * IndexNow bildirimi. Anahtar herkese açıktır (public/<anahtar>.txt).
 *
 *   node scripts/indexnow.mjs --dry-run
 *   node scripts/indexnow.mjs
 *   node scripts/indexnow.mjs https://www.veralteneketicaret.com/blog
 *
 * Anahtar dosyası yayında olduktan sonra çalıştırın. Derleme sırasında çalıştırmayın.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const SITE_ORIGIN = "https://www.veralteneketicaret.com";
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const URL_LIMIT = 10000;

const PRIVATE_PREFIXES = [
    "/admin",
    "/admin-login",
    "/api",
    "/hesabim",
    "/siparis",
    "/siparis-sorgula",
    "/test",
    "/test-supabase",
    "/ui-playground",
    "/teklif-al/basarili",
];

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function findIndexNowKey(publicDir = path.join(rootDir, "public")) {
    const names = readdirSync(publicDir).filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name));
    if (names.length !== 1) {
        throw new Error(
            `public/ içinde tam bir 32 karakterlik hex .txt bekleniyor; bulunan: ${names.length}`
        );
    }
    const filename = names[0];
    const key = filename.slice(0, -4).toLowerCase();
    const body = readFileSync(path.join(publicDir, filename), "utf8").trim();
    if (body.toLowerCase() !== key) {
        throw new Error(`${filename} içeriği dosya adındaki anahtarla aynı değil`);
    }
    return {
        key,
        filename,
        keyLocation: `${SITE_ORIGIN}/${key}.txt`,
    };
}

export function parseSitemapLocs(xml) {
    return [...String(xml).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) =>
        decodeXml(match[1].trim())
    );
}

export function filterIndexableUrls(urls, origin = SITE_ORIGIN) {
    const allowed = new URL(origin);
    const seen = new Set();
    const kept = [];
    for (const raw of urls) {
        let url;
        try {
            url = new URL(raw);
        } catch {
            continue;
        }
        if (url.protocol !== "https:") continue;
        if (url.hostname !== allowed.hostname) continue;
        if (url.username || url.password) continue;
        const pathname = url.pathname.replace(/\/+$/, "") || "/";
        if (isPrivatePath(pathname)) continue;
        const normalized = `${url.origin}${pathname === "/" ? "" : pathname}`;
        if (seen.has(normalized)) continue;
        seen.add(normalized);
        kept.push(normalized);
    }
    return kept;
}

export function chunkUrls(urls, size = URL_LIMIT) {
    const chunks = [];
    for (let index = 0; index < urls.length; index += size) {
        chunks.push(urls.slice(index, index + size));
    }
    return chunks;
}

function isPrivatePath(pathname) {
    return PRIVATE_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
}

function decodeXml(value) {
    return value
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'");
}

async function readText(url) {
    const response = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(20000),
        headers: { "user-agent": "VeralIndexNow/1.0" },
    });
    const text = await response.text();
    return { status: response.status, text, finalUrl: response.url };
}

export async function loadSitemapUrls(sitemapUrl) {
    let xml = "";
    if (/^https?:\/\//i.test(sitemapUrl)) {
        const { status, text, finalUrl } = await readText(sitemapUrl);
        if (status !== 200) {
            throw new Error(`Site haritası okunamadı (${status}) ${finalUrl}`);
        }
        xml = text;
    } else {
        xml = readFileSync(sitemapUrl, "utf8");
    }
    const urls = filterIndexableUrls(parseSitemapLocs(xml));
    if (urls.length === 0) {
        throw new Error("Site haritasında bildirilecek adres yok");
    }
    return urls;
}

export function buildPayload(keyInfo, urlList) {
    return {
        host: new URL(SITE_ORIGIN).hostname,
        key: keyInfo.key,
        keyLocation: keyInfo.keyLocation,
        urlList,
    };
}

async function assertLiveKey(keyInfo) {
    const { status, text, finalUrl } = await readText(keyInfo.keyLocation);
    if (status !== 200 || text.trim().toLowerCase() !== keyInfo.key) {
        throw new Error(
            `Anahtar dosyası yayında değil veya içerik uyuşmuyor (${status}) ${finalUrl}. Önce deploy edin.`
        );
    }
}

async function postBatch(payload) {
    const response = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        redirect: "manual",
        signal: AbortSignal.timeout(20000),
        headers: {
            "content-type": "application/json; charset=utf-8",
            "user-agent": "VeralIndexNow/1.0",
        },
        body: JSON.stringify(payload),
    });
    const body = (await response.text()).slice(0, 500);
    if (response.status !== 200 && response.status !== 202) {
        throw new Error(`IndexNow ${response.status}: ${body || "(boş yanıt)"}`);
    }
    return response.status;
}

function printHelp() {
    console.log(`Kullanım:
  node scripts/indexnow.mjs [--dry-run] [--sitemap URL] [url ...]

Varsayılan site haritası: ${SITE_ORIGIN}/sitemap.xml
Ek adres verilirse yalnız o adresler gider (aynı host, gizli yollar elenir).
--dry-run ağ isteği yapmaz.`);
}

export async function main(argv = process.argv.slice(2)) {
    if (argv.includes("--help") || argv.includes("-h")) {
        printHelp();
        return;
    }
    const dryRun = argv.includes("--dry-run");
    const skipKeyCheck = argv.includes("--skip-key-check");
    const sitemapFlag = argv.indexOf("--sitemap");
    const sitemapUrl =
        sitemapFlag >= 0 ? argv[sitemapFlag + 1] : `${SITE_ORIGIN}/sitemap.xml`;
    if (sitemapFlag >= 0 && !sitemapUrl) {
        throw new Error("--sitemap bir adres ister");
    }
    const positional = argv.filter((arg, index) => {
        if (arg.startsWith("--")) return false;
        if (sitemapFlag >= 0 && index === sitemapFlag + 1) return false;
        return true;
    });

    const keyInfo = findIndexNowKey();
    const urls =
        positional.length > 0
            ? filterIndexableUrls(positional)
            : await loadSitemapUrls(sitemapUrl);
    if (urls.length === 0) {
        throw new Error("Bildirilecek adres kalmadı");
    }

    console.log(`${keyInfo.filename} · ${urls.length} adres${dryRun ? " · dry-run" : ""}`);
    if (dryRun) {
        for (const url of urls) console.log(url);
        return;
    }
    if (!skipKeyCheck) await assertLiveKey(keyInfo);
    for (const batch of chunkUrls(urls)) {
        const status = await postBatch(buildPayload(keyInfo, batch));
        console.log(`IndexNow ${status} · ${batch.length} adres`);
    }
}

const isDirectRun =
    process.argv[1] &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
    main().catch((error) => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    });
}

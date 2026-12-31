import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "www.veralteneketicaret.com";
const APEX_HOST = "veralteneketicaret.com";

/** Kök eski dilimleme URL'leri → rulo (tek adım; trailing slash ara 308'ini bypass). */
const ROOT_SLIT_REDIRECTS = new Set([
  "/aluminyum-dilimleme",
  "/aluminyum-dilimleme/",
  "/bakir-dilimleme",
  "/bakir-dilimleme/",
]);

const STATIC_PATH_REDIRECTS: Record<string, string> = {
  "/kosullar": "/sartlar",
  "/kosullar/": "/sartlar",
};

function stripTrailingSlash(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.replace(/\/+$/, "") || "/";
  }
  return pathname;
}

function resolveRedirectPath(pathname: string): string | null {
  if (ROOT_SLIT_REDIRECTS.has(pathname)) {
    return "/hizmetler/rulo-dilimleme";
  }

  if (pathname in STATIC_PATH_REDIRECTS) {
    return STATIC_PATH_REDIRECTS[pathname];
  }

  // Tüm /hizmetler/torna/<slug> (ve trailing slash) alt sayfalarını tek adımda hub'a yönlendir.
  if (/^\/hizmetler\/torna\/.+/.test(pathname)) {
    return "/hizmetler/torna";
  }

  // skipTrailingSlashRedirect açık: alt sayfa sondaki / isteklerini canonical (slash'sız) URL'ye al.
  const withoutTrailingSlash = stripTrailingSlash(pathname);
  if (withoutTrailingSlash !== pathname) {
    return withoutTrailingSlash;
  }

  return null;
}

function isLocalOrPreviewHost(host: string): boolean {
  return (
    !host ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.endsWith(".local") ||
    host.endsWith(".vercel.app")
  );
}

export function middleware(request: NextRequest) {
  const rawHost = request.headers.get("host") || request.nextUrl.hostname || "";
  const host = rawHost.split(":")[0].toLowerCase();
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  const proto = forwardedProto || request.nextUrl.protocol.replace(":", "").toLowerCase();

  const isProdDomain =
    !isLocalOrPreviewHost(host) &&
    (host === APEX_HOST || host === CANONICAL_HOST);

  const needsCanonicalOrigin =
    isProdDomain && (host === APEX_HOST || proto === "http");

  // NextURL trailing slash'ı normalize edebilir; ham istek path'ini kullan.
  const pathname = new URL(request.url).pathname;
  const redirectPath = resolveRedirectPath(pathname);

  if (!needsCanonicalOrigin && !redirectPath) {
    return NextResponse.next();
  }

  const isTrailingSlashOnly =
    !needsCanonicalOrigin &&
    Boolean(redirectPath) &&
    stripTrailingSlash(pathname) === redirectPath &&
    pathname !== redirectPath;

  // Trailing-slash canonical: kalıcı 308. Host/eski URL yönlendirmeleri mevcut 301/308 kuralını korur.
  const status = isTrailingSlashOnly
    ? 308
    : request.method === "GET" || request.method === "HEAD"
      ? 301
      : 308;

  if (needsCanonicalOrigin) {
    const targetPath = stripTrailingSlash(redirectPath ?? pathname);
    const destination = new URL(
      `${targetPath}${request.nextUrl.search}`,
      `https://${CANONICAL_HOST}`
    );
    return NextResponse.redirect(destination, status);
  }

  // NextURL Location'ı trailing slash ile yeniden yazabiliyor; düz URL kullan.
  const destination = new URL(request.url);
  destination.pathname = redirectPath!;
  destination.search = request.nextUrl.search;
  return NextResponse.redirect(destination, status);
}

export const config = {
  matcher: [
    "/bakir-dilimleme",
    "/bakir-dilimleme/",
    "/aluminyum-dilimleme",
    "/aluminyum-dilimleme/",
    "/kosullar",
    "/kosullar/",
    "/hizmetler/torna/:slug+",
  ],
};

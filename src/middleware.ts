import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Kök eski dilimleme URL'leri → rulo (tek adım; trailing slash ara 308'ini bypass). */
const ROOT_SLIT_REDIRECTS = new Set([
  "/aluminyum-dilimleme",
  "/aluminyum-dilimleme/",
  "/bakir-dilimleme",
  "/bakir-dilimleme/",
]);

export function middleware(request: NextRequest) {
  if (!ROOT_SLIT_REDIRECTS.has(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = "/hizmetler/rulo-dilimleme";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: [
    "/aluminyum-dilimleme",
    "/aluminyum-dilimleme/",
    "/bakir-dilimleme",
    "/bakir-dilimleme/",
  ],
};

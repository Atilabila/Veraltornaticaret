"use client";

import React from "react";
import { Calendar, Clock, ArrowRight, ShieldCheck, MessageCircle, Layers } from "lucide-react";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import Link from "next/link";
import Image from "next/image";
import { AuthorCard } from "./AuthorCard";
import { serviceImageAlt, serviceImageFit } from "@/lib/service-stock-images";
import type { BlogPostSummary } from "@/lib/blog-posts";
import { SITE_WHATSAPP } from "@/lib/site";

function buildWhatsappUrl(text: string): string {
    return `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

function B2BCtaCard({
    cta,
    variant = "bottom",
}: {
    cta: BlogPostSummary["cta"];
    variant?: "mid" | "bottom";
}) {
    const waHref = buildWhatsappUrl(cta.whatsappText);
    const quoteHref = `/teklif-al?hizmet=${cta.serviceSlug}`;

    if (variant === "mid") {
        return (
            <aside
                aria-label="Hızlı B2B teklif ve WhatsApp çağrısı"
                className="my-10 border border-atl-brass/40 border-l-4 border-l-atl-brass bg-atl-bg/95 p-5 sm:p-6"
            >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-xl">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-atl-brass">
                            {cta.badge}
                        </span>
                        <h3 className="mt-1.5 font-display text-xl text-atl-text sm:text-2xl">
                            {cta.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-atl-muted">
                            {cta.description}
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2.5 sm:min-w-[210px]">
                        <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center justify-center gap-2 bg-atl-brass px-4 font-sans text-xs font-bold uppercase tracking-wider text-atl-bg transition-colors hover:bg-atl-brass-light"
                        >
                            <MessageCircle className="h-4 w-4" />
                            WhatsApp Teklif
                        </a>
                        <Link
                            href={quoteHref}
                            className="inline-flex min-h-11 items-center justify-center gap-2 border border-atl-line bg-atl-surface px-4 font-sans text-xs font-semibold uppercase tracking-wider text-atl-text transition-colors hover:border-atl-brass hover:text-atl-brass-light"
                        >
                            Yazılı Teklif Formu <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>
            </aside>
        );
    }

    return (
        <aside
            aria-label="Toptan seri ve özel üretim teklif kartı"
            className="mt-12 rounded-2xl border border-atl-brass/50 bg-atl-bg p-6 sm:p-8"
        >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl space-y-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-atl-brass">
                        <ShieldCheck className="h-4 w-4" />
                        {cta.badge}
                    </span>
                    <h2 className="font-display text-2xl text-atl-text sm:text-3xl">{cta.title}</h2>
                    <p className="text-sm leading-relaxed text-atl-muted sm:text-base">
                        {cta.description}
                    </p>
                    <p className="pt-1 font-mono text-xs text-atl-muted">
                        Veral Torna &amp; Teneke Ticaret · 1471 Sokak No:12/A, Alsancak / İzmir (1983)
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[240px]">
                    <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-atl-brass px-5 font-sans text-sm font-bold text-atl-bg transition-colors hover:bg-atl-brass-light"
                    >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp&apos;tan Hızlı Teklif
                    </a>
                    <Link
                        href={quoteHref}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-atl-brass/60 bg-atl-surface px-5 font-sans text-sm font-semibold text-atl-text transition-colors hover:border-atl-brass hover:text-atl-brass-light"
                    >
                        <Layers className="h-4 w-4 text-atl-brass" />
                        Teklif Formunu Aç
                    </Link>
                    <Link
                        href={cta.serviceHref}
                        className="inline-flex items-center justify-center gap-1.5 pt-1 font-mono text-xs uppercase tracking-wider text-atl-brass-light hover:text-atl-text"
                    >
                        {cta.serviceLabel} Sayfası <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>
            </div>
        </aside>
    );
}

export default function BlogPostClient({
    post,
    slug,
    otherPosts,
}: {
    post: BlogPostSummary;
    slug: string;
    otherPosts: BlogPostSummary[];
}) {
    const waHref = buildWhatsappUrl(post.cta.whatsappText);
    const quoteHref = `/teklif-al?hizmet=${post.cta.serviceSlug}`;

    // Split content into top and bottom halves around the 3rd H2 heading for mid-article B2B conversion CTA
    const [topContent, bottomContent] = splitMarkdownForMidCta(post.content);

    return (
        <article className="bg-atl-bg text-atl-text">
            <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 md:px-8">
                <Breadcrumb
                    className="mb-8 mt-0"
                    items={[
                        { name: "Ana Sayfa", url: "/" },
                        { name: "Blog", url: "/blog" },
                        { name: post.title, url: `/blog/${slug}` },
                    ]}
                />

                <div className="grid items-start gap-10 lg:grid-cols-12">
                    {/* SIDEBAR METADATA & STICKY B2B CONVERSION */}
                    <aside className="space-y-6 lg:col-span-4">
                        <div className="space-y-6 rounded-3xl border border-atl-line bg-atl-surface p-6 shadow-sm lg:sticky lg:top-28 lg:p-8">
                            <div>
                                <span className="mb-4 inline-block rounded-md border border-atl-brass/20 bg-atl-brass-tint px-3 py-1 font-mono text-xs font-bold uppercase text-atl-brass">
                                    {post.category}
                                </span>
                                <h1 className="font-display text-2xl leading-snug tracking-tight text-atl-text sm:text-3xl">
                                    {post.title}
                                </h1>
                            </div>

                            <div className="space-y-4 border-t border-atl-line pt-4 font-mono text-xs text-atl-muted">
                                <div className="flex items-center justify-between">
                                    <span className="uppercase text-atl-muted">Yayın Tarihi:</span>
                                    <span className="flex items-center gap-1.5 font-semibold text-atl-text">
                                        <Calendar className="h-3.5 w-3.5 text-atl-brass" /> {post.date}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="uppercase text-atl-muted">Okuma Süresi:</span>
                                    <span className="flex items-center gap-1.5 font-semibold text-atl-text">
                                        <Clock className="h-3.5 w-3.5 text-atl-brass" /> {post.readTime}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="uppercase text-atl-muted">Yazar &amp; Editör:</span>
                                    <Link
                                        href="/yazar/oguzcan-veral"
                                        className="font-bold text-atl-brass hover:underline"
                                    >
                                        Oğuzcan Veral
                                    </Link>
                                </div>
                            </div>

                            {/* TAGS */}
                            <div className="border-t border-atl-line pt-4">
                                <span className="mb-2 block font-mono text-xs font-bold uppercase text-atl-muted">
                                    Etiketler
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {post.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-md bg-atl-surface-2 px-2.5 py-1 font-mono text-xs font-medium text-atl-muted"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* WORKSHOP RFQ + WHATSAPP CALLOUT */}
                            <div className="space-y-3 rounded-2xl border border-atl-brass/25 bg-atl-brass-tint/60 p-5">
                                <span className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-brass">
                                    <ShieldCheck className="h-4 w-4 text-atl-brass" /> Toptan Seri &amp; Özel Üretim
                                </span>
                                <p className="text-xs font-normal leading-relaxed text-atl-muted">
                                    {post.cta.description}
                                </p>
                                <div className="flex flex-col gap-2.5 pt-1">
                                    <a
                                        href={waHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-atl-brass text-sm font-bold text-atl-bg shadow-sm transition-colors hover:bg-atl-brass-light"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                        <span>WhatsApp ile Yaz</span>
                                    </a>
                                    <Link
                                        href={quoteHref}
                                        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-atl-brass/50 bg-atl-bg text-sm font-semibold text-atl-text transition-colors hover:border-atl-brass hover:text-atl-brass-light"
                                    >
                                        <span>Yazılı Teklif Al</span>
                                        <ArrowRight className="h-3.5 w-3.5" />
                                    </Link>
                                    <Link
                                        href={post.cta.serviceHref}
                                        className="pt-1 text-center font-mono text-[11px] uppercase tracking-wider text-atl-brass-light hover:underline"
                                    >
                                        {post.cta.serviceLabel} →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* MAIN CONTENT BODY */}
                    <div className="rounded-3xl border border-atl-line bg-atl-surface p-6 shadow-sm sm:p-10 lg:col-span-8 lg:p-14">
                        {/* COVER IMAGE */}
                        <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl border border-atl-line bg-atl-surface-2 shadow-sm">
                            <Image
                                src={post.image}
                                alt={serviceImageAlt(post.image, post.title)}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 800px"
                                className={serviceImageFit(post.image)}
                            />
                        </div>

                        {/* FORMATTED ARTICLE CONTENT (PART 1) */}
                        <div
                            className="atl-prose space-y-6 text-base md:text-lg"
                            dangerouslySetInnerHTML={{ __html: formatMarkdown(topContent) }}
                        />

                        {/* MID-ARTICLE B2B CONVERSION CTA */}
                        {bottomContent ? <B2BCtaCard cta={post.cta} variant="mid" /> : null}

                        {/* FORMATTED ARTICLE CONTENT (PART 2) */}
                        {bottomContent ? (
                            <div
                                className="atl-prose space-y-6 text-base md:text-lg"
                                dangerouslySetInnerHTML={{ __html: formatMarkdown(bottomContent) }}
                            />
                        ) : null}

                        {/* BOTTOM B2B CONVERSION CTA CARD */}
                        <B2BCtaCard cta={post.cta} variant="bottom" />

                        {/* AUTHOR CARD */}
                        <div className="mt-12 border-t border-atl-line pt-8">
                            <AuthorCard />
                        </div>
                    </div>
                </div>

                {/* RELATED ARTICLES */}
                {otherPosts && otherPosts.length > 0 && (
                    <section className="mt-20 border-t border-atl-line pt-12">
                        <div className="mb-8">
                            <span className="mb-1 block font-mono text-xs font-bold uppercase tracking-widest text-atl-brass">
                                ÖNERİLEN İNCELEMELER
                            </span>
                            <h2 className="font-display text-2xl tracking-tight text-atl-text sm:text-3xl">
                                İlgili Teknik Raporlar ve Rehberler
                            </h2>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {otherPosts.map((otherPost) => (
                                <Link
                                    key={otherPost.id}
                                    href={`/blog/${otherPost.id}`}
                                    className="group flex flex-col justify-between rounded-2xl border border-atl-line bg-atl-surface p-6 shadow-sm transition-all hover:border-atl-brass hover:shadow-lg"
                                >
                                    <div>
                                        <div className="mb-3 flex items-center justify-between font-mono text-xs text-atl-muted">
                                            <span className="font-bold uppercase text-atl-brass">
                                                {otherPost.category}
                                            </span>
                                            <span>{otherPost.readTime}</span>
                                        </div>
                                        <h3 className="mb-3 text-lg font-bold leading-snug text-atl-text transition-colors group-hover:text-atl-brass">
                                            {otherPost.title}
                                        </h3>
                                    </div>
                                    <div className="inline-flex items-center gap-2 border-t border-atl-line pt-4 text-xs font-bold text-atl-brass">
                                        <span>Raporu Oku</span>
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </article>
    );
}

function splitMarkdownForMidCta(content: string): [string, string] {
    const trimmed = content.trim();
    const matches = [...trimmed.matchAll(/^## /gm)];
    if (matches.length >= 3 && typeof matches[2].index === "number") {
        const idx = matches[2].index;
        return [trimmed.slice(0, idx).trim(), trimmed.slice(idx).trim()];
    }
    return [trimmed, ""];
}

function formatInline(text: string): string {
    return text
        .replace(
            /\[([^\]]+)\]\(([^)]+)\)/g,
            '<a href="$2" class="text-atl-brass-light underline underline-offset-4 hover:text-atl-text transition-colors font-medium">$1</a>'
        )
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-atl-text">$1</strong>');
}

function renderMarkdownTable(lines: string[]): string {
    const parseRow = (line: string) =>
        line
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((cell) => cell.trim());

    const headers = parseRow(lines[0]);
    const bodyLines = lines.slice(2).filter((line) => line.trim().includes("|"));

    const headHtml = headers
        .map(
            (h) =>
                `<th scope="col" class="px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-atl-brass-light">${formatInline(h)}</th>`
        )
        .join("");

    const bodyHtml = bodyLines
        .map((rowLine) => {
            const cells = parseRow(rowLine);
            const tds = cells
                .map((cell, idx) =>
                    idx === 0
                        ? `<th scope="row" class="px-4 py-3.5 font-sans font-semibold text-atl-text align-top">${formatInline(cell)}</th>`
                        : `<td class="px-4 py-3.5 text-atl-muted align-top">${formatInline(cell)}</td>`
                )
                .join("");
            return `<tr class="border-t border-atl-line transition-colors hover:bg-atl-lift/50">${tds}</tr>`;
        })
        .join("");

    return `<div class="my-8 overflow-x-auto border border-atl-line bg-atl-bg"><table class="w-full border-collapse text-left text-sm"><thead><tr class="border-b border-atl-line bg-atl-lift">${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
}

function formatMarkdown(content: string): string {
    const blocks = content.trim().split(/\n\s*\n/);
    const rendered: string[] = [];

    for (const rawBlock of blocks) {
        const block = rawBlock.trim();
        if (!block) continue;

        const lines = block.split("\n").map((l) => l.trimEnd());

        // Markdown table
        if (
            lines.length >= 2 &&
            lines[0].trim().startsWith("|") &&
            /^\|?[\s:-]+\|/.test(lines[1].trim())
        ) {
            rendered.push(renderMarkdownTable(lines));
            continue;
        }

        // Headings
        if (lines.length === 1 && /^### /.test(block)) {
            const text = formatInline(block.replace(/^### /, ""));
            rendered.push(
                `<h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold tracking-tight text-atl-text"><span class="inline-block h-1.5 w-1.5 rounded-full bg-atl-brass"></span>${text}</h3>`
            );
            continue;
        }

        if (lines.length === 1 && /^## /.test(block)) {
            const text = formatInline(block.replace(/^## /, ""));
            rendered.push(
                `<h2 class="mt-12 mb-5 border-b border-atl-line pb-3 font-display text-2xl tracking-tight text-atl-text sm:text-3xl">${text}</h2>`
            );
            continue;
        }

        if (lines.length === 1 && /^# /.test(block)) {
            const text = formatInline(block.replace(/^# /, ""));
            rendered.push(
                `<h2 class="mb-5 border-b border-atl-line pb-3 font-display text-2xl tracking-tight text-atl-text sm:text-3xl">${text}</h2>`
            );
            continue;
        }

        if (block === "---") {
            rendered.push('<hr class="my-10 border-t border-atl-line" />');
            continue;
        }

        // Unordered list
        if (lines.every((l) => /^- /.test(l.trim()))) {
            const items = lines
                .map((l) => {
                    const item = formatInline(l.trim().replace(/^- /, ""));
                    return `<li class="flex items-start gap-2.5 text-atl-muted"><span class="mt-0.5 font-bold text-atl-brass" aria-hidden="true">•</span><span>${item}</span></li>`;
                })
                .join("");
            rendered.push(`<ul class="my-6 space-y-2.5 pl-1">${items}</ul>`);
            continue;
        }

        // Ordered list
        if (lines.every((l) => /^\d+\.\s/.test(l.trim()))) {
            const items = lines
                .map((l) => {
                    const item = formatInline(l.trim().replace(/^\d+\.\s+/, ""));
                    return `<li class="pl-1 text-atl-muted">${item}</li>`;
                })
                .join("");
            rendered.push(`<ol class="my-6 list-decimal space-y-2.5 pl-6 marker:font-mono marker:text-atl-brass">${items}</ol>`);
            continue;
        }

        // Regular paragraph (supports inline headings or mixed lines cleanly)
        const paraHtml = lines.map((l) => formatInline(l.trim())).join("<br />");
        rendered.push(`<p class="mb-6 font-normal leading-relaxed text-atl-muted">${paraHtml}</p>`);
    }

    return rendered.join("\n");
}

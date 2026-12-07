import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";
import { absUrl } from "@/lib/site";
import {
    DOSYA_TELI_HUB,
    DOSYA_TELI_VARIANTS,
    dosyaTeliSizePath,
    dosyaTeliVariantPath,
    getDosyaTeliSize,
    otherSizesInVariant,
    sameLengthOtherVariants,
} from "@/content/dosya-teli";
import { buildDosyaTeliSizeGraph } from "@/lib/dosya-teli-schema";

interface PageProps {
    params: Promise<{ variant: string; size: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return DOSYA_TELI_VARIANTS.flatMap((variant) =>
        variant.sizes.map((size) => ({ variant: variant.id, size: size.slug }))
    );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { variant, size } = await params;
    const page = getDosyaTeliSize(variant, size);
    if (!page) return { title: "Sayfa bulunamadı" };

    const path = dosyaTeliSizePath(page.variant.id, page.slug);
    const canonical = absUrl(path);

    return {
        title: { absolute: page.title },
        description: page.description,
        alternates: { canonical },
        robots: { index: true, follow: true },
        openGraph: {
            title: page.title,
            description: page.description,
            url: canonical,
            locale: "tr_TR",
            type: "website",
            images: [
                {
                    url: page.image,
                    width: page.imageWidth,
                    height: page.imageHeight,
                    alt: page.imageAlt,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: page.title,
            description: page.description,
            images: [page.image],
        },
    };
}

export default async function DosyaTeliSizePage({ params }: PageProps) {
    const { variant, size } = await params;
    const page = getDosyaTeliSize(variant, size);
    if (!page) notFound();

    const path = dosyaTeliSizePath(page.variant.id, page.slug);
    const variantPath = dosyaTeliVariantPath(page.variant.id);
    const others = otherSizesInVariant(page);
    const siblings = sameLengthOtherVariants(page);
    const productSchema = buildDosyaTeliSizeGraph(page);

    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <FAQSchema items={page.faqs} />

            <section className="border-b border-atl-line bg-atl-bg pt-28 pb-12 lg:pt-32 lg:pb-16">
                <PageContainer>
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim", url: "/hizmetler" },
                            { name: "Dosya Teli", url: DOSYA_TELI_HUB.path },
                            { name: page.variant.name, url: variantPath },
                            { name: `${page.cm} cm`, url: path },
                        ]}
                    />
                    <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-accent)]">
                        {page.variant.name} · {page.cm} cm
                    </p>
                    <h1 className="mb-4 max-w-3xl font-display text-4xl leading-tight text-atl-text md:text-5xl">
                        {page.h1}
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-atl-muted">{page.summary}</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href={`/teklif-al?hizmet=dosya-teli&takim=${page.variant.id}&boy=${page.cm}`}
                            className="inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg hover:bg-atl-brass-light"
                        >
                            {page.cm} cm için teklif al <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href={variantPath}
                            className="inline-flex h-12 items-center border border-atl-line px-5 text-sm font-semibold text-atl-text hover:bg-atl-surface"
                        >
                            {page.variant.name} boyları
                        </Link>
                    </div>
                </PageContainer>
            </section>

            <section className="bg-atl-surface py-16 lg:py-20">
                <PageContainer>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                        <div className="space-y-8 lg:col-span-8">
                            <WorkshopZoomFrame
                                src={page.image}
                                alt={page.imageAlt}
                                priority
                                sizes="(min-width: 1024px) 720px, 92vw"
                                fitClassName="object-contain bg-neutral-950"
                                className="relative aspect-square w-full overflow-hidden border border-atl-line"
                            />

                            {page.body.map((para) => (
                                <p key={para} className="text-base leading-relaxed text-atl-text">
                                    {para}
                                </p>
                            ))}

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">Bu boy nerede durur</h2>
                                <ul className="list-disc space-y-2 pl-5 text-atl-muted">
                                    {page.fits.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">Kısa sorular</h2>
                                <dl className="space-y-4">
                                    {page.faqs.map((faq) => (
                                        <div key={faq.question} className="border-b border-atl-line pb-4">
                                            <dt className="mb-1 font-semibold text-atl-text">{faq.question}</dt>
                                            <dd className="text-atl-muted">{faq.answer}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>

                        <aside className="space-y-8 lg:col-span-4">
                            <div className="border border-atl-line bg-atl-bg p-6">
                                <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-atl-muted">
                                    Özellikler
                                </h2>
                                <table className="w-full text-sm">
                                    <caption className="sr-only">{page.h1} özellikleri</caption>
                                    <tbody>
                                        {page.specs.map((spec) => (
                                            <tr key={spec.label} className="border-b border-atl-line last:border-0">
                                                <th
                                                    scope="row"
                                                    className="py-3 pr-3 text-left align-top font-mono text-xs font-semibold uppercase tracking-wider text-atl-muted"
                                                >
                                                    {spec.label}
                                                </th>
                                                <td className="py-3 font-semibold text-atl-text">{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {siblings.length > 0 && (
                                <div>
                                    <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                        Aynı boy, diğer takım
                                    </h2>
                                    <ul className="space-y-2">
                                        {siblings.map((item) => (
                                            <li key={`${item.variant.id}-${item.slug}`}>
                                                <Link
                                                    href={dosyaTeliSizePath(item.variant.id, item.slug)}
                                                    className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                                >
                                                    {item.h1}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div>
                                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                    Diğer {page.variant.name.toLocaleLowerCase("tr-TR")} boyları
                                </h2>
                                <ul className="space-y-2">
                                    {others.map((item) => (
                                        <li key={item.slug}>
                                            <Link
                                                href={dosyaTeliSizePath(page.variant.id, item.slug)}
                                                className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                            >
                                                {item.h1}
                                            </Link>
                                        </li>
                                    ))}
                                    <li>
                                        <Link
                                            href={variantPath}
                                            className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                        >
                                            {page.variant.h1}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href={DOSYA_TELI_HUB.path}
                                            className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                        >
                                            Dosya teli
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                    İlgili sayfalar
                                </h2>
                                <ul className="space-y-2">
                                    <li>
                                        <Link href="/hizmetler" className="text-atl-text hover:text-[var(--color-brand-accent)]">
                                            Tüm üretim hatları
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/blog/dosya-teli-ve-arsiv-sistemleri"
                                            className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                        >
                                            Dosya teli ve arşiv sistemleri
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/teklif-al" className="text-atl-text hover:text-[var(--color-brand-accent)]">
                                            Teklif al
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/iletisim" className="text-atl-text hover:text-[var(--color-brand-accent)]">
                                            İletişim
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </aside>
                    </div>
                </PageContainer>
            </section>
        </PageShell>
    );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { absUrl } from "@/lib/site";
import {
    DOSYA_TELI_HUB,
    DOSYA_TELI_VARIANTS,
    dosyaTeliSizePath,
    dosyaTeliVariantPath,
    getDosyaTeliVariant,
} from "@/content/dosya-teli";
import { buildDosyaTeliVariantGraph } from "@/lib/dosya-teli-schema";

interface PageProps {
    params: Promise<{ variant: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return DOSYA_TELI_VARIANTS.map((variant) => ({ variant: variant.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { variant: variantId } = await params;
    const variant = getDosyaTeliVariant(variantId);
    if (!variant) return { title: "Sayfa bulunamadı" };

    const canonical = absUrl(dosyaTeliVariantPath(variant.id));
    const image = variant.sizes[0];

    return {
        title: { absolute: variant.title },
        description: variant.description,
        alternates: { canonical },
        robots: { index: true, follow: true },
        openGraph: {
            title: variant.title,
            description: variant.description,
            url: canonical,
            locale: "tr_TR",
            type: "website",
            images: image
                ? [{ url: image.image, width: image.imageWidth, height: image.imageHeight, alt: image.imageAlt }]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: variant.title,
            description: variant.description,
            images: image ? [image.image] : undefined,
        },
    };
}

export default async function DosyaTeliVariantPage({ params }: PageProps) {
    const { variant: variantId } = await params;
    const variant = getDosyaTeliVariant(variantId);
    if (!variant) notFound();

    const path = dosyaTeliVariantPath(variant.id);
    const other = DOSYA_TELI_VARIANTS.find((item) => item.id !== variant.id);
    const schema = buildDosyaTeliVariantGraph(variant);

    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            <FAQSchema items={variant.faqs} />

            <section className="border-b border-atl-line bg-atl-bg pt-28 pb-12 lg:pt-32 lg:pb-16">
                <PageContainer>
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim", url: "/hizmetler" },
                            { name: "Dosya Teli", url: DOSYA_TELI_HUB.path },
                            { name: variant.name, url: path },
                        ]}
                    />
                    <h1 className="mb-4 max-w-3xl font-display text-4xl leading-tight text-atl-text md:text-5xl">
                        {variant.h1}
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-atl-muted">{variant.summary}</p>
                    <Link
                        href={`/teklif-al?hizmet=dosya-teli&takim=${variant.id}`}
                        className="mt-8 inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg hover:bg-atl-brass-light"
                    >
                        {variant.name} için teklif al <ArrowRight className="h-4 w-4" />
                    </Link>
                </PageContainer>
            </section>

            <section className="bg-atl-surface py-16 lg:py-20">
                <PageContainer>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                        <div className="space-y-8 lg:col-span-8">
                            {variant.body.map((para) => (
                                <p key={para} className="text-base leading-relaxed text-atl-text">
                                    {para}
                                </p>
                            ))}

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">{variant.name} boyları</h2>
                                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {variant.sizes.map((size) => (
                                        <li key={size.slug}>
                                            <Link
                                                href={dosyaTeliSizePath(variant.id, size.slug)}
                                                className="group flex h-full gap-4 border border-atl-line bg-atl-bg p-3 transition-colors hover:border-[var(--color-brand-accent)]"
                                            >
                                                <span className="relative h-24 w-24 shrink-0 overflow-hidden bg-neutral-950">
                                                    <Image
                                                        src={size.image}
                                                        alt={size.imageAlt}
                                                        fill
                                                        sizes="96px"
                                                        className="object-contain"
                                                    />
                                                </span>
                                                <span className="flex flex-col justify-center">
                                                    <span className="font-bold text-atl-text group-hover:text-[var(--color-brand-accent)]">
                                                        {size.cm} cm
                                                    </span>
                                                    <span className="text-sm leading-relaxed text-atl-muted">{size.cardText}</span>
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">Kısa sorular</h2>
                                <dl className="space-y-4">
                                    {variant.faqs.map((faq) => (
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
                                    Bu takım
                                </h2>
                                <table className="w-full text-sm">
                                    <caption className="sr-only">{variant.h1} özellikleri</caption>
                                    <tbody>
                                        {[
                                            ["Takım", variant.name],
                                            ["Şerit", variant.stripDetail],
                                            ["Bacak", `${variant.prongCount} adet ${variant.prongMaterial.toLocaleLowerCase("tr-TR")}`],
                                            ["Boylar", variant.sizes.map((size) => `${size.cm} cm`).join(", ")],
                                            ["Bacak boyu", "Teklifte sorulur"],
                                            ["Üretici", "Veral Torna & Teneke Ticaret, Alsancak / İzmir"],
                                        ].map(([label, value]) => (
                                            <tr key={label} className="border-b border-atl-line last:border-0">
                                                <th
                                                    scope="row"
                                                    className="py-3 pr-3 text-left align-top font-mono text-xs font-semibold uppercase tracking-wider text-atl-muted"
                                                >
                                                    {label}
                                                </th>
                                                <td className="py-3 font-semibold text-atl-text">{value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div>
                                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                    İlgili sayfalar
                                </h2>
                                <ul className="space-y-2">
                                    <li>
                                        <Link href={DOSYA_TELI_HUB.path} className="text-atl-text hover:text-[var(--color-brand-accent)]">
                                            Dosya teli
                                        </Link>
                                    </li>
                                    {other && (
                                        <li>
                                            <Link
                                                href={dosyaTeliVariantPath(other.id)}
                                                className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                            >
                                                {other.h1}
                                            </Link>
                                        </li>
                                    )}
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

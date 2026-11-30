import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { absUrl } from "@/lib/site";
import {
    areaServedAlsancakPlace,
    areaServedAlsancakRef,
    veralProvider,
} from "@/lib/schema-area";
import {
    getAllTornaSlugs,
    getTornaPage,
    TORNA_PAGES,
} from "@/content/torna-pages";
import { ArrowRight } from "lucide-react";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getAllTornaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const page = getTornaPage(slug);
    if (!page) return { title: "Sayfa bulunamadı" };
    return {
        title: { absolute: page.title },
        description: page.description,
        alternates: { canonical: absUrl(`/hizmetler/torna/${page.slug}`) },
        openGraph: {
            title: page.title,
            description: page.description,
            url: absUrl(`/hizmetler/torna/${page.slug}`),
        },
    };
}

export default async function TornaSubPage({ params }: PageProps) {
    const { slug } = await params;
    const page = getTornaPage(slug);
    if (!page) notFound();

    const related = page.related
        .map((s) => getTornaPage(s))
        .filter(Boolean) as typeof TORNA_PAGES;

    const serviceSchema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            {
                "@type": "Service",
                name: page.h1,
                description: `${page.intro} ${page.body.join(" ")}`,
                url: absUrl(`/hizmetler/torna/${page.slug}`),
                areaServed: areaServedAlsancakRef,
                provider: veralProvider,
            },
        ],
    };

    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <FAQSchema items={page.faqs} />

            <section className="border-b border-atl-line bg-atl-bg pt-28 pb-12 lg:pt-32 lg:pb-16">
                <PageContainer>
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Torna", url: "/hizmetler/torna" },
                            { name: page.h1, url: `/hizmetler/torna/${page.slug}` },
                        ]}
                    />
                    <h1 className="mb-4 max-w-3xl font-display text-4xl leading-tight text-atl-text md:text-5xl">
                        {page.h1}
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-atl-muted">{page.intro}</p>
                    <Link
                        href={`/teklif-al?hizmet=torna-${page.slug}`}
                        className="mt-8 inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg hover:bg-atl-brass-light"
                    >
                        Teklif al <ArrowRight className="h-4 w-4" />
                    </Link>
                </PageContainer>
            </section>

            <section className="bg-atl-surface py-16 lg:py-20">
                <PageContainer>
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                        <div className="space-y-6 lg:col-span-8">
                            {page.body.map((para, i) => (
                                <p key={i} className="text-base leading-relaxed text-atl-text">
                                    {para}
                                </p>
                            ))}

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">
                                    Hangi işler için
                                </h2>
                                <ul className="list-disc space-y-2 pl-5 text-atl-muted">
                                    {page.useCases.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">
                                    Nasıl çalışılır
                                </h2>
                                <ol className="list-decimal space-y-2 pl-5 text-atl-muted">
                                    {page.steps.map((step) => (
                                        <li key={step}>{step}</li>
                                    ))}
                                </ol>
                            </div>

                            <div>
                                <h2 className="mb-4 font-display text-2xl text-atl-text">
                                    Kısa sorular
                                </h2>
                                <dl className="space-y-4">
                                    {page.faqs.map((faq) => (
                                        <div key={faq.question} className="border-b border-atl-line pb-4">
                                            <dt className="mb-1 font-semibold text-atl-text">
                                                {faq.question}
                                            </dt>
                                            <dd className="text-atl-muted">{faq.answer}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>

                        <aside className="space-y-6 lg:col-span-4">
                            <div className="border border-atl-line border-l-4 border-l-[var(--color-brand-accent)] bg-atl-bg p-6">
                                <p className="text-sm leading-relaxed text-atl-muted">
                                    Adres: 1471 Sokak No:12/A, Alsancak / İzmir. Telefon: 0507 165 13 15.
                                </p>
                                <Link
                                    href="/teklif-al"
                                    className="mt-4 inline-flex text-sm font-semibold text-[var(--color-brand-accent)]"
                                >
                                    Fiyat isteği
                                </Link>
                            </div>

                            {related.length > 0 && (
                                <div>
                                    <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                        İlgili işler
                                    </h2>
                                    <ul className="space-y-2">
                                        {related.map((r) => (
                                            <li key={r.slug}>
                                                <Link
                                                    href={`/hizmetler/torna/${r.slug}`}
                                                    className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                                >
                                                    {r.h1}
                                                </Link>
                                            </li>
                                        ))}
                                        <li>
                                            <Link
                                                href="/hizmetler/torna"
                                                className="text-atl-text hover:text-[var(--color-brand-accent)]"
                                            >
                                                Torna ve yedek parça imalatı
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            <div>
                                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-atl-muted">
                                    Diğer torna işleri
                                </h2>
                                <ul className="space-y-2">
                                    {TORNA_PAGES.filter((p) => p.slug !== page.slug)
                                        .slice(0, 5)
                                        .map((p) => (
                                            <li key={p.slug}>
                                                <Link
                                                    href={`/hizmetler/torna/${p.slug}`}
                                                    className="text-sm text-atl-muted hover:text-atl-text"
                                                >
                                                    {p.h1}
                                                </Link>
                                            </li>
                                        ))}
                                </ul>
                            </div>
                        </aside>
                    </div>
                </PageContainer>
            </section>
        </PageShell>
    );
}

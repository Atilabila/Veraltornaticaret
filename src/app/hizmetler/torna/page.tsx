import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { absUrl } from "@/lib/site";
import {
    AREA_SERVED_ALSANCAK_ID,
    areaServedAlsancakPlace,
    areaServedAlsancakRef,
    veralProvider,
} from "@/lib/schema-area";
import { TORNA_HUB, TORNA_PAGES } from "@/content/torna-pages";
import { ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
    title: { absolute: TORNA_HUB.title },
    description: TORNA_HUB.description,
    alternates: { canonical: absUrl("/hizmetler/torna") },
    openGraph: {
        title: TORNA_HUB.title,
        description: TORNA_HUB.description,
        url: absUrl("/hizmetler/torna"),
    },
};

export default function TornaHubPage() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            {
                "@type": "Service",
                name: "Torna",
                description: TORNA_HUB.intro,
                url: absUrl("/hizmetler/torna"),
                areaServed: areaServedAlsancakRef,
                provider: veralProvider,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Torna işleri",
                    itemListElement: TORNA_PAGES.map((p) => ({
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: p.h1,
                            url: absUrl(`/hizmetler/torna/${p.slug}`),
                            areaServed: { "@id": AREA_SERVED_ALSANCAK_ID },
                        },
                    })),
                },
            },
        ],
    };

    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            <section className="border-b border-atl-line bg-atl-bg pt-28 pb-12 lg:pt-32 lg:pb-16">
                <PageContainer>
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim", url: "/hizmetler" },
                            { name: "Torna", url: "/hizmetler/torna" },
                        ]}
                    />
                    <h1 className="mb-4 max-w-3xl font-display text-4xl leading-tight text-atl-text md:text-5xl">
                        {TORNA_HUB.h1}
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-atl-muted">
                        {TORNA_HUB.intro}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/teklif-al?hizmet=torna"
                            className="inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg hover:bg-atl-brass-light"
                        >
                            Teklif al <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="tel:+905071651315"
                            className="inline-flex h-12 items-center gap-2 border border-atl-line px-5 text-sm font-semibold text-atl-text hover:bg-atl-surface"
                        >
                            <Phone className="h-4 w-4" /> 0507 165 13 15
                        </a>
                    </div>
                </PageContainer>
            </section>

            <section className="bg-atl-surface py-16 lg:py-20">
                <PageContainer>
                    <h2 className="mb-8 font-display text-2xl text-atl-text sm:text-3xl">
                        Torna iş başlıkları
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {TORNA_PAGES.map((page) => (
                            <Link
                                key={page.slug}
                                href={`/hizmetler/torna/${page.slug}`}
                                className="group border border-atl-line bg-atl-bg p-6 transition-colors hover:border-[var(--color-brand-accent)]"
                            >
                                <h3 className="mb-2 text-lg font-bold text-atl-text group-hover:text-[var(--color-brand-accent)]">
                                    {page.h1}
                                </h3>
                                <p className="line-clamp-3 text-sm leading-relaxed text-atl-muted">
                                    {page.intro}
                                </p>
                            </Link>
                        ))}
                    </div>
                    <p className="mt-10 text-sm text-atl-muted">
                        Adres: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir. Kuruluş 1986.
                    </p>
                </PageContainer>
            </section>
        </PageShell>
    );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { absUrl, SITE_HOURS_LABEL, SITE_ORIGIN } from "@/lib/site";
import { AtolyeHero } from "@/components/atolye/AtolyeHero";
import { ProductGroupsSection } from "@/components/atolye/ProductGroupsSection";
import { AboutTrustBand } from "@/components/atolye/AboutTrustBand";
import { ProcessSteps } from "@/components/atolye/ProcessSteps";
import { ProductionModelBand } from "@/components/atolye/ProductionModelBand";
import { SectionHeading } from "@/components/atolye/SectionHeading";
import { CtaBand } from "@/components/atolye/CtaBand";
import { HomeFaqBand, HOME_FAQS } from "@/components/atolye/HomeFaqBand";

const ORG_ID = `${SITE_ORIGIN}/#organization`;

export const metadata: Metadata = {
    title: {
        absolute: "Toptan Dosya Teli & UV Metal Poster İmalatı | Veral (1983)",
    },
    description:
        "1983'ten beri İzmir Alsancak'ta toptan dosya teli (14–24 cm, akrep tel), özel üretim UV metal poster ve takvim tenekesi imalatı. Yazılı teklif & WhatsApp.",
    keywords: [
        "toptan dosya teli imalatı",
        "dosya teli metal",
        "toptan metal poster",
        "özel üretim UV metal poster",
        "takvim tenekesi üreticisi",
        "izmir alsancak metal imalat",
        "veral torna teneke ticaret",
    ],
    alternates: {
        canonical: absUrl("/"),
    },
    openGraph: {
        title: "Toptan Dosya Teli & UV Metal Poster İmalatı | Veral (1983)",
        description:
            "1983'ten beri İzmir Alsancak'ta toptan seri ve özel üretim dosya teli, 1200 DPI UV metal poster, takvim tenekesi ve sac işleme. Türkiye geneline sevkiyat.",
        url: absUrl("/"),
        siteName: "Veral Torna & Teneke Ticaret",
        locale: "tr_TR",
        type: "website",
        images: [
            {
                url: "/images/services/dosya-teli-plastik-takim.webp",
                width: 1200,
                height: 900,
                alt: "Veral Torna & Teneke Ticaret toptan dosya teli imalatı — plastik takım 14, 15, 17, 21, 24 cm ve akrep tel serisi",
            },
        ],
    },
};

const homeProductionRows = [
    {
        area: "Toptan Dosya Teli İmalatı",
        href: "/hizmetler/dosya-teli",
        scope: "Plastik takım, metal takım (0,30 mm; 14, 15, 17, 21, 24 cm) ve akrep tel; kırtasiye, klasör ve arşiv tedariki",
        orderModel: "Toptan seri & özel ölçü — Türkiye geneline sevkiyat",
    },
    {
        area: "UV Metal Poster İmalatı",
        href: "/hizmetler/metal-poster",
        scope: "1200×1200 DPI UV baskı, 1,5 mm metal levha, çizilmez mat vernik, N35 neodyum + 3M VHB montaj",
        orderModel: "Bayi, ajans ve kurumsal projelere toptan seri & özel üretim",
    },
    {
        area: "Takvim Tenekesi",
        href: "/hizmetler/takvim-tenekesi",
        scope: "Duvar ve gemici takvimleri için 31, 33, 48 cm askılı/askısız DIN EN 10202 teneke çıta",
        orderModel: "Matbaa ve yayınevlerine teklif usulü seri üretim",
    },
    {
        area: "Mıknatıslı Magnet & Metal Tabela",
        href: "/hizmetler/miknatisli-magnet",
        scope: "Promosyon magnetler, kurumsal yönlendirme ve endüstriyel UV metal tabelalar",
        orderModel: "Seri veya projeye özel — yazılı teklif usulü",
    },
    {
        area: "Giyotin Sac Kesim",
        href: "/hizmetler/giyotin-kesim",
        scope: "3.000 mm boya kadar ±0,05 mm toleranslı çapaksız fason sac ve teneke ebatlama",
        orderModel: "Ölçü listesine göre fason kesim — Alsancak / İzmir",
    },
    {
        area: "Rulo, Alüminyum ve Bakır Dilimleme",
        href: "/hizmetler/rulo-dilimleme",
        scope: "Minimum 8 mm şerit genişliğinde ±0,08 mm toleranslı rulo sac, alüminyum ve bakır dilme",
        orderModel: "Ölçü ve en bilgisi yazılı teklifte netleşir",
    },
    {
        area: "Tef Zili İmalatı",
        href: "/hizmetler/tef-zili",
        scope: "Müzik aleti üreticileri için 38 mm çaplı pirinç ve metal alaşımlı seri pres tef zili",
        orderModel: "Toptan seri tedarik — yazılı teklif usulü",
    },
    {
        area: "Torna & Yedek Parça İmalatı",
        href: "/hizmetler/torna",
        scope: "Yedek parça, kalıp, tamir, Heli-Coil ve hidrolik pres işleme (1983'ten beri)",
        orderModel: "Numune veya teknik resme göre özel üretim",
    },
];

const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    url: SITE_ORIGIN,
    name: "Veral Torna & Teneke Ticaret",
    alternateName: ["Veral Teneke Ticaret", "Veral Alsancak"],
    inLanguage: "tr-TR",
    publisher: {
        "@id": ORG_ID,
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_ORIGIN}/#breadcrumb`,
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Ana Sayfa",
            item: SITE_ORIGIN,
        },
    ],
};

const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_ORIGIN}/#webpage`,
    url: SITE_ORIGIN,
    name: "Toptan Dosya Teli & UV Metal Poster İmalatı | Veral (1983)",
    description:
        "1983'ten beri İzmir Alsancak'ta toptan dosya teli (14–24 cm, akrep tel), özel üretim UV metal poster ve takvim tenekesi imalatı. Yazılı teklif & WhatsApp.",
    inLanguage: "tr-TR",
    dateModified: "2026-12-19",
    isPartOf: {
        "@id": `${SITE_ORIGIN}/#website`,
    },
    about: {
        "@id": ORG_ID,
    },
    author: {
        "@type": "Person",
        "@id": `${absUrl("/yazar/oguzcan-veral")}#person`,
        name: "Oğuzcan Veral",
        jobTitle: "İmalat Direktörü ve Atölye Sahibi",
        url: absUrl("/yazar/oguzcan-veral"),
    },
    publisher: {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Veral Torna & Teneke Ticaret",
        foundingDate: "1983",
        url: SITE_ORIGIN,
        logo: {
            "@type": "ImageObject",
            url: absUrl("/veral-logo.png"),
        },
    },
    breadcrumb: {
        "@id": `${SITE_ORIGIN}/#breadcrumb`,
    },
};

export default function ShopHomePage() {
    return (
        <main
            id="icerik"
            className="home-page min-h-screen bg-atl-bg pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-atl-text lg:pb-0"
            style={{ backgroundColor: "#121110", color: "#ece6da" }}
        >
            <LocalBusinessSchema />
            <FAQSchema items={HOME_FAQS} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <Navigation />
            <AtolyeHero />
            <ProductGroupsSection />
            <AboutTrustBand />
            <ProcessSteps />
            <ProductionModelBand />
            <section
                aria-label="İzmir Alsancak atölye üretim alanları"
                className="border-b border-atl-line bg-atl-bg py-10 sm:py-16 lg:py-20"
            >
                <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
                    <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="1983'ten beri üretim özeti"
                            title="İzmir Alsancak atölye üretim alanları"
                            description="Dosya teli ve UV metal poster başta olmak üzere mevcut hatlarımızda yürütülen toptan seri, özel üretim ve fason metal işleme alanları."
                        />
                        <p className="font-mono text-xs text-atl-muted">
                            Güncelleme:{" "}
                            <time dateTime="2026-12-19" className="text-atl-brass-light">
                                19 Aralık 2026
                            </time>
                        </p>
                    </div>
                    <div className="overflow-x-auto border border-atl-line bg-[#1a1815]/90">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="sr-only">
                                Veral Torna ve Teneke Ticaret İzmir Alsancak üretim alanları özeti
                            </caption>
                            <thead>
                                <tr className="border-b border-atl-line bg-atl-lift text-xs uppercase tracking-[0.06em] text-atl-brass-light">
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        Üretim Alanı
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        Kapsam ve Kullanım
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        Sipariş / Sevkiyat
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atl-line">
                                {homeProductionRows.map((row) => (
                                    <tr key={row.href} className="transition-colors hover:bg-atl-lift/60">
                                        <th
                                            scope="row"
                                            className="whitespace-nowrap px-4 py-4 font-sans font-semibold text-atl-text sm:px-6"
                                        >
                                            <Link
                                                href={row.href}
                                                className="text-atl-brass-light underline-offset-4 transition-colors hover:text-atl-text hover:underline"
                                            >
                                                {row.area}
                                            </Link>
                                        </th>
                                        <td className="px-4 py-4 text-atl-muted sm:px-6">{row.scope}</td>
                                        <td className="px-4 py-4 text-atl-text/90 sm:px-6">{row.orderModel}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-atl-muted">
                        <span>Atölye: 1471 Sokak No:12/A, Alsancak / İzmir (1983) · {SITE_HOURS_LABEL}</span>
                        <span>Toptan seri ve özel üretim için ölçü, adet ve termin yazılı teklifte netleşir.</span>
                    </p>
                </div>
            </section>
            <HomeFaqBand />
            <CtaBand
                title="Toptan seri veya özel üretim için teklif alın"
                description="Dosya teli, UV metal poster, takvim tenekesi veya fason sac kesim için ölçü ve adedinizi gönderin; aynı gün yazılı teklif iletelim."
            />
            <Footer />
        </main>
    );
}

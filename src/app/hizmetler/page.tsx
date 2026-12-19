import React from "react";
import type { Metadata } from "next";
import { SITE_ORIGIN, SITE_PHONE_DISPLAY, SITE_PHONE_E164, SITE_WHATSAPP, absUrl } from "@/lib/site";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { ServiceCard } from "@/components/atolye/ServiceCard";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import {
    areaServedAlsancakPlace,
    areaServedAlsancakRef,
} from "@/lib/schema-area";

export const metadata: Metadata = {
    title: {
        absolute: "Toptan Dosya Teli, UV Metal Poster & Metal İmalat | Veral (1983)",
    },
    description:
        "1983'ten beri İzmir Alsancak'ta toptan seri ve özel üretim: dosya teli, UV metal poster, takvim tenekesi, giyotin kesim, rulo dilimleme, tef zili ve torna. Tel: 0507 165 13 15.",
    keywords: [
        "toptan dosya teli imalatı",
        "toptan uv metal poster",
        "özel üretim metal poster",
        "takvim tenekesi üreticisi izmir",
        "alsancak metal imalat",
        "giyotin sac kesim izmir",
        "rulo sac dilimleme",
        "izmir torna atölyesi",
        "tef zili üretimi",
    ],
    alternates: {
        canonical: absUrl("/hizmetler"),
    },
    openGraph: {
        title: "Toptan Dosya Teli, UV Metal Poster & Metal Üretim Hatları | Veral Torna & Teneke Ticaret",
        description:
            "1983'ten beri İzmir Alsancak'ta toptan seri ve özel üretim: dosya teli, UV metal poster, takvim tenekesi, sac işleme ve torna atölyesi.",
        url: absUrl("/hizmetler"),
        locale: "tr_TR",
        type: "website",
    },
};

const serviceCards = [
    {
        id: "dosya-teli",
        slug: "dosya-teli",
        href: "/hizmetler/dosya-teli",
        title: "Toptan Dosya Teli İmalatı",
        badge: "Amiral Hat #1 · Toptan Seri",
        capacity: "14–24 cm & Akrep Tel",
        image: "/images/services/dosya-teli-plastik-takim.webp",
        description:
            "Kırtasiye toptancıları, dosya üreticileri ve arşiv merkezleri için plastik takım, metal takım (0,30 mm) ve akrep tel seri imalatı. 14–24 cm tüm boylar koli bazlı sevk edilir.",
        specs: [
            { label: "Takım & Boy", val: "Plastik / Metal · 14–24 cm" },
            { label: "Üretim", val: "Toptan seri & özel ölçü" },
        ],
        iconName: "file-text",
    },
    {
        id: "metal-poster",
        slug: "metal-poster",
        href: "/hizmetler/metal-poster",
        title: "UV Metal Poster İmalatı",
        badge: "Amiral Hat #2 · Toptan & Özel",
        capacity: "1200×1200 DPI · 1,5 mm",
        image: "/images/services/metal-tabelalar.webp",
        description:
            "Bayiler, reklam ajansları, kurumsal promosyon ve mekan dekorasyonu için 1,5 mm metal levhaya çizilmez mat vernikli UV baskı ve N35 neodyum mıknatıslı deliksiz montaj.",
        specs: [
            { label: "Baskı", val: "1200×1200 DPI UV + mat vernik" },
            { label: "Montaj", val: "N35 neodyum + 3M VHB" },
        ],
        iconName: "sparkles",
    },
    {
        id: "takvim-tenekesi",
        slug: "takvim-tenekesi",
        href: "/hizmetler/takvim-tenekesi",
        title: "Takvim Tenekesi Üretimi",
        badge: "Matbaa Tedariki",
        capacity: "50.000+/gün · 31/33/48 cm",
        image: "/images/services/takvim-tenekeleri-detay.webp",
        description:
            "Duvar ve gemici takvimleri için DIN EN 10202 standardında 0,22–0,30 mm askılı ve askısız teneke çıta seri imalatı. Matbaa ve yayınevlerine Türkiye geneli sevkiyat.",
        specs: [
            { label: "Standart", val: "DIN EN 10202 (0,22–0,30 mm)" },
            { label: "Boylar", val: "31, 33, 48 cm · Askılı/Askısız" },
        ],
        iconName: "layers",
    },
    {
        id: "giyotin-kesim",
        slug: "giyotin-kesim",
        href: "/hizmetler/giyotin-kesim",
        title: "Giyotin Sac Kesim",
        badge: "Fason Ebatlama",
        capacity: "3.000 mm · ±0,05 mm",
        image: "/images/services/giyotin-kesim.webp",
        description:
            "CNC dijital arka dayamalı giyotin makas hattında 0,15–3,00 mm kalınlık ve 3.000 mm boya kadar çapaksız, dik gönyede fason sac ve teneke ebatlama.",
        specs: [
            { label: "Kapasite", val: "3.000 mm boy · 0,15–3,00 mm" },
            { label: "Tolerans", val: "±0,05 mm hassasiyet" },
        ],
        iconName: "scissors",
    },
    {
        id: "rulo-dilimleme",
        slug: "rulo-dilimleme",
        href: "/hizmetler/rulo-dilimleme",
        title: "Rulo Sac Dilimleme",
        badge: "Şerit Üretim",
        capacity: "Min. 8 mm · ±0,08 mm",
        image: "/images/services/rulo-dilimleme.webp",
        description:
            "Dairesel bıçaklı dilme hattında çelik, teneke, alüminyum ve bakır bobinlerin pres hatlarına uygun enlerde hassas şerit dilimleme ve sarım hizmeti.",
        specs: [
            { label: "Min. Şerit", val: "8 mm genişlik" },
            { label: "Tolerans", val: "±0,08 mm slitting" },
        ],
        iconName: "disc",
    },
    {
        id: "tef-zili",
        slug: "tef-zili",
        href: "/hizmetler/tef-zili",
        title: "Tef Zili İmalatı",
        badge: "Enstrüman Sektörü",
        capacity: "38 mm · Seri Pres",
        image: "/images/services/tef-zili-38mm.webp",
        description:
            "Müzik aleti üreticileri ve darbuka/bendir atölyeleri için 38 mm standart çapta pirinç ve paslanmaz metal alaşım yuvarlak/altı köşe seri pres tef zili üretimi.",
        specs: [
            { label: "Çap & Form", val: "38 mm · Yuvarlak / Altı köşe" },
            { label: "Alaşım", val: "Pirinç & paslanmaz metal" },
        ],
        iconName: "bell",
    },
    {
        id: "miknatisli-magnet",
        slug: "miknatisli-magnet",
        href: "/hizmetler/miknatisli-magnet",
        title: "Mıknatıslı Magnet & Promosyon",
        badge: "Kurumsal Promosyon",
        capacity: "UV Baskı · Özel Seri",
        image: "/images/services/magnet-poster.jpg",
        description:
            "Kurumsal firmalar, hediyelik eşya bayileri ve etkinlikler için yüksek çözünürlüklü UV baskılı mıknatıslı metal magnet ve promosyon ürünleri seri imalatı.",
        specs: [
            { label: "Baskı", val: "1200×1200 DPI UV" },
            { label: "Sipariş", val: "Toptan seri & özel tasarım" },
        ],
        iconName: "sparkles",
    },
    {
        id: "torna",
        slug: "torna",
        href: "/hizmetler/torna",
        title: "Torna Atölyesi & Yedek Parça",
        badge: "1983'ten Beri Alsancak",
        capacity: "8 Uzmanlık · Tek & Seri",
        image: "/images/veral-atolye-kepenk.webp",
        description:
            "Yedek parça imalatı, tamir, kalıp imalatı, makine bakımı, Heli-Coil ve baga, motosiklet jant tamiri ve hidrolik pres rulman-burç çakma işleri tek merkezde.",
        specs: [
            { label: "Kapsam", val: "Yedek parça, kalıp, tamir, pres" },
            { label: "Atölye", val: "Alsancak / İzmir (1983)" },
        ],
        iconName: "wrench",
    },
];

const geoHighlights = [
    {
        title: "1983’ten beri İzmir Alsancak",
        text: "1471 Sokak No:12/A atölyemizde doğrudan üretici avantajı, yerinde numune inceleme ve hızlı iletişim.",
    },
    {
        title: "Toptan seri ve özel üretim",
        text: "Dosya teli, UV metal poster, takvim tenekesi ve fason sac işlemede yüksek adetli planlı imalat.",
    },
    {
        title: "Türkiye geneli sevkiyat",
        text: "İzmir’den matbaa, kırtasiye, ajans ve sanayi müşterilerine kargo veya ambar ile güvenli teslim.",
    },
    {
        title: "Aynı gün yazılı teklif",
        text: "Ölçü, kalınlık, adet/koli ve DXF/PDF veya görselinizi iletin; teklif formu ve WhatsApp’tan hızlı dönelim.",
    },
];

export default function HizmetlerPage() {
    const breadcrumbs = [
        { name: "Ana Sayfa", url: "/" },
        { name: "Üretim Hatlarımız", url: "/hizmetler" },
    ];

    const whatsappHref = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
        "Merhaba Veral Torna & Teneke Ticaret, toptan seri / özel üretim hizmetleriniz hakkında teklif almak istiyorum."
    )}`;

    const itemListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Veral Torna & Teneke Ticaret — İzmir Metal Üretim Hizmetleri",
        itemListElement: serviceCards.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.title,
            url: absUrl(service.href),
            description: service.description,
        })),
    };

    const serviceSchema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            {
                "@type": "Service",
                name: "İzmir Alsancak Toptan Metal İmalat ve UV Metal Poster Hizmetleri",
                provider: {
                    "@type": "LocalBusiness",
                    "@id": `${SITE_ORIGIN}/#organization`,
                    name: "Veral Torna & Teneke Ticaret",
                    foundingDate: "1983",
                    url: SITE_ORIGIN,
                    telephone: SITE_PHONE_E164,
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "1471 Sokak No:12/A",
                        addressLocality: "Alsancak / Konak",
                        addressRegion: "İzmir",
                        postalCode: "35220",
                        addressCountry: "TR",
                    },
                },
                areaServed: areaServedAlsancakRef,
                serviceType: [
                    "Toptan dosya teli imalatı",
                    "Toptan ve özel üretim UV metal poster imalatı",
                    "Takvim tenekesi üretimi",
                    "Giyotin sac kesim",
                    "Rulo sac dilimleme",
                    "Tef zili imalatı",
                    "Mıknatıslı magnet üretimi",
                    "Torna atölyesi ve yedek parça imalatı",
                ],
                url: absUrl("/hizmetler"),
            },
        ],
    };

    return (
        <main id="icerik" className="min-h-screen bg-atl-bg text-atl-text">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <Navigation />

            <div className="mx-auto max-w-7xl px-4 pb-4 pt-28 md:px-8">
                <Breadcrumb items={breadcrumbs} className="text-atl-muted" />
            </div>

            <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 md:px-8">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-7">
                        <div className="inline-flex items-center gap-2 border border-atl-brass/30 bg-atl-brass-tint px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-atl-brass">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-atl-brass" />
                            1983’ten Beri İzmir Alsancak · Toptan Seri &amp; Özel Üretim
                        </div>

                        <h1 className="font-display text-3xl leading-[1.1] tracking-tight text-atl-text sm:text-4xl md:text-5xl lg:text-6xl">
                            Toptan dosya teli, UV metal poster ve endüstriyel metal üretim hatları
                        </h1>

                        <p className="max-w-2xl text-base leading-relaxed text-atl-muted md:text-lg">
                            Veral Torna &amp; Teneke Ticaret; 1983’ten beri İzmir Alsancak atölyesinde toptan dosya teli imalatı, özel seri UV metal poster, takvim tenekesi, giyotin kesim, rulo dilimleme, tef zili ve torna atölyesi hizmetleri sunar. Tüm siparişler ölçü ve adede göre yazılı teklifle planlanır.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                href="/teklif-al"
                                className="inline-flex min-h-12 items-center gap-2.5 bg-atl-brass px-6 font-sans text-sm font-semibold tracking-normal text-atl-bg transition-colors hover:bg-atl-brass-light"
                            >
                                <span>İmalat teklifi al</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>

                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 border border-atl-line bg-atl-surface px-5 py-3.5 text-sm font-semibold text-atl-text transition-colors hover:bg-atl-surface-2"
                            >
                                <MessageCircle className="h-4 w-4 text-emerald-600" />
                                <span>WhatsApp ile sor</span>
                            </a>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 border-t border-atl-line pt-4 text-sm text-atl-muted">
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4 text-atl-brass" />
                                <span>1983’ten beri İzmir üreticisi</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4 text-atl-brass" />
                                <span>Toptan seri &amp; özel üretim</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <CheckCircle2 className="h-4 w-4 text-atl-brass" />
                                <span>Aynı gün yazılı teklif</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative lg:col-span-5">
                        <div className="overflow-hidden border border-atl-line bg-atl-surface shadow-xl">
                            <div className="flex items-center justify-between border-b border-atl-line bg-atl-bg px-4 py-2.5">
                                <span className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-brass">
                                    <span className="h-2 w-2 rounded-full bg-atl-brass" />
                                    Alsancak / İzmir · Aktif Üretim
                                </span>
                                <span className="font-mono text-[11px] text-atl-muted">
                                    Kuruluş 1983
                                </span>
                            </div>
                            <div className="p-2">
                                <WorkshopZoomFrame
                                    src="/images/services/dosya-teli-plastik-takim.webp"
                                    alt="Veral dosya telleri – plastik takım 14, 15, 17, 21, 24 cm ve akrep tel"
                                    priority
                                    fitClassName="object-contain bg-neutral-950"
                                />
                            </div>
                            <div className="border-t border-atl-line bg-atl-bg px-4 py-3">
                                <p className="text-xs font-medium leading-relaxed text-atl-muted">
                                    1471 Sokak No:12/A, Alsancak / İzmir — dosya teli, UV metal poster, teneke ve torna imalat atölyesi
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {geoHighlights.map((item) => (
                        <div key={item.title} className="border border-atl-line bg-atl-surface p-5 shadow-sm">
                            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-atl-brass">{item.title}</div>
                            <p className="text-sm leading-relaxed text-atl-muted">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Flagship Spotlight (#1 Dosya Teli & #2 Metal Poster) */}
            <section className="mx-auto max-w-7xl border-t border-atl-line px-4 py-14 md:px-8">
                <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-atl-brass">
                            Öne Çıkan Amiral Üretim Hatlarımız
                        </span>
                        <h2 className="font-display text-2xl tracking-tight text-atl-text sm:text-3xl">
                            Toptan Dosya Teli &amp; Özel Üretim UV Metal Poster
                        </h2>
                    </div>
                    <Link
                        href="/hizmetler/torna"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-atl-brass-light hover:text-atl-text"
                    >
                        Torna Atölyesi (8 Uzmanlık) <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {serviceCards.slice(0, 2).map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            {...service}
                            index={index}
                            priority
                            ctaLabel="Toptan teklif iste"
                        />
                    ))}
                </div>
            </section>

            {/* All Manufacturing & Torna Lines */}
            <section className="mx-auto max-w-7xl border-t border-atl-line px-4 py-16 md:px-8">
                <div className="mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end">
                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-atl-brass">
                            Tüm Üretim Hatlarımız
                        </span>
                        <h2 className="font-display text-2xl tracking-tight text-atl-text sm:text-4xl">
                            İzmir Alsancak Metal İmalat ve Torna Hizmetleri
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm text-atl-muted md:text-base">
                            Takvim tenekesi, giyotin sac kesim, rulo sac dilimleme, tef zili, mıknatıslı magnet ve 1983’ten beri faaliyet gösteren torna atölyemiz.
                        </p>
                    </div>
                    <Link
                        href="/teklif-al"
                        className="inline-flex min-h-11 items-center gap-2 self-start font-sans text-sm font-semibold tracking-normal text-atl-brass-light hover:text-atl-text md:self-auto"
                    >
                        Teklif al <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {serviceCards.slice(2).map((service, index) => (
                        <ServiceCard
                            key={service.id}
                            {...service}
                            index={index}
                            priority={index < 2}
                            ctaLabel="Teklif iste"
                        />
                    ))}
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 pb-24 md:px-8">
                <div className="flex flex-col items-center justify-between gap-8 border border-atl-line bg-atl-surface p-8 shadow-sm md:p-12 lg:flex-row">
                    <div className="max-w-2xl space-y-3 text-center lg:text-left">
                        <span className="block text-xs font-bold uppercase tracking-widest text-atl-brass">
                            Toptan Seri &amp; Özel Üretim Teklifi
                        </span>
                        <h2 className="font-display text-2xl text-atl-text sm:text-3xl">
                            Dosya teli, UV metal poster veya metal imalat siparişiniz için teklif alın
                        </h2>
                        <p className="text-sm leading-relaxed text-atl-muted">
                            Ölçü, kalınlık, adet/koli ve varsa DXF/PDF çizim ya da görselinizi paylaşın; İzmir Alsancak atölyemizden aynı gün yazılı teklif ve termin dönüşü yapalım.
                        </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-4">
                        <Link
                            href="/teklif-al"
                            className="inline-flex min-h-12 items-center gap-2 bg-atl-brass px-8 font-sans text-sm font-semibold tracking-normal text-atl-bg transition-colors hover:bg-atl-brass-light"
                        >
                            <span>Teklif formu</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href={`tel:${SITE_PHONE_E164}`}
                            className="inline-flex items-center gap-2 border border-atl-line px-6 py-4 text-sm font-semibold text-atl-text transition-colors hover:bg-atl-surface-2"
                        >
                            <Phone className="h-4 w-4 text-atl-brass" />
                            <span>{SITE_PHONE_DISPLAY}</span>
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

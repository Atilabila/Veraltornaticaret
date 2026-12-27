import React from "react";
import type { Metadata } from "next";
import {
    absUrl,
    ORGANIZATION_ID,
    SITE_EMAIL,
    SITE_FOUNDING_YEAR,
    SITE_NAME,
    SITE_ORIGIN,
    SITE_PHONE_E164,
} from "@/lib/site";
import Link from "next/link";
import Image from "next/image";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";
import { InlineLinkedText } from "@/components/ui/InlineLinkedText";
import {
    MapPin,
    Hammer,
    Award,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Calendar,
    Cpu,
    Phone,
    SlidersHorizontal,
    Clock,
    Factory
} from "lucide-react";

export const metadata: Metadata = {
    title: "Hakkımızda",
    description: "1983'ten beri İzmir Alsancak 1471 Sokak'ta toptan seri ve özel üretim dosya teli, UV metal poster, takvim tenekesi, giyotin sac kesim ve rulo dilimleme imalatı.",
    alternates: {
        canonical: absUrl("/hakkimizda"),
    },
    openGraph: {
        title: "Hakkımızda | Veral Torna & Teneke Ticaret İzmir",
        description: "1983'ten beri İzmir Alsancak'ta toptan dosya teli, UV metal poster, takvim tenekesi ve mikron toleranslı metal imalatı.",
        url: absUrl("/hakkimizda"),
    },
};

const timelineEvents = [
    {
        year: "1983",
        title: "Alsancak Torna Atölyesinin Kuruluşu",
        description: "İzmir Alsancak 1471 Sokak No:12/A adresinde ilk mekanik torna tezgahları ve pres kalıplarıyla endüstriyel metal parçaların üretimine başlandı.",
    },
    {
        year: "1995",
        title: "Dosya Teli ve Takvim Tenekesinde Seri Üretime Geçiş",
        description: "Türkiye genelindeki resmi arşiv kurumları, matbaalar ve kırtasiye toptancıları için günlük 25.000 adetlik seri tel büküm ve teneke çıta hattı kuruldu.",
    },
    {
        year: "2012",
        title: "CNC Giyotin & Rulo Dilimleme Hatları",
        description: "Müşteri özel ölçülerine göre mikron toleranslı [rulo sac dilme](/hizmetler/rulo-dilimleme) (slitting) ve 3000 mm dijital arka dayamalı [giyotin ebatlama](/hizmetler/giyotin-kesim) tezgahları devreye alındı.",
    },
    {
        year: "2024+",
        title: "4K Endüstriyel UV Baskı & Mıknatıslı Montaj",
        description: "Geleneksel metal zanaatı, 1200 DPI piezoelektrik UV baskı fırınlama teknolojisi ve patentli mıknatıslı neodimyum duvar askı sistemiyle birleştirildi.",
    },
];

const machineryList = [
    {
        title: "Eksantrik Pres Hatları",
        spec: "10 - 160 Ton Kapasite",
        desc: "Progressiv ve tek vuruşlu kalıplarla seri dosya teli, tef zili ve özel sac parçası formlama.",
    },
    {
        title: "CNC Giyotin Makas",
        spec: "3.000 mm / ±0.05 mm Tolerans",
        desc: "Sacın düzlemsel liflerini bozmadan dik gönyede, çapaksız soğuk sac ve teneke ebatlama.",
    },
    {
        title: "Rulo Dilimleme (Slitting)",
        spec: "Min. 8 mm Dilme Eni",
        desc: "Çift taraflı döner çelik disk bıçaklarla yüksek hassasiyette şerit sac ve teneke sarımı.",
    },
    {
        title: "Endüstriyel 4K UV Kürleme",
        spec: "1200x1200 DPI Piezoelektrik",
        desc: "Güneş ışığında solmayan, suya ve neme dirençli çift kat mikronize fırın kürleme.",
    },
];

export default function AboutPage() {
    const breadcrumbs = [
        { name: "Ana Sayfa", url: "/" },
        { name: "Hakkımızda", url: "/hakkimizda" },
    ];

    const organizationJsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        "name": SITE_NAME,
        "legalName": SITE_NAME,
        "foundingDate": SITE_FOUNDING_YEAR,
        "email": SITE_EMAIL,
        "director": {
            "@type": "Person",
            "name": "Oğuzcan Veral",
            "url": absUrl("/yazar/oguzcan-veral")
        },
        "url": SITE_ORIGIN,
        "logo": absUrl("/veral-logo.png"),
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "1471 Sokak No:12/A Alsancak",
            "addressLocality": "Konak",
            "addressRegion": "İzmir",
            "postalCode": "35220",
            "addressCountry": "TR"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "name": "Oğuzcan Veral",
            "telephone": SITE_PHONE_E164,
            "email": SITE_EMAIL,
            "contactType": "customer service",
            "areaServed": "TR",
            "availableLanguage": "Turkish"
        }
    };

    return (
        <main id="icerik" className="min-h-screen bg-atl-bg text-atl-text">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
            />
            <Navigation />

            <div className="pt-28 pb-4 px-4 md:px-8 max-w-7xl mx-auto">
                <Breadcrumb items={breadcrumbs} className="text-atl-muted" />
            </div>

            {/* HERO SECTION */}
            <section className="px-4 md:px-8 max-w-7xl mx-auto pb-16 pt-4">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-atl-brass-tint text-atl-brass border border-atl-brass/20 shadow-sm">
                            <MapPin className="w-3.5 h-3.5 text-atl-brass" /> İZMİR ALSANCAK ATÖLYESİ
                        </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-atl-text tracking-tight leading-[1.1]">
                            Alsancak&apos;ta Metal ve Teneke Zanaatı
                        </h1>

                        <p className="text-base md:text-lg text-atl-muted leading-relaxed font-normal">
                            Veral Torna &amp; Teneke Ticaret, 1983&apos;ten beri İzmir&apos;in kalbi Alsancak&apos;ta faaliyet gösteren bir metal kırtasiye, sac işleme, teneke kalıplama ve UV metal baskı atölyesidir.
                            Geleneksel torna tezgahlarının mikron hassasiyetini, 21. yüzyılın 4K UV endüstriyel baskı teknolojisiyle birleştiriyoruz.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                                href="/hizmetler"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-atl-brass hover:bg-atl-brass-light text-atl-bg font-bold text-sm tracking-wider uppercase shadow-md shadow-black/20 transition-all hover:scale-[1.02]"
                            >
                                <span>Üretim Hatlarımız</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                href="/teklif-al"
                                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-atl-line hover:bg-atl-surface-2 text-atl-text font-semibold text-sm transition-colors shadow-sm"
                            >
                                <span>Toptan Fiyat Teklifi Al</span>
                            </Link>
                        </div>
                    </div>

                    {/* Authentic Workshop Photo */}
                    <div className="lg:col-span-5">
                        <div className="overflow-hidden rounded-2xl border border-atl-line bg-atl-surface p-2 shadow-xl">
                            <WorkshopZoomFrame
                                src="/hero-izmir-metal-poster.jpg"
                                alt="İzmir Alsancak Veral Atölyesi ve Metal Sanatı"
                                priority
                                fitClassName="object-cover"
                                className="relative aspect-[4/3] overflow-hidden rounded-xl bg-atl-surface-2"
                                overlay={
                                    <div className="flex items-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5">
                                        <div className="text-xs font-mono text-white">
                                            <span className="mb-1 block font-bold text-atl-brass-light">ALSANCAK İMALAT MERKEZİ</span>
                                            1471 Sokak No:12/A, Alsancak / İzmir
                                        </div>
                                    </div>
                                }
                            />
                        </div>
                    </div>
                </div>

                {/* STATS STRIP */}
                <div className="grid grid-cols-1 gap-4 mt-12">
                    <div className="max-w-xs p-6 rounded-xl bg-atl-surface border border-atl-line shadow-sm text-center">
                        <span className="block text-3xl md:text-4xl font-black text-atl-text font-mono mb-1">50.000</span>
                        <span className="text-xs font-mono uppercase tracking-wider text-atl-brass font-bold">Günlük Parça Kapasitesi</span>
                    </div>
                </div>
            </section>

            {/* HERITAGE TIMELINE */}
            <section className="px-4 md:px-8 max-w-7xl mx-auto py-16 border-t border-atl-line">
                <div className="max-w-3xl mb-12">
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-atl-brass block mb-2">
                        TARİHÇEMİZ VE GELİŞİM SÜRECİ
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-display text-atl-text tracking-tight">
                        Alsancak&apos;ta Başlayan Zanaat
                    </h2>
                    <p className="text-base text-atl-muted mt-2">
                        Küçük bir mekanik torna atölyesinden Türkiye&apos;nin 81 iline sevkiyat yapan modern bir üretim merkezine uzanan serüvenimiz.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {timelineEvents.map((item, idx) => (
                        <div
                            key={idx}
                            className="p-6 rounded-2xl bg-atl-surface border border-atl-line shadow-sm hover:border-atl-brass transition-colors flex flex-col justify-between"
                        >
                            <div>
                                <span className="inline-block px-3 py-1 rounded-md bg-atl-brass-tint text-atl-brass border border-atl-brass/20 text-xs font-mono font-bold mb-4">
                                    {item.year}
                                </span>
                                <h3 className="text-lg font-bold text-atl-text mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-atl-muted leading-relaxed font-normal">
                                    <InlineLinkedText text={item.description} />
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CRAFTSMAN & AUTHOR PROFILE */}
            <section className="px-4 md:px-8 max-w-7xl mx-auto py-16 border-t border-atl-line">
                <div className="max-w-3xl mb-8">
                    <span className="text-xs font-mono uppercase tracking-widest text-atl-brass block mb-2 font-bold">
                        ZANAATKÂR KİMLİĞİ & İMALAT DİREKTÖRÜ
                    </span>
                    <h2 className="text-2xl md:text-4xl font-display text-atl-text">
                        Üretimimizin Başındaki İsim
                    </h2>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(220px,340px)_1fr]">
                    <figure className="overflow-hidden rounded-2xl border border-atl-line bg-atl-surface">
                        <div className="relative aspect-[2/3]">
                            <Image
                                src="/images/veral-atolye-kepenk.webp"
                                alt="Veral Torna ve Teneke atölyesinin sarı kapısı ile kepenk tabelası, Alsancak"
                                fill
                                sizes="(min-width: 1024px) 340px, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <figcaption className="px-4 py-3 font-sans text-sm text-atl-muted">
                            Alsancak atölyesi, 1471 Sokak No:12/A
                        </figcaption>
                    </figure>
                    <AuthorCard className="my-0" hideAvatar />
                </div>
            </section>

            {/* WORKSHOP MACHINERY SPECIFICATIONS */}
            <section className="px-4 md:px-8 max-w-7xl mx-auto py-16 border-t border-atl-line">
                <div className="max-w-3xl mb-12">
                    <span className="text-xs font-mono uppercase tracking-widest text-atl-brass block mb-2 font-bold">
                        MAKİNE VE TEZGAH ENVENTERİ
                    </span>
                    <h2 className="text-2xl md:text-4xl font-display text-atl-text">
                        Atölyemizin Teknik Altyapısı
                    </h2>
                    <p className="text-base text-atl-muted mt-2">
                        Yüksek tonajlı eksantrik presler, CNC giyotin makas ve rulo slitting tezgahlarıyla tüm siparişlerde sıfır hata toleransı.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {machineryList.map((m, i) => (
                        <div key={i} className="p-6 rounded-2xl bg-atl-surface border border-atl-line shadow-sm flex flex-col justify-between">
                            <div>
                                <div className="text-xs font-mono font-bold text-atl-brass uppercase tracking-wider mb-1">
                                    {m.spec}
                                </div>
                                <h3 className="text-lg font-bold text-atl-text mb-2">
                                    {m.title}
                                </h3>
                                <p className="text-xs text-atl-muted leading-relaxed">
                                    {m.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* PRODUCTION PILLARS */}
            <section className="px-4 md:px-8 max-w-7xl mx-auto pb-24 border-t border-atl-line pt-16">
                <h2 className="text-2xl md:text-3xl font-display text-atl-text mb-8">
                    Kalite ve İmalat İlkelerimiz
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-8 rounded-2xl border border-atl-line bg-atl-surface space-y-4 shadow-sm">
                        <Hammer className="w-8 h-8 text-atl-brass" />
                        <h3 className="text-lg font-bold text-atl-text">Milimetrik Torna Kalıpları</h3>
                        <p className="text-sm text-atl-muted leading-relaxed font-normal">
                            Kağıdı ve kuşe yüzeyleri zedelemeyen çift bükümlü kalıplarımız, kendi torna atölyemizde mikron hassasiyetinde taşlanarak üretilir.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-atl-line bg-atl-surface space-y-4 shadow-sm">
                        <ShieldCheck className="w-8 h-8 text-atl-brass" />
                        <h3 className="text-lg font-bold text-atl-text">DIN EN 10202 Uyumlu Hammadde</h3>
                        <p className="text-sm text-atl-muted leading-relaxed font-normal">
                            Üretimde yalnızca Avrupa normlarına uygun elektrolitik teneke (ETP) ve TFS sertifikalı sac hammaddeleri kullanılır.
                        </p>
                    </div>

                    <div className="p-8 rounded-2xl border border-atl-line bg-atl-surface space-y-4 shadow-sm">
                        <Award className="w-8 h-8 text-atl-brass" />
                        <h3 className="text-lg font-bold text-atl-text">Doğrudan Üretici Güvencesi</h3>
                        <p className="text-sm text-atl-muted leading-relaxed font-normal">
                            Aracı veya komisyoncu olmadan, İzmir Alsancak atölyemizden tüm Türkiye&apos;ye doğrudan üretici güvencesiyle toptan seri ve özel üretim sevkiyat yapılır.
                        </p>
                    </div>
                </div>

                {/* BOTTOM CTA */}
                <div className="mt-12 rounded-3xl border border-atl-line bg-atl-surface p-8 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 text-center md:text-left">
                        <h3 className="text-xl md:text-2xl font-bold text-atl-text">
                            Atölyemizle İletişime Geçin
                        </h3>
                        <p className="text-sm text-atl-muted max-w-lg">
                            Toptan sipariş veya özel ebat imalat talepleriniz için Alsancak atölyemizi arayabilir ya da hızlı teklif formumuzu doldurabilirsiniz.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/teklif-al"
                            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-atl-brass px-6 font-sans text-sm font-semibold tracking-normal text-atl-bg shadow-sm transition-colors hover:bg-atl-brass-light"
                        >
                            <span>Teklif Formu</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href="tel:+905071651315"
                            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-atl-line px-5 font-sans text-sm font-semibold tracking-normal text-atl-text transition-colors hover:bg-atl-surface-2"
                        >
                            <Phone className="w-4 h-4 text-atl-brass" />
                            <span>0507 165 13 15</span>
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

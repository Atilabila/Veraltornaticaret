import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";
import { SITE_ORIGIN, SITE_PHONE_DISPLAY, SITE_PHONE_E164, SITE_WHATSAPP, absUrl } from "@/lib/site";
import {
    AREA_SERVED_ALSANCAK_ID,
    areaServedAlsancakPlace,
    areaServedAlsancakRef,
    veralProvider,
} from "@/lib/schema-area";
import { TORNA_HUB, TORNA_PAGES } from "@/content/torna-pages";
import { ArrowRight, CheckCircle2, MessageCircle, Phone, Wrench } from "lucide-react";

export const metadata: Metadata = {
    title: { absolute: TORNA_HUB.title },
    description: TORNA_HUB.description,
    alternates: { canonical: absUrl("/hizmetler/torna") },
    openGraph: {
        title: TORNA_HUB.title,
        description: TORNA_HUB.description,
        url: absUrl("/hizmetler/torna"),
        locale: "tr_TR",
        type: "website",
    },
};

const workshopPhotos = [
    {
        src: "/images/veral-atolye-kepenk.webp",
        alt: "Veral Torna & Teneke Ticaret — 1983'ten beri İzmir Alsancak 1471 Sokak No:12/A atölyesi",
        caption: "İzmir Alsancak 1471 Sokak No:12/A — 1983’ten beri aktif torna ve metal imalat atölyesi",
    },
    {
        src: "/images/services/giyotin-kesim.webp",
        alt: "Veral Alsancak atölyesinde hassas metal işleme ve endüstriyel tezgah hattı",
        caption: "Tek parça özel imalat, tamir ve sanayi tipi seri üretim tezgah altyapısı",
    },
    {
        src: "/images/services/rulo-dilimleme.webp",
        alt: "Veral Torna & Teneke Ticaret İzmir sanayi üretim ve kalıp destek hattı",
        caption: "Kalıp yenileme, yedek parça ve makine bakım süreçlerinde entegre atölye desteği",
    },
];

export default function TornaHubPage() {
    const whatsappHref = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
        "Merhaba Veral Torna & Teneke Ticaret, torna atölyesi hizmeti (yedek parça / tamir / kalıp / özel imalat) hakkında teklif almak istiyorum."
    )}`;

    const providerNode = {
        ...veralProvider,
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Veral Torna & Teneke Ticaret",
        foundingDate: "1983",
    };

    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            {
                "@type": "Service",
                name: "İzmir Alsancak Torna Atölyesi — Yedek Parça, Kalıp ve Özel İmalat",
                description: TORNA_HUB.geoSummary,
                url: absUrl("/hizmetler/torna"),
                areaServed: areaServedAlsancakRef,
                provider: providerNode,
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Torna Atölyesi Hizmet Başlıkları",
                    itemListElement: TORNA_PAGES.map((p) => ({
                        "@type": "Offer",
                        itemOffered: {
                            "@type": "Service",
                            name: p.h1,
                            description: p.intro,
                            url: absUrl(`/hizmetler/torna#${p.slug}`),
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
            <FAQSchema items={TORNA_HUB.faqs} />

            {/* Hero */}
            <section className="border-b border-atl-line bg-atl-bg pt-28 pb-14 lg:pt-32 lg:pb-16">
                <PageContainer>
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim Hatları", url: "/hizmetler" },
                            { name: "Torna Atölyesi", url: "/hizmetler/torna" },
                        ]}
                    />

                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                        <div className="space-y-5 lg:col-span-7">
                            <div className="inline-flex items-center gap-2 border border-atl-brass/30 bg-atl-brass-tint px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-atl-brass">
                                <Wrench className="h-3.5 w-3.5" />
                                1983’ten Beri İzmir Alsancak · Toptan Seri &amp; Özel Üretim
                            </div>

                            <h1 className="font-display text-3xl leading-[1.12] text-atl-text sm:text-4xl md:text-5xl">
                                {TORNA_HUB.h1}
                            </h1>

                            <p className="max-w-2xl text-base leading-relaxed text-atl-muted md:text-lg">
                                {TORNA_HUB.intro}
                            </p>

                            {/* GEO-ready manufacturer summary box */}
                            <div className="border-l-4 border-[var(--color-brand-accent)] bg-atl-surface p-5">
                                <p className="text-sm leading-relaxed text-atl-text">
                                    {TORNA_HUB.geoSummary}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <Link
                                    href="/teklif-al?hizmet=torna"
                                    className="inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg transition-colors hover:bg-atl-brass-light"
                                >
                                    Yazılı teklif al <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-12 items-center gap-2 border border-emerald-600/40 bg-emerald-600/10 px-5 text-sm font-semibold text-atl-text transition-colors hover:bg-emerald-600/20"
                                >
                                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                                    WhatsApp ile fotoğraf/ölçü gönder
                                </a>
                                <a
                                    href={`tel:${SITE_PHONE_E164}`}
                                    className="inline-flex h-12 items-center gap-2 border border-atl-line px-5 text-sm font-semibold text-atl-text transition-colors hover:bg-atl-surface"
                                >
                                    <Phone className="h-4 w-4 text-atl-brass" /> {SITE_PHONE_DISPLAY}
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="overflow-hidden border border-atl-line bg-atl-surface shadow-lg">
                                <WorkshopZoomFrame
                                    src={workshopPhotos[0].src}
                                    alt={workshopPhotos[0].alt}
                                    priority
                                    className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900"
                                />
                                <div className="border-t border-atl-line bg-atl-bg px-5 py-4">
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-atl-brass">
                                        Veral Torna &amp; Teneke Ticaret · Kuruluş 1983
                                    </span>
                                    <p className="mt-1 text-xs leading-relaxed text-atl-muted">
                                        {workshopPhotos[0].caption}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Anchor Navigation */}
                    <nav
                        aria-label="Torna hizmet başlıklarına hızlı geçiş"
                        className="mt-10 border-t border-atl-line pt-6"
                    >
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-atl-muted">
                            8 Ana Torna Hizmet Başlığı — Doğrudan Bölüme Geçin
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {TORNA_PAGES.map((page, index) => (
                                <a
                                    key={page.slug}
                                    href={`#${page.slug}`}
                                    className="inline-flex items-center gap-2 border border-atl-line bg-atl-surface px-3.5 py-2 text-xs font-semibold text-atl-text transition-colors hover:border-[var(--color-brand-accent)] hover:text-[var(--color-brand-accent)]"
                                >
                                    <span className="font-mono text-[11px] text-atl-brass">
                                        0{index + 1}
                                    </span>
                                    <span>{page.h1}</span>
                                </a>
                            ))}
                        </div>
                    </nav>
                </PageContainer>
            </section>

            {/* 8 Comprehensive Capability Sections */}
            <section className="bg-atl-surface py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-10 max-w-3xl">
                        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-atl-brass">
                            Tek çatı altında 8 uzmanlık alanı
                        </span>
                        <h2 className="font-display text-2xl text-atl-text sm:text-3xl md:text-4xl">
                            Alsancak Torna Atölyesi Hizmet Başlıkları
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-atl-muted md:text-base">
                            Tek parça acil arıza onarımından periyodik toptan seri parça üretimine kadar tüm torna, kalıp ve pres işlemlerini İzmir Alsancak atölyemizde gerçekleştiriyoruz.
                        </p>
                    </div>

                    <div className="space-y-8">
                        {TORNA_PAGES.map((page, index) => {
                            const sectionWaHref = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
                                `Merhaba Veral Torna & Teneke Ticaret, "${page.h1}" hakkında ölçü/numune ile teklif almak istiyorum.`
                            )}`;

                            return (
                                <article
                                    key={page.slug}
                                    id={page.slug}
                                    className="scroll-mt-28 border border-atl-line bg-atl-bg p-6 md:p-8"
                                >
                                    <div className="flex flex-col justify-between gap-4 border-b border-atl-line pb-5 md:flex-row md:items-center">
                                        <div>
                                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-atl-brass">
                                                0{index + 1} / TORNA HİZMETİ
                                            </span>
                                            <h3 className="mt-1 font-display text-2xl text-atl-text md:text-3xl">
                                                {page.h1}
                                            </h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2.5">
                                            <Link
                                                href={`/teklif-al?hizmet=torna-${page.slug}`}
                                                className="inline-flex h-10 items-center gap-1.5 bg-[var(--color-brand-accent)] px-4 text-xs font-semibold text-atl-bg transition-colors hover:bg-atl-brass-light"
                                            >
                                                Teklif al <ArrowRight className="h-3.5 w-3.5" />
                                            </Link>
                                            <a
                                                href={sectionWaHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex h-10 items-center gap-1.5 border border-atl-line px-4 text-xs font-semibold text-atl-text transition-colors hover:border-emerald-600/50 hover:bg-atl-surface"
                                            >
                                                <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                                                WhatsApp
                                            </a>
                                        </div>
                                    </div>

                                    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                                        <div className="space-y-4 lg:col-span-7">
                                            <p className="text-base font-medium leading-relaxed text-atl-text">
                                                {page.intro}
                                            </p>
                                            {page.body.map((para, i) => (
                                                <p
                                                    key={i}
                                                    className="text-sm leading-relaxed text-atl-muted md:text-base"
                                                >
                                                    {para}
                                                </p>
                                            ))}
                                        </div>

                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                                            <div className="border border-atl-line bg-atl-surface p-5">
                                                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-atl-brass">
                                                    Başlıca Uygulama Alanları
                                                </h4>
                                                <ul className="space-y-2 text-sm text-atl-muted">
                                                    {page.useCases.map((item) => (
                                                        <li key={item} className="flex items-start gap-2">
                                                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-atl-brass" />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="border border-atl-line bg-atl-surface p-5">
                                                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-atl-brass">
                                                    İş Akışı ve Teklif Süreci
                                                </h4>
                                                <ol className="list-decimal space-y-1.5 pl-4 text-sm text-atl-muted">
                                                    {page.steps.map((step) => (
                                                        <li key={step}>{step}</li>
                                                    ))}
                                                </ol>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </PageContainer>
            </section>

            {/* Workshop Visual Strip */}
            <section className="border-t border-atl-line bg-atl-bg py-16">
                <PageContainer>
                    <div className="mb-8 max-w-2xl">
                        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-atl-brass">
                            Alsancak Üretim Altyapımız
                        </span>
                        <h2 className="font-display text-2xl text-atl-text sm:text-3xl">
                            İzmir Alsancak Atölyemizden Görünümler
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {workshopPhotos.map((photo) => (
                            <figure
                                key={photo.src}
                                className="overflow-hidden border border-atl-line bg-atl-surface"
                            >
                                <WorkshopZoomFrame
                                    src={photo.src}
                                    alt={photo.alt}
                                    className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900"
                                />
                                <figcaption className="border-t border-atl-line p-4 text-xs leading-relaxed text-atl-muted">
                                    {photo.caption}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* Consolidated Hub FAQ */}
            <section className="border-t border-atl-line bg-atl-surface py-16">
                <PageContainer>
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-atl-brass">
                                Sık Sorulan Sorular
                            </span>
                            <h2 className="font-display text-2xl text-atl-text sm:text-3xl">
                                Torna ve Özel İmalat Hakkında Merak Edilenler
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-atl-muted">
                                1983’ten beri İzmir Alsancak 1471 Sokak No:12/A adresinde faaliyet gösteren Veral Torna &amp; Teneke Ticaret, tüm torna işlerinde şeffaf ön inceleme ve yazılı teklifle çalışır.
                            </p>
                        </div>
                        <dl className="space-y-4 lg:col-span-8">
                            {TORNA_HUB.faqs.map((faq) => (
                                <div
                                    key={faq.question}
                                    className="border border-atl-line bg-atl-bg p-5"
                                >
                                    <dt className="mb-2 font-semibold text-atl-text">
                                        {faq.question}
                                    </dt>
                                    <dd className="text-sm leading-relaxed text-atl-muted">
                                        {faq.answer}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </PageContainer>
            </section>

            {/* B2B Toptan Seri & Özel Üretim CTA */}
            <section className="border-t border-atl-line bg-atl-bg py-16">
                <PageContainer>
                    <div className="border border-atl-line bg-atl-surface p-8 md:p-10">
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                            <div className="space-y-3 lg:col-span-7">
                                <span className="block text-xs font-bold uppercase tracking-widest text-atl-brass">
                                    Toptan Seri ve Özel Üretim Teklifi
                                </span>
                                <h2 className="font-display text-2xl text-atl-text sm:text-3xl">
                                    Aynı Gün Yazılı Teklif İçin Parça Bilgilerinizi Gönderin
                                </h2>
                                <p className="text-sm leading-relaxed text-atl-muted">
                                    Hızlı fiyatlandırma ve termin planı için ölçü, malzeme cinsi, adet/seri miktarı ve varsa DXF/PDF teknik çizim ya da numune fotoğrafını paylaşmanız yeterlidir.
                                </p>
                                <p className="text-xs text-atl-muted">
                                    Adres: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir · Kuruluş 1983
                                </p>
                                <p className="text-sm text-atl-muted">
                                    Sac ve teneke plaka ebatlama için{" "}
                                    <Link href="/hizmetler/giyotin-kesim" className="font-semibold text-atl-text underline-offset-2 hover:underline">
                                        giyotin sac kesim
                                    </Link>{" "}
                                    hattımızı inceleyebilirsiniz.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                                <Link
                                    href="/teklif-al?hizmet=torna"
                                    className="inline-flex h-12 items-center gap-2 bg-[var(--color-brand-accent)] px-6 text-sm font-semibold text-atl-bg transition-colors hover:bg-atl-brass-light"
                                >
                                    Teklif Formu <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex h-12 items-center gap-2 border border-emerald-600/40 bg-emerald-600/10 px-5 text-sm font-semibold text-atl-text transition-colors hover:bg-emerald-600/20"
                                >
                                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                                    WhatsApp Teklif
                                </a>
                            </div>
                        </div>
                    </div>
                </PageContainer>
            </section>
        </PageShell>
    );
}

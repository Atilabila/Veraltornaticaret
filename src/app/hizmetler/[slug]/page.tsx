import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getSiteContent } from '@/lib/supabase/content.server';
import { normalizeImagePath } from '@/lib/utils';
import { resolveServiceStockImage, serviceImageAlt, serviceImageFit } from '@/lib/service-stock-images';
import { ArrowRight, CheckCircle2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { Breadcrumb } from '@/components/seo/Breadcrumb';
import { PageContainer } from '@/components/layout/PageContainer';
import { DynamicLucideIcon } from '@/components/ui/DynamicLucideIcon';
import { WorkshopZoomFrame } from '@/components/media/WorkshopZoomFrame';
import { defaultContent } from '@/store/useContentStore';
import { ORGANIZATION_ID, SITE_ORIGIN, SITE_PHONE_DISPLAY, SITE_PHONE_E164, SITE_WHATSAPP, absUrl } from '@/lib/site';
import { getHizmetLongform } from '@/content/hizmet-longform';
import { InlineLinkedText } from '@/components/ui/InlineLinkedText';
import { stripInlineLinks } from '@/lib/inline-links';
import {
    areaServedAlsancakPlace,
    areaServedAlsancakRef,
    veralProvider,
} from '@/lib/schema-area';
import { FAQSchema } from '@/components/seo/FAQSchema';
import { DosyaTeliCatalog } from '@/components/dosya-teli/DosyaTeliCatalog';
import { DOSYA_TELI_HUB } from '@/content/dosya-teli';
import { GiyotinKesimEvidence } from '@/components/hizmetler/GiyotinKesimEvidence';
import { ServiceRelatedLinks } from '@/components/hizmetler/ServiceRelatedLinks';

const GIYOTIN_SEO_TITLE = 'Giyotin Sac Kesim İzmir — Paslanmaz Fason | Veral (1983)';
const GIYOTIN_SEO_DESCRIPTION =
    'Giyotin sac kesim İzmir Alsancak: DKP, galvaniz, paslanmaz ve teneke levhalarda ±0,05 mm toleransla 3.000 mm boya kadar fason ebatlama. Yazılı teklif: 0507 165 13 15.';

interface PageProps {
    params: Promise<{ slug: string }>;
}

const DEDICATED_SERVICE_SLUGS = new Set(['metal-poster', 'torna']);

export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
    const content = await getSiteContent();
    const dbServices = content?.services || [];
    const dbSlugs = new Set(dbServices.map((s: { slug: string }) => s.slug));
    const defaultsNotInDb = defaultContent.services.filter((s) => !dbSlugs.has(s.slug));
    const allServices = [...dbServices, ...defaultsNotInDb];

    return allServices
        .filter((s: { slug?: string; isActive?: boolean }) => s.slug && s.isActive !== false && !DEDICATED_SERVICE_SLUGS.has(s.slug))
        .map((s: { slug: string }) => ({ slug: s.slug }));
}

const RESERVED_TEMPLATE_HEADINGS = new Set([
    'sipariş akışı',
    'kullanım alanları',
    'sık sorulanlar',
]);

function normalizeHeading(value: string): string {
    return value.trim().toLocaleLowerCase('tr-TR');
}

function sanitizeText(value?: string | null): string {
    if (!value) return '';
    return value.replace(/\u00d6retim/g, 'Üretim');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const content = await getSiteContent();
    let service = content?.services?.find((s: { slug: string }) => s.slug === slug);

    if (!service) {
        service = defaultContent.services?.find((s: { slug: string }) => s.slug === slug);
    }

    if (!service) {
        return { title: 'Hizmet Bulunamadı' };
    }

    const title =
        slug === 'giyotin-kesim'
            ? GIYOTIN_SEO_TITLE
            : service.seoTitle || `${service.title} İzmir – Alsancak | Veral`;
    const description =
        slug === 'giyotin-kesim'
            ? GIYOTIN_SEO_DESCRIPTION
            : service.seoDescription || service.shortDescription;
    const isDosyaTeli = slug === 'dosya-teli';

    return {
        title: { absolute: title },
        description,
        alternates: { canonical: absUrl(`/hizmetler/${service.slug}`) },
        ...(isDosyaTeli ? { robots: { index: true, follow: true } } : {}),
        openGraph: {
            title,
            description,
            url: absUrl(`/hizmetler/${service.slug}`),
            ...(isDosyaTeli
                ? {
                    locale: 'tr_TR',
                    type: 'website' as const,
                    images: [
                        {
                            url: '/images/services/dosya-teli-plastik-takim.webp',
                            alt: 'Dosya teli plastik takım: 14, 15, 17, 21 ve 24 cm',
                        },
                    ],
                }
                : {}),
        },
        ...(isDosyaTeli
            ? {
                twitter: {
                    card: 'summary_large_image' as const,
                    title,
                    description,
                    images: ['/images/services/dosya-teli-plastik-takim.webp'],
                },
            }
            : {}),
    };
}

export default async function ServiceDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const dbData = await getSiteContent();
    const data = dbData as typeof defaultContent | null;
    const dbServices = data?.services || [];
    const dbSlugs = new Set(dbServices.map((s: { slug: string }) => s.slug));
    const defaultsNotInDb = defaultContent.services.filter(s => !dbSlugs.has(s.slug));
    const allServices = [...dbServices, ...defaultsNotInDb];

    const service = allServices.find((s: { slug: string }) => s.slug === slug);

    if (!service || service.isActive === false) {
        notFound();
    }

    const otherServices = allServices
        .filter((s: { slug: string; isActive?: boolean }) => s.slug !== slug && s.isActive !== false)
        .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
        .slice(0, 3);

    const imageSrc = normalizeImagePath(resolveServiceStockImage(service));
    const imageAlt = serviceImageAlt(imageSrc, service.title);
    const longform = getHizmetLongform(slug);
    const safeCtaTitle = sanitizeText(service.ctaTitle) || 'Toptan Seri ve Özel Üretim Teklifi Alın';

    // Guard against any duplicate H2 headings between longform sections and page template blocks
    const filteredSections = (longform?.sections ?? []).filter(
        (section) => !RESERVED_TEMPLATE_HEADINGS.has(normalizeHeading(section.heading))
    );

    const whatsappHref = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
        `Merhaba Veral Torna & Teneke Ticaret, ${service.title} için toptan seri / özel üretim teklifi almak istiyorum.`
    )}`;

    const providerNode = {
        ...veralProvider,
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Veral Torna & Teneke Ticaret",
        foundingDate: "1983",
    };

    const personId = `${absUrl("/yazar/oguzcan-veral")}#person`;
    const isGiyotin = slug === "giyotin-kesim";

    const serviceSchema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            ...(isGiyotin
                ? [
                    {
                        "@type": "Person",
                        "@id": personId,
                        name: "Oğuzcan Veral",
                        jobTitle: "İmalat Direktörü ve Teknik Editör",
                        url: absUrl("/yazar/oguzcan-veral"),
                        worksFor: { "@id": ORGANIZATION_ID },
                    },
                ]
                : []),
            {
                "@type": "Service",
                name: service.title,
                description: longform?.geoSummary || service.seoDescription || service.shortDescription,
                url: absUrl(`/hizmetler/${service.slug}`),
                areaServed: areaServedAlsancakRef,
                provider: providerNode,
                ...(isGiyotin
                    ? {
                        brand: { "@id": ORGANIZATION_ID },
                        provider: {
                            ...providerNode,
                            employee: { "@id": personId },
                        },
                    }
                    : {}),
            },
        ],
    };

    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            {longform && (
                <FAQSchema
                    items={longform.faqs.map((faq) => ({
                        ...faq,
                        answer: stripInlineLinks(faq.answer),
                    }))}
                />
            )}
            {/* Hero */}
            <section className="relative bg-atl-bg border-b border-atl-line pt-28 lg:pt-32 pb-12 lg:pb-16 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover opacity-20"
                        sizes="100vw"
                        priority
                    />
                </div>
                <PageContainer className="relative z-10">
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim", url: "/hizmetler" },
                            { name: slug === 'dosya-teli' ? 'Dosya Teli' : service.title, url: `/hizmetler/${service.slug}` },
                        ]}
                    />

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-atl-surface border border-atl-line flex items-center justify-center">
                                    <DynamicLucideIcon
                                        name={service.icon}
                                        fallbackName="settings"
                                        className="w-6 h-6 text-[var(--color-brand-accent)]"
                                    />
                                </div>
                                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--color-brand-accent)]">
                                    1983’ten Beri · Toptan Seri &amp; Özel Üretim
                                </span>
                            </div>
                            <h1 className="font-display text-4xl md:text-5xl text-atl-text leading-tight mb-4">
                                {service.title}
                            </h1>
                            <p className="text-lg text-atl-muted leading-relaxed max-w-2xl">
                                {service.shortDescription}
                            </p>
                            {slug === 'dosya-teli' && (
                                <p className="mt-4 text-base text-atl-text leading-relaxed max-w-2xl">
                                    {DOSYA_TELI_HUB.summary}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-3 shrink-0">
                            <Link
                                href={`/teklif-al?hizmet=${service.slug}`}
                                className="inline-flex items-center gap-2 h-12 px-6 bg-[var(--color-brand-accent)] text-atl-bg text-sm font-semibold hover:bg-atl-brass-light transition-colors"
                            >
                                Yazılı teklif al <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 h-12 px-5 border border-atl-line bg-atl-surface text-atl-text text-sm font-semibold hover:bg-atl-surface-2 transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 text-emerald-600" />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </PageContainer>
            </section>

            {slug === 'dosya-teli' && <DosyaTeliCatalog />}

            {/* Content */}
            <section className="py-16 lg:py-20 bg-atl-surface">
                <PageContainer>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                        <div className="lg:col-span-8 space-y-12">
                            {isGiyotin && <GiyotinKesimEvidence />}

                            <ServiceRelatedLinks slug={slug} />

                            {longform?.geoSummary && (
                                <div className="border-l-4 border-[var(--color-brand-accent)] bg-atl-bg p-6">
                                    <span className="mb-2 block text-xs font-mono font-semibold uppercase tracking-wider text-[var(--color-brand-accent)]">
                                        Üretici Özeti · İzmir Alsancak (1983)
                                    </span>
                                    <p className="text-base leading-relaxed text-atl-text">
                                        {longform.geoSummary}
                                    </p>
                                </div>
                            )}

                            <p className="text-xl text-atl-text leading-relaxed font-medium">
                                {service.fullDescription}
                            </p>

                            {longform && (
                                <div className="space-y-10">
                                    {filteredSections.map((section) => (
                                        <div key={section.heading} className="space-y-4">
                                            <h2 className="font-display text-2xl text-atl-text">
                                                {section.heading}
                                            </h2>
                                            {section.paragraphs.map((para, i) => (
                                                <p
                                                    key={i}
                                                    className="text-base leading-relaxed text-atl-muted"
                                                >
                                                    <InlineLinkedText text={para} />
                                                </p>
                                            ))}
                                        </div>
                                    ))}

                                    <div>
                                        <h2 className="mb-4 font-display text-2xl text-atl-text">
                                            Sipariş akışı
                                        </h2>
                                        <ol className="list-decimal space-y-2 pl-5 text-atl-muted">
                                            {longform.orderFlow.map((step) => (
                                                <li key={step}>{step}</li>
                                            ))}
                                        </ol>
                                    </div>

                                    <div>
                                        <h2 className="mb-4 font-display text-2xl text-atl-text">
                                            Kullanım alanları
                                        </h2>
                                        <ul className="list-disc space-y-2 pl-5 text-atl-muted">
                                            {longform.useCases.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div>
                                        <h2 className="mb-4 font-display text-2xl text-atl-text">
                                            Sık sorulanlar
                                        </h2>
                                        <dl className="space-y-4">
                                            {longform.faqs.map((faq) => (
                                                <div
                                                    key={faq.question}
                                                    className="border-b border-atl-line pb-4"
                                                >
                                                    <dt className="mb-1 font-semibold text-atl-text">
                                                        {faq.question}
                                                    </dt>
                                                    <dd className="text-atl-muted">{faq.answer}</dd>
                                                </div>
                                            ))}
                                        </dl>
                                    </div>
                                </div>
                            )}

                            {/* B2B Toptan Seri & Özel Üretim CTA Block */}
                            <div className="bg-atl-bg border border-atl-line p-8 md:p-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                    <div className="space-y-4">
                                        <span className="block text-xs font-mono font-semibold uppercase tracking-wider text-[var(--color-brand-accent)]">
                                            Toptan Seri &amp; Özel Üretim
                                        </span>
                                        <h3 className="text-2xl font-display text-atl-text">
                                            {service.title} için aynı gün yazılı teklif alın
                                        </h3>
                                        <p className="text-sm text-atl-muted leading-relaxed">
                                            1983’ten beri İzmir Alsancak’taki tesisimizde doğrudan üretici olarak çalışıyoruz. Hızlı fiyatlandırma ve termin planı için aşağıdaki bilgileri iletmeniz yeterlidir:
                                        </p>
                                        <ul className="space-y-1.5 text-sm text-atl-muted">
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-accent)] shrink-0" />
                                                <span>Ölçü, malzeme ve sac/levha kalınlığı</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-accent)] shrink-0" />
                                                <span>Toplam adet veya koli miktarı</span>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-[var(--color-brand-accent)] shrink-0" />
                                                <span>Varsa DXF/PDF teknik çizim, görsel veya numune</span>
                                            </li>
                                        </ul>
                                        <div className="flex flex-wrap gap-3 pt-2">
                                            <Link
                                                href={`/teklif-al?hizmet=${service.slug}`}
                                                className="inline-flex items-center gap-2 h-11 px-5 bg-[var(--color-brand-accent)] text-atl-bg text-sm font-semibold hover:bg-atl-brass-light transition-colors"
                                            >
                                                Teklif formu <ArrowRight className="w-4 h-4" />
                                            </Link>
                                            <a
                                                href={whatsappHref}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 h-11 px-5 border border-emerald-600/40 bg-emerald-600/10 text-atl-text text-sm font-semibold hover:bg-emerald-600/20 transition-colors"
                                            >
                                                <MessageCircle className="w-4 h-4 text-emerald-600" />
                                                WhatsApp teklif
                                            </a>
                                        </div>
                                    </div>
                                    <WorkshopZoomFrame
                                        src={imageSrc}
                                        alt={imageAlt}
                                        sizes="(min-width: 768px) 400px, 92vw"
                                        className="relative aspect-[4/5] w-full overflow-hidden border border-atl-line"
                                    />
                                </div>
                            </div>

                            {service.images && service.images.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-atl-text">Üretimden görseller</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {service.images.map((img: string, idx: number) => {
                                            const src = normalizeImagePath(img);
                                            return (
                                                <WorkshopZoomFrame
                                                    key={idx}
                                                    src={src}
                                                    alt={serviceImageAlt(src, `${service.title} görsel ${idx + 1}`)}
                                                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 92vw"
                                                    className="relative aspect-[4/5] w-full overflow-hidden border border-atl-line bg-atl-bg"
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                        </div>

                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-atl-surface border border-atl-line border-l-4 border-l-[var(--color-brand-accent)] p-8">
                                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-atl-muted mb-6 flex items-center gap-2">
                                    <DynamicLucideIcon name="cpu" className="w-4 h-4" /> Teknik parametreler
                                </h3>
                                <div className="space-y-4">
                                    {(slug === 'dosya-teli'
                                        ? [
                                            { key: 'Plastik takım', value: 'Beyaz plastik şerit' },
                                            { key: 'Metal takım', value: 'Fırçalanmış metal, 0.30 mm' },
                                            { key: 'Boylar', value: '14, 15, 17, 21, 24 cm' },
                                        ]
                                        : service.features
                                    )?.map((feat: { key: string; value: string }, i: number) => (
                                        <div key={i} className="border-b border-atl-line pb-3 last:border-0">
                                            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-atl-muted mb-1">{feat.key}</div>
                                            <div className="text-base font-semibold text-atl-text">{feat.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-atl-bg border border-atl-line p-8 flex flex-col items-center text-center">
                                <ShieldCheck className="w-10 h-10 text-[var(--color-brand-accent)] mb-3" />
                                <div className="text-xl font-bold text-atl-text mb-1">{service.slaText}</div>
                                <div className="text-xs font-mono font-semibold text-atl-muted uppercase tracking-wider">
                                    1983’ten Beri Toptan Seri Üretim
                                </div>
                            </div>

                            <div className="bg-[var(--color-brand-accent)] p-8 text-atl-bg space-y-3">
                                <span className="block text-xs font-mono uppercase tracking-wider opacity-90">
                                    Toptan Seri &amp; Özel Üretim
                                </span>
                                <h3 className="text-2xl font-bold leading-tight">{safeCtaTitle}</h3>
                                <p className="text-xs leading-relaxed opacity-90">
                                    Ölçü, kalınlık ve adet bilgisini iletin; aynı gün yazılı teklif ve termin dönelim.
                                </p>
                                <div className="pt-2 space-y-2.5">
                                    <Link
                                        href={`/teklif-al?hizmet=${service.slug}`}
                                        className="bg-atl-surface text-[var(--color-brand-accent)] w-full py-3.5 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-atl-bg transition-colors focus-visible:outline-atl-bg"
                                    >
                                        {service.ctaLabel} <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <a
                                        href={whatsappHref}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="border border-atl-bg/40 text-atl-bg w-full py-3 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-atl-bg/10 transition-colors"
                                    >
                                        <MessageCircle className="w-4 h-4" /> WhatsApp ile teklif iste
                                    </a>
                                    <a
                                        href={`tel:${SITE_PHONE_E164}`}
                                        className="text-atl-bg/95 w-full py-2 font-medium text-xs flex items-center justify-center gap-1.5 hover:underline"
                                    >
                                        <Phone className="w-3.5 h-3.5" /> {SITE_PHONE_DISPLAY}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {otherServices.length > 0 && (
                        <div className="mt-14 space-y-6 border-t border-atl-line pt-12 lg:mt-16">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                                <div>
                                    <h2 className="mb-2 font-display text-2xl text-atl-text">
                                        {data?.serviceDetailFooterTitle || "Diğer hizmetler"}
                                    </h2>
                                    <p className="text-atl-muted">
                                        {data?.serviceDetailFooterDesc || "İlginizi çekebilecek diğer endüstriyel çözümlerimiz."}
                                    </p>
                                </div>
                                <Link
                                    href="/hizmetler"
                                    className="inline-flex min-h-11 items-center whitespace-nowrap font-sans text-sm font-semibold tracking-normal text-atl-muted hover:text-atl-brass-light"
                                >
                                    {data?.serviceDetailFooterLinkText || "Tümünü gör"}
                                </Link>
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                                {otherServices.map((other: typeof service) => {
                                    const otherSrc = normalizeImagePath(resolveServiceStockImage(other));
                                    return (
                                        <Link
                                            key={other.id}
                                            href={`/hizmetler/${other.slug}`}
                                            className="group flex flex-col overflow-hidden border border-atl-line bg-atl-bg transition-colors hover:border-[var(--color-brand-accent)]"
                                        >
                                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                                                <Image
                                                    src={otherSrc}
                                                    alt={serviceImageAlt(otherSrc, other.title)}
                                                    fill
                                                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 45vw, 92vw"
                                                    className={`${serviceImageFit(otherSrc)} transition-transform duration-500 group-hover:scale-105`}
                                                />
                                            </div>
                                            <div className="flex flex-1 flex-col p-5">
                                                <h3 className="mb-2 text-lg font-bold text-atl-text transition-colors group-hover:text-[var(--color-brand-accent)]">
                                                    {other.title}
                                                </h3>
                                                <p className="line-clamp-2 text-sm text-atl-muted">{other.shortDescription}</p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </PageContainer>
            </section>
        </PageShell>
    );
}

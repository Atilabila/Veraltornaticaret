import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    Building2,
    CheckCircle2,
    Coffee,
    Layers,
    MessageCircle,
    Palette,
    ShieldCheck,
    Sparkles,
    Store,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";
import { absUrl, SITE_EMAIL, SITE_HOURS_LABEL, SITE_ORIGIN, SITE_PHONE_DISPLAY, SITE_WHATSAPP } from "@/lib/site";

const PAGE_URL = absUrl("/hizmetler/metal-poster");
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WHATSAPP_HREF = `https://wa.me/${SITE_WHATSAPP}?text=${encodeURIComponent(
    "Merhaba, toptan seri veya özel üretim UV metal poster imalatı için yazılı teklif almak istiyorum."
)}`;

export const metadata: Metadata = {
    title: {
        absolute: "Toptan ve Özel Üretim UV Metal Poster İmalatı | Veral (1983)",
    },
    description:
        "1983'ten beri İzmir Alsancak'ta 1200×1200 DPI UV baskılı, 1,5 mm metal levha ve N35 neodyum + 3M VHB mıknatıslı metal poster toptan seri ve özel üretim. Yazılı teklif alın.",
    keywords: [
        "toptan metal poster",
        "özel üretim metal poster",
        "UV metal baskı",
        "mıknatıslı metal tablo",
        "kurumsal promosyon metal poster",
        "bayi seri üretim metal poster",
        "izmir metal poster imalatı",
    ],
    alternates: {
        canonical: PAGE_URL,
    },
    openGraph: {
        title: "Toptan ve Özel Üretim UV Metal Poster İmalatı | Veral (1983)",
        description:
            "1200×1200 DPI UV baskı, 1,5 mm metal levha, çizilmez mat vernik ve N35 neodyum + 3M VHB deliksiz montaj. Bayi, ajans ve kurumsal projeler için seri ve özel üretim.",
        url: PAGE_URL,
        siteName: "Veral Torna & Teneke Ticaret",
        locale: "tr_TR",
        type: "website",
        images: [
            {
                url: "/images/services/metal-tabelalar.webp",
                width: 1200,
                height: 900,
                alt: "Veral Torna & Teneke Ticaret İzmir Alsancak atölyesinde üretilen 1200x1200 DPI UV baskılı metal poster ve tabela örnekleri",
            },
        ],
    },
};

const TECH_SPECS = [
    {
        param: "Baskı Çözünürlüğü & Teknoloji",
        spec: "1200 × 1200 DPI piezoelektrik 4K UV baskı (anlık fotopolimerizasyon)",
        note: "Keskin tipografi, canlı renk derinliği ve seri partilerde tutarlı renk kalibrasyonu",
    },
    {
        param: "Levha Malzemesi & Kalınlık",
        spec: "1,5 mm endüstriyel metal levha (çapaksız CNC giyotin kesim)",
        note: "Bükülme ve eğilmeye karşı yüksek rijitlik; standart veya projeye özel ebatlama",
    },
    {
        param: "Yüzey Koruma & Dayanım",
        spec: "Çizilmez çift kat mat vernik + UV fırın kürleme",
        note: "Güneş ışığına, neme, buhara ve silinmeye karşı uzun ömürlü koruma",
    },
    {
        param: "Deliksiz Montaj Sistemi",
        spec: "N35 neodyum mıknatıs + 3M VHB yüksek tutunmalı duvar pedi",
        note: "Matkap, çivi ve dübel gerektirmez; duvarı delmeden saniyeler içinde asılır ve değiştirilir",
    },
    {
        param: "Ölçü & Form Seçenekleri",
        spec: "Standart seri ölçüler veya projeye özel kesim ebatlar",
        note: "Dikey, yatay, kare ve modüler duvar setleri; kenar ve köşe bitiş seçenekleri",
    },
    {
        param: "Üretim Modeli & Kapasite",
        spec: "Toptan seri üretim ve kurumsal / özel tasarım imalatı",
        note: "Üretim öncesi baskı provası ve numune onayı; ölçü, görsel ve adede göre yazılı teklif",
    },
    {
        param: "Üretim Merkezi & Sevkiyat",
        spec: "İzmir Alsancak atölyesi (1983'ten beri) · Türkiye geneli sevkiyat",
        note: "Köşe korumalı, darbe emici koli ve palet ambalajıyla 81 ile güvenli teslimat",
    },
];

const USE_CASES = [
    {
        icon: Store,
        tag: "Toptan Seri Tedarik",
        title: "Bayiler & Mağazalar",
        description:
            "Dekorasyon mağazaları, konsept dükkanlar ve e-ticaret satıcıları için kendi koleksiyonlarınıza özel seri UV metal poster üretimi. Tekrarlı siparişlerde aynı renk profili ve kesim standardı korunur.",
        bullets: [
            "Markanıza özel koleksiyon ve seri parti üretimi",
            "N35 neodyum + 3M VHB montaj kiti dahil sevkiyat seçeneği",
            "Korumalı mağaza ve depo koli ambalajlaması",
        ],
    },
    {
        icon: Building2,
        tag: "Kurumsal & B2B",
        title: "Kurumsal Promosyon & Ajanslar",
        description:
            "Reklam ajansları, etkinlik firmaları ve kurumsal markalar için logolu metal posterler, lansman hediyeleri, bayi teşekkür plakaları ve marka duvar panoları. Kısa ve yüksek adetli kampanya terminlerine uygun üretim.",
        bullets: [
            "Kurumsal renk kılavuzuna uygun yüksek çözünürlüklü UV aktarım",
            "Bayi toplantıları ve yıl sonu promosyonları için seri imalat",
            "İsteğe bağlı kurumsal metal tabela ve mıknatıslı magnet setleri",
        ],
    },
    {
        icon: Coffee,
        tag: "Mekan & Mimari",
        title: "Kafe, Otel & Ofis Dekorasyonu",
        description:
            "Buhar, nem ve yoğun insan trafiğine maruz kalan kafe, restoran, otel odası ve modern ofislerde kağıt veya kanvasın aksine kolay temizlenen, solmayan 1,5 mm metal tablolar. Deliksiz montaj ile duvarlar zarar görmez.",
        bullets: [
            "3M VHB + N35 neodyum ile duvarı delmeden hızlı kurulum",
            "Sezonluk kampanya veya konsept değişiminde saniyeler içinde poster değişimi",
            "Çizilmez mat vernik sayesinde parlama yapmayan galeri görünümü",
        ],
    },
    {
        icon: Palette,
        tag: "Özel Edisyon",
        title: "Koleksiyon & Sanatçı Baskıları",
        description:
            "İllüstratörler, fotoğrafçılar, tasarım stüdyoları ve spor/kültür kulüpleri için sınırlı edisyon UV metal poster baskıları. Yüksek piksel keskinliği sayesinde ince çizgiler ve koyu ton geçişleri metal dokusuyla bütünleşir.",
        bullets: [
            "1200×1200 DPI baskı ile ince detay ve ton kaybı olmadan aktarım",
            "Seri üretim öncesi renk ve kesim provası imkanı",
            "Özel ölçü ve seri numarası destekli edisyon üretimi",
        ],
    },
];

const GALLERY_IMAGES = [
    {
        src: "/images/services/metal-tabelalar.webp",
        alt: "Veral Torna & Teneke Ticaret İzmir Alsancak atölyesinde üretilen 1200x1200 DPI UV baskılı metal poster ve tabela örnekleri",
        caption: "1200×1200 DPI UV Baskılı Metal Poster & Tabela Serisi",
    },
    {
        src: "/images/services/magnet-poster.jpg",
        alt: "1,5 mm metal levha üzerine UV baskılı ve N35 neodyum mıknatıslı özel üretim metal poster",
        caption: "N35 Neodyum Mıknatıslı & 3M VHB Montajlı Metal Poster",
    },
    {
        src: "/images/showcase/metal-etiket.webp",
        alt: "Kurumsal promosyon ve endüstriyel kullanım için UV baskılı metal plaka ve tabela serisi",
        caption: "Kurumsal Promosyon & Endüstriyel Metal Plaka Baskıları",
    },
    {
        src: "/images/services/giyotin-kesim.webp",
        alt: "Metal poster levhalarının özel ölçüde çapaksız ebatlandığı İzmir Alsancak giyotin sac kesim hattı",
        caption: "Alsancak Atölyesi CNC Giyotin Ebatlama Hattı",
    },
];

const ORDER_STEPS = [
    {
        step: "01",
        title: "Ölçü, Adet & Görsel Paylaşımı",
        text: "İstenen ebatları, tahmini seri veya proje adedini, montaj tercihini (N35 neodyum + 3M VHB) ve varsa baskı görsellerinizi teklif formu veya WhatsApp üzerinden iletin.",
    },
    {
        step: "02",
        title: "Teknik Kontrol & Yazılı Teklif",
        text: "Görsel çözünürlüğü (300 DPI / vektörel PDF), kesim ölçüleri ve ambalaj detayları incelenir; üretim termini ile birlikte yazılı teklif paylaşılır.",
    },
    {
        step: "03",
        title: "Baskı Provası & Numune Onayı",
        text: "Toptan seri ve kurumsal projelerde seri üretime geçmeden önce renk doğruluğu, mat vernik yüzeyi ve kesim toleransı numune üzerinden doğrulanır.",
    },
    {
        step: "04",
        title: "Seri UV Baskı & Korumalı Sevkiyat",
        text: "Onaylanan parti 1200×1200 DPI UV hattında basılır, çift kat mat vernikle kürlenir ve köşe korumalı kolilerle İzmir Alsancak'tan Türkiye geneline sevk edilir.",
    },
];

const METAL_POSTER_FAQS = [
    {
        question: "Toptan seri ve özel üretim UV metal poster siparişi nasıl verilir?",
        answer:
            "İstediğiniz ölçü, adet, tasarım adedi ve montaj tercihini /teklif-al formu veya WhatsApp hattımız (0507 165 13 15) üzerinden paylaşmanız yeterlidir. Veral Torna & Teneke Ticaret olarak teknik dosya kontrolünün ardından termin ve birim koşullarını yazılı teklif olarak iletiyoruz.",
    },
    {
        question: "Metal posterlerde hangi malzeme kalınlığı ve UV baskı çözünürlüğü kullanılıyor?",
        answer:
            "Atölyemizde 1,5 mm kalınlığında rijit endüstriyel metal levhalar CNC giyotin hattında çapaksız olarak ebatlanır ve 1200×1200 DPI piezoelektrik UV baskı teknolojisiyle basılır. Ardından çizilmeye, neme ve güneş ışığına karşı çift kat çizilmez mat vernik uygulanır.",
    },
    {
        question: "N35 neodyum mıknatıs ve 3M VHB deliksiz montaj sistemi duvarlara zarar verir mi?",
        answer:
            "Hayır. Duvara uygulanan 3M VHB yapışkanlı koruyucu ped ve güçlü N35 neodyum mıknatıs sistemi sayesinde matkap, çivi veya dübel kullanılmaz. Kafe, otel, ofis ve mağazalarda duvar yüzeyine zarar vermeden 1,5 mm metal posterler saniyeler içinde asılıp değiştirilebilir.",
    },
    {
        question: "Bayi, reklam ajansı veya kurumsal promosyon için özel ölçü ve numune baskı yapıyor musunuz?",
        answer:
            "Evet. Standart ebatların yanı sıra kendi giyotin sac kesim hattımız sayesinde projeye özel dikdörtgen, kare veya modüler ebatlarda üretim yapabiliyoruz. Yüksek adetli seri üretim öncesinde baskı ve renk onayı için numune çalışması planlanır.",
    },
    {
        question: "Baskı için hangi dosya formatlarını göndermeliyiz ve sevkiyat nasıl yapılıyor?",
        answer:
            "Yüksek kaliteli sonuç için 300 DPI çözünürlükte PDF, TIFF, PNG veya vektörel AI/EPS dosyaları önerilir; dosya kontrolü baskı öncesi ekibimizce yapılır. Tamamlanan metal posterler darbe emici köşe korumalı kolilerle İzmir Alsancak atölyemizden Türkiye'nin 81 iline kargo veya ambarla sevk edilir.",
    },
];

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": ["Organization", "LocalBusiness", "Manufacturer"],
            "@id": ORG_ID,
            name: "Veral Torna & Teneke Ticaret",
            url: SITE_ORIGIN,
            foundingDate: "1983",
            telephone: "+905071651315",
            email: SITE_EMAIL,
            address: {
                "@type": "PostalAddress",
                streetAddress: "1471 Sokak No:12/A",
                addressLocality: "Alsancak / Konak",
                addressRegion: "İzmir",
                postalCode: "35220",
                addressCountry: "TR",
            },
        },
        {
            "@type": "BreadcrumbList",
            "@id": `${PAGE_URL}#breadcrumb`,
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Ana Sayfa",
                    item: SITE_ORIGIN,
                },
                {
                    "@type": "ListItem",
                    position: 2,
                    name: "Üretim",
                    item: absUrl("/hizmetler"),
                },
                {
                    "@type": "ListItem",
                    position: 3,
                    name: "UV Metal Poster İmalatı",
                    item: PAGE_URL,
                },
            ],
        },
        {
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            name: "Toptan ve Özel Üretim UV Metal Poster İmalatı",
            serviceType: "UV Metal Poster ve Mıknatıslı Metal Tablo İmalatı",
            description:
                "1983'ten beri İzmir Alsancak'ta bayiler, reklam ajansları, otel/kafe/ofis projeleri ve sanatçılar için 1200×1200 DPI UV baskılı, 1,5 mm metal levha, çizilmez mat vernikli ve N35 neodyum + 3M VHB deliksiz montajlı toptan seri ve özel üretim metal poster imalatı.",
            url: PAGE_URL,
            provider: { "@id": ORG_ID },
            areaServed: [
                { "@type": "City", name: "İzmir" },
                { "@type": "Country", name: "Türkiye" },
            ],
            image: [
                absUrl("/images/services/metal-tabelalar.webp"),
                absUrl("/images/services/magnet-poster.jpg"),
            ],
        },
        {
            "@type": "Product",
            "@id": `${PAGE_URL}#product`,
            name: "Toptan Seri ve Özel Üretim UV Metal Poster (1,5 mm Metal Levha)",
            description:
                "1200×1200 DPI UV baskı, 1,5 mm endüstriyel metal levha, çift kat çizilmez mat vernik ve N35 neodyum mıknatıs + 3M VHB deliksiz montaj sistemli toptan seri ve özel üretim metal poster.",
            url: PAGE_URL,
            category: "Dekoratif ve Kurumsal Metal Poster İmalatı",
            material: "1,5 mm Endüstriyel Metal Levha, Çift Kat Mat UV Vernik, N35 Neodyum Mıknatıs + 3M VHB",
            image: [
                absUrl("/images/services/metal-tabelalar.webp"),
                absUrl("/images/services/magnet-poster.jpg"),
                absUrl("/images/showcase/metal-etiket.webp"),
            ],
            brand: {
                "@type": "Brand",
                name: "Veral Torna & Teneke Ticaret",
            },
            manufacturer: { "@id": ORG_ID },
            additionalProperty: [
                {
                    "@type": "PropertyValue",
                    name: "Baskı Çözünürlüğü",
                    value: "1200×1200 DPI 4K UV Baskı",
                },
                {
                    "@type": "PropertyValue",
                    name: "Levha Kalınlığı",
                    value: "1,5 mm metal levha",
                },
                {
                    "@type": "PropertyValue",
                    name: "Yüzey Koruma",
                    value: "Çizilmez çift kat mat vernik",
                },
                {
                    "@type": "PropertyValue",
                    name: "Montaj Sistemi",
                    value: "N35 neodyum mıknatıs + 3M VHB deliksiz montaj",
                },
                {
                    "@type": "PropertyValue",
                    name: "Üretim Modeli",
                    value: "Toptan seri ve özel üretim (yazılı teklif)",
                },
            ],
        },
        {
            "@type": "FAQPage",
            "@id": `${PAGE_URL}#faq`,
            mainEntity: METAL_POSTER_FAQS.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: item.answer,
                },
            })),
        },
    ],
};

export default function MetalPosterPage() {
    return (
        <PageShell variant="light" padded={false}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            {/* HERO */}
            <section className="relative overflow-hidden border-b border-atl-line bg-atl-bg pb-12 pt-28 lg:pb-16 lg:pt-32">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/services/metal-tabelalar.webp"
                        alt="Veral Torna & Teneke Ticaret İzmir Alsancak atölyesinde üretilen 1200x1200 DPI UV baskılı metal poster ve tabela örnekleri"
                        fill
                        sizes="100vw"
                        priority
                        className="object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-atl-bg/70 via-atl-bg/85 to-atl-bg" />
                </div>

                <PageContainer className="relative z-10">
                    <Breadcrumb
                        className="mb-6 mt-0"
                        items={[
                            { name: "Ana Sayfa", url: "/" },
                            { name: "Üretim", url: "/hizmetler" },
                            { name: "UV Metal Poster İmalatı", url: "/hizmetler/metal-poster" },
                        ]}
                    />

                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2 border border-atl-brass/40 bg-atl-surface/80 px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-atl-brass-light">
                                <Sparkles className="h-3.5 w-3.5 text-atl-brass" />
                                1983&apos;ten Beri İzmir Alsancak · Toptan Seri &amp; Özel Üretim
                            </span>

                            <h1 className="mt-4 font-display text-4xl leading-tight text-atl-text sm:text-5xl lg:text-6xl">
                                Toptan ve Özel Üretim{" "}
                                <span className="text-atl-brass-light">UV Metal Poster</span> İmalatı
                            </h1>

                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-atl-muted sm:text-lg">
                                1,5 mm endüstriyel metal levha, 1200×1200 DPI 4K UV baskı, çizilmez çift kat mat
                                vernik ve N35 neodyum mıknatıs + 3M VHB deliksiz montaj. Bayiler, reklam ajansları,
                                kafe/otel/ofis projeleri ve sanatçılar için doğrudan üreticiden seri ve özel imalat.
                            </p>

                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <Link
                                    href="/teklif-al?hizmet=metal-poster"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-atl-brass px-6 font-sans text-sm font-semibold text-atl-bg transition-colors hover:bg-atl-brass-light"
                                >
                                    Yazılı Teklif Al <ArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href={WHATSAPP_HREF}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-atl-brass/60 bg-atl-surface px-6 font-sans text-sm font-semibold text-atl-text transition-colors hover:border-atl-brass hover:text-atl-brass-light"
                                >
                                    <MessageCircle className="h-4 w-4 text-atl-brass-light" />
                                    WhatsApp ile Hızlı Teklif
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <WorkshopZoomFrame
                                src="/images/services/metal-tabelalar.webp"
                                alt="Veral Torna & Teneke Ticaret İzmir Alsancak atölyesinde üretilen 1200x1200 DPI UV baskılı metal poster ve tabela örnekleri"
                                priority
                                sizes="(min-width: 1024px) 480px, 92vw"
                                fitClassName="object-cover"
                                className="relative aspect-[4/3] w-full overflow-hidden border border-atl-line bg-atl-surface"
                            />
                        </div>
                    </div>

                    {/* CRISP 40-60 WORD GEO SUMMARY BOX */}
                    <div
                        aria-label="Üretici özeti"
                        className="mt-8 border border-atl-brass/40 border-l-4 border-l-atl-brass bg-atl-surface/95 p-5 sm:p-6"
                    >
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-atl-brass">
                            Kısa Üretici Özeti · Veral Torna &amp; Teneke Ticaret (1983)
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-atl-text sm:text-base">
                            Veral Torna &amp; Teneke Ticaret, 1983&apos;ten beri İzmir Alsancak&apos;taki atölyesinde
                            bayiler, reklam ajansları, kurumsal firmalar ve dekorasyon projeleri için toptan seri ve
                            özel üretim UV metal poster imalatı yapar. 1,5 mm metal levha üzerine 1200×1200 DPI UV
                            baskı, çizilmez çift kat mat vernik ve N35 neodyum mıknatıs + 3M VHB deliksiz montaj
                            sistemiyle Türkiye geneline sevkiyat sağlanır.
                        </p>
                    </div>
                </PageContainer>
            </section>

            {/* TECHNICAL SPECIFICATION TABLE */}
            <section className="border-b border-atl-line bg-atl-surface py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div className="max-w-3xl">
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                                Teknik Şartname &amp; Baskı Standartları
                            </span>
                            <h2 className="mt-2 font-display text-3xl text-atl-text sm:text-4xl">
                                UV Metal Poster Teknik Özellikler Tablosu
                            </h2>
                            <p className="mt-2 text-base text-atl-muted">
                                Kesimden UV kürlemeye ve mıknatıslı montaj kitine kadar tek çatı altında yönetilen
                                endüstriyel üretim standartlarımız.
                            </p>
                        </div>
                        <span className="font-mono text-xs text-atl-brass-light">
                            Toptan Seri &amp; Özel Ölçü · Yazılı Teklif Usulü
                        </span>
                    </div>

                    <div className="overflow-x-auto border border-atl-line bg-atl-bg">
                        <table className="w-full border-collapse text-left text-sm">
                            <caption className="sr-only">
                                Veral Torna &amp; Teneke Ticaret UV metal poster teknik özellikleri ve üretim kapasitesi
                            </caption>
                            <thead>
                                <tr className="border-b border-atl-line bg-atl-lift text-xs uppercase tracking-[0.08em] text-atl-brass-light">
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        Parametre
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        Üretim Standardı
                                    </th>
                                    <th scope="col" className="px-4 py-3.5 font-sans font-semibold sm:px-6">
                                        B2B Avantajı
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-atl-line">
                                {TECH_SPECS.map((row) => (
                                    <tr key={row.param} className="transition-colors hover:bg-atl-surface/60">
                                        <th
                                            scope="row"
                                            className="whitespace-nowrap px-4 py-4 font-sans font-semibold text-atl-text sm:px-6"
                                        >
                                            {row.param}
                                        </th>
                                        <td className="px-4 py-4 font-medium text-atl-brass-light sm:px-6">
                                            {row.spec}
                                        </td>
                                        <td className="px-4 py-4 text-atl-muted sm:px-6">{row.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </PageContainer>
            </section>

            {/* USE CASES FOR TOPTAN SERİ & ÖZEL ÜRETİM */}
            <section className="border-b border-atl-line bg-atl-bg py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-10 max-w-3xl">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                            Kullanım Senaryoları
                        </span>
                        <h2 className="mt-2 font-display text-3xl text-atl-text sm:text-4xl">
                            Toptan Seri ve Özel Üretim Metal Poster Kimler İçin?
                        </h2>
                        <p className="mt-2 text-base text-atl-muted">
                            Standart dekorasyon koleksiyonlarından kurumsal lansmanlara kadar farklı sektörlerin seri
                            ve özel üretim ihtiyaçlarına doğrudan atölyeden çözüm sunuyoruz.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {USE_CASES.map((item) => {
                            const Icon = item.icon;
                            return (
                                <article
                                    key={item.title}
                                    className="flex flex-col border border-atl-line bg-atl-surface p-6 transition-colors hover:border-atl-brass/60 sm:p-8"
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <span className="inline-flex h-11 w-11 items-center justify-center border border-atl-brass/40 bg-atl-bg text-atl-brass-light">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-atl-brass">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <h3 className="mt-5 font-display text-2xl text-atl-text">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-atl-muted sm:text-base">
                                        {item.description}
                                    </p>
                                    <ul className="mt-5 space-y-2 border-t border-atl-line pt-4">
                                        {item.bullets.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="flex items-start gap-2.5 text-sm text-atl-text/90"
                                            >
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-atl-brass" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            );
                        })}
                    </div>
                </PageContainer>
            </section>

            {/* VERIFIED PRODUCT & WORKSHOP GALLERY */}
            <section className="border-b border-atl-line bg-atl-surface py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div className="max-w-3xl">
                            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                                Atölyeden Gerçek Üretim Örnekleri
                            </span>
                            <h2 className="mt-2 font-display text-3xl text-atl-text sm:text-4xl">
                                İzmir Alsancak UV Baskı ve Metal Kesim Hattı
                            </h2>
                        </div>
                        <Link
                            href="/hizmetler/miknatisli-magnet"
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-atl-brass-light hover:text-atl-text"
                        >
                            Mıknatıslı Magnet &amp; Tabela Hattı <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {GALLERY_IMAGES.map((img) => (
                            <figure
                                key={img.src}
                                className="flex flex-col overflow-hidden border border-atl-line bg-atl-bg"
                            >
                                <WorkshopZoomFrame
                                    src={img.src}
                                    alt={img.alt}
                                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
                                    fitClassName="object-cover"
                                    className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900"
                                />
                                <figcaption className="border-t border-atl-line px-4 py-3 text-xs font-medium text-atl-muted">
                                    {img.caption}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </PageContainer>
            </section>

            {/* ORDER WORKFLOW + INTERNAL CROSS-LINKS */}
            <section className="border-b border-atl-line bg-atl-bg py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-8 max-w-3xl">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                            Sipariş &amp; Numune Akışı
                        </span>
                        <h2 className="mt-2 font-display text-3xl text-atl-text sm:text-4xl">
                            Toptan Seri ve Özel Üretim Nasıl İlerler?
                        </h2>
                    </div>

                    <ol className="grid grid-cols-1 border-l border-t border-atl-line sm:grid-cols-2 lg:grid-cols-4">
                        {ORDER_STEPS.map((item) => (
                            <li
                                key={item.step}
                                className="border-b border-r border-atl-line bg-atl-surface/60 p-6"
                            >
                                <span className="font-mono text-xs font-semibold text-atl-brass">
                                    {item.step}
                                </span>
                                <h3 className="mt-3 font-display text-xl text-atl-text">{item.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-atl-muted">{item.text}</p>
                            </li>
                        ))}
                    </ol>

                    {/* RELATED SERVICES & GUIDES */}
                    <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <Link
                            href="/blog/toptan-ve-ozel-uretim-uv-metal-poster-rehberi"
                            className="group flex flex-col justify-between border border-atl-line bg-atl-surface p-5 transition-colors hover:border-atl-brass"
                        >
                            <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-atl-brass">
                                    Teknik Rehber
                                </span>
                                <h3 className="mt-2 font-display text-lg text-atl-text group-hover:text-atl-brass-light">
                                    Toptan ve Özel Üretim UV Metal Poster Rehberi
                                </h3>
                                <p className="mt-2 text-sm text-atl-muted">
                                    Baskı dosyası hazırlığı, 1,5 mm sac mukavemeti, N35 neodyum + 3M VHB montaj ve
                                    bayi/kurumsal sipariş kriterleri.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-atl-brass-light">
                                Rehberi oku <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>

                        <Link
                            href="/hizmetler/miknatisli-magnet"
                            className="group flex flex-col justify-between border border-atl-line bg-atl-surface p-5 transition-colors hover:border-atl-brass"
                        >
                            <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-atl-brass">
                                    Tamamlayıcı Üretim Hattı
                                </span>
                                <h3 className="mt-2 font-display text-lg text-atl-text group-hover:text-atl-brass-light">
                                    Mıknatıslı Magnet &amp; Kurumsal Metal Tabela
                                </h3>
                                <p className="mt-2 text-sm text-atl-muted">
                                    Promosyon magnetler, endüstriyel uyarı levhaları ve marka yönlendirme tabelaları
                                    için seri UV baskı çözümleri.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-atl-brass-light">
                                Hizmeti incele <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>

                        <Link
                            href="/hizmetler/giyotin-kesim"
                            className="group flex flex-col justify-between border border-atl-line bg-atl-surface p-5 transition-colors hover:border-atl-brass"
                        >
                            <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-atl-brass">
                                    Levha ön hazırlık
                                </span>
                                <h3 className="mt-2 font-display text-lg text-atl-text group-hover:text-atl-brass-light">
                                    Giyotin Sac Kesim
                                </h3>
                                <p className="mt-2 text-sm text-atl-muted">
                                    Metal poster levhalarının Alsancak atölyesinde özel ölçüde çapaksız ebatlanması.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-atl-brass-light">
                                Kesim hattını incele <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>

                        <Link
                            href="/hizmetler/dosya-teli"
                            className="group flex flex-col justify-between border border-atl-line bg-atl-surface p-5 transition-colors hover:border-atl-brass"
                        >
                            <div>
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-atl-brass">
                                    Ana Üretim Hattı · 1983
                                </span>
                                <h3 className="mt-2 font-display text-lg text-atl-text group-hover:text-atl-brass-light">
                                    Toptan Dosya Teli İmalatı (14–24 cm &amp; Akrep Tel)
                                </h3>
                                <p className="mt-2 text-sm text-atl-muted">
                                    Plastik takım, metal takım ve akrep tel serilerinde kırtasiye, matbaa ve arşiv
                                    tedariki.
                                </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-atl-brass-light">
                                Dosya teli hattı <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                        </Link>
                    </div>
                </PageContainer>
            </section>

            {/* VISIBLE B2B FAQ SECTION (MATCHES FAQPAGE JSON-LD 100%) */}
            <section className="border-b border-atl-line bg-atl-surface py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="mb-8 max-w-3xl">
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                            Sık Sorulan Sorular
                        </span>
                        <h2 className="mt-2 font-display text-3xl text-atl-text sm:text-4xl">
                            Toptan ve Özel Üretim Metal Poster Hakkında
                        </h2>
                    </div>

                    <dl className="divide-y divide-atl-line border-y border-atl-line">
                        {METAL_POSTER_FAQS.map((faq) => (
                            <div key={faq.question} className="py-5 sm:py-6">
                                <dt className="font-display text-lg text-atl-text sm:text-xl">
                                    {faq.question}
                                </dt>
                                <dd className="mt-2 max-w-4xl text-sm leading-relaxed text-atl-muted sm:text-base">
                                    {faq.answer}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </PageContainer>
            </section>

            {/* CONVERSION CTA BAND */}
            <section className="bg-atl-bg py-12 sm:py-16 lg:py-20">
                <PageContainer>
                    <div className="border border-atl-brass/50 bg-atl-surface p-6 sm:p-10 lg:p-12">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="max-w-2xl">
                                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-atl-brass">
                                    <ShieldCheck className="h-4 w-4" />
                                    Veral Torna &amp; Teneke Ticaret · 1983&apos;ten Beri İzmir Alsancak
                                </span>
                                <h2 className="mt-3 font-display text-3xl text-atl-text sm:text-4xl">
                                    Metal Poster Projeniz İçin Aynı Gün Yazılı Teklif Alın
                                </h2>
                                <p className="mt-3 text-sm leading-relaxed text-atl-muted sm:text-base">
                                    Ölçü, adet ve görsel bilginizi paylaşın; bayi seri üretimi, kurumsal promosyon veya
                                    mekan dekorasyon projeniz için yazılı teklif ve üretim terminini hızla iletelim.
                                </p>
                                <p className="mt-3 font-mono text-xs text-atl-muted">
                                    Atölye: 1471 Sokak No:12/A, Alsancak / İzmir · Tel: {SITE_PHONE_DISPLAY} ·{" "}
                                    {SITE_HOURS_LABEL}
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:min-w-[260px]">
                                <Link
                                    href="/teklif-al?hizmet=metal-poster"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-atl-brass px-6 font-sans text-sm font-semibold text-atl-bg transition-colors hover:bg-atl-brass-light"
                                >
                                    <Layers className="h-4 w-4" />
                                    Teklif Formunu Aç
                                </Link>
                                <a
                                    href={WHATSAPP_HREF}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-atl-brass px-6 font-sans text-sm font-semibold text-atl-brass-light transition-colors hover:bg-atl-brass hover:text-atl-bg"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    WhatsApp&apos;tan Yazın
                                </a>
                            </div>
                        </div>
                    </div>
                </PageContainer>
            </section>
        </PageShell>
    );
}

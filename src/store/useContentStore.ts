import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ContentService } from "@/lib/supabase/content.service";
import { upsertAdminContent } from "@/actions/admin";

export interface SiteContent {
    // ... (existing interface lines remain same)
    // ===== BRANDING =====
    headerLogo: string;
    footerLogo: string;
    siteName: string;

    // ===== HERO SECTION =====
    heroTitle: string;
    heroSubtitle: string;
    heroTagline: string;
    heroPrice: string;
    heroImage: string;
    heroImages: string[];
    heroButton1Text: string;
    heroButton1Url: string;
    heroButton2Text: string;
    heroButton2Url: string;
    heroProductLine: string;
    heroStats: { value: string; label: string }[];

    // ===== FEATURES SECTION =====
    featuresTitle: string;
    featuresSubtitle: string;
    featuresExploreText: string;
    featuresExploreUrl: string;
    featureItems: {
        title: string;
        description: string;
        tag: string;
        stats: string;
        image: string;
    }[];

    // ===== PRODUCT CONFIGURATOR =====
    configuratorTitle: string;
    configuratorInfoText: string;

    // ===== OTHER SERVICES =====
    servicesTitle: string;
    servicesSubtitle: string;
    servicesExploreText: string;
    servicesExploreUrl: string;
    serviceItems: {
        title: string;
        description: string;
        image: string;
        features: string[];
        exploreUrl: string;
    }[];

    // ===== FAQ SECTION =====
    faqTitle: string;
    faqItems: { question: string; answer: string }[];

    // ===== FOOTER =====
    footerCompanyName: string;
    footerAddress: string;
    footerPhone: string;
    footerEmail: string;
    footerInstagram: string;
    footerMapLat: string;
    footerMapLng: string;
    footerMapZoom: number;
    footerMapLink: string;

    // ===== WHATSAPP =====
    whatsappNumber: string;
    whatsappMessage: string;

    // ===== ABOUT PAGE (HAKKIMIZDA) =====
    aboutTitle: string;
    aboutSubtitle: string;
    aboutContent: string;
    aboutImage: string;
    aboutStats: { label: string; value: string }[];
    aboutExploreText: string;
    aboutExploreUrl: string;
    milestones: {
        year: string;
        title: string;
        desc: string;
        icon: string;
    }[];

    // ===== PRODUCTS PAGE (URUNLER) =====
    productsPageTitle: string;
    productsPageSubtitle: string;
    productsPageIntroLabel: string;
    productsPageBackgroundImage: string;
    productsExploreText: string;
    productsExploreUrl: string;

    // ===== BLOG PAGE =====
    blogPageTitle: string;
    blogPageSubtitle: string;

    // ===== METAL SHOWCASE =====
    metalShowcaseTitle: string;
    metalShowcaseSubtitle: string;
    metalShowcaseHeroImage: string;
    metalShowcaseTrustBadges: { icon: string; text: string }[];
    metalShowcaseItems: {
        title: string;
        desc: string;
        image: string;
        category: string;
    }[];

    galleryShowcaseItems: {
        id: string;
        title: string;
        desc: string;
        img: string;
    }[];

    // ===== INSTAGRAM FEED =====
    instagramPosts: {
        id: string;
        image_url: string;
        permalink?: string;
        caption?: string;
        likes?: number;
        display_order: number;
        is_active: boolean;
    }[];

    // ===== DYNAMIC HOME SECTIONS =====
    heroTagline1: string;
    heroTagline2: string;
    heroTagline3: string;
    heroCustomerCount: string;

    statsItems: {
        label: string;
        value: string;
        icon: string;
    }[];

    reviewsTitle: string;
    reviewsSubtitle: string;
    reviewsRatingLabel: string;
    reviewItems: {
        id: string;
        name: string;
        city: string;
        rating: number;
        text: string;
        product: string;
        image: string;
        date: string;
    }[];

    processTitle: string;
    processSubtitle: string;
    processDescription: string;
    processItems: {
        stepNumber: string;
        title: string;
        desc: string;
    }[];

    contactTitle: string;
    contactSubtitle: string;
    contactDescription: string;
    contactItems: {
        icon: string;
        title: string;
        desc: string;
        color?: string;
    }[];
    inquiryTitle: string;
    inquiryDescription: string;

    // ===== SERVICE STATS =====
    serviceStats: { value: string; label: string }[];

    // ===== LEGAL PAGES =====
    privacyPolicy: string;
    termsOfService: string;
    kvkkText: string;

    // ===== NAVIGATION SYSTEM (CMS DRIVEN) =====
    menuItems: {
        id: string;
        key: string;
        label: string;
        url: string;
        type: 'link' | 'dropdown' | 'dynamic_catalog';
        children?: { label: string; url: string; }[];
        isPrimary?: boolean;
        visible: boolean;
        order: number;
    }[];

    // ===== CATEGORY SYSTEM =====
    productCategories: {
        id: string;
        title: string;
        slug: string;
        description: string;
        coverImage: string;
        icon: string;
        seoTitle: string;
        seoDescription: string;
        ctaLabel: string;
        ctaLink: string;
        isFeatured: boolean;
        order: number;
    }[];

    // ===== HEADER CONFIGURATION =====
    headerConfig: {
        logoLight: string;
        logoDark: string;
        mode: 'auto' | 'translucent' | 'light' | 'dark';
        transparency: number;
        blur: number; // Backdrop blur in px
        showBorder: boolean;
        shadow: 'none' | 'sm' | 'md' | 'lg';
        ctaText: string;
        ctaLink: string;
        announcementText?: string;
        announcementLink?: string;
        announcementActive: boolean;
    };

    // ===== GLOBAL GRID SYSTEM =====
    globalGridConfig: {
        enabled: boolean;
        style: 'dots' | 'lines' | 'squares';
        intensityLight: number; // 0-100 opacity
        intensityDark: number; // 0-100 opacity
    };

    // ===== SERVICES CMS SYSTEM =====
    services: {
        id: string;
        slug: string;
        title: string;
        shortDescription: string;
        fullDescription: string;
        icon: string;
        image: string;
        images?: string[]; // Additional gallery images
        seoTitle: string;
        seoDescription: string;
        features: { key: string; value: string }[]; // Technical specs
        applicationAreas: string[]; // Usage areas
        slaText: string; // e.g. "24 Saat İçinde Teklif Garantisi"
        ctaTitle: string;
        ctaLabel: string;
        order: number;
        isActive: boolean;
    }[];

    // ===== SERVICE DETAIL PAGE FOOTER =====
    serviceDetailFooterTitle: string; // "DİĞER HİZMETLER"
    serviceDetailFooterDesc: string; // "İlginizi çekebilecek..."
    serviceDetailFooterLinkText: string; // "TÜMÜNÜ GÖR"

    servicesPageHeader: {
        title: string;
        subtitle: string;
        badge: string;
        intro: string;
        ctaTitle: string;
        ctaDescription: string;
        ctaButtonText: string;
        ctaButtonLink: string;
    };

    // ===== PAGE LEVEL TOKENS (OVERRIDES) =====
    pageSettings: {
        path: string; // e.g. "/hakkimizda" or "/"
        theme: 'light' | 'dark';
        headerModeOverride: 'inherit' | 'auto' | 'translucent';
        gridOverride: 'inherit' | 'on' | 'off';
        seoTitle?: string;
        seoDescription?: string;
    }[];

    // ===== THEME CONFIGURATION (Legacy/Fallback) =====
    themeConfig: {
        darkPaths: string[];
    };

    // ===== QUOTE PAGE CONFIGURATION (CMS) =====
    quotePage: {
        title: string;
        subtitle: string;
        description: string;
        headerMode: 'dark' | 'light' | 'auto';
        seoTitle: string;
        seoDescription: string;

        // Form Sections Labels
        contactSectionTitle: string;
        projectSectionTitle: string;
        uploadSectionTitle: string;

        // Field Labels & Placeholders
        nameLabel: string;
        namePlaceholder: string;
        companyLabel: string;
        companyPlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        phoneLabel: string;
        phonePlaceholder: string;

        serviceLabel: string;
        descriptionLabel: string;
        descriptionPlaceholder: string;
        quantityLabel: string;
        quantityPlaceholder: string;
        materialLabel: string;
        materialPlaceholder: string;

        fileLabel: string;
        fileDescription: string;
        maxFiles: number;
        maxSizeMB: number;

        // CTA & Feedback
        submitButtonText: string;
        successTitle: string;
        successMessage: string;

        // Trust Blocks
        trustBlocks: {
            title: string;
            description: string;
            icon: string;
        }[];

        // Dropdown Options
        serviceOptions: string[];
    };

    // ===== CART PAGE CONFIGURATION (CMS) =====
    cartPage: {
        title: string;
        emptyTitle: string;
        emptyDescription: string;
        continueShoppingText: string;
        checkoutButtonText: string;
        shippingIncentiveText: string;
        freeShippingThreshold: number;
        advantageBlocks: { icon: string; text: string }[];
        showProgressBar: boolean;
        relatedProductsTitle: string;
    };

    // ===== CHECKOUT PAGE CONFIGURATION (CMS) =====
    checkoutPage: {
        title: string;
        showStepLabels: boolean;
        stepLabels: {
            shipping: string;
            billing: string;
            payment: string;
        };
        trustBlocks: { icon: string; title: string }[];
        legalText: string;
        successTitle: string;
        successMessage: string;
        completeButtonText: string;
    };

    // ===== TYPOGRAPHY OVERRIDES =====
    typographyOverrides?: Record<string, {
        fontSize?: string;
        fontWeight?: string;
        color?: string;
        fontStyle?: string;
        lineHeight?: string;
        letterSpacing?: string;
        textAlign?: 'left' | 'center' | 'right';
    }>;
}

interface ContentStore {
    content: SiteContent;
    updateContent: (updates: Partial<SiteContent>) => void;
    updateFaqItem: (index: number, item: { question: string; answer: string }) => void;
    addFaqItem: () => void;
    removeFaqItem: (index: number) => void;
    updateFeatureItem: (index: number, item: SiteContent["featureItems"][0]) => void;
    updateServiceItem: (index: number, item: SiteContent["serviceItems"][0]) => void;
    addServiceItem: () => void;
    removeServiceItem: (index: number) => void;
    updateAboutStat: (index: number, stat: { label: string; value: string }) => void;

    // Navigation & Category Actions
    nav_updateItem: (index: number, item: SiteContent["menuItems"][0]) => void;
    nav_reorder: (newOrder: SiteContent["menuItems"]) => void;
    cat_update: (index: number, item: SiteContent["productCategories"][0]) => void;
    cat_add: () => void;
    cat_remove: (index: number) => void;

    // Supabase Sync Methods
    fetchContent: () => Promise<void>;
    saveToSupabase: () => Promise<boolean>;
    resetToManufacturingDefaults: () => Promise<boolean>;

    // Typography Actions
    updateTypography: (id: string, styles: any) => void;
}

export const defaultContent: SiteContent = {
    // Branding
    headerLogo: "/veral-logo-nav.png",
    footerLogo: "/veral-logo-nav.png",
    siteName: "VERAL",

    // Header Defaults
    headerConfig: {
        logoLight: "/veral-logo-nav.png",
        logoDark: "/veral-logo-nav.png",
        mode: 'translucent',
        transparency: 90,
        blur: 12,
        showBorder: true,
        shadow: 'none',
        ctaText: "Teklif al",
        ctaLink: "/teklif-al",
        announcementText: "YENİ SEZON KOLEKSİYONU YAYINDA",
        announcementLink: "/urunler",
        announcementActive: false
    },

    // Grid Defaults
    globalGridConfig: {
        enabled: true,
        style: 'lines',
        intensityLight: 40,
        intensityDark: 60
    },

    // Services Defaults
    services: [
        {
            id: '2',
            slug: 'dosya-teli',
            title: 'Toptan Dosya Teli İmalatı',
            shortDescription: 'Plastik takım, metal takım ve akrep tel serilerinde 14–24 cm standart ve özel ölçü toptan seri dosya teli imalatı.',
            fullDescription: '1983’ten beri İzmir Alsancak atölyemizde kırtasiye toptancıları, klasör üreticileri ve resmi arşiv merkezleri için plastik takım, metal takım ve akrep tel serilerinde toptan dosya teli üretiyoruz. 80 mm A4 delik standardı, 0,30 mm sac mukavemeti ve 96 saat tuz sisi korozyon direnciyle Türkiye geneline seri sevkiyat sağlıyoruz.',
            icon: 'FileText',
            image: '/images/services/dosya-teli-plastik-takim.webp',
            images: ['/images/showcase/dosya-teli.webp', '/images/services/dosya-teli.jpg'],
            seoTitle: 'Toptan Dosya Teli İmalatı — Plastik & Metal Takım, Akrep Tel | Veral',
            seoDescription: '1983’ten beri İzmir Alsancak’ta toptan dosya teli imalatı: plastik & metal takım (14, 15, 17, 21, 24 cm) ve akrep tel. Seri üretim ve yazılı teklif: 0507 165 13 15.',
            features: [
                { key: 'Seriler', value: 'Plastik Takım, Metal Takım, Akrep Tel' },
                { key: 'Ölçüler', value: '14, 15, 17, 21, 24 cm (80 mm A4 uyumlu)' },
                { key: 'Malzeme & Dayanım', value: '0,30 mm sac · 96 saat tuz sisi direnci' },
                { key: 'Üretim Modeli', value: 'Toptan seri ve özel ölçü imalat' }
            ],
            applicationAreas: ['Kırtasiye Toptancıları', 'Dosya & Klasör İmalatçıları', 'Kamu & Kurumsal Arşivler', 'Matbaa Projeleri'],
            slaText: 'Toptan Seri & Özel Üretim',
            ctaTitle: 'Toptan Dosya Teli Teklifi Alın',
            ctaLabel: 'Yazılı Teklif Al',
            order: 1,
            isActive: true
        },
        {
            id: '7',
            slug: 'metal-poster',
            title: 'Toptan ve Özel Üretim UV Metal Poster İmalatı',
            shortDescription: '1200×1200 DPI UV baskılı, 1,5 mm metal levha, çizilmez mat vernikli ve N35 neodyum mıknatıslı metal poster. Bayi ve kurumsal projeler için toptan seri ve özel üretim.',
            fullDescription: '1983’ten beri İzmir Alsancak’ta üretim yapan Veral Torna & Teneke Ticaret; bayiler, reklam ajansları, kafe/otel/ofis projeleri ve sanatçılar için 1,5 mm metal levha üzerine 1200×1200 DPI UV baskılı, çizilmez çift kat mat vernikli ve N35 neodyum mıknatıs + 3M VHB deliksiz montaj sistemli toptan seri ve özel üretim metal poster imalatı yapar.',
            icon: 'Sparkles',
            image: '/images/services/metal-tabelalar.webp',
            images: ['/images/services/magnet-poster.jpg', '/images/showcase/metal-etiket.webp'],
            seoTitle: 'Toptan ve Özel Üretim UV Metal Poster İmalatı | Veral (1983)',
            seoDescription: '1200×1200 DPI UV baskı, 1,5 mm metal levha, N35 neodyum mıknatıs + 3M VHB deliksiz montaj. Bayi, ajans ve kurumsal projeler için toptan seri & özel üretim teklifi alın.',
            features: [
                { key: 'Baskı Teknolojisi', value: '1200×1200 DPI 4K UV + Çift Kat Mat Vernik' },
                { key: 'Levha Kalınlığı', value: '1,5 mm endüstriyel metal levha' },
                { key: 'Montaj Sistemi', value: 'N35 neodyum mıknatıs + 3M VHB deliksiz' },
                { key: 'Üretim Modeli', value: 'Toptan seri ve özel ölçü / tasarım üretimi' }
            ],
            applicationAreas: ['Bayiler & Mağazalar', 'Kurumsal Promosyon & Ajanslar', 'Kafe / Otel / Ofis Dekorasyonu', 'Koleksiyon & Sanatçı Baskıları'],
            slaText: 'Toptan Seri & Özel Üretim',
            ctaTitle: 'Metal Poster İçin Yazılı Teklif Alın',
            ctaLabel: 'Teklif Al',
            order: 2,
            isActive: true
        },
        {
            id: '1',
            slug: 'takvim-tenekesi',
            title: 'Takvim Tenekesi İmalatı',
            shortDescription: 'Duvar ve gemici takvimleri için askılı ve askısız, DIN EN 10202 normlu 31, 33 ve 48 cm toptan seri takvim tenekesi imalatı.',
            fullDescription: '1983’ten beri İzmir Alsancak atölyemizde takvim yayıncıları ve matbaalar için 0,22–0,30 mm elektrolitik tenekeden yüksek kapasiteli seri takvim tenekesi üretimi yapıyoruz. Askılı ve askısız seçeneklerle Türkiye geneline sevkiyat sağlıyoruz.',
            icon: 'Calendar',
            image: '/images/services/takvim-tenekeleri-detay.webp',
            images: ['/images/services/takvim-tenekeleri.webp'],
            seoTitle: 'Takvim Tenekesi İmalatı İzmir — Seri Üretim | Veral (1983)',
            seoDescription: 'Takvim tenekesi imalatı İzmir Alsancak: 31, 33, 48 cm; askılı/askısız; 0,22–0,30 mm DIN EN 10202 teneke. Matbaa ve yayınevlerine toptan teklif: 0507 165 13 15.',
            features: [
                { key: 'Kapasite', value: 'Günlük 50.000+ Adet' },
                { key: 'Malzeme', value: '0,22 - 0,30 mm DIN EN 10202 Teneke' },
                { key: 'Boylar', value: '31 / 33 / 48 cm ve özel ölçü' }
            ],
            applicationAreas: ['Matbaalar', 'Ajanslar', 'Yayınevleri'],
            slaText: 'Hızlı Termin Süresi',
            ctaTitle: 'Toptan Sipariş İçin Teklif Alın',
            ctaLabel: 'Teklif Al',
            order: 3,
            isActive: true
        },
        {
            id: '4',
            slug: 'miknatisli-magnet',
            title: 'Mıknatıslı Magnet & Kurumsal Metal Tabela',
            shortDescription: 'Promosyon mıknatıslı magnetler, yönlendirme levhaları ve UV baskılı kurumsal metal tabelalar için toptan seri ve özel üretim.',
            fullDescription: 'Kurumsal promosyon, marka görünürlüğü ve mekan yönlendirme projeleri için 1200 DPI UV baskılı mıknatıslı magnet ve endüstriyel metal tabela üretimi yapıyoruz. Seri metal poster koleksiyonları için özel üretim hattımızla entegre çalışır.',
            icon: 'Zap',
            image: '/images/services/magnet-poster.jpg',
            images: ['/images/services/metal-tabelalar.webp', '/images/showcase/metal-etiket.webp'],
            seoTitle: 'Mıknatıslı Magnet ve Kurumsal Metal Tabela İmalatı | Veral (1983)',
            seoDescription: 'İzmir Alsancak’ta toptan mıknatıslı magnet ve UV baskılı kurumsal metal tabela imalatı. 1200 DPI UV baskı, neodimyum montaj; ölçüye göre yazılı teklif: 0507 165 13 15.',
            features: [
                { key: 'Baskı', value: '1200 DPI UV + Mat Vernik' },
                { key: 'Sistem', value: 'N35 neodimyum mıknatıs / kurumsal montaj' }
            ],
            applicationAreas: ['Kurumsal Promosyon', 'Mekan & Ofis Tabelaları', 'Bayi Hediyelik Seri Üretim'],
            slaText: 'Toptan Seri & Özel Üretim',
            ctaTitle: 'Magnet & Tabela Teklifi Alın',
            ctaLabel: 'Teklif Al',
            order: 4,
            isActive: true
        },
        {
            id: '5',
            slug: 'giyotin-kesim',
            title: 'Giyotin Sac Kesim',
            shortDescription: 'Alsancak atölyesinde CNC arka dayamalı giyotin sac ve teneke ebatlama. Proje ölçüsüne göre fason seri kesim.',
            fullDescription: 'Alsancak atölyesinde 3.000 mm boya ve 0,15–3,00 mm kalınlığa kadar ±0,05 mm toleransla çapaksız giyotin sac ve teneke ebatlama yapılır. Teslim süresi yazılı teklifle netleştirilir.',
            icon: 'Scissors',
            image: '/images/services/giyotin-kesim.webp',
            images: [],
            seoTitle: 'Giyotin Sac Kesim İzmir — Paslanmaz Fason | Veral (1983)',
            seoDescription: 'Giyotin sac kesim İzmir Alsancak: DKP, galvaniz, paslanmaz ve teneke levhalarda ±0,05 mm toleransla 3.000 mm boya kadar fason ebatlama. Yazılı teklif: 0507 165 13 15.',
            features: [
                { key: 'Hizmet', value: 'Fason ebatlama (±0,05 mm)' },
                { key: 'Boy', value: '3.000 mm’ye kadar' }
            ],
            applicationAreas: ['Sac işleme', 'Teneke ebatlama', 'Fason kesim'],
            slaText: 'Ölçüye göre yazılı teklif',
            ctaTitle: 'Kesim ölçüsü için teklif alın',
            ctaLabel: 'Teklif Al',
            order: 5,
            isActive: true
        },
        {
            id: '6',
            slug: 'rulo-dilimleme',
            title: 'Rulo Sac Dilimleme',
            shortDescription: 'Rulo sac, alüminyum ve bakır şerit dilimleme (slitting). Üretim hattına uygun en ve sarım.',
            fullDescription: 'Dairesel çelik bıçaklı slitting hattımızda minimum 8 mm şerit eni ve ±0,08 mm toleransla rulo sac, alüminyum ve bakır şerit dilimleme hizmeti veriyoruz.',
            icon: 'Disc',
            image: '/images/services/rulo-dilimleme.webp',
            images: [],
            seoTitle: 'Rulo Sac Dilimleme İzmir — Şerit Açma | Veral (1983)',
            seoDescription: 'Rulo sac dilimleme İzmir Alsancak: min. 8 mm en, ±0,08 mm tolerans. Sac, alüminyum ve bakır şerit dilme için yazılı teklif: 0507 165 13 15.',
            features: [
                { key: 'Hizmet', value: 'Dilme ve sarım (±0,08 mm)' },
                { key: 'Min. şerit', value: '8 mm' }
            ],
            applicationAreas: ['Şerit sac', 'Alüminyum & bakır dilme', 'Fason seri üretim'],
            slaText: 'Teklif usulü termin',
            ctaTitle: 'Dilim ölçüsü için teklif alın',
            ctaLabel: 'Teklif Al',
            order: 6,
            isActive: true
        },
        {
            id: '3',
            slug: 'tef-zili',
            title: 'Tef Zili Üretimi',
            shortDescription: 'Enstrüman üreticileri için 38 mm çaplı, pirinç ve metal alaşımlı seri pres tef zili imalatı.',
            fullDescription: 'Müzik aleti üreticileri için yüksek akustik performanslı tef zili üretimi. Pirinç ve metal alaşım seçenekleriyle eksantrik pres hattımızda toptan seri imalat.',
            icon: 'Music',
            image: '/images/services/tef-zili-38mm.webp',
            images: [],
            seoTitle: 'Tef Zili İmalatı İzmir — 38 mm Seri Pres | Veral (1983)',
            seoDescription: 'Tef zili imalatı İzmir Alsancak: 38 mm çap, pirinç/metal alaşım; enstrüman üreticilerine toptan seri pres tedariki. Yazılı teklif: 0507 165 13 15.',
            features: [
                { key: 'Malzeme', value: 'Pirinç / Paslanmaz Metal' },
                { key: 'Çap', value: '38 mm (seri pres)' }
            ],
            applicationAreas: ['Enstrüman Üreticileri', 'Darbuka Atölyeleri', 'Müzik Market Toptancıları'],
            slaText: 'Seri Pres İmalatı',
            ctaTitle: 'Özel Üretim Talebi Oluşturun',
            ctaLabel: 'Teklif Al',
            order: 7,
            isActive: true
        }
    ],

    servicesPageHeader: {
        title: 'Üretim Hizmetlerimiz',
        subtitle: 'Toptan dosya teli, özel üretim UV metal poster, takvim tenekesi, sac kesim ve torna — 1983’ten beri İzmir Alsancak.',
        badge: 'Toptan Seri & Özel Üretim',
        intro: 'Seri imalat hatlarımızda ölçü, malzeme ve adet netleşir; aynı gün yazılı teklif ve termin planı paylaşılır.',
        ctaTitle: 'Toptan seri veya özel üretim için teklif alın',
        ctaDescription: 'Ölçü ve adet bilgilerinizi iletin; aynı gün içinde yazılı teklif ve üretim terminini paylaşalım.',
        ctaButtonText: 'TEKLİF İSTE',
        ctaButtonLink: '/teklif-al',
    },

    // Page Settings Defaults (Common paths)
    pageSettings: [
        { path: '/', theme: 'dark', headerModeOverride: 'inherit', gridOverride: 'inherit' },
        { path: '/urunler', theme: 'dark', headerModeOverride: 'inherit', gridOverride: 'inherit' },
        { path: '/teklif-al', theme: 'dark', headerModeOverride: 'inherit', gridOverride: 'inherit' },
        { path: '/hakkimizda', theme: 'light', headerModeOverride: 'inherit', gridOverride: 'inherit' },
    ],

    // Theme Fallback (Keep for backward compatibility)
    themeConfig: {
        darkPaths: ['/urunler', '/teklif-al', '/siparis-sorgula', '/product', '/metal-tablolar']
    },


    // Hero
    heroTitle: "TOPTAN DOSYA TELİ\n& UV METAL POSTER",
    heroSubtitle: "1983'ten beri İzmir Alsancak — toptan seri ve özel üretim",
    heroTagline: "0,30 MM DOSYA TELİ // 1,5 MM METAL LEVHA // 1200 DPI UV BASKI",
    heroPrice: "Yazılı Teklif",
    heroImage: "/images/services/dosya-teli-plastik-takim.webp",
    heroImages: [
        "/images/services/dosya-teli-plastik-takim.webp",
        "/images/services/metal-tabelalar.webp",
        "/images/services/takvim-tenekeleri-detay.webp"
    ],
    heroButton1Text: "Teklif Al",
    heroButton1Url: "/teklif-al",
    heroButton2Text: "ÜRETİM HATLARI",
    heroButton2Url: "/hizmetler",
    heroProductLine: "Toptan seri ve özel üretim: ölçü netleşir, termin konuşulur, Türkiye geneline sevkiyat planlanır.",
    heroStats: [
        { value: "1983", label: "KURULUŞ" },
        { value: "1.5mm", label: "METAL LEVHA" },
        { value: "1200 DPI", label: "UV BASKI" }
    ],

    // Features
    featuresTitle: "METAL PROTOKOLÜ",
    featuresSubtitle: "TOPTAN SERİ VE ÖZEL ÜRETİMDE ENDÜSTRİYEL KALİTE.",
    featuresExploreText: "Tüm Üretim Hatlarını Keşfet",
    featuresExploreUrl: "/hizmetler",
    featureItems: [
        {
            title: "ENDÜSTRİYEL DAYANIKLILIK",
            description: "1,5 MM ENDÜSTRİYEL METAL LEVHA. YÜKSEK RİJİTLİK VE ÇAPAKSIZ GİYOTİN KESİM KENARLARI.",
            tag: "DONANIM",
            stats: "1,5 MM METAL",
            image: "/images/services/metal-tabelalar.webp"
        },
        {
            title: "1200 DPI UV KALİBRASYON",
            description: "PİEZOELEKTRİK UV BASKI VE ÇİFT KAT ÇİZİLMEZ MAT VERNİK İLE UZUN ÖMÜRLÜ RENK CANLILIĞI.",
            tag: "OPTİK",
            stats: "1200×1200 DPI",
            image: "/images/services/magnet-poster.jpg"
        },
        {
            title: "DELİKSİZ MANYETİK MONTAJ",
            description: "N35 NEODYUM MIKNATIS VE 3M VHB TUTUCU SİSTEMİ İLE DUVARI DELMEDEN HIZLI KURULUM.",
            tag: "MONTAJ",
            stats: "N35 + 3M VHB",
            image: "/images/showcase/metal-etiket.webp"
        }
    ],

    // Configurator
    configuratorTitle: "ÜRÜN YAPILANDIRICI",
    configuratorInfoText: "TOPTAN SERİ VE İSTEĞE BAĞLI ÖZEL ÖLÇÜLER MEVCUTTUR",

    // Services
    serviceDetailFooterTitle: "DİĞER HİZMETLER",
    serviceDetailFooterDesc: "İlginizi çekebilecek diğer endüstriyel çözümlerimiz.",
    serviceDetailFooterLinkText: "TÜMÜNÜ GÖR",
    servicesTitle: "DİĞER OPERASYONLAR",
    servicesSubtitle: "İZMİR ALSANCAK ATÖLYEMİZDE TOPTAN SERİ VE ÖZEL ÜRETİM KABİLİYETLERİ.",
    servicesExploreText: "Tüm Hizmetleri Gör",
    servicesExploreUrl: "/hizmetler",
    serviceItems: [
        {
            title: "DOSYA TELİ & TAKVİM TENEKESİ",
            description: "PLASTİK/METAL TAKIM DOSYA TELİ (14–24 CM, AKREP TEL) VE SERİ TAKVİM TENEKESİ İMALATI. TÜRKİYE GENELİ SEVKİYAT.",
            image: "/images/services/dosya-teli-plastik-takim.webp",
            features: ["14–24 CM & AKREP TEL", "0,30 MM SAC", "TOPTAN SERİ ÜRETİM"],
            exploreUrl: "/hizmetler/dosya-teli"
        },
        {
            title: "UV METAL POSTER & MAGNET",
            description: "1200×1200 DPI UV BASKILI 1,5 MM METAL POSTER VE MIKNATISLI MAGNET. BAYİ VE KURUMSAL TOPTAN SERİ & ÖZEL ÜRETİM.",
            image: "/images/services/metal-tabelalar.webp",
            features: ["1200 DPI UV BASKI", "N35 + 3M VHB", "ÖZEL & SERİ ÜRETİM"],
            exploreUrl: "/hizmetler/metal-poster"
        },
        {
            title: "TEF ZİLİ & SAC İŞLEME",
            description: "38 MM TEF ZİLİ PRES İMALATI, GİYOTİN SAC KESİM VE RULO DİLİMLEME ÇÖZÜMLERİ.",
            image: "/images/services/tef-zili-38mm.webp",
            features: ["38 MM TEF ZİLİ", "±0,05 MM KESİM", "TOPTAN TEDARİK"],
            exploreUrl: "/hizmetler/tef-zili"
        }
    ],

    // FAQ
    faqTitle: "SİSTEM KILAVUZU",
    faqItems: [
        { question: "MALZEME ÖZELLİKLERİ?", answer: "METAL POSTERLERDE 1,5 MM ENDÜSTRİYEL METAL LEVHA; DOSYA TELLERİNDE 0,30 MM KOROZYON DİRENÇLİ SAC KULLANIYORUZ." },
        { question: "BASKI ÖMRÜ?", answer: "1200×1200 DPI UV BASKI VE ÇİFT KAT ÇİZİLMEZ MAT VERNİK İLE İÇ VE DIŞ MEKAN KULLANIMINA UYGUN YÜKSEK DAYANIM." },
        { question: "TOPTAN SERİ VE ÖZEL ÜRETİM?", answer: "EVET. ÖLÇÜ, ADET VE TASARIM DOSYANIZI WHATSAPP VEYA TEKLİF FORMUNDAN İLETEREK YAZILI TEKLİF ALABİLİRSİNİZ." },
    ],

    // Footer
    footerCompanyName: "Veral Torna & Teneke Ticaret",
    footerAddress: "1471 Sokak No:12/A\nAlsancak / İzmir\nTÜRKİYE",
    footerPhone: "0507 165 13 15",
    footerEmail: "veraltornatic@hotmail.com",
    footerInstagram: "@veralteneketicaret",
    footerMapLat: "38.4357",
    footerMapLng: "27.1495",
    footerMapZoom: 15,
    footerMapLink: "https://maps.app.goo.gl/QqWJ6pVDPwgcFDDb9",

    // WhatsApp
    whatsappNumber: "905071651315",
    whatsappMessage: "Merhaba, toptan seri veya özel üretim için teklif almak istiyorum.",

    // About Page
    aboutTitle: "1983'ten Beri Darağaç'tayız",
    aboutSubtitle: "Baba Yadigârı Atölyemizde, Esnaf Kültürüyle Üretiyoruz.",
    aboutContent: "Hikâyemiz 1983 yılında, İzmir Alsancak’ın o meşhur Darağaç sokaklarında başladı. Aile büyüklerimizden devraldığımız atölyemizde, o günkü esnaf kültürü ve dürüstlük neyse bugün de aynı heyecanla çalışmaya devam ediyoruz.\n\nGeçen 40 yılda çok şey değişti ama bizim işimize olan bakışımız hiç değişmedi. Eskinin o titiz el işçiliğini, bugünün modern imkanlarıyla birleştirerek metal ve teneke üzerine çözümler üretiyoruz. Bizim için asıl mesele, söz verdiğimiz kaliteyi bozmamak ve kapımızdan çıkan her işin arkasında durabilmektir.\n\nİster özel bir tasarım olsun, ister kurumsal bir seri üretim; atölyemize giren her talebi kendi işimiz gibi görüyor, Alsancak’ın o köklü dükkan ruhunu yaşatıyoruz.",
    aboutImage: "/images/veral-atolye-kepenk.webp",
    aboutStats: [
        { label: "Yıllık Deneyim", value: "40+ Yıl" },
        { label: "Kuruluş Yılı", value: "1983" },
        { label: "Sevkiyat Ağı", value: "81 İl" }
    ],
    aboutExploreText: "Hikayemizi Keşfet",
    aboutExploreUrl: "/hakkimizda",
    milestones: [
        {
            year: "1983",
            title: "Temeller",
            desc: "İzmir Alsancak’ta Veral Torna & Teneke Ticaret atölyesinin kuruluşu.",
            icon: "Factory"
        },
        {
            year: "1995",
            title: "Teneke İmalat Hattı",
            desc: "Takvim tenekesi ve dosya teli seri üretimi için ilk otomatik hatların devreye alınması.",
            icon: "Target"
        },
        {
            year: "2010",
            title: "2. Nesil Dönüşümü",
            desc: "Üretim süreçlerinde modernizasyon ve kurumsal kimlik çalışmaları.",
            icon: "Users"
        },
        {
            year: "2024",
            title: "3. Nesil & Dijitalleşme",
            desc: "1200 DPI UV metal poster baskı hattı ve Türkiye geneli B2B seri üretim altyapısı.",
            icon: "Award"
        }
    ],

    // Products Page
    productsPageTitle: "ÜRÜN KATALOĞU",
    productsPageSubtitle: "TOPTAN SERİ VE ÖZEL ÜRETİM METAL POSTER & ENDÜSTRİYEL ÜRÜNLER",
    productsPageIntroLabel: "Sistem: Katalog Çıktısı",
    productsPageBackgroundImage: "/images/site-pattern.webp",
    productsExploreText: "Tüm Ürünleri Gör",
    productsExploreUrl: "/urunler",

    // Blog Page
    blogPageTitle: "BLOG & TEKNİK RAPORLAR",
    blogPageSubtitle: "DOSYA TELİ, UV METAL POSTER VE TENEKE İMALATI REHBERLERİ",

    // Metal Showcase
    metalShowcaseTitle: "Veral Torna & Teneke",
    metalShowcaseSubtitle: "1983'ten beri İzmir Alsancak'ta dosya teli, UV metal poster, takvim tenekesi ve özel metal imalat.",
    metalShowcaseHeroImage: "/images/site-pattern.webp",
    metalShowcaseTrustBadges: [
        { icon: "Factory", text: "1983'ten Beri Seri İmalat" },
        { icon: "Clock", text: "Aynı Gün Yazılı Teklif" },
        { icon: "PackageCheck", text: "Toptan Seri & Özel Üretim" },
    ],
    metalShowcaseItems: [
        {
            title: "DOSYA TELİ",
            desc: "PLASTİK & METAL TAKIM (14–24 CM) VE AKREP TEL. 0,30 MM SAC, 80 MM A4 STANDART UYUM.",
            image: "/images/showcase/dosya-teli.webp",
            category: "ÜRETİM // 001"
        },
        {
            title: "UV METAL POSTER",
            desc: "1200×1200 DPI UV BASKI, 1,5 MM METAL LEVHA, N35 NEODYUM + 3M VHB DELİKSİZ MONTAJ.",
            image: "/images/services/metal-tabelalar.webp",
            category: "ÜRETİM // 002"
        },
        {
            title: "TEF ZİLİ & METAL ETİKET",
            desc: "38 MM SERİ PRES TEF ZİLİ VE KURUMSAL UV BASKILI METAL PLAKA ÇÖZÜMLERİ.",
            image: "/images/showcase/metal-etiket.webp",
            category: "ÜRETİM // 003"
        }
    ],

    galleryShowcaseItems: [
        {
            id: "01",
            title: "YAŞAM ALANI",
            desc: "MODERN KONUT SERİSİ // NOBLE",
            img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2574&auto=format&fit=crop"
        },
        {
            id: "02",
            title: "OFİS & STÜDYO",
            desc: "PROFESYONEL ÇALIŞMA ALANLARI",
            img: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=2543&auto=format&fit=crop"
        }
    ],

    // Instagram Feed
    instagramPosts: [],

    // Dynamic Home Sections
    heroTagline1: "KAĞIT POSTERLERİ UNUTUN.",
    heroTagline2: "BÜKÜLMEZ, SOLMAZ VE ŞIK",
    heroTagline3: "METAL TABLOLARLA TANIŞIN",
    heroCustomerCount: "5000+",

    statsItems: [
        { label: "BAŞARILI TESLİMAT", value: "2500+", icon: "ShieldCheck" },
        { label: "GENEL SKOR", value: "4.9 / 5", icon: "Star" },
        { label: "MEMNUNİYET ORANI", value: "%99", icon: "Users" },
        { label: "ÜRETİM PROTOKOLÜ", value: "ISO-9001", icon: "Factory" },
        { label: "HASSAS İŞÇİLİK", value: "YÜKSEK KALİTE", icon: "Target" },
    ],

    reviewsTitle: "GERÇEK",
    reviewsSubtitle: "GÖRÜŞLER",
    reviewsRatingLabel: "4.9 / 5 Müşteri Memnuniyeti",
    reviewItems: [
        {
            id: "1",
            name: "Ahmet Yılmaz",
            city: "İstanbul",
            rating: 5,
            text: "METALE AKTARILAN DETAYLAR KUSURSUZ. PLAKA SERTLEĞİ VE YÜZEY KALİTESİ BEKLENTİMİN ÜZERİNDE.",
            product: "Borusan Contemporary",
            image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=200",
            date: "2 hafta önce"
        },
        {
            id: "2",
            name: "Zeynep Kaya",
            city: "Ankara",
            rating: 5,
            text: "DİKKAT ÇEKİCİ BİR DERİNLİK VAR. DİJİTAL BASKI NETLİĞİ VE RENK DOĞRULUĞU ŞAŞIRTICI.",
            product: "Klasik Porsche",
            image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=200",
            date: "1 ay önce"
        }
    ],

    processTitle: "HASSAS",
    processSubtitle: "İŞÇİLİK",
    processDescription: "HAMMADDEDEN DUVARINIZA: KUSURSUZ DÖNÜŞÜM.",
    processItems: [
        { stepNumber: "ETAP/01", title: "TASARIM SEÇİMİ", desc: "KOLEKSİYONDAN SEÇİN. KARARINIZI NETLEŞTİRİN." },
        { stepNumber: "ETAP/02", title: "DİJİTAL HAZIRLIK", desc: "4K UV BASKI İÇİN PİKSEL KONTROLÜ VE RENK AYARI." },
        { stepNumber: "ETAP/03", title: "METALE AKTARIM", desc: "1.5MM SAC ÜZERİNE YÜKSEK ÇÖZÜNÜRLÜKLÜ BASKI." },
        { stepNumber: "ETAP/04", title: "KORUYUCU AMBALAJ", desc: "MANYETİK APARAT VE DARBE EMİCİ ÖZEL KUTULAMA." },
        { stepNumber: "ETAP/05", title: "LOJİSTİK ÇIKIŞ", desc: "MAKSİMUM 48 SAAT İÇİNDE KARGOYA TESLİM." }
    ],

    contactTitle: "BİZE",
    contactSubtitle: "ERİŞİN",
    contactDescription: "TEKNİK DESTEK VE ÖZEL PROJELER İÇİN OPERASYON MERKEZİ.",
    contactItems: [
        { icon: "PackageCheck", title: "NUMUNE & KALİTE", desc: "SERİ ÜRETİM ÖNCESİ NUMUNE ONAYI" },
        { icon: "Phone", title: "TELEFON", desc: "0507 165 13 15" },
        { icon: "Mail", title: "E-POSTA", desc: "veraltornatic@hotmail.com" },
        { icon: "MessageCircle", title: "WHATSAPP", desc: "ANLIK TEKLİF & OPERASYON HATTI", color: "text-[#D4AF37]" }
    ],
    inquiryTitle: "Özel Sipariş Sorgulama",
    inquiryDescription: "Mevcut siparişlerinizle ilgili durum takibi yapabilir veya kurumsal projeleriniz için özel teklif isteyebilirsiniz.",

    serviceStats: [
        { value: "±0.05mm", label: "Kesim Hassasiyeti" },
        { value: "Aynı Gün", label: "Yazılı Teklif Dönüşü" },
        { value: "1983", label: "İzmir Alsancak Kuruluş" }
    ],

    // Legal
    privacyPolicy: "Gizlilik politikası içeriği buraya gelecek...",
    termsOfService: "Kullanım şartları içeriği buraya gelecek...",
    kvkkText: "KVKK aydınlatma metni içeriği buraya gelecek...",

    // Navigation Defaults
    menuItems: [
        { id: "nav_1", key: "catalog", label: "Katalog", url: "/urunler", type: "dynamic_catalog", visible: true, order: 1 },
        { id: "nav_2", key: "about", label: "Hakkımızda", url: "/hakkimizda", type: "link", visible: true, order: 2 },
        { id: "nav_4", key: "services", label: "Hizmetler", url: "/hizmetler", type: "link", visible: true, order: 4 },
        { id: "nav_blog", key: "blog", label: "Raporlar & Blog", url: "/blog", type: "link", visible: true, order: 5 },
        { id: "nav_5", key: "order_tracking", label: "Sipariş Sorgula", url: "/siparis-sorgula", type: "link", visible: true, order: 6 },
        { id: "nav_6", key: "quote", label: "Teklif Al", url: "/teklif-al", type: "link", isPrimary: true, visible: true, order: 7 }
    ],

    // Product Categories Defaults
    productCategories: [
        {
            id: "cat_4",
            title: "Toptan Dosya Teli",
            slug: "dosya-teli",
            description: "Plastik takım, metal takım (14–24 cm) ve akrep tel serilerinde toptan seri dosya teli imalatı.",
            coverImage: "/images/showcase/dosya-teli.webp",
            icon: "FileText",
            seoTitle: "Toptan Dosya Teli İmalatı — Plastik & Metal Takım, Akrep Tel | Veral",
            seoDescription: "1983’ten beri İzmir Alsancak’ta kırtasiye ve arşiv sistemleri için plastik takım, metal takım (14–24 cm) ve akrep tel toptan dosya teli imalatı.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/dosya-teli",
            isFeatured: true,
            order: 1
        },
        {
            id: "cat_1",
            title: "UV Metal Poster",
            slug: "metal-poster",
            description: "1200×1200 DPI UV baskılı, 1,5 mm metal levha ve N35 neodyum + 3M VHB deliksiz montajlı toptan seri ve özel üretim metal poster.",
            coverImage: "/images/services/metal-tabelalar.webp",
            icon: "Frame",
            seoTitle: "Toptan ve Özel Üretim UV Metal Poster İmalatı | Veral (1983)",
            seoDescription: "Bayiler, reklam ajansları, kafe/otel/ofis projeleri ve sanatçılar için 1200×1200 DPI UV metal poster toptan seri ve özel üretim.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/metal-poster",
            isFeatured: true,
            order: 2
        },
        {
            id: "cat_5",
            title: "Takvim Tenekesi",
            slug: "takvim-tenekesi",
            description: "Matbaalar ve yayınevleri için 31, 33, 48 cm askılı/askısız seri takvim tenekesi imalatı.",
            coverImage: "/images/showcase/takvim-tenekesi.webp",
            icon: "Calendar",
            seoTitle: "Takvim Tenekesi İmalatı | Veral (1983)",
            seoDescription: "Toptan takvim tenekesi üretimi. Günlük 50.000+ adet kapasite ve Türkiye geneli sevkiyat.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/takvim-tenekesi",
            isFeatured: true,
            order: 3
        },
        {
            id: "cat_2",
            title: "Sac Kesim & Dilimleme",
            slug: "giyotin-kesim",
            description: "±0,05 mm toleranslı CNC giyotin sac kesim ve minimum 8 mm rulo şerit dilimleme.",
            coverImage: "/images/services/giyotin-kesim.webp",
            icon: "Box",
            seoTitle: "Giyotin Sac Kesim ve Rulo Dilimleme | Veral (1983)",
            seoDescription: "İzmir Alsancak atölyesinde fason giyotin sac kesim ve rulo şerit dilimleme hizmetleri.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/giyotin-kesim",
            isFeatured: true,
            order: 4
        },
        {
            id: "cat_3",
            title: "Özel Üretim & Torna",
            slug: "ozel-uretim",
            description: "Kurumsal ve endüstriyel projeleriniz için fason torna, pres ve özel metal çözümleri.",
            coverImage: "/images/services/rulo-dilimleme.webp",
            icon: "Settings",
            seoTitle: "Özel Metal Üretim & Torna | Veral (1983)",
            seoDescription: "Projenize özel metal üretim, yedek parça ve seri imalat hizmetleri.",
            ctaLabel: "Teklif İste",
            ctaLink: "/teklif-al",
            isFeatured: false,
            order: 5
        }
    ],

    // Quote Page Defaults
    quotePage: {
        title: "Teklif Formu",
        subtitle: "Projeniz İçin Teknik Analiz ve Fiyatlandırma",
        description: "İzmir merkezli atölyemizde endüstriyel metal tasarımı, CNC kesim ve özel üretim projeleriniz için 24 saat içinde teknik değerlendirme ve teklif sunuyoruz.",
        headerMode: "dark",
        seoTitle: "Teklif Al | Özel Metal Üretim ve Tasarım - VERAL Metal Works",
        seoDescription: "Endüstriyel metal projeleriniz, CNC kesim ve özel tasarım talepleriniz için hemen teklif alın. İzmir'in öncü metal atölyesi.",

        contactSectionTitle: "İletişim Bilgileri",
        projectSectionTitle: "Proje Detayları",
        uploadSectionTitle: "Dosya Yükleme",

        nameLabel: "Ad Soyad",
        namePlaceholder: "Adınızı ve soyadınızı giriniz",
        companyLabel: "Firma Adı",
        companyPlaceholder: "Varsa firma adını giriniz (Opsiyonel)",
        emailLabel: "E-posta",
        emailPlaceholder: "Size ulaşabileceğimiz e-posta adresi",
        phoneLabel: "Telefon",
        phonePlaceholder: "05xx xxx xx xx",

        serviceLabel: "Hizmet Türü",
        descriptionLabel: "Proje Açıklaması",
        descriptionPlaceholder: "Projenizle ilgili teknik detayları, beklentilerinizi ve varsa özel notlarınızı buraya yazınız.",
        quantityLabel: "Tahmini Adet",
        quantityPlaceholder: "Örn: 50 adet veya 1.000 metre",
        materialLabel: "Malzeme Türü",
        materialPlaceholder: "Örn: Alüminyum, Paslanmaz Metal vb. (Opsiyonel)",

        fileLabel: "Teknik Çizim / Görsel",
        fileDescription: "PDF, JPG, PNG veya DXF formatında teknik çizimlerinizi yükleyebilirsiniz.",
        maxFiles: 3,
        maxSizeMB: 10,

        submitButtonText: "Teklif Talebini Gönder",
        successTitle: "Talebiniz Alındı",
        successMessage: "Teklif talebiniz başarıyla tarafımıza ulaştı. Mühendislerimiz projenizi inceleyip 24 saat içinde size geri dönüş yapacaktır.",

        trustBlocks: [
            { title: "24 Saat İçinde Geri Dönüş", description: "Talepleriniz iş günlerinde 24 saat içinde yanıtlanır.", icon: "Clock" },
            { title: "Teknik İnceleme", description: "Mühendislerimiz çizimlerinizi teknik açıdan analiz eder.", icon: "Search" },
            { title: "Ücretsiz Ön Değerlendirme", description: "Projeniz için fizibilite çalışması ücretsiz yapılır.", icon: "CheckCircle" }
        ],

        serviceOptions: [
            "Lazer Kesim & Büküm",
            "Endüstriyel Metal Etiketler",
            "Özel Tasarım Metal Tablolar",
            "Seri Üretim Teneke Kutu/Levha",
            "Mimari Metal Detaylar",
            "Diğer / Özel Proje"
        ]
    },

    // Cart Page Defaults
    cartPage: {
        title: "SEPETİM",
        emptyTitle: "SEPETİNİZ BOŞ",
        emptyDescription: "HENÜZ SEPETE ÜRÜN EKLEMEDİNİZ. KOLEKSİYONUMUZU KEŞFEDİN.",
        continueShoppingText: "ALIŞVERİŞE DEVAM ET",
        checkoutButtonText: "WHATSAPP İLE SATIN AL",
        shippingIncentiveText: "₺{amount} DAHA EKLEYİN, ÜCRETSİZ KARGO KAZANIN!",
        freeShippingThreshold: 500,
        advantageBlocks: [
            { icon: "ShieldCheck", text: "GÜVENLİ BAĞLANTI (SSL)" },
            { icon: "RotateCcw", text: "14 GÜN İADE GARANTİSİ" },
            { icon: "Factory", text: "YERLİ ÜRETİM" },
            { icon: "Zap", text: "HIZLI KARGO" }
        ],
        showProgressBar: true,
        relatedProductsTitle: "BUNLAR DA İLGİNİZİ ÇEKEBİLİR"
    },

    // Checkout Page Defaults
    checkoutPage: {
        title: "SİPARİŞ PROTOKOLÜ",
        showStepLabels: true,
        stepLabels: {
            shipping: "01 TESLİMAT BİLGİLERİ",
            billing: "02 FATURA BİLGİLERİ",
            payment: "03 WHATSAPP"
        },
        trustBlocks: [
            { icon: "Lock", title: "SSL GÜVENLİ" },
            { icon: "CheckCircle", title: "KVKK UYUMLU" },
            { icon: "MessageCircle", title: "WHATSAPP ONAYI" }
        ],
        legalText: "Siparişi tamamlayarak <a href='/sartlar' class='underline'>Satış Sözleşmesi</a>'ni kabul etmiş olursunuz.",
        successTitle: "TALEBİNİZ ALINDI",
        successMessage: "Sipariş talebiniz kaydedildi. WhatsApp üzerinden mesajı göndererek süreci tamamlayın.",
        completeButtonText: "WHATSAPP'TA TAMAMLA"
    }
};

export const useContentStore = create<ContentStore>()(
    persist(
        (set, get) => ({
            content: defaultContent,

            updateContent: (updates) => {
                set((state) => ({
                    content: { ...state.content, ...updates },
                }));
            },

            updateFaqItem: (index, item) => {
                set((state) => {
                    const newFaqItems = [...state.content.faqItems];
                    newFaqItems[index] = item;
                    return { content: { ...state.content, faqItems: newFaqItems } };
                });
            },

            addFaqItem: () => {
                set((state) => ({
                    content: {
                        ...state.content,
                        faqItems: [...state.content.faqItems, { question: "YENİ SORU?", answer: "Cevabı buraya yazın..." }],
                    },
                }));
            },

            removeFaqItem: (index) => {
                set((state) => ({
                    content: {
                        ...state.content,
                        faqItems: state.content.faqItems.filter((_, i) => i !== index),
                    },
                }));
            },

            updateFeatureItem: (index, item) => {
                set((state) => {
                    const newItems = [...state.content.featureItems];
                    newItems[index] = item;
                    return { content: { ...state.content, featureItems: newItems } };
                });
            },

            updateServiceItem: (index, item) => {
                set((state) => {
                    const newItems = [...state.content.serviceItems];
                    newItems[index] = item;
                    return { content: { ...state.content, serviceItems: newItems } };
                });
            },

            addServiceItem: () => {
                set((state) => ({
                    content: {
                        ...state.content,
                        serviceItems: [
                            ...state.content.serviceItems,
                            {
                                title: "YENİ HİZMET",
                                description: "Hizmet açıklaması...",
                                image: "/placeholder.png",
                                features: ["Özellik 1"],
                                exploreUrl: "/hizmetler"
                            }
                        ]
                    }
                }));
            },

            removeServiceItem: (index) => {
                set((state) => ({
                    content: {
                        ...state.content,
                        serviceItems: state.content.serviceItems.filter((_, i) => i !== index)
                    }
                }));
            },

            updateAboutStat: (index, stat) => {
                set((state) => {
                    const newStats = [...state.content.aboutStats];
                    newStats[index] = stat;
                    return { content: { ...state.content, aboutStats: newStats } };
                });
            },

            // ===== NAVIGATION & CATEGORY ACTIONS =====
            nav_updateItem: (index, item) => {
                set((state) => {
                    const newItems = [...state.content.menuItems];
                    newItems[index] = item;
                    newItems.sort((a, b) => a.order - b.order);
                    return { content: { ...state.content, menuItems: newItems } };
                });
            },

            nav_reorder: (newOrder) => {
                set((state) => ({
                    content: { ...state.content, menuItems: newOrder }
                }));
            },

            cat_update: (index, item) => {
                set((state) => {
                    const newCats = [...state.content.productCategories];
                    newCats[index] = item;
                    return { content: { ...state.content, productCategories: newCats } };
                });
            },

            cat_add: () => {
                set((state) => ({
                    content: {
                        ...state.content,
                        productCategories: [
                            ...state.content.productCategories,
                            {
                                id: `cat_${Date.now()}`,
                                title: "Yeni Kategori",
                                slug: "yeni-kategori",
                                description: "Açıklama giriniz...",
                                coverImage: "",
                                icon: "Box",
                                seoTitle: "",
                                seoDescription: "",
                                ctaLabel: "İncele",
                                ctaLink: "#",
                                isFeatured: false,
                                order: state.content.productCategories.length + 1
                            }
                        ]
                    }
                }));
            },

            cat_remove: (index) => {
                set((state) => ({
                    content: {
                        ...state.content,
                        productCategories: state.content.productCategories.filter((_, i) => i !== index)
                    }
                }));
            },

            fetchContent: async () => {
                const data = await ContentService.getContent();
                if (data) {
                    set((state) => {
                        // Merge services: DB data takes priority, but always keep defaults
                        let mergedServices = defaultContent.services;
                        if (data.services) {
                            const dbSlugs = new Set(data.services.map((s: any) => s.slug));
                            const defaultsNotInDb = defaultContent.services.filter(
                                (s) => !dbSlugs.has(s.slug)
                            );
                            mergedServices = [...data.services, ...defaultsNotInDb] as any;
                        }

                        return {
                            content: {
                                ...state.content,
                                ...data,
                                services: mergedServices,
                            }
                        };
                    });
                }
            },

            saveToSupabase: async () => {
                const { content } = get();
                const result = await upsertAdminContent(content);
                return result.success;
            },

            resetToManufacturingDefaults: async () => {
                const { content } = get();
                const savedHeroImage = content.heroImage;
                const updatedContent = {
                    ...content,
                    heroSubtitle: defaultContent.heroSubtitle,
                    heroProductLine: defaultContent.heroProductLine,
                    servicesPageHeader: defaultContent.servicesPageHeader,
                    metalShowcaseTrustBadges: defaultContent.metalShowcaseTrustBadges,
                    heroImage: savedHeroImage,
                };
                set({ content: updatedContent });
                const result = await upsertAdminContent(updatedContent);
                return result.success;
            },

            updateTypography: (id: string, styles: any) => {
                set((state) => ({
                    content: {
                        ...state.content,
                        typographyOverrides: {
                            ...(state.content.typographyOverrides || {}),
                            [id]: {
                                ...(state.content.typographyOverrides?.[id] || {}),
                                ...styles
                            }
                        }
                    }
                }));
            },
        }),
        {
            name: "site-content-storage",
            version: 20,
            migrate: (persistedState: any, version: number) => {
                const newState = { ...persistedState };
                if (version < 11) {
                    newState.content = {
                        ...defaultContent,
                        ...newState.content,
                        serviceDetailFooterTitle: newState.content?.serviceDetailFooterTitle || defaultContent.serviceDetailFooterTitle,
                        serviceDetailFooterDesc: newState.content?.serviceDetailFooterDesc || defaultContent.serviceDetailFooterDesc,
                        serviceDetailFooterLinkText: newState.content?.serviceDetailFooterLinkText || defaultContent.serviceDetailFooterLinkText,
                        galleryShowcaseItems: newState.content?.galleryShowcaseItems || defaultContent.galleryShowcaseItems,
                        serviceItems: newState.content?.serviceItems || defaultContent.serviceItems,
                        metalShowcaseTrustBadges: newState.content?.metalShowcaseTrustBadges || defaultContent.metalShowcaseTrustBadges,
                        headerConfig: {
                            ...defaultContent.headerConfig,
                            ...(newState.content?.headerConfig || {})
                        },
                        quotePage: {
                            ...defaultContent.quotePage,
                            ...(newState.content?.quotePage || {})
                        },
                        cartPage: {
                            ...defaultContent.cartPage,
                            ...(newState.content?.cartPage || {})
                        },
                        checkoutPage: {
                            ...defaultContent.checkoutPage,
                            ...(newState.content?.checkoutPage || {})
                        },
                    };
                }
                if (version < 19) {
                    const savedHeroImage = newState.content?.heroImage;
                    newState.content = {
                        ...defaultContent,
                        ...newState.content,
                        heroProductLine: newState.content?.heroProductLine || defaultContent.heroProductLine,
                        metalShowcaseTrustBadges: newState.content?.metalShowcaseTrustBadges || defaultContent.metalShowcaseTrustBadges,
                    };
                    if (savedHeroImage) {
                        newState.content.heroImage = savedHeroImage;
                    }
                }
                if (version < 20) {
                    newState.content = {
                        ...newState.content,
                        footerEmail: defaultContent.footerEmail,
                        footerMapLink: defaultContent.footerMapLink,
                    };
                }
                return newState;
            },
        }
    )
);

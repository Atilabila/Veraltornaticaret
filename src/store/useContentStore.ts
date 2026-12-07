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
            id: '1',
            slug: 'takvim-tenekesi',
            title: 'Takvim Tenekesi İmalatı',
            shortDescription: 'Duvar takvimlerinin (özellikle gemici ve yapraklı blok takvimlerin) karton veya sert zeminlerine, üst veya alt kısımlarına geçirilen, takvimin duvarda dik ve düzgün durmasını sağlayan, kenarlarını koruyan ve asma deliği barındıran metal çıta / profil parçasıdır. Toptan / seri üretim.',
            fullDescription: '40 yılı aşkın tecrübemizle, takvim yayıncıları ve matbaalar için yüksek kaliteli takvim tenekesi üretimi yapıyoruz. Farklı renk ve ölçü seçenekleriyle seri imalat kapasitemizle hizmetinizdeyiz.',
            icon: 'Calendar',
            image: '/images/services/takvim-tenekeleri-detay.webp',
            images: ['/images/services/takvim-tenekeleri.webp'],
            seoTitle: 'Takvim Tenekesi İmalatı İzmir – Alsancak | Veral',
            seoDescription: 'Takvim tenekesi imalatı İzmir Alsancak: 31, 33, 48 cm; askılı/askısız; 0.22–0.30 mm teneke. Matbaaya toptan teklif. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Kapasite', value: 'Günlük 50.000+ Adet' },
                { key: 'Malzeme', value: '0.22 - 0.30mm Teneke' },
                { key: 'Boylar', value: '31 / 33 / 48 cm' }
            ],
            applicationAreas: ['Matbaalar', 'Ajanslar', 'Yayınevleri'],
            slaText: 'Hızlı Termin Süresi',
            ctaTitle: 'Toptan Sipariş İçin Teklif Alın',
            ctaLabel: 'Teklif Al',
            order: 1,
            isActive: true
        },
        {
            id: '2',
            slug: 'dosya-teli',
            title: 'Dosya Teli Üretimi',
            shortDescription: 'Endüstriyel sınıf dayanıklı dosya teli imalatı. Toptan ve perakende.',
            fullDescription: 'Arşivleme sistemleri ve dosya üreticileri için standart ve özel boylarda dosya teli üretimi yapıyoruz. Paslanmaz yapı ve yüksek esneklik dayanımı.',
            icon: 'FileText',
            image: '/images/services/dosya-teli-plastik-takim.webp',
            images: [],
            seoTitle: 'Dosya Teli İmalatı İzmir – Alsancak | Veral',
            seoDescription: 'Dosya teli imalatı İzmir Alsancak: 14–24 cm ve akrep tel. Kırtasiye ile arşiv için toptan üretim; yazılı teklif alın. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Plastik takım', value: 'Beyaz plastik şerit' },
                { key: 'Metal takım', value: 'Fırçalanmış metal, 0.30 mm' },
                { key: 'Boylar', value: '14, 15, 17, 21, 24 cm' }
            ],
            applicationAreas: ['Kırtasiye Sektörü', 'Arşiv Merkezleri', 'Dosya İmalatçıları'],
            slaText: 'Stoktan Teslimat',
            ctaTitle: 'Toplu Alım İçin Bize Ulaşın',
            ctaLabel: 'İletişime Geç',
            order: 2,
            isActive: true
        },
        {
            id: '3',
            slug: 'tef-zili',
            title: 'Tef Zili Üretimi',
            shortDescription: 'Profesyonel tef zili imalatı. Akustik kalibrasyon ve özel metal alaşım.',
            fullDescription: 'Müzik aleti üreticileri için yüksek akustik performanslı tef zili üretimi. Pirinç ve metal alaşım seçenekleriyle, altı köşe ve yuvarlak formlarda seri imalat.',
            icon: 'Music',
            image: '/images/services/tef-zili-38mm.webp',
            images: [],
            seoTitle: 'Tef Zili İmalatı İzmir – Alsancak | Veral',
            seoDescription: 'Tef zili imalatı İzmir Alsancak: görünen çap 38 mm. Pirinç/metal alaşım; enstrüman üreticilerine seri pres tedariki. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Malzeme', value: 'Pirinç / Paslanmaz Metal' },
                { key: 'Çap', value: '38 mm (yayınlanan)' }
            ],
            applicationAreas: ['Enstrüman Üreticileri', 'Darbuka Atölyeleri', 'Müzik Marketler'],
            slaText: 'Yüksek Parlaklık Garantisi',
            ctaTitle: 'Özel Öretim Talebi Oluşturun',
            ctaLabel: 'Detay Al',
            order: 3,
            isActive: true
        },
        {
            id: '4',
            slug: 'miknatisli-magnet',
            title: 'Mıknatıslı Magnet & Metal Poster',
            shortDescription: 'UV baskılı dekoratif metal posterler ve güçlü mıknatıslı magnetler.',
            fullDescription: 'Kişiye özel veya seri üretim mıknatıslı magnetler. 4K UV baskı teknolojisi ile metal yüzeylere kalıcı, solmayan görseller aktarıyoruz. Hem dekoratif hem kurumsal çözümler.',
            icon: 'Zap',
            image: '/images/services/metal-tabelalar.webp',
            images: [],
            seoTitle: 'Mıknatıslı Magnet ve Metal Poster İzmir – Alsancak | Veral',
            seoDescription: 'UV metal poster ve mıknatıslı magnet İzmir Alsancak. 1200 DPI UV baskı, neodimyum montaj; ölçüye göre yazılı teklif. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Baskı', value: '1200 DPI UV' },
                { key: 'Sistem', value: 'Mıknatıslı montaj' }
            ],
            applicationAreas: ['Ev Dekorasyonu', 'Promosyon', 'Hediyelik Eşya'],
            slaText: 'Ömür Boyu Renk Garantisi',
            ctaTitle: 'Kendi Tasarımını Bastır',
            ctaLabel: 'Şimdi Oluştur',
            order: 4,
            isActive: true
        },
        {
            id: '5',
            slug: 'giyotin-kesim',
            title: 'Giyotin Sac Kesim',
            shortDescription: 'Alsancak atölyesinde giyotin sac ve teneke ebatlama. Proje ölçüsüne göre fason kesim.',
            fullDescription: 'Alsancak atölyesinde giyotin sac ve teneke ebatlama yapılır. Proje ölçülerinize göre fason kesim planlanır ve teslim süresi teklifle birlikte yazılır.',
            icon: 'Scissors',
            image: '/images/services/giyotin-kesim.webp',
            images: [],
            seoTitle: 'Giyotin Sac Kesim İzmir – Alsancak | Veral',
            seoDescription: 'Giyotin sac kesim İzmir Alsancak: fason ebatlama, 3.000 mm boya kadar. Ölçü listesi sonrası teklif ve termin planı. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Hizmet', value: 'Fason ebatlama' },
                { key: 'Boy', value: '3.000 mm’ye kadar' }
            ],
            applicationAreas: ['Sac işleme', 'Teneke ebatlama', 'Fason kesim'],
            slaText: 'Ölçüye göre teklif',
            ctaTitle: 'Kesim ölçüsü için teklif alın',
            ctaLabel: 'Teklif Al',
            order: 5,
            isActive: true
        },
        {
            id: '6',
            slug: 'rulo-dilimleme',
            title: 'Rulo Sac Dilimleme',
            shortDescription: 'Rulo sac dilimleme ve şerit açma. Üretim hattına uygun en ve boy.',
            fullDescription: 'Rulo sac dilimleme ve şerit açma hizmeti. Üretim hatlarınıza uygun en ve boy planlamasıyla teslim edilir.',
            icon: 'Disc',
            image: '/images/services/rulo-dilimleme.webp',
            images: [],
            seoTitle: 'Rulo Sac Dilimleme İzmir – Alsancak | Veral',
            seoDescription: 'Rulo sac dilimleme İzmir Alsancak: şerit açma, min. 8 mm en. Alüminyum/bakır dilme talepleri bu hat üzerinden alınır. Tel: 0507 165 13 15 Alsancak/Konak.',
            features: [
                { key: 'Hizmet', value: 'Dilme ve sarım' },
                { key: 'Min. şerit', value: '8 mm' }
            ],
            applicationAreas: ['Şerit sac', 'Rulo dilme', 'Fason üretim'],
            slaText: 'Teklif usulü termin',
            ctaTitle: 'Dilim ölçüsü için teklif alın',
            ctaLabel: 'Teklif Al',
            order: 6,
            isActive: true
        }
    ],

    servicesPageHeader: {
        title: 'Üretim Hizmetlerimiz',
        subtitle: 'Dosya teli, takvim tenekesi, tef zili ve metal poster — ölçüye göre.',
        badge: 'Üretim hizmetleri',
        intro: 'Seri imalat hatlarımızda ölçü ve miktar netleşir, termin konuşulur.',
        ctaTitle: 'Toptan sipariş için teklif alın',
        ctaDescription: 'Ölçü ve miktar bilgileriniz incelenir; 24 saat içinde fiyatlandırma iletilir.',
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
    heroTitle: "ÖZEL & SERİ\nDOSYA TELİ",
    heroSubtitle: "İzmir — toptan dosya teli ve metal imalat",
    heroTagline: "0.30MM TENEKE // YÜKSEK ÇÖZÜNÜRLÜK // UV AKTARIM",
    heroPrice: "199 TL",
    heroImage: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop",
    heroImages: [
        "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2574&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1524169358666-79f22c79745d?q=80&w=2670&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=2680&auto=format&fit=crop"
    ],
    heroButton1Text: "Teklif Al",
    heroButton1Url: "/teklif-al",
    heroButton2Text: "KATALOĞA GİT",
    heroButton2Url: "/urunler",
    heroProductLine: "Ölçü netleşir, termin konuşulur, sevkiyat planlanır.",
    heroStats: [
        { value: "24-48s", label: "TESLİMAT" },
        { value: "1.5mm", label: "METAL" },
        { value: "4K UV", label: "BASKI" }
    ],

    // Features
    featuresTitle: "METAL PROTOKOLÜ",
    featuresSubtitle: "SANATIN EN DAYANIKLI HALİ. ENDÜSTRİYEL KALİTE.",
    featuresExploreText: "Tüm Özellikleri Keşfet",
    featuresExploreUrl: "/ozellikler",
    featureItems: [
        {
            title: "ENDÜSTRİYEL DAYANIKLILIK",
            description: "1.5MM ARŞİVSEL SINIF ALÜMİNYUM ALAŞIM. YÜKSEK MEKANİK YÜK ALTINDA SIFIR DEFORMASYON.",
            tag: "DONANIM",
            stats: "AL 1.5MM",
            image: "/mountains.png"
        },
        {
            title: "UV KALİBRASYON",
            description: "CMYK+W HASSAS MÜREKKEP FÜZYONU. TERMAL KÜRLEME SÜRECİ 100+ YIL BÜTÜNLÜĞÜ SAĞLAR.",
            tag: "OPTİK",
            stats: "100 YIL ARŞİVSEL",
            image: "/nebula.png"
        },
        {
            title: "ÇEVRESEL DİRENÇ",
            description: "IP68 EŞDEĞERİ SIZDIRMAZLIK. NEM, SU VE ENDÜSTRİYEL KİMYASALLARA KARŞI DİRENÇLİ.",
            tag: "KORUMA",
            stats: "IP68 DERECELİ",
            image: "/waves.png"
        }
    ],

    // Configurator
    configuratorTitle: "ÜRÜN YAPILANDIRICI",
    configuratorInfoText: "İSTEĞE BAĞLI ÖZEL ÖLÇÜLER MEVCUTTUR",

    // Services
    serviceDetailFooterTitle: "DİĞER HİZMETLER",
    serviceDetailFooterDesc: "İlginizi çekebilecek diğer endüstriyel çözümlerimiz.",
    serviceDetailFooterLinkText: "TÜMÜNÜ GÖR",
    servicesTitle: "DİĞER OPERASYONLAR",
    servicesSubtitle: "GÖRSEL EKRAN BİRİMLERİNİN ÖTESİNDEKİ GENİŞLETİLMİŞ ÜRETİM KABİLİYETLERİ.",
    servicesExploreText: "Tüm Hizmetleri Gör",
    servicesExploreUrl: "/hizmetler",
    serviceItems: [
        {
            title: "TAKVİM TENEKESİ & DOSYA TELİ",
            description: "SERİ TAKVİM TENEKESİ VE DOSYA TELİ İMALATI. İZMİR MERKEZLİ TÜRKİYE GENELİ SEVKİYAT.",
            image: "/images/production/teneke.jpg",
            features: ["HASSAS KESİM", "KOROZYON DİRENÇLİ", "TOPLU ÜRETİM"],
            exploreUrl: "/hizmetler/takvim-tenekesi"
        },
        {
            title: "METAL POSTER & MAGNET",
            description: "4K UV BASKILI METAL POSTERLER VE MIKNATISLI MAGNET ÜRETİMİ. ÖMÜR BOYU DAYANIKLI RENKLER.",
            image: "/images/production/poster.jpg",
            features: ["UV BASKI", "MIKNATISLI SİSTEM", "KİŞİYE ÖZEL"],
            exploreUrl: "/urunler"
        },
        {
            title: "TEF ZİLİ & METAL AKSESUAR",
            description: "PROFESYONEL TEF ZİLİ İMALATI VE ÖZEL METAL AKSESUAR ÇÖZÜMLERİ. AKUSTİK KALİTE.",
            image: "/images/production/tef.jpg",
            features: ["ALTI KÖŞE ZİL", "PİRİNÇ / METAL", "ÖZEL KAPLAMA"],
            exploreUrl: "/hizmetler/tef-zili"
        }
    ],

    // FAQ
    faqTitle: "SİSTEM KILAVUZU",
    faqItems: [
        { question: "MALZEME ÖZELLİKLERİ?", answer: "1.5MM ENDÜSTRİYEL SINIF ALÜMİNYUM PLAKALAR KULLANIYORUZ. RİJİT YAPIDAN ÖDÜN VERMİYORUZ." },
        { question: "BASKI ÖMRÜ?", answer: "İÇ MEKAN İÇİN 100+ YIL ÖMÜRLÜ ARŞİVSEL UV MÜREKKEPLER. SU GEÇİRMEZ. ÇİZİLMEYE DAYANIKLI." },
        { question: "ÖZEL TASARIMLAR?", answer: "EVET. KİŞİSEL ÜRETİM İÇİN WHATSAPP TERMİNALİ ÜZERİNDEN ÖZEL VERİ GÖNDEREBİLİRSİNİZ." },
    ],

    // Footer
    footerCompanyName: "VERAL TORNA & TENEKE // TİCARET",
    footerAddress: "1471 Sokak No:12/A\nAlsancak / İzmir\nTÜRKİYE",
    footerPhone: "0507 165 13 15",
    footerEmail: "veraltornatic@hotmail.com",
    footerInstagram: "@VERALTICARET",
    footerMapLat: "38.4357",
    footerMapLng: "27.1495",
    footerMapZoom: 15,
    footerMapLink: "https://maps.app.goo.gl/QqWJ6pVDPwgcFDDb9",

    // WhatsApp
    whatsappNumber: "905071651315",
    whatsappMessage: "Merhaba, ürünleriniz hakkında bilgi almak istiyorum.",

    // About Page
    aboutTitle: "1983'ten Beri Darağaç'tayız",
    aboutSubtitle: "Baba Yadigârı Atölyemizde, Esnaf Kültürüyle Üretiyoruz.",
    aboutContent: "Hikâyemiz 1983 yılında, İzmir Alsancak’ın o meşhur Darağaç sokaklarında başladı. Aile büyüklerimizden devraldığımız atölyemizde, o günkü esnaf kültürü ve dürüstlük neyse bugün de aynı heyecanla çalışmaya devam ediyoruz.\n\nGeçen 40 yılda çok şey değişti ama bizim işimize olan bakışımız hiç değişmedi. Eskinin o titiz el işçiliğini, bugünün modern imkanlarıyla birleştirerek metal ve teneke üzerine çözümler üretiyoruz. Bizim için asıl mesele, söz verdiğimiz kaliteyi bozmamak ve kapımızdan çıkan her işin arkasında durabilmektir.\n\nİster özel bir tasarım olsun, ister kurumsal bir üretim; atölyemize giren her talebi kendi işimiz gibi görüyor, Alsancak’ın o köklü dükkan ruhunu yaşatıyoruz.",
    aboutImage: "/about-image.png",
    aboutStats: [
        { label: "Yıllık Deneyim", value: "5+" },
        { label: "Mutlu Müşteri", value: "1000+" },
        { label: "Ürün Çeşidi", value: "500+" }
    ],
    aboutExploreText: "Hikayemizi Keşfet",
    aboutExploreUrl: "/hakkimizda",
    milestones: [
        {
            year: "1980",
            title: "Temeller",
            desc: "İzmir Alsancak’ta torna ve metal işleme atölyesinin kuruluşu.",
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
            desc: "UV baskı teknolojisi ve küresel pazarlar için endüstriyel arşiv sisteminin lansmanı.",
            icon: "Award"
        }
    ],

    // Products Page
    productsPageTitle: "ÜRÜN KATALOĞU",
    productsPageSubtitle: "TÜM METAL POSTER KOLEKSİYONUMUZU KEŞFEDİN",
    productsPageIntroLabel: "Sistem: Katalog Çıktısı",
    productsPageBackgroundImage: "", // Default empty to use CSS gradient/fallback
    productsExploreText: "Tüm Ürünleri Gör",
    productsExploreUrl: "/urunler",

    // Blog Page
    blogPageTitle: "BLOG & HABERLER",
    blogPageSubtitle: "EN SON GELİŞMELER VE MAKALELER",

    // Metal Showcase
    metalShowcaseTitle: "Metal Art Atelier",
    metalShowcaseSubtitle: "Endüstriyel kalite. Sanatsal tasarım. Tel, etiket ve mıknatıs çözümlerinde güvenilir partneriniz.",
    metalShowcaseHeroImage: "",
    metalShowcaseTrustBadges: [
        { icon: "Factory", text: "Seri İmalat" },
        { icon: "Clock", text: "24s Teklif" },
        { icon: "PackageCheck", text: "Toptan MOQ" },
    ],
    metalShowcaseItems: [
        {
            title: "DOSYA TELİ",
            desc: "ENDÜSTRİYEL SINIF SAC TEL. YÜKSEK GERİLİM DİRENCİ VE HASSAS BÜKÜM.",
            image: "/images/showcase/dosya-teli.jpg",
            category: "ÜRETİM // 001"
        },
        {
            title: "TEF ZİLİ",
            desc: "PASLANMAZ METAL ALAŞIM. KUSURSUZ AKUSTİK VE FORM KORUMA.",
            image: "/images/showcase/tef-zili.jpg",
            category: "ÜRETİM // 002"
        },
        {
            title: "METAL ETİKET",
            desc: "LAZER KESİM ŞERİTLER. KOROZYON DİRENCİ VE YÜKSEK OKUNABİLİRLİK.",
            image: "/images/showcase/metal-etiket.jpg",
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
        { icon: "PackageCheck", title: "İADE", desc: "14 GÜN KOŞULSUZ İADE POLİTİKASI" },
        { icon: "Phone", title: "TELEFON", desc: "0507 165 13 15" },
        { icon: "Mail", title: "E-POSTA", desc: "support@metalposter.co" },
        { icon: "MessageCircle", title: "WHATSAPP", desc: "ANLIK OPERASYON HATTI", color: "text-[#D4AF37]" }
    ],
    inquiryTitle: "Özel Sipariş Sorgulama",
    inquiryDescription: "Mevcut siparişlerinizle ilgili durum takibi yapabilir veya kurumsal projeleriniz için özel teklif isteyebilirsiniz.",

    serviceStats: [
        { value: "±0.01mm", label: "Hassasiyet Toleransı" },
        { value: "24 Saat", label: "Teklif Dönüş Süresi" },
        { value: "15+ Yıl", label: "Sektör Deneyimi" }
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
            title: "Dosya Teli",
            slug: "dosya-teli",
            description: "Endüstriyel sınıf, yüksek dayanımlı metal dosya telleri ve mekanizmaları.",
            coverImage: "/images/showcase/dosya-teli.webp",
            icon: "FileText",
            seoTitle: "Dosya Teli Üretimi ve Toptan Satış | VERAL",
            seoDescription: "Kırtasiye ve arşiv sistemleri için yüksek kaliteli, dayanıklı metal dosya telleri.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/dosya-teli",
            isFeatured: true,
            order: 1
        },
        {
            id: "cat_1",
            title: "Metal Tablolar",
            slug: "metal-tablolar",
            description: "Yüksek çözünürlüklü UV baskı ile üretilen dekoratif metal tablolar.",
            coverImage: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?q=80&w=1000",
            icon: "Frame",
            seoTitle: "Metal Tablo Modelleri - VERAL",
            seoDescription: "En şık metal tablo modellerini keşfedin.",
            ctaLabel: "Tabloları İncele",
            ctaLink: "/urunler?cat=metal-tablolar",
            isFeatured: true,
            order: 2
        },
        {
            id: "cat_5",
            title: "Takvim Tenekesi",
            slug: "takvim-tenekesi",
            description: "Matbaalar ve ajanslar için seri üretim, özel ölçü ve renklerde takvim tenekeleri.",
            coverImage: "/images/showcase/takvim-tenekesi.webp",
            icon: "Calendar",
            seoTitle: "Takvim Tenekesi İmalatı | VERAL",
            seoDescription: "Toptan takvim tenekesi üretimi. Yüksek kapasiteli seri imalat ve Türkiye geneli sevkiyat.",
            ctaLabel: "Detayları Gör",
            ctaLink: "/hizmetler/takvim-tenekesi",
            isFeatured: true,
            order: 3
        },
        {
            id: "cat_2",
            title: "Teneke Ürünler",
            slug: "teneke-urunler",
            description: "Retro ve endüstriyel tarzda teneke kutu ve levha çözümleri.",
            coverImage: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=1000",
            icon: "Box",
            seoTitle: "Teneke Kutu ve Levha - VERAL",
            seoDescription: "Özel üretim teneke kutu ve levha modelleri.",
            ctaLabel: "Tenekeleri Gör",
            ctaLink: "/urunler?cat=teneke-urunler",
            isFeatured: true,
            order: 4
        },
        {
            id: "cat_3",
            title: "Özel Üretim",
            slug: "ozel-uretim",
            description: "Kurumsal ve kişisel projeleriniz için özel metal çözümleri.",
            coverImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000",
            icon: "Settings",
            seoTitle: "Özel Metal Üretim - VERAL",
            seoDescription: "Projenize özel metal üretim hizmetleri.",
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

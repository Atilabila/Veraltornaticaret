// =====================================================
// B2B SERVICES & DOSYA TELİ VARIANT TAXONOMY
// =====================================================

export interface Service {
    id: string;
    slug: string;
    name: string;
    shortDescription: string;
    fullDescription: string;
    technicalNotes: string[];
    useCases: string[];
    image?: string;
    icon?: string;
}

export interface DosyaTeliSeriesSpec {
    slug: string;
    name: string;
    seoTitle: string;
    seoDescription: string;
    material: string;
    holeStandard: string;
    corrosionSpec: string;
    idealFor: string;
}

export interface DosyaTeliSizeVariant {
    sizeCm: string;
    slug: string;
    seoTitle: string;
    seoDescription: string;
    capacityNote: string;
    typicalUse: string;
}

/**
 * Non-cannibalizing SEO taxonomy for Dosya Teli:
 * - Primary hub `/hizmetler/dosya-teli` owns broad commercial queries
 *   ("Toptan Dosya Teli İmalatı — Plastik & Metal Takım, Akrep Tel").
 * - Series specs (`metal-takim`, `plastik-takim`, `akrep-tel`) differentiate material/mechanism intent.
 * - Exact size variants (`14–24 cm`) target wholesale dimension queries (e.g. "21 cm metal dosya teli toptan")
 *   without cannibalizing the head term "dosya teli metal".
 */
export const DOSYA_TELI_SERIES_SPECS: DosyaTeliSeriesSpec[] = [
    {
        slug: "plastik-takim",
        name: "Plastik Takım Dosya Teli Serisi",
        seoTitle: "Plastik Takım Dosya Teli Teknik Özellikleri — 80 mm A4 Seri | Veral",
        seoDescription:
            "Polimer kaplı ayak ve plastik baskı şeritli toptan dosya teli serisi. 14–24 cm boylar, 80 mm A4 delik uyumu, el ve evrak dostu kenar yapısı.",
        material: "0,30 mm korozyon dirençli sac + polimer kaplama / plastik üst baskı şeridi",
        holeStandard: "80 mm standart A4 / klasör delik aralığı",
        corrosionSpec: "96 saat tuz sisi korozyon dayanımı (arşiv saklamaya uygun)",
        idealFor: "Kurumsal ofis dosyaları, kırtasiye toptancıları, telli sunum ve ihale dosyaları",
    },
    {
        slug: "metal-takim",
        name: "Metal Takım Dosya Teli Serisi",
        seoTitle: "Metal Takım Dosya Teli Teknik Özellikleri — Ağır Arşiv Serisi | Veral",
        seoDescription:
            "Tam metal gövdeli, yüksek eğilme mukavemetli 0,30 mm sac metal takım dosya teli serisi. Adliye, belediye ve kamu arşivleri için toptan seri üretim.",
        material: "0,30 mm yüksek elastikiyetli elektrolitik teneke / nikelajlı metal takım",
        holeStandard: "80 mm standart A4 ve klasör uyumu",
        corrosionSpec: "96 saat tuz sisi korozyon testi uyumlu, uzun ömürlü arşiv saklama",
        idealFor: "Kamu kurumları, adliye ve noter arşivleri, kalın evrak klasörleri",
    },
    {
        slug: "akrep-tel",
        name: "Akrep Tel (Kısa Arşiv Dosya Teli)",
        seoTitle: "Akrep Tel Dosya Mekanizması — Toptan Seri Üretim | Veral (1983)",
        seoDescription:
            "Hızlı evrak bağlama ve kompakt arşiv klasörleri için çapaksız giyotin kesim akrep tel toptan seri üretimi. İzmir Alsancak atölyesinden Türkiye geneline sevkiyat.",
        material: "0,30 mm esnek çelik/teneke şerit, çapaksız kenar işleme",
        holeStandard: "80 mm standart delik uyumu",
        corrosionSpec: "Uzun süreli arşiv saklamaya uygun korozyon dirençli yüzey",
        idealFor: "Matbaalar, dosya imalatçıları, banka ve muhasebe evrak bağlama",
    },
];

export const DOSYA_TELI_SIZE_VARIANTS: DosyaTeliSizeVariant[] = [
    {
        sizeCm: "14 cm",
        slug: "14-cm-dosya-teli",
        seoTitle: "14 cm Dosya Teli Toptan Seri Üretim (Plastik & Metal Takım) | Veral",
        seoDescription:
            "14 cm boyunda plastik takım ve metal takım toptan dosya teli imalatı. İnce evrak ve günlük ofis dosyaları için 80 mm A4 uyumlu seri tedarik.",
        capacityNote: "İnce ve orta kalınlıkta evrak desteleri",
        typicalUse: "Günlük ofis klasörleri, okul ve kırtasiye telli dosyaları",
    },
    {
        sizeCm: "15 cm",
        slug: "15-cm-dosya-teli",
        seoTitle: "15 cm Dosya Teli Toptan Seri Üretim (Plastik & Metal Takım) | Veral",
        seoDescription:
            "15 cm plastik ve metal takım dosya teli toptan imalatı. 80 mm delik standartlı, çapaksız kenarlı seri üretim için İzmir atölyemizden yazılı teklif alın.",
        capacityNote: "Standart ofis ve muhasebe evrak desteleri",
        typicalUse: "Muhasebe dosyaları, kırtasiye zinciri toptan tedariki",
    },
    {
        sizeCm: "17 cm",
        slug: "17-cm-dosya-teli",
        seoTitle: "17 cm Dosya Teli Toptan Seri Üretim (Plastik & Metal Takım) | Veral",
        seoDescription:
            "17 cm orta-yüksek kapasiteli plastik ve metal takım dosya teli toptan üretimi. Matbaa ve klasör üreticilerine koli/palet bazlı seri sevkiyat.",
        capacityNote: "Orta-kalın proje ve ihale dosyaları",
        typicalUse: "İhale dosyaları, kurumsal arşiv ve dosya üreticileri",
    },
    {
        sizeCm: "21 cm",
        slug: "21-cm-metal-dosya-teli-toptan",
        seoTitle: "21 cm Metal & Plastik Dosya Teli Toptan İmalatı | Veral (1983)",
        seoDescription:
            "21 cm metal dosya teli toptan seri üretim: 0,30 mm sac, 80 mm A4 delik standardı, kalın arşiv ve kamu evrakları için yüksek mukavemetli tedarik.",
        capacityNote: "Kalın kamu, adliye ve hastane arşiv klasörleri",
        typicalUse: "Resmi kurum arşivleri, yüksek sayfalı klasör imalatı",
    },
    {
        sizeCm: "24 cm",
        slug: "24-cm-metal-dosya-teli-toptan",
        seoTitle: "24 cm Ekstra Uzun Metal Dosya Teli Toptan İmalatı | Veral (1983)",
        seoDescription:
            "24 cm ekstra uzun metal ve plastik takım dosya teli toptan üretimi. Maksimum evrak kapasiteli ağır arşiv klasörleri için İzmir Alsancak direkt üretici.",
        capacityNote: "Maksimum kalınlıkta ağır arşiv ve ciltleme klasörleri",
        typicalUse: "Büyük hacimli devlet/belediye arşivleri ve özel klasör projeleri",
    },
];

export const SERVICES: Service[] = [
    {
        id: "dosya-teli",
        slug: "dosya-teli",
        name: "Toptan Dosya Teli İmalatı",
        shortDescription:
            "Plastik takım, metal takım ve akrep tel serilerinde 14–24 cm standart ve özel ölçü toptan dosya teli üretimi.",
        fullDescription:
            "1983'ten beri İzmir Alsancak atölyemizde kırtasiye toptancıları, klasör imalatçıları ve kurumsal arşivler için 0,30 mm sac dayanımlı, 80 mm A4 standart uyumlu toptan seri ve özel üretim dosya teli imalatı yapıyoruz.",
        technicalNotes: [
            "Seriler: Plastik Takım, Metal Takım, Akrep Tel",
            "Ölçüler: 14 cm, 15 cm, 17 cm, 21 cm, 24 cm",
            "Delik Standardı: 80 mm A4 / klasör uyumu",
            "Dayanım: 0,30 mm sac · 96 saat tuz sisi korozyon direnci",
        ],
        useCases: [
            "Kırtasiye toptancıları ve dağıtıcıları",
            "Dosya ve klasör imalatçıları",
            "Kamu, adliye ve kurumsal arşiv merkezleri",
            "Matbaa ve ihale dosyası projeleri",
        ],
        image: "/images/services/dosya-teli-plastik-takim.webp",
        icon: "FileText",
    },
    {
        id: "metal-poster",
        slug: "metal-poster",
        name: "Toptan ve Özel Üretim UV Metal Poster",
        shortDescription:
            "1200×1200 DPI UV baskılı, 1,5 mm metal levha, çizilmez mat vernikli ve N35 neodyum mıknatıslı metal poster imalatı.",
        fullDescription:
            "Bayiler, reklam ajansları, kafe/otel/ofis projeleri ve sanatçı koleksiyonları için 1,5 mm metal levha üzerine 1200×1200 DPI UV baskı ve 3M VHB + N35 neodyum deliksiz montaj sistemli toptan seri ve özel üretim metal poster üretiyoruz.",
        technicalNotes: [
            "Baskı: 1200×1200 DPI 4K piezoelektrik UV baskı",
            "Malzeme: 1,5 mm endüstriyel metal levha",
            "Koruma: Çizilmez çift kat mat vernik + UV kürleme",
            "Montaj: N35 neodyum mıknatıs + 3M VHB deliksiz sistem",
        ],
        useCases: [
            "Bayiler ve dekorasyon mağazaları (seri koleksiyon)",
            "Kurumsal promosyon ve reklam ajansları",
            "Kafe, otel, restoran ve ofis dekorasyonu",
            "Sınırlı edisyon sanatçı ve koleksiyon baskıları",
        ],
        image: "/images/services/metal-tabelalar.webp",
        icon: "Sparkles",
    },
    {
        id: "takvim-tenekesi",
        slug: "takvim-tenekesi",
        name: "Takvim Tenekesi İmalatı",
        shortDescription:
            "Duvar ve gemici takvimleri için 31, 33 ve 48 cm askılı/askısız DIN EN 10202 normlu seri takvim tenekesi üretimi.",
        fullDescription:
            "Matbaalar, yayınevleri ve reklam ajansları için 0,22–0,30 mm elektrolitik tenekeden günlük 50.000+ adet kapasiteyle askılı ve askısız takvim tenekesi seri üretimi yapıyoruz.",
        technicalNotes: [
            "Standart: DIN EN 10202 elektrolitik teneke (ETP)",
            "Kalınlık: 0,22 mm – 0,30 mm",
            "Boylar: 31 cm, 33 cm, 48 cm ve özel ölçü",
            "Kapasite: Günlük 50.000+ adet seri üretim",
        ],
        useCases: [
            "Matbaalar ve takvim yayınevleri",
            "Gemici ve duvar takvimi üreticileri",
            "Kurumsal promosyon ajansları",
            "Türkiye geneline koli ve palet sevkiyat",
        ],
        image: "/images/services/takvim-tenekeleri-detay.webp",
        icon: "Calendar",
    },
    {
        id: "torna",
        slug: "torna",
        name: "Torna & Yedek Parça İmalatı",
        shortDescription:
            "1983'ten beri İzmir Alsancak atölyesinde hassas yedek parça, kalıp, Heli-Coil ve hidrolik pres işleme.",
        fullDescription:
            "Numune veya teknik resme göre yedek parça imalatı, tamir, kalıp, makine bakımı, Heli-Coil/baga ve hidrolik pres ile rulman/burç çakma hizmetlerini tek çatı altında yürütüyoruz.",
        technicalNotes: [
            "Kapsam: Yedek parça, tamir, kalıp, bakım, Heli-Coil",
            "Malzeme: Çelik, paslanmaz, alüminyum, pirinç, bronz",
            "Üretim Modeli: Tek parça numune ve seri fason imalat",
            "Atölye: 1471 Sokak No:12/A, Alsancak / İzmir",
        ],
        useCases: [
            "Endüstriyel makine yedek parçaları",
            "Kalıp ve aparat imalatı",
            "Makine bakım ve revizyon",
            "Özel fason torna işleri",
        ],
        image: "/images/services/giyotin-kesim.webp",
        icon: "Settings",
    },
];

export function getServiceBySlug(slug: string): Service | undefined {
    return SERVICES.find((s) => s.slug === slug);
}

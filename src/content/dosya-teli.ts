/**
 * Dosya teli: hub (/hizmetler/dosya-teli), varyant sayfası
 * (/hizmetler/dosya-teli/plastik-takim) ve boy sayfası
 * (/hizmetler/dosya-teli/plastik-takim/14-cm).
 * Yeni varyant, DOSYA_TELI_VARIANTS dizisine aynı biçimde eklenir.
 */

export type DosyaTeliFaq = { question: string; answer: string };

export type DosyaTeliSpec = { label: string; value: string };

export type DosyaTeliSizePage = {
    cm: number;
    /** Varyant altındaki boy slug'ı, ör. 14-cm */
    slug: string;
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    h1: string;
    /** Mutlak document title */
    title: string;
    description: string;
    /** H1 altındaki olgusal özet */
    summary: string;
    cardText: string;
    body: string[];
    fits: string[];
    specs: DosyaTeliSpec[];
    faqs: DosyaTeliFaq[];
};

export type DosyaTeliVariant = {
    id: string;
    name: string;
    h1: string;
    title: string;
    description: string;
    /** Varyant sayfasında H1 altı */
    summary: string;
    /** Hub kartındaki kısa satır */
    cardText: string;
    body: string[];
    faqs: DosyaTeliFaq[];
    stripMaterial: string;
    /** Özellik tablosundaki şerit tarifi */
    stripDetail: string;
    prongMaterial: string;
    prongCount: number;
    sizes: DosyaTeliSizePage[];
};

export const DOSYA_TELI_HUB = {
    path: "/hizmetler/dosya-teli",
    summary:
        "Dosya teli, klasör ve dosyada delinmiş evrakı bir arada tutan bağlantı parçasıdır. İki takım vardır. Plastik takımda evrakın üzerindeki şerit beyaz plastiktir. Metal takımda bu şerit fırçalanmış metaldir. İkisinde de iki paslanmaz çelik bacak vardır. Şerit boyları 14, 15, 17, 21 ve 24 cm'dir; her takımın ve her boyun ayrı sayfası vardır. Üretici Veral Torna & Teneke Ticaret, İzmir Alsancak'tır. Fiyat, adet ve bacak boyu yazılı teklifte netleşir.",
};

const WORKSHOP =
    "Üretim İzmir Alsancak atölyesindedir: 1471 Sokak No:12/A, Alsancak/Konak 35220. Telefon 0507 165 13 15. Atölye 1986'dan beri aynı adrestedir.";

function specs(cm: number, usage: string, variant = "Plastik takım", strip = "Beyaz plastik"): DosyaTeliSpec[] {
    return [
        { label: "Ürün", value: "Dosya teli" },
        { label: "Varyant", value: variant },
        { label: "Şerit uzunluğu", value: `${cm} cm` },
        { label: "Şerit", value: strip },
        { label: "Bacak", value: "İki adet paslanmaz çelik" },
        { label: "Bacak boyu", value: "Bu sayfada yok; teklifte sorulur" },
        { label: "Bu boyun yeri", value: usage },
        { label: "Sipariş", value: "Toptan, yazılı teklif" },
        { label: "Üretici", value: "Veral Torna & Teneke Ticaret, Alsancak / İzmir" },
    ];
}

function sizeImage(
    cm: number,
    width: number,
    height: number,
    kind: "plastik-takim" | "metal-takim" = "plastik-takim",
) {
    const label = kind === "plastik-takim" ? "plastik takım" : "metal takım";
    const strip = kind === "plastik-takim" ? "beyaz plastik şerit" : "fırçalanmış metal şerit";
    return {
        image: `/images/urunler/dosya-teli-${cm}-cm-${kind}.webp`,
        imageAlt: `${cm} cm dosya teli ${label}: koyu zemin üzerinde ${strip} ve iki paslanmaz çelik bacak, altın ${cm} cm rozeti`,
        imageWidth: width,
        imageHeight: height,
    };
}

const plastikSizes: DosyaTeliSizePage[] = [
    {
        cm: 14,
        slug: "14-cm",
        ...sizeImage(14, 1200, 1200),
        h1: "14 cm Dosya Teli Plastik Takım",
        title: "14 cm Dosya Teli Plastik Takım | Veral İzmir",
        description:
            "14 cm plastik takım dosya teli: beyaz plastik şerit ve iki paslanmaz çelik bacak. Dar dosya ve ince evrak. İzmir Alsancak toptan teklif. Tel: 0507 165 13 15.",
        summary:
            "14 cm dosya teli plastik takım, beyaz plastik şerit ile iki paslanmaz çelik bacaktan oluşan bir dosya bağlantısıdır. Şerit uzunluğu 14 cm'dir; bu, yayımlanan plastik takım boylarının en kısasıdır. Dar klasör ve ince evrak destesi için sorulur. Üreten atölye İzmir Alsancak'taki Veral Torna & Teneke Ticaret'tir.",
        cardText: "Serinin en kısa plastik şeridi. Dar dosya ve ince evrak destesi için.",
        body: [
            "Plastik takımda evrakın üzerine oturan parça beyaz plastik şerittir. İki paslanmaz çelik bacak, şeridin uçlarındaki deliklerden geçer. Dosyaya takılırken bacaklar evrak deliklerinden geçirilir ve şeridin üzerinde kapanır. 14 cm, bu şeridin boyudur. Bacakların kaç yaprak aldığı fotoğraftaki rozetten okunmaz; rozet yalnızca şerit boyunu yazar.",
            "A4 kâğıdın kısa kenarı 21 cm, uzun kenarı 29,7 cm'dir. 14 cm şerit ikisinin de altındadır ve A4 yaprağı kenardan kenara örtmez. Delik aralığı kısa olan dosyada, küçük formlu arşiv dosyasında ve az sayfalı ince destede bu boy seçilir. Mekanizma A4 kısa kenarı boyunca gidecekse 21 cm sayfasına bakılır.",
            "Bir üst boy 15 cm'dir; aradaki fark 1 cm'dir. Delikler 14 cm şeride oturmuyorsa 15 cm sayfası doğru adrestir. 17, 21 ve 24 cm daha geniş klasörler içindir. Aynı 14 cm boyun metal takımında şerit fırçalanmış metaldir; bacaklar yine paslanmaz çeliktir. Akrep tel bu iki takımın dışında ayrı bir addır.",
            `${WORKSHOP} Toptan teklifte 14 cm ayrı satırdır. Adet ve bacak boyu aynı yazışmada sorulur. Fiyat, stok rakamı ve belge bu sayfada yoktur.`,
        ],
        fits: [
            "Dar klasör ve kısa delik aralığı",
            "İnce, az sayfalı evrak destesi",
            "Küçük formlu arşiv dosyası",
            "15 cm şeridin uzun kaldığı iş",
        ],
        specs: specs(14, "Dar dosya, ince evrak"),
        faqs: [
            {
                question: "14 cm neyin ölçüsüdür?",
                answer: "Plastik şeridin uzunluğudur. Bacak boyu bu sayfada yazılmaz; teklifte sorulur.",
            },
            {
                question: "14 cm dosya teli A4 kısa kenarını kaplar mı?",
                answer: "Hayır. A4 kısa kenarı 21 cm'dir. 14 cm şerit daha dar dosyalar içindir. Kısa kenar boyunca mekanizma için 21 cm sayfasına bakın.",
            },
            {
                question: "Plastik takımda metal var mı?",
                answer: "Evet. Şerit beyaz plastiktir. İki bacak paslanmaz çeliktir.",
            },
            {
                question: "14 cm ile 15 cm arasındaki fark nedir?",
                answer: "İkisi de plastik takımdır. 15 cm şerit 1 cm daha uzundur. Delik aralığı 14 cm'ye sığmıyorsa 15 cm bakılır.",
            },
        ],
    },
    {
        cm: 15,
        slug: "15-cm",
        ...sizeImage(15, 1200, 1200),
        h1: "15 cm Dosya Teli Plastik Takım",
        title: "15 cm Dosya Teli Plastik Takım | Veral İzmir",
        description:
            "15 cm plastik takım dosya teli, 14 ile 17 cm arasındaki boydur. Beyaz plastik şerit, iki paslanmaz çelik bacak. İzmir Alsancak toptan. Tel: 0507 165 13 15.",
        summary:
            "15 cm dosya teli plastik takım, 14 cm ile 17 cm arasında duran plastik şerit boyudur. Parça beyaz plastik şerit ve iki paslanmaz çelik bacaktan oluşur. 14 cm kısa, 17 cm uzun kaldığında bu ara boy sorulur. Üreten atölye Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "14 ile 17 cm arasında ara boy. Günlük ofis dosyası için.",
        body: [
            "15 cm şerit, 14 cm şeritten 1 cm uzun, 17 cm şeritten 2 cm kısadır. Dosya telinde boy, klasördeki delik aralığına ve şeridin evrak üzerinde ne kadar yol kat edeceğine göre seçilir. 15 cm, dar dosyaya yetmeyen ama 17 cm şeridi taşımayan klasör için ara ölçüdür.",
            "A4 kısa kenarı 21 cm, uzun kenarı 29,7 cm'dir. 15 cm ikisinin de altında kalır; A4 yaprağı kenardan kenara örten bir çıta değildir. Orta incelikte ofis dosyası ve 14 cm'nin deliklere oturmadığı iş bu sayfanın konusudur. Kaç yaprak tutulacağı bacak boyuna bağlıdır. Bacak boyu burada yayımlanmaz.",
            "Aynı plastik takım ailesindeki diğer boylar 14, 17, 21 ve 24 cm'dir. Hepsinde şerit beyaz plastik, bacaklar iki paslanmaz çeliktir. Değişen, şerit uzunluğudur. 15 cm metal takımda şerit fırçalanmış metaldir; bu sayfadaki şerit beyaz plastiktir. İki sayfa aynı santimi, farklı şerit malzemesini anlatır. Akrep tel ayrı bir addır.",
            `${WORKSHOP} Teklifte bu boy, adet ve gerekiyorsa bacak boyu yazılır. Fiyat, stok adedi ve sertifika bu sayfaya konmaz.`,
        ],
        fits: [
            "14 cm'nin kısa kaldığı ofis dosyası",
            "17 cm şeridin uzun geldiği klasör",
            "Orta incelikte evrak destesi",
            "Delik aralığı 15 cm şeride uyan dosya",
        ],
        specs: specs(15, "14 ile 17 cm arası ofis dosyası"),
        faqs: [
            {
                question: "15 cm ile 14 cm arasındaki fark nedir?",
                answer: "İkisi de plastik takımdır. Şerit 15 cm'de 1 cm daha uzundur. Delik aralığı 14 cm'ye sığmıyorsa 15 cm bakılır.",
            },
            {
                question: "15 cm mi, 17 cm mi?",
                answer: "17 cm şerit 2 cm daha uzundur. Klasör 15 cm şeridi kısa buluyorsa 17 cm sayfasına geçilir.",
            },
            {
                question: "Bu boy kaç yaprak alır?",
                answer: "Yaprak sayısı bacak boyuna bağlıdır. Bacak boyu bu sayfada ölçülmez; teklifte netleşir.",
            },
            {
                question: "15 cm dosya telini kim üretiyor?",
                answer: "Veral Torna & Teneke Ticaret. Atölye 1471 Sokak No:12/A, Alsancak/Konak, İzmir adresindedir.",
            },
        ],
    },
    {
        cm: 17,
        slug: "17-cm",
        ...sizeImage(17, 1200, 1200),
        h1: "17 cm Dosya Teli Plastik Takım",
        title: "17 cm Dosya Teli Plastik Takım | Veral İzmir",
        description:
            "17 cm plastik takım dosya teli, 15 cm'den uzun ve 21 cm'den kısadır. Beyaz plastik şerit, paslanmaz çelik bacak. Alsancak toptan teklif. Tel: 0507 165 13 15.",
        summary:
            "17 cm dosya teli plastik takım, şerit boyu 17 cm olan dosya bağlantısıdır. Şerit beyaz plastiktir; iki bacak paslanmaz çeliktir. 15 cm şeridin örtmediği daha geniş delik aralığında ve kalınlaşmaya başlayan dosyada kullanılır. A4 kısa kenarı olan 21 cm'den 4 cm kısadır. Üretici Veral Torna & Teneke Ticaret'tir.",
        cardText: "15 cm'den uzun, 21 cm'den kısa. Kalınlaşmaya başlayan dosya.",
        body: [
            "17 cm, yayımlanan plastik takım sırasında ortadan bir uzunluktur: 14 ve 15 cm'den uzun, 21 ve 24 cm'den kısadır. Şerit uzadıkça evrakın üzerinde kapladığı yol artar. Bu, destenin kaç yaprak olduğunu söylemez. Yaprak payı metal bacağın boyuna bağlıdır ve o ölçü rozette yazmaz.",
            "A4 kısa kenarı 21 cm'dir. 17 cm şerit bu kenarın tamamını kaplamaz; arada 4 cm vardır. A4 dosyada mekanizma kısa kenar boyunca tam boy isteniyorsa 21 cm sayfası vardır. 17 cm, kısa kenarın bir kısmını örten ve 15 cm'ye göre 2 cm daha uzun bir baskı yüzeyi isteyen klasör ile arşiv dosyası içindir.",
            "Kalınlaşmaya başlayan ofis dosyası ve delik aralığı 15 cm şeridi aşan iş bu boyun tipik yeridir. Daha geniş klasör için 21 cm, en uzun şerit için 24 cm sayfalarına bakılır. 14 cm serinin en kısa şerididir ve dar dosyada kalır. 17 cm metal takım aynı şerit boyunu fırçalanmış metal şeritle verir; seçim, klasörde duran takımın şerit malzemesine göre yapılır.",
            `${WORKSHOP} Yazılı teklifte 17 cm başka bir boyla aynı satıra yazılmaz. Her santim kendi satırındadır.`,
        ],
        fits: [
            "15 cm şeridin yetmediği klasör",
            "Kalınlaşmaya başlayan ofis ve arşiv dosyası",
            "A4 kısa kenarını tam örtmeyen orta-uzun mekanizma",
            "21 cm şeridin uzun kaldığı dosya",
        ],
        specs: specs(17, "15 ile 21 cm arası, kalınlaşan dosya"),
        faqs: [
            {
                question: "17 cm, A4 kısa kenarı ile aynı mı?",
                answer: "Hayır. A4 kısa kenarı 21 cm'dir. 17 cm ondan 4 cm kısadır.",
            },
            {
                question: "17 cm plastik takımın malzemesi nedir?",
                answer: "Beyaz plastik şerit ve iki paslanmaz çelik bacak. Şerit boyu 17 cm'dir.",
            },
            {
                question: "21 cm'ye ne zaman geçilir?",
                answer: "Mekanizma A4 kısa kenarı boyunca, 21 cm şeritle isteniyorsa 21 cm sayfasına bakılır.",
            },
            {
                question: "17 cm dosya telinin fiyatı bu sayfada mı?",
                answer: "Hayır. 17 cm boy, adet ve bacak boyu yazılı teklifte sorulur. Fiyat burada yazılmaz.",
            },
        ],
    },
    {
        cm: 21,
        slug: "21-cm",
        ...sizeImage(21, 1200, 1200),
        h1: "21 cm Dosya Teli Plastik Takım",
        title: "21 cm Dosya Teli Plastik Takım | Veral İzmir",
        description:
            "21 cm plastik takım dosya teli, A4 kısa kenarı ile aynı uzunlukta şerittir. Beyaz plastik, iki paslanmaz çelik bacak. İzmir Alsancak. Tel: 0507 165 13 15.",
        summary:
            "21 cm dosya teli plastik takım, şerit uzunluğu A4 kâğıdın kısa kenarı ile aynı olan plastik takımdır. A4 210 mm × 297 mm'dir; kısa kenar 21 cm'dir. Şerit beyaz plastik, bacaklar iki adet paslanmaz çeliktir. Evrakın kısa kenarı boyunca uzanan dosya mekanizmasında bu boy aranır. Üretici İzmir Alsancak'ta Veral Torna & Teneke Ticaret'tir.",
        cardText: "A4 kısa kenarı ile aynı uzunluk. Kısa kenar boyunca mekanizma.",
        body: [
            "21 cm, bu seride A4 kısa kenarıyla aynı uzunluktaki plastik şerittir. 14, 15 ve 17 cm şeritler bu kenarın altında kalır. Dosya mekanizması A4 yaprağın kısa kenarı boyunca gidecekse şerit boyu olarak 21 cm konuşulur. Uzun kenar 29,7 cm'dir; 21 cm şerit uzun kenarı baştan sona örtmez.",
            "24 cm şerit bundan 3 cm daha uzundur. Klasör, 21 cm şeridin delik aralığına yetmediği kadar genişse 24 cm sayfasına geçilir. 17 cm ise 4 cm daha kısadır ve kısa kenarın tamamını hedeflemez. Kağıt ölçüsü yalnızca karşılaştırma için yazılır; asıl seçim klasördeki deliklere göredir. Aynı 21 cm boy metal şerit istiyorsa metal takım sayfasına geçilir. Kalınlık bu sayfada yazılmaz.",
            "Beyaz plastik şerit evrakın üzerinde durur. İki paslanmaz çelik bacak şeridin uçlarındaki deliklerden geçer. Kaç yaprak tutulacağı bacak boyuna bağlıdır. Rozet yalnızca 21 cm yazar. Bacak boyu ve koli adedi teklifte sorulur.",
            `${WORKSHOP} Karışık boy siparişinde 21 cm kendi satırında durur. Fiyat, puan ve sertifika bu sayfada yoktur.`,
        ],
        fits: [
            "A4 kısa kenarı (21 cm) boyunca giden dosya mekanizması",
            "17 cm şeridin örtmediği geniş klasör",
            "24 cm'nin uzun kaldığı, tam 21 cm isteyen dosya",
            "Kısa kenar hizasında arşiv dosyası",
        ],
        specs: specs(21, "A4 kısa kenarı boyunca mekanizma"),
        faqs: [
            {
                question: "21 cm neden A4 ile anılır?",
                answer: "A4 kısa kenarı 210 mm, yani 21 cm'dir. Şerit boyu bu kenarla aynıdır. Uzun kenar 29,7 cm'dir; onu örtmez.",
            },
            {
                question: "21 cm ile 24 cm farkı nedir?",
                answer: "İkisi de plastik takımdır. 24 cm şerit 3 cm daha uzundur. Delik aralığı 21 cm'yi aşıyorsa 24 cm sayfasına bakılır.",
            },
            {
                question: "Paslanmaz olan parça hangisi?",
                answer: "İki metal bacak paslanmaz çeliktir. Üzerindeki şerit plastiktir.",
            },
            {
                question: "21 cm dosya telinde yaprak kapasitesi yazar mı?",
                answer: "Hayır. Yaprak payı bacak boyuna bağlıdır ve burada yayımlanmaz. Belge ve fiyat da yoktur.",
            },
        ],
    },
    {
        cm: 24,
        slug: "24-cm",
        ...sizeImage(24, 1024, 1024),
        h1: "24 cm Dosya Teli Plastik Takım",
        title: "24 cm Dosya Teli Plastik Takım | Veral İzmir",
        description:
            "24 cm plastik takım dosya teli, serinin en uzun şerididir. 21 cm'den 3 cm uzundur. Beyaz plastik, paslanmaz çelik bacak. Alsancak. Tel: 0507 165 13 15.",
        summary:
            "24 cm dosya teli plastik takım, yayımlanan plastik takım boylarının en uzunudur. Şerit 24 cm beyaz plastiktir; iki bacak paslanmaz çeliktir. 21 cm şeridin yetmediği geniş klasör ve arşiv dosyasında sorulur. A4 uzun kenarı 29,7 cm olduğu için bu şerit uzun kenarı da baştan sona örtmez. Üretici Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "Serinin en uzun plastik şeridi. 21 cm'nin yetmediği geniş klasör.",
        body: [
            "24 cm, 21 cm şeritten 3 cm, 17 cm şeritten 7 cm uzundur. Yayımlanan plastik şeritlerde 14 cm en kısa, 24 cm en uzun boydur. Geniş klasörde delikler birbirinden uzaksa kısa şerit deliklere oturmaz. Bu boy o açıklık için tutulur. Aralık daha kısaysa 24 cm şerit klasöre uzun gelir; o zaman 21 cm veya 17 cm sayfasına inilir.",
            "A4 uzun kenarı 29,7 cm, kısa kenarı 21 cm'dir. 24 cm ikisinin arasında kalır: kısa kenardan 3 cm uzun, uzun kenardan 5,7 cm kısadır. Geniş arşiv dosyası ve 21 cm şeridin örtmediği klasör bu boyun yeridir. Yaprak kapasitesi şerit boyundan okunmaz. Kalın desteyi tutan parça metal bacaktır; boyu teklifte sorulur.",
            "Malzeme diğer plastik takım boylarıyla aynı ailedendir: beyaz plastik şerit, iki paslanmaz çelik bacak. Ayrım yalnızca şerit uzunluğundadır. 24 cm metal takımın şeridi fırçalanmış metaldir ve kendi sayfasındadır. Bu sayfa beyaz plastik şeridi anlatır. Akrep tel ikisinin de yerine geçmez.",
            `${WORKSHOP} Toptan teklifte 24 cm ayrı satırdır. Fiyat, stok rakamı, puan ve sertifika bu sayfada yoktur.`,
        ],
        fits: [
            "21 cm şeridin yetmediği geniş klasör",
            "Uzun delik aralığı olan arşiv dosyası",
            "Serideki en uzun plastik şerit ihtiyacı",
            "A4 kısa kenarından daha geniş mekanizma",
        ],
        specs: specs(24, "Serinin en uzun şeridi, geniş klasör"),
        faqs: [
            {
                question: "24 cm serinin en uzunu mu?",
                answer: "Yayımlanan plastik takım boyları içinde evet: 14, 15, 17, 21 ve 24 cm. 24 cm bunların en uzunudur.",
            },
            {
                question: "24 cm şerit A4 uzun kenarını kaplar mı?",
                answer: "Hayır. A4 uzun kenarı 29,7 cm'dir. 24 cm şerit ondan 5,7 cm kısadır. Kısa kenardan ise 3 cm uzundur.",
            },
            {
                question: "21 cm yetmezse 24 cm mi bakılır?",
                answer: "Delik aralığı 21 cm şeridi aşıyorsa 24 cm bakılır. Aralık daha kısaysa 21 cm sayfası durur.",
            },
            {
                question: "24 cm dosya telinde bacak boyu kaç cm?",
                answer: "Bu sayfada yazılmaz. Şerit 24 cm'dir. Bacak boyu ve adet yazılı teklifte netleşir.",
            },
        ],
    },
];

const metalSpecs = (cm: number, usage: string) =>
    specs(cm, usage, "Metal takım", "Fırçalanmış metal");

const metalSizes: DosyaTeliSizePage[] = [
    {
        cm: 14,
        slug: "14-cm",
        ...sizeImage(14, 1200, 1200, "metal-takim"),
        h1: "14 cm Dosya Teli Metal Takım",
        title: "14 cm Dosya Teli Metal Takım | Veral İzmir",
        description:
            "14 cm metal takım dosya teli: fırçalanmış metal şerit ve iki paslanmaz çelik bacak. En kısa metal şerit. İzmir Alsancak toptan teklif. Tel: 0507 165 13 15.",
        summary:
            "14 cm dosya teli metal takım, evrakın üzerine oturan şeridi fırçalanmış metal olan dosya bağlantısıdır. Şerit 14 cm'dir; bu, metal takım boylarının en kısasıdır. İki bacak paslanmaz çeliktir. Aynı santimin plastik takımında şerit beyaz plastiktir. Üretici Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "En kısa metal şerit. Dar dosyada fırçalanmış metal çıta.",
        body: [
            "Metal takımda klasörün görünen parçası fırçalanmış metal şerittir. İki paslanmaz çelik bacak, şeridin uç deliklerinden geçer. 14 cm bu metal şeridin boyudur. Rozet bacak boyunu yazmaz. Kaç yaprak tutulacağı burada ölçülmez.",
            "Plastik takımın 14 cm sayfası aynı uzunluğu beyaz plastik şeritle anlatır. İki sayfa aynı santimi paylaşır; ayrım, evrakın üzerindeki şeridin plastik ya da metal olmasıdır. Klasörde hangi şeridin durduğu, alıcının elindeki dosyaya bakılarak seçilir. Milimetre kalınlık ve sağlamlık puanı yayımlanmaz.",
            "14 cm metal şerit, A4 kısa kenarı olan 21 cm'den kısadır ve yaprağı kenardan kenara örtmez. Dar klasör, kısa delik aralığı ve ince evrak destesi bu boyun yeridir. Metal takımda bir üst şerit 15 cm'dir; fark 1 cm'dir. 17, 21 ve 24 cm daha geniş klasörlere gider.",
            `${WORKSHOP} Toptan teklifte satır "14 cm metal takım" diye ayrılır. Aynı siparişteki plastik takım başka satırdır. Fiyat ve stok rakamı bu sayfada yoktur.`,
        ],
        fits: [
            "Dar klasörde metal şerit",
            "14 cm plastik şeridin malzemesi uymadığında",
            "Kısa delik aralığı",
            "15 cm metal şeridin uzun kaldığı dosya",
        ],
        specs: metalSpecs(14, "En kısa metal şerit, dar dosya"),
        faqs: [
            {
                question: "14 cm metal takımda metal olan parça hangisi?",
                answer: "Evrakın üzerindeki şerit fırçalanmış metaldir. İki bacak paslanmaz çeliktir. Şerit boyu 14 cm'dir.",
            },
            {
                question: "14 cm plastik takımla farkı nedir?",
                answer: "Santim aynıdır. Plastik takımda şerit beyaz plastiktir. Metal takımda şerit fırçalanmış metaldir. Bacaklar ikisinde de paslanmaz çeliktir.",
            },
            {
                question: "14 cm metal şerit A4'ü kaplar mı?",
                answer: "Hayır. A4 kısa kenarı 21 cm'dir. 14 cm metal şerit daha dar dosyalar içindir.",
            },
            {
                question: "Bacak boyu ve fiyat yazıyor mu?",
                answer: "Hayır. Şerit 14 cm'dir. Bacak boyu, adet ve fiyat yazılı teklifte sorulur.",
            },
        ],
    },
    {
        cm: 15,
        slug: "15-cm",
        ...sizeImage(15, 1200, 1200, "metal-takim"),
        h1: "15 cm Dosya Teli Metal Takım",
        title: "15 cm Dosya Teli Metal Takım | Veral İzmir",
        description:
            "15 cm metal takım dosya teli, 14 ile 17 cm arasındaki metal şerittir. Fırçalanmış metal, iki paslanmaz çelik bacak. Alsancak toptan. Tel: 0507 165 13 15.",
        summary:
            "15 cm dosya teli metal takım, 14 cm ile 17 cm arasında duran fırçalanmış metal şerittir. İki bacak paslanmaz çeliktir. 14 cm metal şerit kısa, 17 cm metal şerit uzun kaldığında bu ara boy sorulur. Aynı santimin plastik karşılığında şerit beyaz plastiktir. Üreten atölye Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "14 ile 17 cm arasında metal şerit. Ara boy ofis dosyası.",
        body: [
            "15 cm, metal takım sırasında 14 cm şeritten 1 cm uzun, 17 cm şeritten 2 cm kısa olan ara ölçüdür. Şerit fırçalanmış metaldir. Dosyada görünen parça bu metal çıtadır; plastik bir kapak yoktur. Bacaklar paslanmaz çeliktir ve şeridin iki ucundan çıkar.",
            "15 cm plastik takım da ara boydur, fakat orada çıta beyaz plastiktir. Malzeme kararı santim kararından ayrıdır. Önce delik aralığı 15 cm'ye uyuyor mu diye bakılır, sonra şeridin plastik mi metal mi olacağı seçilir. Yaprak adedi bacak boyuna bağlıdır ve bu fotoğrafta yazmaz.",
            "A4 kısa kenarı 21 cm, uzun kenarı 29,7 cm'dir. 15 cm metal şerit ikisinin de altında kalır. Orta incelikte ofis dosyası ve 14 cm metal şeridin deliklere yetmediği klasör bu sayfanın konusudur. Daha geniş delik için 17 cm metal takıma geçilir.",
            `${WORKSHOP} Teklif satırı boyu ve takımı birlikte söyler: 15 cm metal takım. Fiyat, stok adedi ve sertifika konmaz.`,
        ],
        fits: [
            "14 cm metal şeridin kısa kaldığı ofis dosyası",
            "17 cm metal şeridin uzun geldiği klasör",
            "Plastik şerit yerine metal çıta istenen 15 cm aralık",
            "Orta incelikte evrak destesi",
        ],
        specs: metalSpecs(15, "14 ile 17 cm arası metal şerit"),
        faqs: [
            {
                question: "15 cm metal ile 14 cm metal arasındaki fark nedir?",
                answer: "İkisi de metal takımdır. Şerit 15 cm'de 1 cm daha uzundur. İkisi de fırçalanmış metal şerit ve paslanmaz çelik bacak kullanır.",
            },
            {
                question: "15 cm plastik takım dururken bu sayfa neden var?",
                answer: "Plastik takımda şerit beyaz plastiktir. Bu sayfadaki şerit fırçalanmış metaldir. Santim aynı, malzeme ayrıdır.",
            },
            {
                question: "15 cm metal takım kaç yaprak alır?",
                answer: "Yaprak payı bacak boyuna bağlıdır. Bacak boyu bu sayfada yoktur; teklifte sorulur.",
            },
            {
                question: "15 cm metal takımı kim üretir?",
                answer: "Veral Torna & Teneke Ticaret, 1471 Sokak No:12/A, Alsancak/Konak, İzmir.",
            },
        ],
    },
    {
        cm: 17,
        slug: "17-cm",
        ...sizeImage(17, 1200, 1200, "metal-takim"),
        h1: "17 cm Dosya Teli Metal Takım",
        title: "17 cm Dosya Teli Metal Takım | Veral İzmir",
        description:
            "17 cm metal takım dosya teli, 15 cm'den uzun ve 21 cm'den kısa metal şerittir. Fırçalanmış metal, paslanmaz bacak. Alsancak. Tel: 0507 165 13 15.",
        summary:
            "17 cm dosya teli metal takım, şerit boyu 17 cm olan fırçalanmış metal bağlantıdır. İki bacak paslanmaz çeliktir. 15 cm metal şeridin örtmediği delik aralığında ve kalınlaşmaya başlayan dosyada kullanılır. A4 kısa kenarından 4 cm kısadır. Üretici Veral Torna & Teneke Ticaret'tir.",
        cardText: "15 cm'den uzun, 21 cm'den kısa metal şerit.",
        body: [
            "17 cm metal şerit, metal takım boylarının ortasında durur. 14 ve 15 cm'den uzun, 21 ve 24 cm'den kısadır. Evrakın üzerinde yürüyen parça fırçalanmış metaldir. Şerit uzadıkça kapladığı yol artar; bu, destenin kalınlığını anlatmaz. Kalınlığı tutan parça bacaktır.",
            "A4 kısa kenarı 21 cm'dir. 17 cm metal şerit bu kenarı 4 cm eksik bırakır. Kısa kenar boyunca tam boy metal çıta isteyen dosya 21 cm metal takıma bakar. 17 cm, 15 cm metal şeride göre 2 cm daha uzun bir metal baskı yüzeyi isteyen klasör içindir.",
            "Plastik takımın 17 cm sayfası aynı santimi beyaz plastik şeritle anlatır. Dosyada plastik çıta varsa plastik sayfa, metal çıta varsa bu sayfa seçilir. İkisi birden aynı klasöre 'daha sağlam' diye sıralanmaz; böyle bir ölçüm burada yoktur.",
            `${WORKSHOP} Yazılı teklifte 17 cm metal takım, 17 cm plastik takımdan ayrı satırdır.`,
        ],
        fits: [
            "15 cm metal şeridin yetmediği klasör",
            "Kalınlaşmaya başlayan dosyada metal çıta",
            "A4 kısa kenarını tam örtmeyen orta-uzun metal şerit",
            "21 cm metal şeridin uzun kaldığı aralık",
        ],
        specs: metalSpecs(17, "Orta-uzun metal şerit"),
        faqs: [
            {
                question: "17 cm metal şerit A4 kısa kenarı mıdır?",
                answer: "Hayır. A4 kısa kenarı 21 cm'dir. 17 cm metal şerit ondan 4 cm kısadır.",
            },
            {
                question: "17 cm metal takımın şeridi plastik mi?",
                answer: "Hayır. Şerit fırçalanmış metaldir. Plastik olan 17 cm, plastik takım sayfasındadır. Bacaklar iki sayfada da paslanmaz çeliktir.",
            },
            {
                question: "21 cm metal takıma ne zaman geçilir?",
                answer: "Delik aralığı veya mekanizma A4 kısa kenarı boyunca 21 cm metal şerit istiyorsa o sayfaya bakılır.",
            },
            {
                question: "17 cm metal takımın fiyatı nerede?",
                answer: "Bu sayfada yoktur. Boy, takım ve adet yazılı teklifte sorulur.",
            },
        ],
    },
    {
        cm: 21,
        slug: "21-cm",
        ...sizeImage(21, 1024, 1024, "metal-takim"),
        h1: "21 cm Dosya Teli Metal Takım",
        title: "21 cm Dosya Teli Metal Takım | Veral İzmir",
        description:
            "21 cm metal takım dosya teli, A4 kısa kenarı kadar fırçalanmış metal şerittir. İki paslanmaz çelik bacak. İzmir Alsancak. Tel: 0507 165 13 15.",
        summary:
            "21 cm dosya teli metal takım, şerit uzunluğu A4 kâğıdın kısa kenarı ile aynı olan metal takımdır. A4 kısa kenarı 21 cm, uzun kenarı 29,7 cm'dir. Şerit fırçalanmış metaldir; iki bacak paslanmaz çeliktir. Kısa kenar boyunca metal çıta isteyen dosya bu boya bakar. Üretici İzmir Alsancak'ta Veral Torna & Teneke Ticaret'tir.",
        cardText: "A4 kısa kenarı kadar metal şerit. Kısa kenar boyunca çıta.",
        body: [
            "21 cm, metal takımda A4 kısa kenarıyla aynı uzunluktaki tek şerittir. 14, 15 ve 17 cm metal şeritler bu kenarın altında kalır. Mekanizma A4 yaprağın kısa kenarı boyunca metal çıta ile gidecekse boy olarak 21 cm konuşulur. Uzun kenar 29,7 cm'dir; 21 cm metal şerit onu baştan sona örtmez.",
            "Plastik takımın 21 cm sayfası da A4 kısa kenarını anlatır, fakat çıta orada beyaz plastiktir. Bu sayfada çıta fırçalanmış metaldir. Aynı klasörde iki malzemeyi birden 'standart' diye yazmayız. Dosyadaki mevcut şerit hangisiyse o sayfa açılır.",
            "24 cm metal şerit bundan 3 cm uzundur. Delik aralığı 21 cm metal şeridi aşıyorsa 24 cm metal takıma geçilir. 17 cm metal şerit 4 cm daha kısadır. Kağıt ölçüsü karşılaştırma içindir; delik aralığı asıl ölçüdür. Bacak boyu rozette yoktur.",
            `${WORKSHOP} Karışık siparişte 21 cm metal takım kendi satırındadır. Fiyat, puan ve belge yazılmaz.`,
        ],
        fits: [
            "A4 kısa kenarı boyunca metal çıta",
            "17 cm metal şeridin örtmediği geniş klasör",
            "24 cm metal şeridin uzun kaldığı, tam 21 cm isteyen dosya",
            "Plastik 21 cm yerine metal şerit istenen arşiv dosyası",
        ],
        specs: metalSpecs(21, "A4 kısa kenarı boyunca metal çıta"),
        faqs: [
            {
                question: "21 cm metal şerit neden A4 ile anılır?",
                answer: "A4 kısa kenarı 210 mm, yani 21 cm'dir. Metal şerit bu kenarla aynı boydadır. Uzun kenar 29,7 cm'dir; onu örtmez.",
            },
            {
                question: "21 cm plastik takımla malzeme farkı nedir?",
                answer: "İkisinde de şerit 21 cm, bacaklar iki paslanmaz çeliktir. Plastik takımda şerit beyaz plastiktir. Burada şerit fırçalanmış metaldir.",
            },
            {
                question: "21 cm yetmezse hangi metal boya bakılır?",
                answer: "Delik aralığı 21 cm metal şeridi aşıyorsa 24 cm metal takım sayfasına bakılır.",
            },
            {
                question: "21 cm metal takımda yaprak kapasitesi var mı?",
                answer: "Yok. Yaprak payı bacak boyuna bağlıdır ve burada yayımlanmaz.",
            },
        ],
    },
    {
        cm: 24,
        slug: "24-cm",
        ...sizeImage(24, 1024, 1024, "metal-takim"),
        h1: "24 cm Dosya Teli Metal Takım",
        title: "24 cm Dosya Teli Metal Takım | Veral İzmir",
        description:
            "24 cm metal takım dosya teli, metal şerit boylarının en uzunudur. 21 cm'den 3 cm uzundur. Fırçalanmış metal. Alsancak. Tel: 0507 165 13 15.",
        summary:
            "24 cm dosya teli metal takım, yayımlanan metal şerit boylarının en uzunudur. Şerit 24 cm fırçalanmış metaldir; iki bacak paslanmaz çeliktir. 21 cm metal şeridin yetmediği geniş klasörde sorulur. A4 uzun kenarı 29,7 cm olduğu için bu şerit uzun kenarı da örtmez. Üretici Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "En uzun metal şerit. 21 cm'nin yetmediği geniş klasör.",
        body: [
            "24 cm, metal takımda 21 cm şeritten 3 cm, 17 cm şeritten 7 cm uzundur. Yayımlanan metal şeritlerde en uzun boy budur. Geniş klasörde delikler birbirinden uzaksa kısa metal şerit deliklere oturmaz. Aralık daha kısaysa 24 cm metal şerit klasöre uzun gelir; o zaman 21 cm metal takıma inilir.",
            "A4 uzun kenarı 29,7 cm, kısa kenarı 21 cm'dir. 24 cm metal şerit kısa kenardan 3 cm uzun, uzun kenardan 5,7 cm kısadır. Geniş arşiv dosyası ve 21 cm metal şeridin örtmediği klasör bu boyun yeridir. Yaprak kapasitesi şerit boyundan okunmaz.",
            "24 cm plastik takım da serinin en uzun plastik şerididir. Orada çıta beyaz plastiktir. Bu sayfada çıta fırçalanmış metaldir. Aynı santim iki malzemede ayrı sayfadadır. Akrep tel bu sayfanın konusu değildir.",
            `${WORKSHOP} Toptan teklifte 24 cm metal takım ayrı satırdır. Fiyat, stok rakamı, puan ve sertifika yoktur.`,
        ],
        fits: [
            "21 cm metal şeridin yetmediği geniş klasör",
            "Uzun delik aralığında metal çıta",
            "Metal takımdaki en uzun şerit ihtiyacı",
            "A4 kısa kenarından daha geniş metal mekanizma",
        ],
        specs: metalSpecs(24, "En uzun metal şerit, geniş klasör"),
        faqs: [
            {
                question: "24 cm metal takım en uzun metal şerit mi?",
                answer: "Yayımlanan metal takım boyları içinde evet: 14, 15, 17, 21 ve 24 cm. 24 cm bunların en uzunudur.",
            },
            {
                question: "24 cm metal şerit A4 uzun kenarını kaplar mı?",
                answer: "Hayır. A4 uzun kenarı 29,7 cm'dir. 24 cm metal şerit ondan 5,7 cm kısadır. Kısa kenardan 3 cm uzundur.",
            },
            {
                question: "24 cm plastik takımla ne değişir?",
                answer: "Şerit boyu ikisinde de 24 cm'dir. Plastik takımda şerit beyaz plastiktir. Metal takımda şerit fırçalanmış metaldir. Bacaklar paslanmaz çeliktir.",
            },
            {
                question: "24 cm metal takımda bacak boyu kaç cm?",
                answer: "Yazılmaz. Şerit 24 cm'dir. Bacak boyu ve adet yazılı teklifte netleşir.",
            },
        ],
    },
];

export const DOSYA_TELI_VARIANTS: DosyaTeliVariant[] = [
    {
        id: "plastik-takim",
        name: "Plastik takım",
        h1: "Plastik Takım Dosya Teli",
        title: "Plastik Takım Dosya Teli | Veral İzmir",
        description:
            "Plastik takım dosya teli: beyaz plastik şerit, iki paslanmaz çelik bacak. Boylar 14, 15, 17, 21 ve 24 cm. Alsancak toptan. Tel: 0507 165 13 15.",
        summary:
            "Plastik takım dosya teli, evrakın üzerindeki şeridi beyaz plastik olan bağlantı parçasıdır. İki bacak paslanmaz çeliktir. Şerit boyları 14, 15, 17, 21 ve 24 cm'dir. Metal takımda aynı boylar fırçalanmış metal şeritle durur. Üretici İzmir Alsancak'ta Veral Torna & Teneke Ticaret'tir.",
        cardText: "Beyaz plastik şerit ve iki paslanmaz çelik bacak. Beş ayrı boy.",
        body: [
            "Plastik takımda dosyanın üstünde görünen parça beyaz plastik şerittir. Bacaklar metaldir ve paslanmaz çeliktir. Şerit, delinmiş evrakın üzerinde durur; bacaklar evrakın deliklerinden geçip şeridin üzerinde kapanır. Boy, şeridin santimidir. Bacak boyu bu sayfada yazılmaz.",
            "Metal takım aynı işi fırçalanmış metal şeritle görür. Bacak sayısı ve bacak malzemesi değişmez: iki paslanmaz çelik bacak. Değişen, evrakın üzerindeki şeridin plastik ya da metal olmasıdır. Kalınlık, sertlik derecesi ve yaprak kapasitesi iki takım sayfasında da yazılmaz; teklifte sorulur.",
            "Beş boyun ayrı sayfası vardır. 14 cm en kısa plastik şerittir. 15 cm onun 1 cm uzunu, 17 cm ise 15 cm'den 2 cm uzundur. 21 cm, A4 kısa kenarı ile aynı uzunluktadır. 24 cm yayımlanan plastik şeritlerin en uzunudur ve A4 uzun kenarı olan 29,7 cm'yi örtmez.",
            `${WORKSHOP} Karışık boyda her santim ayrı satırdır. Metal takım da aynı teklifte ayrı satır olur. Fiyat bu sayfada yoktur.`,
        ],
        faqs: [
            {
                question: "Plastik takım dosya teli nedir?",
                answer: "Evrakın üzerindeki şeridi beyaz plastik, bacakları iki paslanmaz çelik olan dosya bağlantısıdır.",
            },
            {
                question: "Metal takımdan farkı nedir?",
                answer: "Metal takımda evrakın üzerindeki şerit fırçalanmış metaldir. Plastik takımda bu şerit beyaz plastiktir. Bacaklar ikisinde de paslanmaz çeliktir. Kalınlık ve yaprak sayısı yazılmaz.",
            },
            {
                question: "Plastik takımda hangi boylar var?",
                answer: "14, 15, 17, 21 ve 24 cm. Her boyun kendi sayfası vardır.",
            },
            {
                question: "Fiyat bu sayfada mı?",
                answer: "Hayır. Boy, adet ve bacak boyu yazılı teklifte netleşir.",
            },
        ],
        stripMaterial: "Plastik",
        stripDetail: "Beyaz plastik",
        prongMaterial: "Paslanmaz çelik",
        prongCount: 2,
        sizes: plastikSizes,
    },
    {
        id: "metal-takim",
        name: "Metal takım",
        h1: "Metal Takım Dosya Teli",
        title: "Metal Takım Dosya Teli | Veral İzmir",
        description:
            "Metal takım dosya teli: fırçalanmış metal şerit, iki paslanmaz çelik bacak. 14, 15, 17, 21 ve 24 cm. Her boy ayrı sayfada. İzmir Alsancak. Tel: 0507 165 13 15.",
        summary:
            "Metal takım dosya teli, evrakın üzerindeki şeridi fırçalanmış metal olan bağlantı parçasıdır. İki bacak paslanmaz çeliktir. Şerit boyları plastik takımla aynı listedir: 14, 15, 17, 21 ve 24 cm. Üretici Veral Torna & Teneke Ticaret, İzmir Alsancak'tır.",
        cardText: "Fırçalanmış metal şerit ve iki paslanmaz çelik bacak. Beş ayrı boy.",
        body: [
            "Metal takımda dosyanın üstünde görünen parça fırçalanmış metal şerittir. Şeridin iki ucundaki deliklerden paslanmaz çelik bacaklar çıkar. Evrak deliklerinden geçen bacaklar, metal şeridin üzerinde kapanır. Boy, bu metal şeridin santimidir.",
            "Plastik takımda aynı yerde beyaz plastik şerit durur. Bacaklar orada da iki adet paslanmaz çeliktir. Yani takım adı, bacakları değil şeridi ayırır. Hangisinin daha kalın veya daha sert olduğu bu sayfada iddia edilmez; böyle bir ölçü yayımlanmaz.",
            "Metal şerit boyları 14, 15, 17, 21 ve 24 cm'dir. 14 cm en kısa, 24 cm en uzundur. 21 cm, A4 kısa kenarı ile aynı uzunluktadır. 24 cm, A4 uzun kenarı olan 29,7 cm'den 5,7 cm kısadır. Her boy kendi sayfasında, plastik takımdaki aynı santimden ayrı anlatılır.",
            `${WORKSHOP} Teklifte "metal takım" ve santim birlikte yazılır. Plastik takım siparişi bu sayfanın satırı değildir. Fiyat yoktur.`,
        ],
        faqs: [
            {
                question: "Metal takımda metal olan parça hangisi?",
                answer: "Evrakın üzerindeki şerit fırçalanmış metaldir. İki bacak paslanmaz çeliktir.",
            },
            {
                question: "Plastik takımla aynı boylar mı?",
                answer: "Evet. Şerit boyları 14, 15, 17, 21 ve 24 cm'dir. Aynı santim, farklı şerit malzemesidir. Her birinin ayrı sayfası vardır.",
            },
            {
                question: "Metal şeridin kalınlığı nedir?",
                answer: "Bu sayfada ölçülmez. Kalınlık, bacak boyu ve adet yazılı teklifte sorulur.",
            },
            {
                question: "Metal takım siparişi nasıl ayrılır?",
                answer: "Teklifte takım adı ve santim ayrı satırdır. 21 cm metal takım, 21 cm plastik takımla aynı satıra yazılmaz.",
            },
        ],
        stripMaterial: "Metal",
        stripDetail: "Fırçalanmış metal",
        prongMaterial: "Paslanmaz çelik",
        prongCount: 2,
        sizes: metalSizes,
    },
];

export type DosyaTeliSizeRecord = DosyaTeliSizePage & { variant: DosyaTeliVariant };

export function getAllDosyaTeliSizes(): DosyaTeliSizeRecord[] {
    return DOSYA_TELI_VARIANTS.flatMap((variant) =>
        variant.sizes.map((size) => ({ ...size, variant }))
    );
}

export function getDosyaTeliVariant(id: string): DosyaTeliVariant | undefined {
    return DOSYA_TELI_VARIANTS.find((variant) => variant.id === id);
}

export function getDosyaTeliSize(variantId: string, sizeSlug: string): DosyaTeliSizeRecord | undefined {
    const variant = getDosyaTeliVariant(variantId);
    const size = variant?.sizes.find((item) => item.slug === sizeSlug);
    if (!variant || !size) return undefined;
    return { ...size, variant };
}

export function dosyaTeliVariantPath(variantId: string): string {
    return `${DOSYA_TELI_HUB.path}/${variantId}`;
}

export function dosyaTeliSizePath(variantId: string, sizeSlug: string): string {
    return `${DOSYA_TELI_HUB.path}/${variantId}/${sizeSlug}`;
}

/** Aynı varyanttaki diğer boylar. */
export function otherSizesInVariant(record: DosyaTeliSizeRecord): DosyaTeliSizePage[] {
    return record.variant.sizes.filter((size) => size.slug !== record.slug);
}

/** Aynı santimdeki diğer takım. */
export function sameLengthOtherVariants(record: DosyaTeliSizeRecord): DosyaTeliSizeRecord[] {
    return getAllDosyaTeliSizes().filter(
        (size) => size.cm === record.cm && size.variant.id !== record.variant.id
    );
}

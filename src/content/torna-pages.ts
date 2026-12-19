export type TornaFaq = { question: string; answer: string };

export type TornaPage = {
    slug: string;
    h1: string;
    /** Absolute document title */
    title: string;
    /** 140–155 chars */
    description: string;
    intro: string;
    body: string[];
    useCases: string[];
    steps: string[];
    faqs: TornaFaq[];
    related: string[];
};

export const TORNA_HUB = {
    h1: "İzmir Alsancak Torna Atölyesi — Yedek Parça, Kalıp ve Özel İmalat",
    title: "Torna Atölyesi İzmir Alsancak | Yedek Parça, Kalıp & Tamir | Veral (1983)",
    description:
        "1983'ten beri İzmir Alsancak'ta torna atölyesi: yedek parça imalatı, tamir, kalıp, makine bakımı, Heli-Coil, jant tamiri ve hidrolik pres. Tel: 0507 165 13 15.",
    intro:
        "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyesinde tek parça özel imalat, hassas tamir ve toptan seri tornacılık hizmetleri sunar. Tüm mekanik parça, kalıp ve bakım ihtiyaçlarınız tek çatı altında, aynı usta kadroyla çözümlenir.",
    geoSummary:
        "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak’taki atölyesinde sanayi tesisleri, makine kullanıcıları ve atölyeler için tek parça özel imalat ve toptan seri torna hizmeti sunar. Yedek parça imalatı, tamir, kalıp, makine bakımı, Heli-Coil ve baga, motosiklet jant tamiri ile hidrolik pres rulman-burç çakma işleri aynı çatı altında yürütülür.",
    faqs: [
        {
            question: "Teknik resim olmadan sadece numune ile torna yedek parça imalatı yapılır mı?",
            answer:
                "Evet. Kırık veya aşınmış numune parçanız atölyemizde hassas ölçüm aletleriyle ölçülerek sıfırdan imal edilir. Varsa DXF/PDF teknik çizim veya ölçü listesi de doğrudan üretime alınır.",
        },
        {
            question: "Tek parça tamir/imalat ile toptan seri üretim aynı atölyede mi yapılıyor?",
            answer:
                "Evet. Hem acil arıza gidermeye yönelik tek adet özel parça imalatı hem de sanayi firmalarına yönelik tekrarlı toptan seri torna üretimi İzmir Alsancak atölyemizde gerçekleştirilir.",
        },
        {
            question: "Heli-Coil ve baga ile yalama olmuş dişler orijinal ölçüsüne döner mi?",
            answer:
                "Hasarlı vida yuvası temizlenip kılavuzlandıktan sonra takılan Heli-Coil tel burç veya özel baga sayesinde aynı cıvata ölçüsü yüksek tutunma dayanımıyla yeniden kullanılabilir hale gelir.",
        },
        {
            question: "Motosiklet jant tamiri ve hidrolik pres rulman çakma için nasıl süreç işler?",
            answer:
                "Jant veya makine parçası Alsancak atölyemize getirildiğinde salgı, çatlak veya yuva toleransı incelenir; tamire uygunluk ve iş planı netleştirilerek yazılı teklif veya onay sonrası işleme geçilir.",
        },
        {
            question: "Torna işleri için fiyat ve termin teklifi nasıl alınır?",
            answer:
                "Parçanın fotoğrafını, ölçülerini, malzeme cinsini (çelik, paslanmaz, pirinç, alüminyum, kestamid vb.) ve adet bilgisini teklif formundan veya 0507 165 13 15 WhatsApp hattımızdan ilettiğinizde aynı gün yazılı teklif ve termin dönüşü yapılır.",
        },
    ] as TornaFaq[],
};

export const TORNA_PAGES: TornaPage[] = [
    {
        slug: "yedek-parca",
        h1: "Yedek Parça İmalatı",
        title: "Torna Yedek Parça İmalatı Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak torna atölyesinde mil, burç, pul ve pim yedek parça imalatı. Numune veya teknik resimle tek parça ve seri üretim. Tel: 0507 165 13 15.",
        intro:
            "Üretim hatlarında aşınan, kırılan veya piyasada tedarik edilemeyen makine yedek parçalarını numuneden veya teknik resimden yüksek toleransla yeniden üretiyoruz.",
        body: [
            "Mil, burç, pul, pim, flanş, kasnak ve özel dişli bağlantı parçaları; çalışma ortamına uygun çelik, paslanmaz, pirinç, bronz veya mühendislik plastiği (kestamid/delrin) malzemelerden işlenir. Hem tek parça acil makine duruşlarında hem de periyodik stok gerektiren seri tekrar siparişlerde tutarlı ölçü hassasiyeti sağlanır.",
            "Ölçü listesi, DXF/PDF teknik çizim veya aşınmış numune ile başvurduğunuzda malzeme seçimi ve işleme adımları netleştirilerek yazılı teklif ve teslim planı paylaşılır.",
        ],
        useCases: [
            "Makinede aşınan, eğilen veya kırılan tahrik milleri",
            "Tedariki durmuş özel ölçülü burç, pul, pim ve flanşlar",
            "Numunesi mevcut ancak teknik resmi olmayan sanayi parçaları",
            "Periyodik bakım stokları için toptan seri yedek parça üretimi",
        ],
        steps: [
            "Parça ölçüleri, teknik resim (DXF/PDF) veya fiziksel numune paylaşılır.",
            "Malzeme cinsi, adet ve termin netleştirilerek yazılı teklif sunulur.",
            "Tornada hassas talaşlı imalat ve ölçü kontrolü gerçekleştirilir.",
            "İzmir Alsancak atölyemizden elden veya Türkiye geneline kargo ile teslim edilir.",
        ],
        faqs: [
            {
                question: "Numune olmadan yedek parça imalatı olur mu?",
                answer: "Evet. Ölçü bilgisi veya DXF/PDF teknik resim yeterlidir; numune varsa birebir ölçü alımı atölyemizde yapılır.",
            },
            {
                question: "Hangi parçalar üretilir?",
                answer: "Tornada işlenebilen mil, burç, pul, pim, flanş, kaplin ve özel makine yedek parçaları üretilir.",
            },
        ],
        related: ["imalat", "tamir", "makine-bakim-ve-onarimi"],
    },
    {
        slug: "tamir",
        h1: "Torna Tamir İşleri",
        title: "Torna Tamir Atölyesi Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak torna tamir atölyesinde kırık, aşınmış veya dişi bozulmuş metal parça onarımı ve yeniden tesviye. Tel: 0507 165 13 15.",
        intro:
            "Aşınmış, eğilmiş, salgılı dönen veya dişleri hasar görmüş metal parçaları yeni parça maliyetine gerek kalmadan atölyemizde onarıp yeniden çalışır duruma getiriyoruz.",
        body: [
            "Mevcut parçanın dolgu sonrası yeniden tornalanması, rulman yatağı toparlanması, salgının alınması, kopuk cıvata çıkarılması ve hasarlı dişlerin yenilenmesi bu kapsamda yürütülür. Parça incelendikten sonra tamirin mekanik olarak güvenli olup olmadığı açıkça paylaşılır; gerekiyorsa sıfırdan yedek parça imalatı alternatifi sunulur.",
            "Alsancak merkezindeki atölyemiz sayesinde acil arızalarda hızlı değerlendirme ve çözüm odaklı onarım akışı sağlanır.",
        ],
        useCases: [
            "Aşınmış mil yatakları ve boşluk yapmış burç yuvaları",
            "Kırılmış cıvata çıkarılması ve bozulan diş yüzeylerinin onarımı",
            "Darbe sonrası salgısı bozulan dönen metal parçalar",
            "Yeni parça temini uzun süren makine aksamlarının hızlı kurtarılması",
        ],
        steps: [
            "Hasarlı parça fotoğrafı veya fiziksel parça atölyemizde incelenir.",
            "Tamire uygunluk, işlem yöntemi ve teslim süresi yazılı olarak bildirilir.",
            "Tesviye, doğrultma, yatak toparlama veya diş onarımı gerçekleştirilir.",
            "Son ölçü kontrolü sonrası parça montaja hazır teslim edilir.",
        ],
        faqs: [
            {
                question: "Her hasarlı parça tamir edilebilir mi?",
                answer:
                    "Parça atölyemizde incelendikten sonra güvenli çalışma toleransına dönüp dönemeyeceği belirlenir; uygun değilse sıfırdan imalat önerilir.",
            },
        ],
        related: ["heli-coil-ve-baga", "yedek-parca", "makine-bakim-ve-onarimi"],
    },
    {
        slug: "imalat",
        h1: "Özel Parça ve Seri İmalat",
        title: "Torna İmalat Atölyesi Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak torna imalat atölyesinde teknik resim veya numuneden tek parça prototip ve toptan seri metal parça üretimi. Tel: 0507 165 13 15.",
        intro:
            "Prototip denemelerinden yüksek adetli seri parça siparişlerine kadar özel tasarım metal ve mühendislik plastiği parçaları istenen toleranslarda sıfırdan imal ediyoruz.",
        body: [
            "Yeni makine tasarımları, özel aparat parçaları, bağlantı elemanları ve sanayi alt montaj bileşenleri için hem tek adet prototip hem de toptan seri tekrar üretimi yürütüyoruz. Teknik çizim (DXF/PDF), kumpas ölçü listesi veya numune üzerinden doğrudan iş planı oluşturulur.",
            "Seri siparişlerde ilk parça numune onayı alındıktan sonra tüm partide tutarlı yüzey kalitesi ve ölçü standardı korunur; Türkiye geneline düzenli sevkiyat yapılır.",
        ],
        useCases: [
            "Yeni ürün ve makine projeleri için özel tasarım torna parçaları",
            "Numuneden kopyalama ve iyileştirme gerektiren metal bileşenler",
            "Sanayi firmaları için periyodik toptan seri parça tedariki",
            "Kalıp, fikstür ve üretim hattı aparatı elemanları",
        ],
        steps: [
            "Teknik resim (DXF/PDF), ölçü listesi veya numune ile adet bilgisi paylaşılır.",
            "Hammadde ve işleme planı doğrultusunda aynı gün yazılı teklif hazırlanır.",
            "Seri işlerde numune onayı sonrası imalat tamamlanır.",
            "Kalite kontrol sonrası paketleme ve teslimat/sevkiyat yapılır.",
        ],
        faqs: [
            {
                question: "Hem tek parça prototip hem seri üretim yapılıyor mu?",
                answer: "Evet. Tek adet prototip denemeleri ile yüksek adetli seri tekrar siparişleri aynı kalite standardıyla üretilir.",
            },
        ],
        related: ["yedek-parca", "kalip-imalati", "tamir"],
    },
    {
        slug: "kalip-imalati",
        h1: "Kalıp İmalatı ve Yenileme",
        title: "Torna Kalıp İmalatı Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak'ta sac kesme, bükme ve şekillendirme kalıp imalatı ile mevcut kalıp bakım ve yenileme hizmeti. Tel: 0507 165 13 15.",
        intro:
            "Seri basılacak sac, teneke ve metal parçalar için uzun ömürlü kesme-şekillendirme kalıpları imal ediyor; aşınmış mevcut kalıpların bakım ve revizyonunu yapıyoruz.",
        body: [
            "1983’ten beri kendi pres ve teneke üretim hatlarımızın kalıp ihtiyacını bünyemizde karşılayan tecrübemizle, dış sanayi müşterileri için de parça geometrisine uygun kalıp tasarımı ve imalatı gerçekleştiriyoruz.",
            "Mevcut kalıplarınızda kesme ağızlarında körelme, zımba/dişi boşluğu bozulması veya kolon-burç aşınması varsa kalıp revizyonu ve yedek kalıp elemanı üretimiyle hattınızın duruş süresini en aza indiriyoruz.",
        ],
        useCases: [
            "Seri üretilecek sac ve teneke parçalar için kesme-bükme kalıpları",
            "Numunesi bulunan özel metal formlar için şekillendirme kalıpları",
            "Aşınan mevcut kalıpların zımba, matris ve kılavuz yenilemesi",
            "Küçük ve orta ölçekli seri üretimler için pratik pres aparatları",
        ],
        steps: [
            "Basılacak parçanın ölçüleri, sac kalınlığı, numunesi veya teknik çizimi paylaşılır.",
            "Kalıp yapısı, çelik seçimi ve termin planı ile yazılı teklif sunulur.",
            "Kalıp imalatı ve deneme baskı kontrolü atölyemizde yapılır.",
            "Onaylı deneme numunesiyle birlikte kalıp teslim edilir.",
        ],
        faqs: [
            {
                question: "Mevcut aşınmış kalıplar yenilenebilir mi?",
                answer: "Evet. Kalıp atölyemizde incelendikten sonra taşlama, zımba-matris değişimi veya revizyon planı hazırlanır.",
            },
        ],
        related: ["imalat", "yedek-parca", "makine-bakim-ve-onarimi"],
    },
    {
        slug: "makine-bakim-ve-onarimi",
        h1: "Makine Bakım ve Onarımı",
        title: "Torna Makine Bakım Onarım Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak torna atölyesinde sanayi tezgahı bakımı, mekanik arıza onarımı, yatak-mil revizyonu ve parça yenileme. Tel: 0507 165 13 15.",
        intro:
            "Üretim tezgahlarının ve endüstriyel makinelerin mekanik arıza onarımı, aşınan hareketli aksamlarının yenilenmesi ve periyodik mekanik bakımı için hızlı çözüm sunuyoruz.",
        body: [
            "Boşluk yapan bağlantılar, sesli veya zor dönen miller, aşınan dişli-burç grupları ve duruşa neden olan mekanik arızalar bütünsel olarak ele alınır. Gereken yedek parça imalatı ve hidrolik presle rulman-burç montajı aynı atölyede eşzamanlı yürütüldüğü için bekleme süresi kısalır.",
            "Amaç, makinenizin güvenli ve yüksek verimle üretime en kısa sürede dönmesini sağlamaktır.",
        ],
        useCases: [
            "Atölye ve fabrika tezgahlarının periyodik mekanik bakımı",
            "Ses yapan, ısınan veya salgı gösteren mil ve yatak grupları",
            "Gevşeyen, boşluk yapan veya kilitlenen mekanik hareket aktarımları",
            "Arıza sonrası parça yenileme ve yeniden toplama işleri",
        ],
        steps: [
            "Makine tipi, arıza belirtisi ve varsa sökülen parça bilgisi iletilir.",
            "Arıza tespiti sonrası işlem kapsamı ve yazılı teklif paylaşılır.",
            "Gerekli parça imalatı, pres montajı ve mekanik onarım tamamlanır.",
            "Kontrolleri yapılan aksam üretime hazır şekilde teslim edilir.",
        ],
        faqs: [
            {
                question: "Bakım sırasında eksik parça çıkarsa süreç nasıl işler?",
                answer: "Eksik veya hasarlı parça aynı atölyede yedek parça imalatı kapsamında hızla üretilerek montaj tamamlanır.",
            },
        ],
        related: ["rulman-ve-burc-cakma", "yedek-parca", "tamir"],
    },
    {
        slug: "heli-coil-ve-baga",
        h1: "Heli-Coil ve Baga Uygulamaları",
        title: "Torna Heli-Coil ve Baga Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak'ta Heli-Coil tel burç ve özel baga ile yalama olmuş vida dişi yenileme. Orijinal cıvata ölçüsünü koruyan kalıcı onarım. Tel: 0507 165 13 15.",
        intro:
            "Alüminyum, döküm veya çelik gövdelerde yalama olmuş ve tutmayan vida dişlerini Heli-Coil tel burç ve özel baga uygulamalarıyla orijinal cıvata ölçüsüne kalıcı olarak geri kazandırıyoruz.",
        body: [
            "Heli-Coil uygulamasında hasarlı diş deliği uygun matkapla temizlenir, özel kılavuzla yeni yuva açılır ve yüksek mukavemetli paslanmaz tel yay burç yerine oturtulur. Et kalınlığı veya aşınma durumuna göre daha dolgun gövdeli diş onarımı gerektiğinde atölyemizde özel ölçü baga (dişli burç) işlenerek montaj yapılır.",
            "Bu yöntem sayesinde pahalı motor blokları, makine gövdeleri veya flanşlar hurdaya ayrılmadan orijinal cıvata ölçüsüyle daha güçlü biçimde kullanılmaya devam eder.",
        ],
        useCases: [
            "Yalama olmuş motor, şanzıman ve makine gövdesi vida dişleri",
            "Sık sökülüp takılan kalıp ve fikstür bağlantı delikleri",
            "Alüminyum ve yumuşak alaşımlardaki zayıf dişlerin güçlendirilmesi",
            "Orijinal cıvata çapının büyütülmeden korunması gereken montajlar",
        ],
        steps: [
            "Parça ve hasarlı cıvata/diş ölçüsü (metrik veya inç) paylaşılır.",
            "Heli-Coil veya özel baga yöntemi belirlenerek teklif iletilir.",
            "Yuva hazırlığı, kılavuzlama ve hassas burç/baga montajı yapılır.",
            "Cıvata tork/uyum kontrolü sonrası parça teslim edilir.",
        ],
        faqs: [
            {
                question: "Heli-Coil ile özel baga arasındaki fark nedir?",
                answer:
                    "Heli-Coil standart tel yay burç ile orijinal ölçüyü korur; yuva çok büyümüş veya ağır yük altındaysa tornada özel ölçü kalın cidarlı baga işlenerek kalıcı diş oluşturulur.",
            },
        ],
        related: ["tamir", "makine-bakim-ve-onarimi", "yedek-parca"],
    },
    {
        slug: "motosiklet-jant-tamiri",
        h1: "Motosiklet Jant Tamiri",
        title: "Torna Motosiklet Jant Tamiri Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak torna atölyesinde darbe veya çukur sonrası eğilen motosiklet jantı doğrultma, göbek ve bağlantı yüzeyi onarımı. Tel: 0507 165 13 15.",
        intro:
            "Çukur veya darbe sonucu eğilen, yalpa yapan ya da göbek-disk bağlantı yüzeyi hasar gören motosiklet jantlarını torna hassasiyetinde kontrol edip onarıma uygun olanları düzeltiyoruz.",
        body: [
            "Atölyemize getirilen jant öncelikle salgı ve yapısal bütünlük açısından kontrol edilir. Sürüş güvenliği her şeyden önemli olduğundan çatlak veya metal yorgunluğu nedeniyle tamire uygun olmayan jantlar açıkça belirtilir; kurtarılabilecek jantlarda hassas doğrultma, rulman yatağı veya göbek bağlantı onarımı yapılır.",
            "İzmir Alsancak’taki merkezi konumumuz sayesinde motosiklet servisleri ve bireysel kullanıcılar jantlarını kolayca bırakıp hızlı geri bildirim alabilir.",
        ],
        useCases: [
            "Çukur ve darbe sonrası kenarı eğilen motosiklet jantları",
            "Sürüşte titreşim ve yalpa yapan jantların salgı düzeltmesi",
            "Rulman yatağı veya göbek bağlantı bölgesi hasarlı jantlar",
            "Fren diski bağlantı dişlerinde Heli-Coil/baga onarımı gereken jantlar",
        ],
        steps: [
            "Jant atölyemize getirilir veya hasarlı bölge fotoğrafı WhatsApp’tan paylaşılır.",
            "Salgı ve güvenlik kontrolü sonrası onarım uygunluğu ve teklif bildirilir.",
            "Uygun jantlarda hassas doğrultma ve mekanik tesviye işlemi yapılır.",
            "Salgı kontrolü doğrulanarak jant teslim edilir.",
        ],
        faqs: [
            {
                question: "Her eğilen motosiklet jantı tamir edilir mi?",
                answer:
                    "Hayır. Güvenlik önceliğimizdir; jant atölyemizde incelendikten sonra yapısal olarak güvenli şekilde onarılabilecek jantlar işleme alınır.",
            },
        ],
        related: ["tamir", "yedek-parca", "imalat"],
    },
    {
        slug: "rulman-ve-burc-cakma",
        h1: "Hidrolik Pres ile Rulman ve Burç Çakma",
        title: "Torna Rulman Burç Çakma Alsancak, İzmir | Veral",
        description:
            "İzmir Alsancak'ta hidrolik pres ile eksenel kaçıklık olmadan hassas rulman ve burç sökme-çakma hizmeti. Tel: 0507 165 13 15.",
        intro:
            "Rulman, burç, pim ve geçme dişlilerin mil veya yuvalarına darbe vermeden, eksenel kaçıklık oluşturmadan hidrolik presle hassas biçimde sökülüp takılmasını sağlıyoruz.",
        body: [
            "Çekiç veya yanlış aparatla yapılan montajlar rulman bilyalarına, keçe yüzeylerine ve yuva toleranslarına zarar vererek kısa sürede tekrar arızaya yol açar. Atölyemizde uygun baskı burçları ve hidrolik pres kontrolüyle parça ve yuva korunarak temiz montaj yapılır.",
            "Söküm sırasında rulman yatağında veya milde aşınma tespit edilirse aynı çatı altında torna yuva tamiri veya yeni burç imalatı da hızla tamamlanır.",
        ],
        useCases: [
            "Elektrik motoru, redüktör ve makine millerine rulman çakma",
            "Makine gövdelerine ve hareket kollarına bronz/çelik burç basma",
            "Sıkışmış eski rulman ve burçların yuvaya zarar vermeden sökülmesi",
            "Periyodik bakım sırasında komple rulman-burç revizyonu",
        ],
        steps: [
            "Parça, rulman veya burç bilgisi ve gerekiyorsa fotoğrafı paylaşılır.",
            "Yuva ve geçme toleransı kontrol edilerek işlem teklifi bildirilir.",
            "Uygun baskı aparatlarıyla hidrolik pres altında sökme/çakma uygulanır.",
            "Dönüş ve oturma kontrolü yapılarak parça teslim edilir.",
        ],
        faqs: [
            {
                question: "Rulman veya burç yuvada boşluk yapıyorsa ne yapılır?",
                answer:
                    "Söküm sonrası yuva ölçülür; gerekiyorsa tornada burçlama veya yeni ölçüye uygun parça imalatı ile yuva sıkı geçme standardına geri getirilir.",
            },
        ],
        related: ["makine-bakim-ve-onarimi", "tamir", "yedek-parca"],
    },
];

export function getTornaPage(slug: string): TornaPage | undefined {
    return TORNA_PAGES.find((p) => p.slug === slug);
}

export function getAllTornaSlugs(): string[] {
    return TORNA_PAGES.map((p) => p.slug);
}

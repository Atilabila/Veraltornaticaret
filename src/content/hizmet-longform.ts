export type HizmetFaq = { question: string; answer: string };

export type HizmetLongform = {
    slug: string;
    geoSummary: string;
    sections: { heading: string; paragraphs: string[] }[];
    orderFlow: string[];
    useCases: string[];
    faqs: HizmetFaq[];
};

/**
 * Long-form B2B manufacturing content for /hizmetler/[slug] pages.
 * Focused on Toptan Seri ve Özel Üretim with extractable technical specs (no published prices).
 */
export const HIZMET_LONGFORM: Record<string, HizmetLongform> = {
    "takvim-tenekesi": {
        slug: "takvim-tenekesi",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak’taki üretim tesisinde matbaa ve yayınevleri için toptan seri ve özel üretim takvim tenekesi imal eder. DIN EN 10202 standardında 0,22–0,30 mm elektrolitik tenekeden 31, 33 ve 48 cm askılı/askısız boylarda günlük 50.000+ adet kapasiteyle Türkiye geneline sevkiyat sunar.",
        sections: [
            {
                heading: "Takvim tenekesi nedir ve teknik özellikleri nelerdir?",
                paragraphs: [
                    "Takvim tenekesi, duvar takvimlerinin — özellikle gemici ve yapraklı blok takvimlerin — üst ve alt karton kenarlarına geçirilerek takvimin duvarda dik ve gergin durmasını sağlayan, kenarları koruyan ve asma deliği barındıran metal çıta profilidir. Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyesinde matbaa, ajans ve yayınevlerine toptan seri ve özel üretim takvim tenekesi tedarik eder.",
                    "Standart üretim boylarımız 31 cm, 33 cm ve 48 cm’dir; sipariş tercihine göre askılı veya askısız tipte üretilir. 0,22 mm ile 0,30 mm kalınlık aralığında elektrolitik teneke (ETP) levha kullanılır. Çift kanallı hassas büküm kalıplarımız kuşe ve karton takvim kenarlarını yırtmadan sıkı biçimde kavrar.",
                ],
            },
            {
                heading: "DIN EN 10202 hammadde ve günlük seri üretim kapasitesi",
                paragraphs: [
                    "Hammadde seçiminde DIN EN 10202 normlarına uygun elektrolitik teneke kullanılır; temper ve yüzey parlaklığı sipariş şartnamesine göre planlanır. Otomatik şekillendirme ve pres hatlarımız günlük 50.000+ adet seri üretim kapasitesine sahiptir. Sezon öncesi toplu alımlarda termin planı, adet ve koli düzeni yazılı teklif aşamasında kesinleştirilir.",
                    "Seri üretim öncesinde ölçü, askı deliği konumu ve yüzey/renk tercihi yazılı olarak teyit edilir. Talep eden matbaalar için önceki parti kodu veya fiziksel numune referans alınarak birebir uyumlu numune onayı verilir. Onay sonrası koruyucu kolilerle Türkiye’nin tüm illerine ambar veya kargo sevkiyatı yapılır.",
                ],
            },
            {
                heading: "Matbaa ve yayınevleri için toptan seri ve özel üretim",
                paragraphs: [
                    "Kurumsal yıllık takvimler, promosyon duvar takvimleri ve üç bloklu gemici takvim projeleri için yüksek adetli kesintisiz tedarik sağlıyoruz. Standart 31, 33 ve 48 cm boyların yanı sıra projeye özel ebat ve yüzey talepleri teknik ekibimiz tarafından değerlendirilerek özel üretim programına alınır.",
                    "Aynı gün yazılı teklif alabilmek için istenen boy, askılı/askısız tip, kalınlık tercihi ve toplam adet/koli bilgisini teklif formumuzdan veya +90 507 165 13 15 WhatsApp hattımızdan paylaşmanız yeterlidir. Tüm toptan ve özel üretim fiyatlandırmaları sipariş detaylarına göre yazılı teklifle sunulur.",
                ],
            },
        ],
        orderFlow: [
            "Boy (31 / 33 / 48 cm veya özel ölçü), askılı-askısız tercih, kalınlık ve toplam adet/koli bilgisi paylaşılır.",
            "Varsa fiziksel numune, önceki parti referansı veya DXF/PDF teknik çizim incelenerek kalıp ve yüzey teyidi yapılır.",
            "İzmir Alsancak atölyemizden aynı gün yazılı teklif ve üretim termin planı iletilir.",
            "Onay sonrası DIN EN 10202 tenekeden seri üretim, kalite kontrol, kolileme ve Türkiye geneli sevkiyat gerçekleştirilir.",
        ],
        useCases: [
            "Matbaa seri duvar ve gemici takvim üretimi",
            "Ajans ve yayınevi yıllık kurumsal takvim projeleri",
            "Askılı üst çıta ve askısız alt ağırlık profili uygulamaları",
            "Türkiye geneli toptan koli ve palet bazlı sezon tedariki",
        ],
        faqs: [
            {
                question: "Takvim tenekesinde hangi standart boylar üretiliyor?",
                answer:
                    "Standart üretim boylarımız 31 cm, 33 cm ve 48 cm olup askılı veya askısız seçeneklerle üretilir. Özel ebat talepleri proje adedine göre değerlendirilir.",
            },
            {
                question: "Hangi hammadde ve kalınlık aralığı kullanılıyor?",
                answer:
                    "DIN EN 10202 standardına uygun 0,22 mm – 0,30 mm kalınlık aralığında elektrolitik teneke (ETP) kullanılır.",
            },
            {
                question: "Toptan takvim tenekesi teklifi nasıl alınır?",
                answer:
                    "Boy, askı tipi, yaklaşık adet/koli ve termin beklentinizi teklif formundan veya WhatsApp hattımızdan ilettiğinizde aynı gün yazılı teklif hazırlanır.",
            },
        ],
    },
    "dosya-teli": {
        slug: "dosya-teli",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak atölyesinde kırtasiye toptancıları, arşiv merkezleri ve dosya imalatçıları için toptan seri ve özel üretim dosya teli üretir. 14, 15, 17, 21 ve 24 cm standart boylarda plastik takım, metal takım ve akrep tel seçenekleri korozyona dayanıklı kaplama ile koli bazlı sevk edilir.",
        sections: [
            {
                heading: "Plastik takım, metal takım ve akrep tel üretimi",
                paragraphs: [
                    "Dosya teli, telli dosya, klasör ve kurumsal arşiv klasörlerinin evrak sabitleme mekanizmasını oluşturan temel bağlantı parçasıdır. Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak’taki üretim hattında kırtasiye toptancıları, dosya üreticileri ve kamu/özel arşiv tedarikçileri için toptan seri ve özel üretim dosya teli imal eder.",
                    "Standart ürün gamımızda 14 cm, 15 cm, 17 cm, 21 cm ve 24 cm boylar ile akrep tel çeşitleri bulunur. Plastik takımda beyaz plastik şerit, metal takımda ise 0,30 mm fırçalanmış metal şerit kullanılır; 80 mm standart A4 delik eksenine tam uyum sağlanır.",
                ],
            },
            {
                heading: "Korozyon dayanımı, esneklik ve kalite kontrol",
                paragraphs: [
                    "Arşiv ortamlarında uzun yıllar paslanmadan ve kırılmadan formunu koruyabilmesi için dosya tellerimiz korozyona dayanıklı kaplama ve kontrollü esneklik profiliyle şekillendirilir. Tekrarlı açma-kapama işlemlerinde büküm noktasından kopma yapmayan sac kalınlığı ve düzgün kenar bitişi her partide kontrol edilir.",
                    "Her koli ve paket, boy ve adet etiketleriyle ayrılarak sevkiyata hazırlanır. Karışık boy içeren toptan siparişlerde her ölçü kendi koli etiketiyle düzenli biçimde ayrıştırılır ve İzmir Alsancak tesisimizden Türkiye geneline ambar veya kargo ile teslim edilir.",
                ],
            },
            {
                heading: "Toptan koli tedariki ve özel ölçü imalatı",
                paragraphs: [
                    "Standart 14–24 cm plastik takım, metal takım (0,30 mm) ve akrep tel siparişleri koli bazlı toptan üretim programıyla hızlıca karşılanır. Özel klasör veya teknik dosya projeleri için standart dışı boy ve kaplama talepleri özel üretim kapsamında planlanır.",
                    "Aynı gün yazılı teklif almak için istenen tip (plastik takım, metal takım veya akrep tel), boy, toplam koli/adet ve sevkiyat ilini teklif formumuzdan veya +90 507 165 13 15 WhatsApp hattımızdan paylaşabilirsiniz. Referans numune varsa karşılaştırmalı kontrol yapılarak üretim onayına geçilir.",
                ],
            },
        ],
        orderFlow: [
            "Model (plastik takım, metal takım veya akrep tel), boy (14–24 cm veya özel ölçü) ve toplam adet/koli bilgisi iletilir.",
            "Özel ölçü veya kaplama taleplerinde teknik çizim (DXF/PDF) veya fiziksel numune incelenir.",
            "Alsancak üretim ekibimizden aynı gün yazılı teklif ve termin programı paylaşılır.",
            "Sipariş onayıyla seri üretim, koli etiketleme ve Türkiye geneli ambar/kargo sevkiyatı tamamlanır.",
        ],
        useCases: [
            "Kırtasiye toptancıları ve zincir mağaza tedarikçileri",
            "Telli dosya, yarım kapak ve klasör imalatçıları",
            "Kamu kurumları, bankalar ve kurumsal arşiv merkezleri",
            "Özel ebat ve projeye özel seri arşiv mekanizması üretimi",
        ],
        faqs: [
            {
                question: "Hangi dosya teli boyları ve tipleri üretiliyor?",
                answer:
                    "14 cm, 15 cm, 17 cm, 21 cm ve 24 cm standart boylarda plastik takım, metal takım ve akrep tel üretiyoruz. Özel boy talepleri seri üretim kapsamında değerlendirilir.",
            },
            {
                question: "Siparişler toptan mı alınıyor?",
                answer:
                    "Evet. Üretim hattımız toptan seri ve özel üretim odaklıdır; koli bazlı adet ve sevkiyat planı yazılı teklif aşamasında belirlenir.",
            },
            {
                question: "Türkiye geneline sevkiyat ve numune gönderimi var mı?",
                answer:
                    "İzmir Alsancak atölyemizden Türkiye’nin tüm illerine kargo veya ambar ile sevkiyat yapıyoruz. Toptan sipariş öncesi numune teyidi sağlanır.",
            },
        ],
    },
    "tef-zili": {
        slug: "tef-zili",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak’ta enstrüman üreticileri ve müzik market toptancıları için toptan seri ve özel üretim tef zili imal eder. 38 mm standart çapta pirinç ve paslanmaz metal alaşım seçenekleriyle yuvarlak ve altı köşe formlarda seri pres üretim ve Türkiye geneli sevkiyat gerçekleştirilir.",
        sections: [
            {
                heading: "38 mm seri pres tef zili üretimi",
                paragraphs: [
                    "Tef zili, tef, bendir, def ve ritim enstrümanlarında parlak, dengeli ve net tını üretmek üzere tasarlanmış hassas metal pul/zil parçasıdır. Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki pres atölyesinde enstrüman imalatçılarına toptan seri ve özel üretim tef zili üretir.",
                    "38 mm standart çapta yüksek hassasiyetli kalıplarla basılan tef zillerimiz, hem yuvarlak hem de altı köşe form seçenekleriyle sunulur. Merkez delik ve kenar çapak kontrolü her üretim serisinde titizlikle yapılarak montaja hazır halde teslim edilir.",
                ],
            },
            {
                heading: "Pirinç ve paslanmaz alaşım seçenekleri",
                paragraphs: [
                    "Enstrümanın istenen ses karakterine göre pirinç veya paslanmaz metal alaşım saclardan üretim yapılır. Pirinç alaşım sıcak ve geleneksel rezonans sağlarken paslanmaz metal alaşım parlak ve keskin tını arayan profesyonel ritim aletlerinde tercih edilir.",
                    "Toptan sipariş öncesi enstrüman atölyeleri kendi gövdelerinde akustik deneme yapabilmeleri için numune talep edebilir. Onaylanan malzeme ve form standardı, sonraki tüm seri tekrar siparişlerinde birebir korunur.",
                ],
            },
            {
                heading: "Enstrüman üreticileri için toptan ve özel üretim tedariki",
                paragraphs: [
                    "Darbuka, bendir ve tef atölyeleri, müzik aleti üreticileri ile toptan müzik market tedarikçileri için düzenli stok ve parti planlaması yürütüyoruz. Standart 38 mm çapın dışındaki özel çap, kalınlık veya yüzey kaplama talepleri kalıp değerlendirmesi sonrasında özel üretim programına alınır.",
                    "Hızlı yazılı teklif almak için çap (38 mm veya özel ölçü), form (yuvarlak/altı köşe), malzeme tercihi (pirinç/paslanmaz) ve toplam adet bilgisini teklif formumuzdan veya +90 507 165 13 15 WhatsApp hattımızdan iletebilirsiniz.",
                ],
            },
        ],
        orderFlow: [
            "Çap (38 mm standart veya özel ölçü), form (yuvarlak / altı köşe), malzeme (pirinç / paslanmaz) ve adet bilgisi paylaşılır.",
            "Özel çap veya yüzey kaplama taleplerinde teknik çizim (DXF/PDF) veya numune üzerinden kalıp uygunluğu teyit edilir.",
            "İzmir Alsancak atölyemizden aynı gün yazılı teklif ve üretim termin bilgisi sunulur.",
            "Onay sonrası seri pres basımı, adet sayımı, koruyucu ambalajlama ve Türkiye geneli sevkiyat yapılır.",
        ],
        useCases: [
            "Tef, def ve bendir üreten enstrüman atölyeleri",
            "Darbuka ve ritim aleti imalatçıları",
            "Müzik market ve enstrüman aksesuar toptancıları",
            "Özel çap, alaşım ve yüzey kaplama gerektiren seri projeler",
        ],
        faqs: [
            {
                question: "Standart tef zili çapı ve formları nelerdir?",
                answer:
                    "Standart üretim çapımız 38 mm’dir; yuvarlak ve altı köşe formlarda seri pres imalatı yapılır. Özel ölçü talepleri proje adedine göre değerlendirilir.",
            },
            {
                question: "Hangi metal alaşımlarla üretim yapılıyor?",
                answer:
                    "Sipariş tercihine göre pirinç ve paslanmaz metal alaşım seçenekleriyle üretim gerçekleştiriyoruz.",
            },
            {
                question: "Toptan sipariş öncesi numune alınabilir mi?",
                answer:
                    "Evet. Enstrümanınızda ses ve montaj uyumluluğunu test etmeniz için teklif sürecinde numune paylaşımı planlanabilir.",
            },
        ],
    },
    "miknatisli-magnet": {
        slug: "miknatisli-magnet",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri süregelen İzmir Alsancak üretim gücüyle kurumsal promosyon, ajans ve bayiler için toptan seri ve özel üretim mıknatıslı magnet ve UV metal poster üretir. 1200×1200 DPI endüstriyel UV baskı, 1,5 mm metal levha, çizilmez mat vernik ve N35 neodyum mıknatıs + 3M VHB deliksiz montaj sunar.",
        sections: [
            {
                heading: "1200×1200 DPI UV baskı ve 1,5 mm metal levha",
                paragraphs: [
                    "Mıknatıslı magnet ve UV baskılı metal poster üretim hattımız, 1983’ten beri metal işleme uzmanlığına sahip Veral Torna & Teneke Ticaret’in İzmir Alsancak tesisinde faaliyet gösterir. Endüstriyel 1200×1200 DPI piezoelektrik UV baskı teknolojisiyle yüksek keskinlikte ve canlı renk doygunluğunda metal yüzey baskısı yapılır.",
                    "Baskı anında UV ışığıyla kürlenen pigment mürekkepler, üzerine uygulanan koruyucu çizilmez mat vernik katmanıyla güneş ışığına, neme ve günlük temaslara karşı uzun ömürlü direnç kazanır. 1,5 mm metal levha gövdesi bükülmeden düz formunu korur.",
                ],
            },
            {
                heading: "N35 neodyum mıknatıs ve 3M VHB ile deliksiz montaj",
                paragraphs: [
                    "Duvar montajında matkap, vida veya dübel gerektirmeyen N35 sınıfı neodyum mıknatıs ve 3M VHB yüksek tutunmalı yapışkanlı manyetik montaj sistemi kullanılır. Bu sayede metal posterler saniyeler içinde duvara hizalanır, istenildiğinde duvara zarar vermeden sökülüp başka görsellerle değiştirilebilir.",
                    "Kurumsal promosyon magnetleri, buzdolabı/metal yüzey magnetleri ve dekoratif metal tablolar için her siparişte baskı dosyasının çözünürlüğü, taşma payı ve CMYK/RGB renk profili baskı öncesi kontrol edilir; yüksek adetli projelerde onay baskısı alınarak seri üretime geçilir.",
                ],
            },
            {
                heading: "Kurumsal promosyon, bayi ve özel seri baskı çözümleri",
                paragraphs: [
                    "Reklam ajansları, kurumsal firmalar, kafe/otel/ofis projeleri ve hediyelik eşya bayileri için toptan seri ve özel üretim çözümleri sunuyoruz. İster kurumsal marka hediyesi, ister koleksiyon serisi olsun; ölçü, kesim formu ve montaj seti adedi projenize özel planlanır.",
                    "Aynı gün yazılı teklif almak için istenen ölçü, adet, montaj tipi (mıknatıslı poster seti veya promosyon magnet) ve görsel dosyanızı (PDF/AI/PNG/JPG) teklif formumuzdan veya +90 507 165 13 15 WhatsApp hattımızdan paylaşabilirsiniz.",
                ],
            },
        ],
        orderFlow: [
            "İstenen ölçü, toplam adet, ürün tipi (mıknatıslı metal poster / kurumsal magnet) ve baskı görseli (PDF/AI/yüksek çözünürlüklü PNG-JPG) iletilir.",
            "Görsel çözünürlük, renk profili ve kırpma payı kontrol edilir; seri projelerde onay baskısı planlanır.",
            "İzmir Alsancak tesisimizden aynı gün yazılı teklif ve üretim teslim takvimi paylaşılır.",
            "Onay sonrası 1200×1200 DPI UV baskı, koruyucu mat vernik, N35 neodyum + 3M VHB set eşleştirmesi ve Türkiye geneli sevkiyat yapılır.",
        ],
        useCases: [
            "Kurumsal promosyon kampanyaları ve marka hediyelikleri",
            "Kafe, restoran, otel ve modern ofis duvar dekorasyonu",
            "Bayi ve mağazalar için toptan seri metal poster koleksiyonları",
            "Ajanslar ve sanatçılar için özel ölçü UV metal baskı serileri",
        ],
        faqs: [
            {
                question: "Metal poster montajı için duvarı delmek gerekir mi?",
                answer:
                    "Hayır. N35 neodyum mıknatıs ve 3M VHB yapışkanlı montaj pedi sayesinde 1,5 mm metal posterler matkap veya vida kullanmadan duvara kolayca tutunur.",
            },
            {
                question: "UV baskı çözünürlüğü ve yüzey dayanımı nasıldır?",
                answer:
                    "1200×1200 DPI endüstriyel UV baskı ve çizilmez koruyucu mat vernik uygulanır; güneş ışığına, neme ve silmeye karşı yüksek dayanım sağlar.",
            },
            {
                question: "Toptan seri ve özel tasarım siparişler nasıl fiyatlandırılır?",
                answer:
                    "Ölçü, toplam adet, tasarım sayısı ve montaj seti tercihinize göre aynı gün yazılı teklif hazırlanır; teklif formu veya WhatsApp üzerinden dosya paylaşabilirsiniz.",
            },
        ],
    },
    "giyotin-kesim": {
        slug: "giyotin-kesim",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak tesislerinde sanayi firmaları ve matbaa tedarikçileri için fason seri ve özel ölçü giyotin sac kesim hizmeti sunar. CNC dijital arka dayamalı giyotin makas hattında 3.000 mm boya ve 0,15–3,00 mm kalınlığa kadar ±0,05 mm toleransla çapaksız, dik gönyede ebatlama yapılır.",
        sections: [
            {
                heading: "CNC dijital arka dayamalı giyotin sac kesim",
                paragraphs: [
                    "Giyotin sac kesim, plaka halindeki sac ve teneke levhaların proje ölçülerine göre yüksek doğrulukla fason ebatlanmasıdır. Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyesinde sanayi imalatçılarına, metal levha üreticilerine ve matbaa tedarikçilerine seri ve özel ölçü giyotin kesim hizmeti verir.",
                    "CNC dijital arka dayamalı giyotin makas hattımız 3.000 mm kesim boyuna ve 0,15 mm – 3,00 mm kalınlık aralığına kadar ±0,05 mm tekrarlanabilir hassasiyetle çapaksız ve tam dik gönyede kesim gerçekleştirir.",
                ],
            },
            {
                heading: "±0,05 mm hassasiyet ve malzeme seçenekleri",
                paragraphs: [
                    "Elektrolitik teneke, DKP, galvaniz, paslanmaz ve alüminyum levhalar malzeme kalınlığına uygun bıçak boşluğu ayarıyla ezilmeden kesilir. İster müşterinin kendi temin ettiği plakalarla fason ebatlama, ister atölyemiz üzerinden malzeme dahil tedarik şeklinde çalışılabilir.",
                    "Çok satırlı kesim listelerinde her satırın en × boy ölçüsü, kalınlığı, adedi ve tolerans beklentisi iş emrine ayrı ayrı işlenir. Rulo halindeki malzemelerde ön şerit açma gerekiyorsa [rulo sac dilimleme](/hizmetler/rulo-dilimleme) hattımızla entegre biçimde planlama yapılır.",
                ],
            },
            {
                heading: "Fason plaka ebatlama, fire yönetimi ve paketleme",
                paragraphs: [
                    "Seri kesim işlerinde parça gönyesi ve kenar çapak durumu parti başlangıcında ve kesim boyunca kontrol edilir. Müşteri malzemesiyle yürütülen fason işlerde fire planı ve artan sac iadesi iş başlangıcında şeffaf biçimde yazılı olarak netleştirilir.",
                    "Kesimi tamamlanan plakalar ölçü listesine göre gruplanıp paket etiketiyle teslimata hazırlanır. İzmir içi atölyeden teslim veya Türkiye geneline paletli ambar/kargo sevkiyatı için ölçü tablonuzu (Excel, PDF veya DXF) teklif formumuzdan ya da +90 507 165 13 15 WhatsApp hattımızdan iletebilirsiniz.",
                ],
            },
        ],
        orderFlow: [
            "Malzeme cinsi, kalınlık (0,15–3,00 mm), en × boy ölçü listesi (Excel/PDF/DXF) ve adet bilgisi paylaşılır.",
            "Malzeme tedarik şekli (müşteri malzemesi fason kesim veya malzeme dahil üretim) ve tolerans beklentisi netleştirilir.",
            "İzmir Alsancak tesisimizden aynı gün yazılı teklif ve kesim termin planı iletilir.",
            "Onay sonrası ±0,05 mm hassasiyetle CNC giyotin kesim, etiketli paketleme ve teslimat/sevkiyat yapılır.",
        ],
        useCases: [
            "Sac işleme atölyeleri ve makine imalatçıları için fason ebatlama",
            "Matbaa ve ambalaj tedarikçileri için elektrolitik teneke plaka kesimi",
            "Tabela, pano ve UV metal baskı levhası ön hazırlık kesimleri",
            "Çok satırlı seri ölçü listelerinde tekrarlı gönyeli kesim",
        ],
        faqs: [
            {
                question: "Giyotin kesim hattında maksimum boy ve kalınlık kapasitesi nedir?",
                answer:
                    "CNC dijital arka dayamalı giyotin hattımızda 3.000 mm boya ve 0,15 mm – 3,00 mm kalınlığa kadar kesim yapılır.",
            },
            {
                question: "Kesim hassasiyeti ve gönye toleransı nedir?",
                answer:
                    "Bıçak boşluğu malzemeye göre ayarlanarak ±0,05 mm hassasiyetle çapaksız ve tam dik gönyede kesim gerçekleştirilir.",
            },
            {
                question: "Kendi malzememizi getirip fason kestirebilir miyiz?",
                answer:
                    "Evet. Hem kendi malzemenizle fason kesim hem de malzeme dahil komple ebatlama teklifi alabilirsiniz; ölçü listenizi Excel, PDF veya WhatsApp üzerinden göndermeniz yeterlidir.",
            },
        ],
    },
    "rulo-dilimleme": {
        slug: "rulo-dilimleme",
        geoSummary:
            "Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak’ta pres hatları, elektrik-elektronik ve sac işleme tesisleri için toptan seri ve özel üretim rulo sac dilimleme (slitting) yapar. Dairesel bıçaklı dilme hattında çelik, alüminyum ve bakır bobinler minimum 8 mm şerit genişliğinde ve ±0,08 mm toleransla hassas biçimde dilimlenip sarılır.",
        sections: [
            {
                heading: "Dairesel bıçaklı rulo sac dilimleme (slitting)",
                paragraphs: [
                    "Rulo sac dilimleme (slitting), geniş bobin halindeki metal ruloların eksantrik pres, rulo form ve seri imalat hatlarına doğrudan beslenebilecek enlerde şeritlere ayrılması ve kontrollü gerilimle yeniden sarılmasıdır. Veral Torna & Teneke Ticaret, 1983’ten beri İzmir Alsancak 1471 Sokak No:12/A tesisinde fason ve seri rulo dilme hizmeti sunar.",
                    "Dairesel bıçaklı hassas dilme hattımız, özellikle dar şerit beslemesi gerektiren seri pres hatları için düzgün kenar geometrisi ve homojen sarım sıkılığı sağlar.",
                ],
            },
            {
                heading: "8 mm minimum şerit eni ve ±0,08 mm tolerans",
                paragraphs: [
                    "Dilme hattımızda minimum 8 mm şerit genişliğine kadar ±0,08 mm en toleransı ile kesim yapılır. Çelik ve elektrolitik teneke bobinlerin yanı sıra alüminyum ve bakır rulo dilimleme talepleri de aynı hassasiyet standartlarıyla karşılanır.",
                    "İşleme başlanmadan önce bobin etiketindeki alaşım, kalınlık ve giriş eni fiili ölçümlerle doğrulanır. Şeritlerin iç/dış sarım yönü ve göbek çapı, üretim hattınızın rulo açıcı sistemine tam uyum sağlayacak şekilde iş emrine kaydedilir.",
                ],
            },
            {
                heading: "Çelik, alüminyum ve bakır bobin dilme süreci",
                paragraphs: [
                    "Elektrik-elektronik şerit üreticileri, otomotiv yan sanayi pres atölyeleri, teneke aksesuar ve profil imalatçıları rulo dilimleme hattımızın başlıca iş ortaklarıdır. Dilimleme sonrasında şeritlerin belirli boylarda plaka haline getirilmesi gerekiyorsa [giyotin kesim](/hizmetler/giyotin-kesim) hattımızla birleşik proses planlanabilir.",
                    "Aynı gün yazılı teklif almak için malzeme cinsi (çelik, teneke, alüminyum veya bakır), kalınlık, giriş bobin eni, çıkış şerit enleri ve toplam kg/metre miktarını teklif formumuzdan veya +90 507 165 13 15 WhatsApp hattımızdan paylaşabilirsiniz.",
                ],
            },
        ],
        orderFlow: [
            "Malzeme cinsi (çelik, teneke, alüminyum, bakır), kalınlık, çıkış şerit enleri ve toplam kg/metre miktarı iletilir.",
            "Bobin tedarik şekli (müşteri bobini fason dilme veya malzeme dahil), sarım yönü ve tolerans gereksinimi netleştirilir.",
            "İzmir Alsancak tesisimizden aynı gün yazılı teklif ve üretim termin bilgisi paylaşılır.",
            "Onay sonrası ±0,08 mm hassasiyetle dilme, kontrol ölçümü, çemberli sarım ve sevkiyat/teslim gerçekleştirilir.",
        ],
        useCases: [
            "Eksantrik pres ve progresif kalıp hatları için dar şerit sac beslemesi",
            "Elektrik ve elektronik sektörü için alüminyum ve bakır şerit dilimleme",
            "Teneke, profil ve metal aksesuar imalatçıları için seri bobin dilme",
            "Fason slitting ve dilimleme sonrası entegre ebatlama projeleri",
        ],
        faqs: [
            {
                question: "Rulo dilimlemede minimum şerit genişliği nedir?",
                answer:
                    "Dairesel bıçaklı rulo dilme hattımızda minimum 8 mm şerit genişliğine kadar hassas dilimleme yapılır.",
            },
            {
                question: "Alüminyum ve bakır rulo dilimleme yapıyor musunuz?",
                answer:
                    "Evet. Çelik ve elektrolitik teneke bobinlerin yanında alüminyum ve bakır bobinler de proje şartnamesine uygun olarak dilimlenir.",
            },
            {
                question: "Şerit genişliği kesim toleransı nedir?",
                answer:
                    "Rulo sac dilme hattımızda ±0,08 mm genişlik toleransıyla çapaksız kesim ve kontrollü sarım sağlanır.",
            },
        ],
    },
};

export function getHizmetLongform(slug: string): HizmetLongform | undefined {
    return HIZMET_LONGFORM[slug];
}

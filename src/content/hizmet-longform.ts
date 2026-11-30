export type HizmetFaq = { question: string; answer: string };

export type HizmetLongform = {
    slug: string;
    sections: { heading: string; paragraphs: string[] }[];
    orderFlow: string[];
    useCases: string[];
    faqs: HizmetFaq[];
};

/**
 * Long-form body for thin /hizmetler/[slug] pages.
 * Only measures already published on the site (SSS, defaults, live copy) are stated.
 * Unknown tech values use TODO(onay) comments in source where needed.
 */
export const HIZMET_LONGFORM: Record<string, HizmetLongform> = {
    "takvim-tenekesi": {
        slug: "takvim-tenekesi",
        sections: [
            {
                heading: "Takvim tenekesi nedir?",
                paragraphs: [
                    "Takvim tenekesi, duvar takvimlerinin (özellikle gemici ve yapraklı blok takvimlerin) karton veya sert zeminlerine üst veya alt kısımlarına geçirilen metal çıta / profil parçasıdır. Takvimin duvarda dik ve düzgün durmasını sağlar, kenarlarını korur ve asma deliği barındırır. Veral Torna & Teneke Ticaret, İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyesinde matbaa ve yayınevlerine toptan / seri üretim sunar.",
                    "Atölyede kullanılan boylar sitede yayınlanan ölçü listesine göredir: 31 cm, 33 cm ve 48 cm. Askılı veya askısız tip seçilir. Malzeme kalınlığı 0.22 mm ile 0.30 mm arasında elektrolitik teneke (ETP) plakalardır; bu aralık hem ürün kartlarında hem SSS sayfasında yer alır. Çift kanallı büküm kalıpları kağıt veya kuşe takvim kenarlarını yırtmamak üzere tasarlanmıştır.",
                ],
            },
            {
                heading: "Malzeme ve üretim notları",
                paragraphs: [
                    "Hammadde tarafında DIN EN 10202 normlarına uygun elektrolitik teneke kullanıldığı SSS içeriğinde belirtilir. Temper ve sertlik değerleri sipariş şartnamesine göre netleştirilir; bu sayfada fiyat yazılmaz. Günlük seri üretim kapasitesi ürün açıklamalarında 50.000+ adet olarak geçer; fiili termin, adet ve sezon yoğunluğuna göre teklifle birlikte bildirilir.",
                    "Matbaalar sezon öncesi stok planı yaptığında ölçü, askı tipi ve renk / yüzey tercihi (varsa) yazılı olarak alınır. Numune istenirse küçük parti üzerinden onay alınır. Onay sonrası seri üretim ve paketleme planlanır; sevkiyat Türkiye geneline kargo veya ambar ile yapılır.",
                ],
            },
            {
                heading: "Kullanım alanları",
                paragraphs: [
                    "Takvim yayıncıları, matbaalar, ajanslar ve yayınevleri bu hattın ana kullanıcılarıdır. Duvar takvimi, gemici takvim ve kurumsal yıllık takvim projelerinde kenar koruma ve asma fonksiyonu aynı parça üzerinden çözülür. Özel ebat talepleri mevcut boy listesi dışında kalıyorsa TODO(onay): özel boy kalıp uygunluğu teyit edilmeden yayınlanmaz; teklif aşamasında konuşulur.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Sipariş sürecinde boy ve askı tipi kadar sevkiyat takvimi de konuşulur. Matbaalar sezon başına göre stok tuttuğundan, Alsancak atölyesi yazılı teklifte termin aralığını belirtir. Küçük parti numune onayı alındıktan sonra seri üretim koli bazında paketlenebilir. Bu sayfada fiyat, varış süresi veya minimum adet uydurulmaz; bu kalemler teklifte yazılır.",
                    "Takvim tenekesi hattı, dosya teli ve rulo dilimleme ile aynı atölye adresini paylaşır: 1471 Sokak No:12/A. Ziyarette önceki parti numunesi getirilebilir; ölçü cetveli ve askı tipi üzerinden kontrol yapılır. WhatsApp veya telefonla (+90 507 165 13 15) boy / adet / askı notu iletilmesi yeterlidir. Kuruluş yılı 1986 olan işletme, metal aksesuar ve teneke işlerinde Alsancak’ta üretim yapar.",
                ],
            },
        ],
        orderFlow: [
            "Boy (31 / 33 / 48 cm), askılı-askısız tercih ve yaklaşık adet iletilir.",
            "Gerekirse numune veya önceki parti referansı paylaşılır.",
            "Yazılı teklif ve termin Alsancak atölyesinden iletilir.",
            "Onay sonrası üretim, paketleme ve sevkiyat planlanır.",
        ],
        useCases: [
            "Matbaa seri takvim üretimi",
            "Ajans / yayınevi yıllık takvim",
            "Askılı veya askısız kenar çıta",
            "Türkiye geneli toptan sevkiyat",
        ],
        faqs: [
            {
                question: "Hangi boylar üretiliyor?",
                answer: "Sitede yayınlanan boylar 31 cm, 33 cm ve 48 cm'dir. Askılı veya askısız seçilir.",
            },
            {
                question: "Malzeme kalınlığı nedir?",
                answer: "0.22 mm ile 0.30 mm arasında elektrolitik teneke kullanılır.",
            },
            {
                question: "Fiyat bu sayfada var mı?",
                answer: "Hayır. Fiyat adet, boy ve termin netleştikten sonra yazılı teklifle bildirilir.",
            },
        ],
    },
    "dosya-teli": {
        slug: "dosya-teli",
        sections: [
            {
                heading: "Dosya teli imalatı",
                paragraphs: [
                    "Dosya teli, kırtasiye, arşiv ve dosya üreticilerinin klasör ve dosya mekanizmalarında kullandığı metal bağlantı parçasıdır. Veral, İzmir Alsancak atölyesinde toptan dosya teli imalatı yapar. Yayınlanan boy listesi: 14 cm, 15 cm, 17 cm, 21 cm ve 24 cm; bunlara ek olarak akrep tel üretilir. Ölçü ve adet teklifte netleşir; bu sayfada fiyat yoktur.",
                    "Üretim, paslanmaz kaplama ve yüksek esneklik dayanımı vurgusuyla anlatılır. Standart ve özel boy talepleri aynı teklif sürecinden geçer. Koli bazlı toptan teslimat SSS'de standart arşiv tipi teller için belirtilir; özel ebat veya özel kaplamada minimum parti koşulları teklifte yazılır.",
                ],
            },
            {
                heading: "Sipariş ve kullanım",
                paragraphs: [
                    "Kırtasiye toptancıları, dosya imalatçıları ve arşiv merkezleri tipik alıcılardır. Siparişte boy, adet, kaplama tercihi (varsa) ve sevkiyat adresi istenir. Numune veya önceki parti kodu varsa referans olarak iletilir. Onay sonrası üretim planlanır; Alsancak'tan Türkiye geneline sevkiyat yapılır.",
                    "Atölye NAP bilgisi sabittir: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir; +90 507 165 13 15; kuruluş 1986. Yerinde numune incelemesi veya WhatsApp / teklif formu üzerinden yazışma mümkündür.",
                ],
            },
            {
                heading: "Teknik notlar",
                paragraphs: [
                    "Kesit ve kaplama detayları ürün şartnamesine göre teklifte yazılır. Sitede genel olarak paslanmaz kaplama ifadesi kullanılır; özel nikelaj veya polimer kaplama talepleri varsa TODO(onay): kaplama tipi ve standart adı müşteri onayıyla netleştirilir. Dayanım ve esneklik test raporları talep edilirse ayrıca konuşulur; uydurma değer yazılmaz.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Dosya teli siparişlerinde boy listesi (14–24 cm ve akrep tel) dışında kalan talepler özel olarak değerlendirilir. Özel boy için kalıp ve minimum parti koşulları teklifte belirtilir; sitede sabit fiyat veya stok adedi yayınlanmaz. Koli içeriği standart arşiv tipi tellerde SSS’de anlatıldığı gibi toptan teslimata uygundur.",
                    "Alsancak atölyesinde numune incelemesi yapılabilir. Referans parti kodu veya rakip numune getirildiğinde ölçü ve kaplama karşılaştırması teklif öncesi yapılır. Sevkiyat Türkiye geneline kargo veya ambar ile planlanır. İletişim hattı +90 507 165 13 15’tir; adres 1471 Sokak No:12/A, 35220 İzmir’dir.",
                                    "Teklif onayından sonra üretim sırası atölye planına alınır; paketleme ve sevkiyat bilgisi aynı yazışma zincirinde paylaşılır. Bu sayfa bilgilendirme amaçlıdır; bağlayıcı fiyat, stok veya termin yalnızca yazılı teklifte geçerlidir.",
                ],
            },
        ],
        orderFlow: [
            "Boy (14–24 cm veya akrep tel), adet ve varsa kaplama notu iletilir.",
            "Gerekirse numune veya önceki sevkiyat referansı paylaşılır.",
            "Yazılı teklif hazırlanır; fiyat bu aşamada bildirilir.",
            "Onay sonrası üretim ve sevkiyat planlanır.",
        ],
        useCases: [
            "Kırtasiye toptan sipariş",
            "Arşiv merkezi tedarik",
            "Dosya imalatçıları",
            "Özel ölçü seri üretim",
        ],
        faqs: [
            {
                question: "Hangi boylar var?",
                answer: "14, 15, 17, 21 ve 24 cm ile akrep tel. Diğer boylar teklifte değerlendirilir.",
            },
            {
                question: "Toptan mı satılıyor?",
                answer: "Evet. Toptan / seri imalat odaklıdır; adet teklifte netleşir.",
            },
            {
                question: "Teslimat nereden yapılır?",
                answer: "İzmir Alsancak atölyesinden Türkiye geneline kargo veya ambar ile.",
            },
        ],
    },
    "tef-zili": {
        slug: "tef-zili",
        sections: [
            {
                heading: "Tef zili üretimi",
                paragraphs: [
                    "Tef zili, müzik aleti üreticilerinin tef ve benzeri enstrümanlarda kullandığı metal pul / zil parçasıdır. Veral Alsancak atölyesinde seri pres imalatı ile tef zili üretir. Canlı sitede görünen çap 38 mm olarak belirtilir. Pirinç ve metal alaşım / paslanmaz seçenekleri ürün açıklamalarında geçer; akustik kalibrasyon vurgusu atölyenin bu hatta verdiği nitelik tarifidir.",
                    "Altı köşe ve yuvarlak formlar üretim notlarında yer alır. Enstrüman üreticileri, darbuka atölyeleri ve müzik market toptancıları tipik alıcılardır. Özel kaplama talepleri teklif aşamasında konuşulur; fiyat bu sayfada yazılmaz.",
                ],
            },
            {
                heading: "Sipariş akışı ve kullanım",
                paragraphs: [
                    "Siparişte çap (yayınlanan 38 mm veya farklı ölçü talebi), form, malzeme tercihi ve adet iletilir. Farklı çap için TODO(onay): kalıp uygunluğu teyit edilmeden ölçü listesine eklenmez. Numune istenirse küçük parti üzerinden onay alınabilir. Onay sonrası seri pres üretimi ve paketleme yapılır.",
                    "Atölye adresi 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir'dir. İletişim +90 507 165 13 15. Sevkiyat Türkiye geneline planlanır. Ana odak hatları dosya teli ve takvim tenekesi olsa da tef zili, metal aksesuar hattının aktif bir parçasıdır.",
                ],
            },
            {
                heading: "Kalite notu",
                paragraphs: [
                    "Yüzey parlaklığı ve akustik tepki, malzeme ve form seçimine bağlıdır. Sitede 'kalibre edilmiş ses' ifadesi kullanılır; laboratuvar ölçümü veya dB değeri yayınlanmadığı için burada sayısal akustik iddia yazılmaz. Müşteri numune ile kendi enstrümanında deneme yapabilir.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Tef zili hattında yayınlanan 38 mm çap ana referanstır. Farklı çap veya form için kalıp uygunluğu TODO(onay) ile netleşmeden ölçü kataloğuna eklenmez. Pirinç ve paslanmaz seçenekleri ürün kartlarında geçer; akustik sonuç müşteri numunesiyle kendi enstrümanında doğrulanır.",
                    "Seri pres üretimi Alsancak atölyesinde yapılır. Adet, malzeme ve form netleştikten sonra yazılı teklif hazırlanır. Fiyat bu sayfada yoktur. Sevkiyat ve paketleme planı onay sonrası iletilir. Atölye NAP: 1471 Sokak No:12/A, Alsancak/Konak; telefon +90 507 165 13 15.",
                                    "Teklif onayından sonra üretim sırası atölye planına alınır; paketleme ve sevkiyat bilgisi aynı yazışma zincirinde paylaşılır. Bu sayfa bilgilendirme amaçlıdır; bağlayıcı fiyat, stok veya termin yalnızca yazılı teklifte geçerlidir.",
                                    "Aynı atölyede torna alt işleri ve teneke hatları paralel yürür; sipariş notunda hangi hizmetin öncelikli olduğu belirtilmelidir. Yanlış yönlendirmeyi önlemek için aluminyum veya bakır dilimleme arayanlar da rulo dilimleme sayfasındaki teklif akışını kullanır.",
                ],
            },
        ],
        orderFlow: [
            "Çap, form, malzeme ve adet bilgisi iletilir.",
            "Gerekirse numune üretilir veya mevcut numune gönderilir.",
            "Yazılı teklif ve termin bildirilir.",
            "Onay sonrası seri üretim ve sevkiyat yapılır.",
        ],
        useCases: [
            "Enstrüman üreticileri",
            "Darbuka atölyeleri",
            "Müzik market toptan",
            "Özel kaplama talepleri",
        ],
        faqs: [
            {
                question: "Standart çap nedir?",
                answer: "Sitede görünen standart çap 38 mm'dir. Diğer çaplar teklifte değerlendirilir.",
            },
            {
                question: "Hangi malzemeler kullanılır?",
                answer: "Pirinç ve paslanmaz / metal alaşım seçenekleri ürün notlarında geçer.",
            },
            {
                question: "Fiyat nereye yazılır?",
                answer: "Adet ve malzeme netleşince yazılı teklifte bildirilir.",
            },
        ],
    },
    "miknatisli-magnet": {
        slug: "miknatisli-magnet",
        sections: [
            {
                heading: "Mıknatıslı magnet ve UV metal poster",
                paragraphs: [
                    "Bu hat, UV baskılı dekoratif metal posterler ve mıknatıslı magnet üretimini kapsar. Veral'in üçüncü / perakende odaklı hattı olarak anlatılır; ana imalat odağı dosya teli ve takvim tenekesi olmakla birlikte UV metal levha ve mıknatıslı montajlı posterler Alsancak atölyesinde üretilir.",
                    "SSS içeriğine göre üretim hattında 1200x1200 DPI endüstriyel piezoelektrik UV baskı kullanılır. Baskı anında UV ile kürlenen pigment mürekkepler ve koruyucu mat vernik ile güneş ışığı, nem ve çizilmeye karşı dayanım hedeflenir. Montajda N35 sınıfı neodimyum mıknatıs ve 3M VHB yapışkanlı manyetik ped tarif edilir; 1.5 mm kalınlığındaki metal poster için vida veya matkap gerekmediği belirtilir.",
                ],
            },
            {
                heading: "Sipariş ve kullanım alanları",
                paragraphs: [
                    "Kurumsal promosyon, kafe / ofis dekorasyonu, hediyelik seri ve özel tasarım UV baskı projeleri tipik kullanımlardır. Siparişte ölçü, görsel dosya (veya tasarım notu), adet ve montaj tipi (mıknatıslı poster / magnet) iletilir. Fiyat bu sayfada yoktur; teklif usulü çalışılır.",
                    "Atölye: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir; +90 507 165 13 15. Kuruluş 1986. Küçük adet ve seri üretim aynı teklif sürecine dahildir. Renk ömrü için sitede 'ömür boyu renk' ifadesi geçer; garanti sözleşmesi metni teklifte ayrıca belirtilir — burada süre uydurulmaz.",
                ],
            },
            {
                heading: "Teknik sınırlar",
                paragraphs: [
                    "Maksimum panel boyutu ve minimum adet TODO(onay): teklif aşamasında netleştirilir; bu metinde sayısal limit yazılmaz. Dış mekan kullanımında vernik ve montaj yüzeyi müşteri şartnamesine göre seçilir. Gönderilen baskı dosyasının renk profili (CMYK / RGB) onay baskısından önce kontrol edilir.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Mıknatıslı magnet / magnetik aksesuar siparişlerinde ölçü, adet ve kullanım yüzeyi (buzdolabı, metal pano vb.) teklif için yeterlidir. Manyetik kuvvet sayısal değeri sitede yoksa burada uydurulmaz; TODO(onay) ile ölçüm istenirse ayrıca konuşulur. Baskı veya logo ihtiyacı varsa matbaa işi ayrı süreçtir.",
                    "Üretim Alsancak atölyesinde planlanır. Numune onayı sonrası seri üretim ve paketleme yapılır. Fiyat adet ve ölçüye göre yazılı teklifle bildirilir. Adres 1471 Sokak No:12/A, 35220 İzmir; iletişim +90 507 165 13 15. Türkiye geneline sevkiyat kargo veya ambar ile yapılır.",
                                    "Teklif onayından sonra üretim sırası atölye planına alınır; paketleme ve sevkiyat bilgisi aynı yazışma zincirinde paylaşılır. Bu sayfa bilgilendirme amaçlıdır; bağlayıcı fiyat, stok veya termin yalnızca yazılı teklifte geçerlidir.",
                ],
            },
        ],
        orderFlow: [
            "Ölçü, adet, montaj tipi ve görsel dosya iletilir.",
            "Gerekirse onay baskısı / numune konuşulur.",
            "Yazılı teklif hazırlanır.",
            "Onay sonrası UV baskı, montaj seti ve sevkiyat planlanır.",
        ],
        useCases: [
            "Kurumsal promosyon",
            "Ev / ofis dekorasyonu",
            "Hediyelik seri üretim",
            "Özel tasarım UV baskı",
        ],
        faqs: [
            {
                question: "Duvara montaj için delik gerekir mi?",
                answer:
                    "SSS'ye göre mıknatıslı sistemde matkap veya vida gerekmez; manyetik ped duvara yapıştırılır.",
            },
            {
                question: "Baskı çözünürlüğü nedir?",
                answer: "SSS'de 1200x1200 DPI endüstriyel UV baskı belirtilir.",
            },
            {
                question: "Fiyat var mı?",
                answer: "Hayır. Ölçü ve adet sonrası yazılı teklifle bildirilir.",
            },
        ],
    },
    "giyotin-kesim": {
        slug: "giyotin-kesim",
        sections: [
            {
                heading: "Giyotin sac ve teneke ebatlama",
                paragraphs: [
                    "Giyotin sac kesim, proje ölçüsüne göre sac ve teneke plakaların fason ebatlanmasıdır. Veral Alsancak atölyesinde giyotin hat ile ölçüye özel kesim planlar. SSS'de CNC dijital arka dayamalı giyotin makas hatlarında 3.000 mm boya ve 0.15–3.00 mm kalınlığa kadar ±0.05 mm hassasiyetle çapaksız dik gönyede kesim yapıldığı yazılır.",
                    "Bu hizmet fason ebatlama odaklıdır: müşteri malzemesi veya atölyeden temin (ayrı konuşulur) ile ölçü listesine göre kesilir. Teslim süresi teklifle birlikte yazılır; fiyat bu sayfada yoktur. Teneke ebatlama, takvim tenekesi ve diğer teneke işleri için ara proses olarak da kullanılır.",
                ],
            },
            {
                heading: "Sipariş akışı",
                paragraphs: [
                    "Siparişte malzeme cinsi, kalınlık, en × boy listesi, adet ve varsa gönye / çapak beklentisi iletilir. Teknik resim veya Excel ölçü tablosu kabul edilir. Atölye adresi 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir'dir. İletişim +90 507 165 13 15.",
                    "Kapasite ve vardiya detayı TODO(onay): yayınlanmadan önce teyit edilir. Acil işler yoğunluğa göre değerlendirilir; süre garantisi bu metinde verilmez. Sevkiyat veya yerinde teslim teklifte belirtilir.",
                ],
            },
            {
                heading: "Kullanım alanları",
                paragraphs: [
                    "Sac işleme atölyeleri, teneke ebatlama ihtiyacı olan matbaa tedarikçileri, tabela / metal levha üreticileri ve fason kesim arayan imalatçılar bu hizmeti kullanır. Rulo dilimleme ayrı bir hat başlığıdır; şerit açma için /hizmetler/rulo-dilimleme sayfasına bakılır. Eski alüminyum / bakır dilimleme URL'leri rulo dilimleme sayfasına yönlendirilir.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Giyotin kesim, sac ve teneke plakaların ölçüye göre doğrusal kesimini kapsar. Atölyede işlenen malzeme ve kalınlık aralığı teklifte netleşir; bu sayfada kapasite veya makine markası uydurulmaz. Müşteri plaka getirir veya hammadde atölyeden temin edilir — hangisinin geçerli olduğu siparişte yazılır.",
                    "Ölçü listesi, adet ve kenar toleransı talebi yazılı teklif için gereklidir. Onay sonrası kesim planı Alsancak’ta uygulanır. Fiyat bu sayfada yoktur. NAP: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir; +90 507 165 13 15. Sevkiyat veya yerinde teslim seçenekleri teklifte belirtilir.",
                                    "Teklif onayından sonra üretim sırası atölye planına alınır; paketleme ve sevkiyat bilgisi aynı yazışma zincirinde paylaşılır. Bu sayfa bilgilendirme amaçlıdır; bağlayıcı fiyat, stok veya termin yalnızca yazılı teklifte geçerlidir.",
                                    "Aynı atölyede torna alt işleri ve teneke hatları paralel yürür; sipariş notunda hangi hizmetin öncelikli olduğu belirtilmelidir. Yanlış yönlendirmeyi önlemek için aluminyum veya bakır dilimleme arayanlar da rulo dilimleme sayfasındaki teklif akışını kullanır.",
                ],
            },
        ],
        orderFlow: [
            "Malzeme, kalınlık ve ölçü listesi iletilir.",
            "Gerekirse numune kesim konuşulur.",
            "Yazılı teklif ve termin hazırlanır.",
            "Kesim sonrası paketleme ve teslim planlanır.",
        ],
        useCases: [
            "Sac işleme fason ebatlama",
            "Teneke plaka ölçüye kesim",
            "Tabela / levha ön hazırlık",
            "Seri ölçü listesi kesimi",
        ],
        faqs: [
            {
                question: "Maksimum boy nedir?",
                answer: "SSS'de 3.000 mm boy belirtilir.",
            },
            {
                question: "Kalınlık aralığı nedir?",
                answer: "SSS'de 0.15–3.00 mm kalınlık ve ±0.05 mm hassasiyet yazılır.",
            },
            {
                question: "Fiyat nasıl öğrenilir?",
                answer: "Ölçü listesi sonrası yazılı teklifle bildirilir.",
            },
        ],
    },
    "rulo-dilimleme": {
        slug: "rulo-dilimleme",
        sections: [
            {
                heading: "Rulo sac dilimleme (slitting)",
                paragraphs: [
                    "Rulo sac dilimleme, bobin halindeki sacın üretim hattına uygun enlerde şeritlere ayrılması ve yeniden sarılmasıdır. Veral Alsancak tesislerinde müşteri şartnamesine göre rulo dilme hizmeti verir. SSS'de dairesel bıçaklı rulo sac dilme hattında minimum 8 mm şerit genişliği ve ±0.08 mm tolerans belirtilir.",
                    "Alüminyum ve bakır dilimleme talepleri de bu hat kapsamında değerlendirilir. Eski URL'ler /hizmetler/aluminyum-dilimleme ve /hizmetler/bakir-dilimleme artık 301 ile bu sayfaya yönlenir. Malzeme cinsi, giriş eni, çıkış şerit enleri, kalınlık ve bobin ağırlığı teklifte netleşir; fiyat burada yazılmaz.",
                ],
            },
            {
                heading: "Sipariş ve proses",
                paragraphs: [
                    "Siparişte malzeme (çelik / alüminyum / bakır vb.), kalınlık, istenen şerit enleri, metre veya kg cinsinden miktar ve sarım tercihi iletilir. Bobin müşteri tarafından getirilebilir veya tedarik ayrıca konuşulur. TODO(onay): maksimum bobin dış çapı ve hat hızı yayınlanmadan önce teyit edilir.",
                    "Atölye NAP: 1471 Sokak No:12/A, Alsancak/Konak 35220 İzmir; +90 507 165 13 15; 1986'dan beri faaliyet. Giyotin ebatlama ayrı sayfadadır; dilimleme sonrası plaka kesimi gerekiyorsa iki hizmet birlikte planlanabilir.",
                ],
            },
            {
                heading: "Kullanım alanları",
                paragraphs: [
                    "Şerit sac ile çalışan pres ve rulo form hatları, elektrik / elektronik bant üreticileri, teneke ve sac aksesuar imalatçıları tipik kullanıcılardır. Dar şerit (minimum 8 mm bandı) hassas tolerans isteyen işler için SSS'deki ±0.08 mm değeri referans alınır. Farklı tolerans talepleri teklifte yazılır.",
                ],
            },
        ,
            {
                heading: "Teklif, atölye ve sevkiyat",
                paragraphs: [
                    "Rulo dilimleme (şerit ebatlama), rulo sacın istenen enlerde dilimlenmesini ifade eder. Eski /hizmetler/aluminyum-dilimleme ve /hizmetler/bakir-dilimleme adresleri kalıcı olarak bu sayfaya yönlendirilir; alüminyum veya bakır dilimleme talepleri de aynı teklif sürecinden geçer. En, kalınlık ve metraj teklifte yazılır; sitede fiyat yoktur.",
                    "Alsancak atölyesi 1471 Sokak No:12/A adresindedir. Siparişte malzeme cinsi, en, kalınlık, metraj veya rulo adedi iletilir. TODO(onay): makine kapasitesi ve minimum metraj müşteri onayıyla yayınlanır. İletişim +90 507 165 13 15. Onay sonrası dilimleme ve sevkiyat planlanır.",
                                    "Teklif onayından sonra üretim sırası atölye planına alınır; paketleme ve sevkiyat bilgisi aynı yazışma zincirinde paylaşılır. Bu sayfa bilgilendirme amaçlıdır; bağlayıcı fiyat, stok veya termin yalnızca yazılı teklifte geçerlidir.",
                                    "Aynı atölyede torna alt işleri ve teneke hatları paralel yürür; sipariş notunda hangi hizmetin öncelikli olduğu belirtilmelidir. Yanlış yönlendirmeyi önlemek için aluminyum veya bakır dilimleme arayanlar da rulo dilimleme sayfasındaki teklif akışını kullanır.",
                ],
            },
        ],
        orderFlow: [
            "Malzeme, kalınlık, şerit enleri ve miktar iletilir.",
            "Bobin tedarik şekli (müşteri / atölye) netleştirilir.",
            "Yazılı teklif ve termin bildirilir.",
            "Dilme, sarım ve sevkiyat / teslim planlanır.",
        ],
        useCases: [
            "Şerit sac üretimi",
            "Alüminyum / bakır rulo dilme",
            "Pres hattı için dar şerit",
            "Fason slitting",
        ],
        faqs: [
            {
                question: "Minimum şerit eni nedir?",
                answer: "SSS'de minimum 8 mm şerit genişliği belirtilir.",
            },
            {
                question: "Alüminyum veya bakır dilimlenir mi?",
                answer:
                    "Evet. Eski alüminyum ve bakır dilimleme sayfaları bu rulo dilimleme sayfasına yönlendirilir.",
            },
            {
                question: "Tolerans nedir?",
                answer: "SSS'de ±0.08 mm tolerans yazılır.",
            },
        ],
    },
};

export function getHizmetLongform(slug: string): HizmetLongform | undefined {
    return HIZMET_LONGFORM[slug];
}

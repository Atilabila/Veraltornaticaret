import React from "react";
import type { Metadata } from "next";
import { absUrl } from "@/lib/site";
import Link from "next/link";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { FAQSchema } from "@/components/seo/FAQSchema";
import { ArrowRight, HelpCircle, Phone, Sparkles } from "lucide-react";
import { SssAccordion } from "@/components/atolye/SssAccordion";
import { stripInlineLinks } from "@/lib/inline-links";

export const metadata: Metadata = {
    title: "Sıkça Sorulan Sorular",
    description: "1983'ten beri İzmir Alsancak'ta toptan dosya teli, özel üretim UV metal poster, takvim tenekesi ve fason giyotin sac kesim imalatı hakkında teknik ve ticari sorular.",
    alternates: {
        canonical: absUrl("/sss"),
    },
    openGraph: {
        title: "Sıkça Sorulan Sorular | Veral Torna & Teneke Ticaret (1983)",
        description: "Toptan seri ve özel üretim dosya teli, UV metal poster, takvim tenekesi ve teknik toleranslar hakkında merak edilen soruların yanıtları.",
        url: absUrl("/sss"),
    },
};

const faqData = [
    {
        category: "Dosya Teli — Toptan Seri & Özel Üretim",
        question: "Toptan dosya teli siparişlerinde minimum sipariş miktarı (MOQ) ve ölçü seçenekleri nelerdir?",
        answer: "1983'ten beri İzmir Alsancak'taki üretim tesisimizde Plastik Takım, Metal Takım ve Akrep Tel dosya teli imalatı yapıyoruz. 14 cm ile 24 cm arası standart 80 mm A4 delik aralığına uygun toptan seri siparişlerde koli bazlı (1.000 adet ve katları) teslimat sağlıyoruz. Özel ölçü, özel kaplama veya markalı ambalajlı özel üretim taleplerinde minimum üretim partisi 10.000 adettir; tüm siparişler yazılı teklifle planlanır.",
    },
    {
        category: "Metal Poster — Toptan Seri & Özel Üretim",
        question: "Toptan seri ve özel üretim UV metal poster imalatı nasıl yapılır? Bayi ve kurumsal sipariş alıyor musunuz?",
        answer: "Bayiler, mağazalar, kurumsal promosyon ajansları, kafe, otel ve ofis projeleri için toptan seri ve özel ölçülü UV metal poster üretiyoruz. 1,5 mm metal levha üzerine 1200x1200 DPI endüstriyel UV baskı ve çizilmez mat vernik uyguluyoruz. Tüm toptan ve özel üretim talepleri ölçü, adet ve görsel sayısına göre doğrudan üretici teklifi ile planlanır.",
    },
    {
        category: "Metal Poster — Toptan Seri & Özel Üretim",
        question: "Mıknatıslı metal posterler duvara nasıl asılır? Duvarı delmek gerekir mi?",
        answer: "Kesinlikle matkap, vida veya çivi gerektirmez. Posterlerle birlikte gönderilen özel 3M VHB yapışkanlı manyetik koruyucu pedi duvara yapıştırmanız yeterlidir. Yüksek çekim gücüne sahip N35 sınıfı Neodimyum mıknatıs sistemi, 1,5 mm kalınlığındaki metal posteri sarsıntısız ve milimetrik olarak tutar; istediğiniz zaman farklı bir metal posterle saniyeler içinde değiştirebilirsiniz.",
    },
    {
        category: "Metal Poster — Toptan Seri & Özel Üretim",
        question: "Metal posterlerde UV baskı kalitesi nasıldır? Renkler solar mı veya çizilir mi?",
        answer: "Üretim hattımızda 1200x1200 DPI çözünürlüğünde endüstriyel piezoelektrik UV baskı teknolojisi kullanılmaktadır. Baskı anında ultraviyole ışıkla kürlenen özel pigment mürekkepler ve ardından uygulanan koruyucu mat vernik tabakası sayesinde metal posterler güneş ışığına, neme ve çizilmelere karşı yüksek dayanım gösterir.",
    },
    {
        category: "Toptan İmalat & Sipariş",
        question: "Takvim tenekesi imalatında hangi hammadde ve ebatlar kullanılmaktadır?",
        answer: "0,22 mm ile 0,30 mm arasında değişen yüksek korozyon direncine sahip birinci kalite elektrolitik teneke (ETP) plakalar kullanıyoruz. Özel çift kanallı büküm kalıplarımız sayesinde kağıt veya kuşe takvim kenarlarını yırtmaz veya kesmez. Matbaalar için 31 cm, 33 cm, 48 cm başta olmak üzere 20 cm'den 100 cm'ye kadar askılı veya askısız seri boy kesim yapıyoruz.",
    },
    {
        category: "Teknik Normlar & Malzeme",
        question: "Üretimleriniz hangi metalurji standartlarına (DIN/ISO) uygundur?",
        answer: "1983'ten bu yana faaliyet gösteren Veral Torna & Teneke Ticaret tesislerinde işlenen tüm elektrolitik teneke (ETP) ve TFS saclar DIN EN 10202 normlarına uygundur. Rockwell HR 30T sertlik skalasında TH-415 (T-52), TH-520 (T-61) ve TH-550 (T-65) temper derecelerinde hammadde işliyoruz. Her sevkiyat partisi için talep halinde ölçüm ve kalite raporu sunulabilmektedir.",
    },
    {
        category: "Teknik Normlar & Malzeme",
        question: "Fason giyotin kesim ve rulo dilimlemede tolerans aralığınız nedir?",
        answer: "CNC dijital arka dayamalı [giyotin makas](/hizmetler/giyotin-kesim) hatlarımızda 3.000 mm boya ve 0,15 - 3,00 mm kalınlığa kadar ±0,05 mm hassasiyetle çapaksız dik gönyede kesim yapıyoruz. Dairesel bıçaklı [rulo sac dilme](/hizmetler/rulo-dilimleme) (slitting) hattımızda ise minimum 8 mm şerit genişliğinde ±0,08 mm toleransla seri fason üretim gerçekleştiriyoruz.",
    },
    {
        category: "Lojistik & Teslimat",
        question: "Kargo ve teslimat süreci nasıl işlemektedir?",
        answer: "İzmir Alsancak 1471 Sokak No:12/A adresindeki üretim merkezimizden çıkan tüm toptan ve özel üretim ürünler, Türkiye'nin 81 iline anlaşmalı kargo firmaları veya paletli ambar lojistiği ile gönderilir. Sevk tarihi sipariş miktarına ve üretim planına göre yazılı teklifle birlikte bildirilir.",
    },
    {
        category: "Lojistik & Teslimat",
        question: "Hasarlı teslimatta ne yapmalıyım?",
        answer: "Tüm sevkiyatlarımız güçlendirilmiş kraft ambalaj, çemberli palet ve köşe koruyucularla sevk edilir. Kargo kaynaklı hasar durumunda teslimat tutanağı ile bizimle iletişime geçmeniz yeterlidir; değişim koşulları sipariş sözleşmesine göre birlikte değerlendirilir.",
    },
];

export default function SSSPage() {
    const breadcrumbs = [
        { name: "Ana Sayfa", url: "/" },
        { name: "Sıkça Sorulan Sorular", url: "/sss" },
    ];

    return (
        <main id="icerik" className="min-h-screen bg-atl-bg text-atl-text">
            <FAQSchema
                items={faqData.map((item) => ({
                    ...item,
                    answer: stripInlineLinks(item.answer),
                }))}
            />
            <Navigation />

            <div className="pt-28 pb-4 px-4 md:px-8 max-w-5xl mx-auto">
                <Breadcrumb items={breadcrumbs} className="text-atl-muted" />
            </div>

            <section className="px-4 md:px-8 max-w-5xl mx-auto pb-20 pt-4">
                <div className="mb-12 text-center sm:text-left">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-atl-brass-tint text-atl-brass border border-atl-brass/20 shadow-sm mb-4">
                        <HelpCircle className="w-3.5 h-3.5 text-atl-brass" /> DESTEK & TEKNİK BİLGİ MERKEZİ
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-display text-atl-text tracking-tight mb-4">
                        Sıkça Sorulan Sorular
                    </h1>
                    <p className="text-base md:text-lg text-atl-muted max-w-2xl font-normal leading-relaxed">
                        1983&apos;ten beri İzmir Alsancak&apos;ta sürdürdüğümüz toptan seri ve özel üretim{" "}
                        <Link href="/hizmetler/dosya-teli" className="text-atl-brass-light underline underline-offset-4 hover:text-atl-brass">
                            dosya teli
                        </Link>
                        ,{" "}
                        <Link href="/hizmetler/metal-poster" className="text-atl-brass-light underline underline-offset-4 hover:text-atl-brass">
                            UV metal poster
                        </Link>
                        , takvim tenekesi, giyotin sac kesim ve rulo dilimleme süreçlerimizle ilgili en çok merak edilen teknik ve ticari konular.
                    </p>
                </div>

                <div className="mb-16">
                    <SssAccordion items={faqData} />
                </div>

                {/* CALL TO ACTION BOX */}
                <div className="rounded-3xl border border-atl-line bg-atl-surface p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                    <div className="space-y-2 text-center md:text-left">
                        <span className="block font-sans text-xs font-semibold tracking-normal text-atl-brass">
                            Doğrudan üretici desteği (1983)
                        </span>
                        <h2 className="text-xl md:text-2xl font-display text-atl-text flex items-center gap-2 justify-center md:justify-start">
                            <Sparkles className="w-5 h-5 text-atl-brass" /> Başka bir sorunuz veya özel şartnameniz mi var?
                        </h2>
                        <p className="text-sm text-atl-muted max-w-md">
                            Toptan seri ve özel üretim talepleriniz için İzmir Alsancak atölyemizdeki imalat uzmanlarımızla doğrudan görüşebilir veya hızlı teklif formumuzu doldurabilirsiniz.
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            href="/teklif-al"
                            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-atl-brass px-6 font-sans text-sm font-semibold tracking-normal text-atl-bg shadow-sm transition-colors hover:bg-atl-brass-light"
                        >
                            <span>Hızlı Teklif Al</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                            href="https://wa.me/905071651315?text=Merhaba%2C%20toptan%20seri%20ve%20%C3%B6zel%20%C3%BCretim%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                            target="_blank"
                            rel="noopener noreferrer"
                            data-service="sss-destek"
                            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-atl-line px-5 font-sans text-sm font-semibold tracking-normal text-atl-text transition-colors hover:bg-atl-surface-2"
                        >
                            <Phone className="w-4 h-4 text-emerald-600" />
                            <span>WhatsApp Usta Hattı</span>
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

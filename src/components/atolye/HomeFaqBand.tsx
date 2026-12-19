"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { SectionHeading } from "@/components/atolye/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export const HOME_FAQS = [
    {
        question: "İzmir'de toptan dosya teli imalatı nerede yapılır?",
        answer:
            "Veral Torna & Teneke Ticaret, 1983'ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyesinde plastik takım, metal takım (14–24 cm) ve akrep tel serilerinde toptan dosya teli imalatı yapar.",
    },
    {
        question: "Toptan ve özel üretim UV metal poster siparişi nasıl verilir?",
        answer:
            "Bayi seri üretimi, kurumsal promosyon veya mekan dekorasyonu için ölçü, adet ve görsel bilginizi teklif formundan ya da WhatsApp üzerinden iletin; 1,5 mm metal levha, 1200×1200 DPI UV baskı ve N35 neodyum + 3M VHB montajlı yazılı teklif paylaşılır.",
    },
    {
        question: "Takvim tenekesi siparişi nasıl verilir?",
        answer:
            "31, 33, 48 cm veya özel ölçü, adet ve askılı/askısız tercihinizi teklif formundan veya WhatsApp üzerinden iletin; matbaa ve yayınevlerine aynı gün yazılı teklif ve termin bildirilir.",
    },
    {
        question: "İzmir dışına toptan sevkiyat yapıyor musunuz?",
        answer:
            "Evet, Alsancak atölyesinden Türkiye'nin 81 iline korumalı koli veya palet ambalajıyla kargo ve ambar üzerinden toptan sevkiyat yapılır.",
    },
];

export function HomeFaqBand() {
    return (
        <section className="border-b border-atl-line bg-atl-bg py-10 sm:py-16 lg:py-24">
            <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
                <Reveal>
                    <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-8 sm:gap-5 md:flex-row md:items-end">
                        <SectionHeading
                            eyebrow="Sık sorulanlar"
                            title="Dosya teli, UV metal poster ve seri imalat hakkında"
                            description="Toptan seri ve özel üretim süreçleri, teknik ölçüler ve Türkiye geneli sevkiyatla ilgili hızlı cevaplar."
                        />
                        <Link
                            href="/sss"
                            className="inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.2em] text-atl-brass-light hover:text-atl-text md:self-auto"
                        >
                            Tüm SSS <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </Reveal>

                <Reveal delay={0.08}>
                    <Separator className="mb-2 bg-atl-line" />
                    <Accordion type="single" collapsible className="w-full">
                        {HOME_FAQS.map((item, index) => (
                            <AccordionItem
                                key={item.question}
                                value={`faq-${index}`}
                                className="border-atl-line"
                            >
                                <AccordionTrigger className="py-5 text-left font-display text-lg text-atl-text hover:no-underline hover:text-atl-brass-light data-[state=open]:text-atl-brass-light sm:text-xl">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent className="pb-5 text-sm leading-relaxed text-atl-muted sm:text-base">
                                    {item.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </Reveal>
            </div>
        </section>
    );
}

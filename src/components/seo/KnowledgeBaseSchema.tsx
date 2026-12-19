import React from 'react';
import { absUrl, ORGANIZATION_ID, SITE_NAME } from '@/lib/site';

export const KnowledgeBaseSchema = () => {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "publisher": { "@id": ORGANIZATION_ID },
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Toptan dosya teli nerede üretilir ve teklif nasıl alınır?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Veral Torna & Teneke Ticaret olarak 1983'ten beri İzmir Alsancak 1471 Sokak No:12/A atölyemizde 14–24 cm Plastik Takım, Metal Takım ve Akrep Tel dosya telleri üretiyoruz. Toptan seri ve özel üretim siparişleri için WhatsApp veya teklif formu üzerinden ölçü ve adet paylaşarak yazılı teklif alabilirsiniz."
                }
            },
            {
                "@type": "Question",
                "name": "Toptan ve özel üretim UV baskılı metal posterler nasıl üretilir?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UV baskılı metal posterlerimiz 1,5 mm metal levha üzerine 1200x1200 DPI endüstriyel UV baskı ve çizilmez mat vernik fırın kürleme ile üretilir. N35 neodyum mıknatıs ve 3M VHB tutucu ile duvar delmeden monte edilir; bayiler, kurumsal promosyon ajansları ve mimari projeler için toptan seri ve özel ölçü üretim yapılır."
                }
            },
            {
                "@type": "Question",
                "name": "Takvim tenekesi imalatı boyutları ve üretim kapasiteniz nedir?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "DIN EN 10202 uyumlu elektrolitik teneke ile 31 cm, 33 cm ve 48 cm standart ölçülerin yanı sıra projeye özel ebatlarda takvim tenekesi üretiyoruz. Matbaa ve yayınevleri için günlük 50.000+ adet kapasiteyle seri sevkiyat yapıyoruz."
                }
            },
            {
                "@type": "Question",
                "name": "Tef zili, giyotin sac kesim, rulo dilimleme ve torna işleri yapıyor musunuz?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Evet. 38 mm tef zili seri pres imalatı, 3000 mm boya kadar ±0,05 mm CNC giyotin sac kesim, minimum 8 mm genişlikte ±0,08 mm rulo dilimleme ve Alsancak torna atölyemizde yedek parça, kalıp ve bakım işleri gerçekleştiriyoruz."
                }
            }
        ]
    };

    const productKnowledgeSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `${SITE_NAME} — Toptan Seri ve Özel Üretim Hatları (1983)`,
        "publisher": { "@id": ORGANIZATION_ID },
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Toptan Dosya Teli İmalatı",
                "url": absUrl("/hizmetler/dosya-teli"),
                "description": "14–24 cm Plastik Takım, Metal Takım ve Akrep Tel toptan dosya teli üretimi."
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Toptan ve Özel Üretim UV Metal Poster",
                "url": absUrl("/hizmetler/metal-poster"),
                "description": "1200x1200 DPI UV baskı, 1,5 mm metal levha, N35 neodyum mıknatıs + 3M VHB deliksiz montaj ile toptan ve kurumsal özel üretim."
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Takvim Tenekesi Üretimi",
                "url": absUrl("/hizmetler/takvim-tenekesi"),
                "description": "31/33/48 cm DIN EN 10202 elektrolitik teneke, günlük 50.000+ adet matbaa seri üretimi."
            },
            {
                "@type": "ListItem",
                "position": 4,
                "name": "CNC Giyotin Sac Kesim",
                "url": absUrl("/hizmetler/giyotin-kesim"),
                "description": "3000 mm boya kadar ±0,05 mm toleranslı çapaksız fason sac ve teneke ebatlama."
            },
            {
                "@type": "ListItem",
                "position": 5,
                "name": "Rulo Sac Dilimleme (Slitting)",
                "url": absUrl("/hizmetler/rulo-dilimleme"),
                "description": "Minimum 8 mm şerit eni ve ±0,08 mm toleranslı rulo sac, teneke, alüminyum ve bakır dilimleme."
            },
            {
                "@type": "ListItem",
                "position": 6,
                "name": "Tef Zili Seri Pres İmalatı",
                "url": absUrl("/hizmetler/tef-zili"),
                "description": "38 mm standart çapta pirinç ve paslanmaz tef zili seri imalatı."
            },
            {
                "@type": "ListItem",
                "position": 7,
                "name": "Torna Atölyesi",
                "url": absUrl("/hizmetler/torna"),
                "description": "Yedek parça, tamir, kalıp, makine bakım, Heli-Coil, jant ve hidrolik pres rulman işleri."
            }
        ]
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productKnowledgeSchema) }}
            />
        </>
    );
};

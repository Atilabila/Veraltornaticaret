import React from 'react';
import {
    absUrl,
    ORGANIZATION_ID,
    SITE_CLOSES,
    SITE_EMAIL,
    SITE_FOUNDING_YEAR,
    SITE_INSTAGRAM,
    SITE_MAP,
    SITE_NAME,
    SITE_OPENS,
    SITE_ORIGIN,
    SITE_PHONE_E164,
} from '@/lib/site';
import {
    AREA_SERVED_ALSANCAK_ID,
    areaServedAlsancakPlace,
} from '@/lib/schema-area';

export const LocalBusinessSchema = () => {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
            areaServedAlsancakPlace,
            {
                "@type": ["LocalBusiness", "Manufacturer"],
                "@id": ORGANIZATION_ID,
                "name": SITE_NAME,
                "legalName": SITE_NAME,
                "alternateName": ["Veral Teneke Ticaret", "Veral Teneke", "Veral Alsancak"],
                "image": [
                    absUrl("/veral-logo.png"),
                    absUrl("/images/services/giyotin-kesim.webp")
                ],
                "logo": {
                    "@type": "ImageObject",
                    "url": absUrl("/veral-logo.png")
                },
                "description": "1983'ten beri İzmir Alsancak'ta toptan seri ve özel üretim dosya teli, UV baskılı metal poster, takvim tenekesi, CNC giyotin sac kesim, rulo dilimleme, tef zili ve torna imalatçısı.",
                "url": SITE_ORIGIN,
                "telephone": SITE_PHONE_E164,
                "email": SITE_EMAIL,
                "foundingDate": SITE_FOUNDING_YEAR,
                "contactPoint": {
                    "@type": "ContactPoint",
                    "name": "Oğuzcan Veral",
                    "telephone": SITE_PHONE_E164,
                    "email": SITE_EMAIL,
                    "contactType": "customer service",
                    "areaServed": "TR",
                    "availableLanguage": "Turkish"
                },
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "1471 Sokak No:12/A",
                    "addressLocality": "Alsancak / Konak",
                    "addressRegion": "İzmir",
                    "postalCode": "35220",
                    "addressCountry": "TR"
                },
                "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 38.43809079996246,
                    "longitude": 27.15673419606917
                },
                "openingHoursSpecification": {
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday"
                    ],
                    "opens": SITE_OPENS,
                    "closes": SITE_CLOSES
                },
                "areaServed": [
                    { "@id": AREA_SERVED_ALSANCAK_ID },
                    { "@type": "City", "name": "İzmir" },
                    { "@type": "AdministrativeArea", "name": "Ege Bölgesi" },
                    { "@type": "Country", "name": "Türkiye" }
                ],
                "hasMap": SITE_MAP,
                "sameAs": [
                    SITE_INSTAGRAM
                ],
                "knowsAbout": [
                    "toptan dosya teli imalatı",
                    "UV baskılı metal poster toptan ve özel üretim",
                    "takvim tenekesi üretimi",
                    "CNC giyotin sac kesim",
                    "rulo sac dilimleme",
                    "tef zili imalatı",
                    "İzmir Alsancak torna ve metal imalat"
                ],
                "makesOffer": [
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/dosya-teli"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Toptan Dosya Teli İmalatı (14–24 cm Plastik/Metal Takım & Akrep Tel)",
                            "url": absUrl("/hizmetler/dosya-teli"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/metal-poster"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Toptan ve Özel Üretim UV Baskılı Metal Poster İmalatı",
                            "url": absUrl("/hizmetler/metal-poster"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/takvim-tenekesi"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Takvim Tenekesi (Takvim Çıtası) Seri Üretimi",
                            "url": absUrl("/hizmetler/takvim-tenekesi"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/giyotin-kesim"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "CNC Giyotin Sac Kesim",
                            "url": absUrl("/hizmetler/giyotin-kesim"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/rulo-dilimleme"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Rulo Sac Dilimleme (Slitting)",
                            "url": absUrl("/hizmetler/rulo-dilimleme"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/tef-zili"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Tef Zili Seri Pres İmalatı",
                            "url": absUrl("/hizmetler/tef-zili"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    },
                    {
                        "@type": "Offer",
                        "url": absUrl("/hizmetler/torna"),
                        "itemOffered": {
                            "@type": "Service",
                            "name": "İzmir Alsancak Torna Atölyesi",
                            "url": absUrl("/hizmetler/torna"),
                            "areaServed": { "@id": AREA_SERVED_ALSANCAK_ID }
                        }
                    }
                ]
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

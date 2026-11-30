import { SITE_ORIGIN } from "@/lib/site";

/** Shared Place node for Service.areaServed — reference by @id, do not repeat the string. */
export const AREA_SERVED_ALSANCAK_ID = `${SITE_ORIGIN}/#area-served-alsancak`;

export const areaServedAlsancakPlace = {
    "@type": "Place" as const,
    "@id": AREA_SERVED_ALSANCAK_ID,
    name: "Alsancak, İzmir",
    address: {
        "@type": "PostalAddress" as const,
        addressLocality: "Alsancak / Konak",
        addressRegion: "İzmir",
        postalCode: "35220",
        addressCountry: "TR",
    },
};

export const areaServedAlsancakRef = { "@id": AREA_SERVED_ALSANCAK_ID };

export const veralProvider = {
    "@type": "LocalBusiness" as const,
    name: "Veral Torna & Teneke Ticaret",
    url: SITE_ORIGIN,
    telephone: "+905071651315",
    address: {
        "@type": "PostalAddress" as const,
        streetAddress: "1471 Sokak No:12/A",
        addressLocality: "Alsancak / Konak",
        addressRegion: "İzmir",
        postalCode: "35220",
        addressCountry: "TR",
    },
};

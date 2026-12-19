import {
    ORGANIZATION_ID,
    SITE_EMAIL,
    SITE_FOUNDING_YEAR,
    SITE_NAME,
    SITE_ORIGIN,
    SITE_PHONE_E164,
} from "@/lib/site";

export { ORGANIZATION_ID };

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

export const organizationRef = { "@id": ORGANIZATION_ID };

export const veralProvider = {
    "@type": ["LocalBusiness", "Manufacturer"] as const,
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    foundingDate: SITE_FOUNDING_YEAR,
    telephone: SITE_PHONE_E164,
    email: SITE_EMAIL,
    address: {
        "@type": "PostalAddress" as const,
        streetAddress: "1471 Sokak No:12/A",
        addressLocality: "Alsancak / Konak",
        addressRegion: "İzmir",
        postalCode: "35220",
        addressCountry: "TR",
    },
};

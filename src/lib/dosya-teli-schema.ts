import { absUrl, SITE_ORIGIN } from "@/lib/site";
import {
    DOSYA_TELI_HUB,
    DOSYA_TELI_VARIANTS,
    dosyaTeliSizePath,
    dosyaTeliVariantPath,
    getAllDosyaTeliSizes,
    type DosyaTeliSizeRecord,
    type DosyaTeliVariant,
} from "@/content/dosya-teli";

/** Ana sayfadaki LocalBusiness / Manufacturer düğümü ile aynı kimlik. */
export const VERAL_ORG_ID = `${SITE_ORIGIN}/#organization`;

const FORBIDDEN_KEYS = new Set([
    "offers",
    "aggregaterating",
    "review",
    "reviews",
    "price",
    "pricecurrency",
]);

export function variantGroupId(variantId: string): string {
    return `${absUrl(dosyaTeliVariantPath(variantId))}#product-group`;
}

export function veralManufacturerNode() {
    return {
        "@type": ["LocalBusiness", "Manufacturer"],
        "@id": VERAL_ORG_ID,
        name: "Veral Torna & Teneke Ticaret",
        url: SITE_ORIGIN,
    };
}

function materialLabel(variant: DosyaTeliVariant): string {
    if (variant.thickness) return `${variant.stripDetail} şerit, ${variant.thickness}`;
    return `${variant.stripDetail} şerit`;
}

function additionalProperties(variant: DosyaTeliVariant, cm: number) {
    const props: Record<string, unknown>[] = [
        {
            "@type": "PropertyValue",
            name: "Uzunluk",
            value: cm,
            unitText: "cm",
        },
        {
            "@type": "PropertyValue",
            name: "Şerit malzemesi",
            value: variant.stripMaterial,
        },
    ];
    if (variant.thickness) {
        props.push({
            "@type": "PropertyValue",
            name: "Mikron",
            value: variant.thickness,
        });
    }
    props.push({
        "@type": "PropertyValue",
        name: "Varyant",
        value: variant.name,
    });
    return props;
}

export function buildDosyaTeliProductNode(record: DosyaTeliSizeRecord) {
    const path = dosyaTeliSizePath(record.variant.id, record.slug);
    return {
        "@type": "Product",
        "@id": `${absUrl(path)}#product`,
        name: record.h1,
        image: [absUrl(record.image)],
        description: record.summary,
        url: absUrl(path),
        size: `${record.cm} cm`,
        material: materialLabel(record.variant),
        brand: {
            "@type": "Brand",
            name: "Veral Torna & Teneke Ticaret",
        },
        manufacturer: { "@id": VERAL_ORG_ID },
        isVariantOf: { "@id": variantGroupId(record.variant.id) },
        additionalProperty: additionalProperties(record.variant, record.cm),
    };
}

export function buildDosyaTeliSizeGraph(record: DosyaTeliSizeRecord) {
    return {
        "@context": "https://schema.org",
        "@graph": [veralManufacturerNode(), buildDosyaTeliProductNode(record)],
    };
}

export function buildDosyaTeliVariantGraph(variant: DosyaTeliVariant) {
    return {
        "@context": "https://schema.org",
        "@graph": [
            veralManufacturerNode(),
            {
                "@type": "ProductGroup",
                "@id": variantGroupId(variant.id),
                name: variant.h1,
                description: variant.summary,
                url: absUrl(dosyaTeliVariantPath(variant.id)),
                brand: {
                    "@type": "Brand",
                    name: "Veral Torna & Teneke Ticaret",
                },
                manufacturer: { "@id": VERAL_ORG_ID },
                productGroupID: variant.id,
                variesBy: "https://schema.org/size",
                hasVariant: variant.sizes.map((size) => ({
                    "@type": "Product",
                    name: size.h1,
                    url: absUrl(dosyaTeliSizePath(variant.id, size.slug)),
                    image: [absUrl(size.image)],
                    description: size.summary,
                    size: `${size.cm} cm`,
                    material: materialLabel(variant),
                    additionalProperty: additionalProperties(variant, size.cm),
                    brand: {
                        "@type": "Brand",
                        name: "Veral Torna & Teneke Ticaret",
                    },
                    manufacturer: { "@id": VERAL_ORG_ID },
                })),
            },
        ],
    };
}

/** Hub: iki alt kategoriyi listeleyen ItemList. Boylar alt kategori sayfasındadır. */
export function buildDosyaTeliHubGraph() {
    return {
        "@context": "https://schema.org",
        "@graph": [
            veralManufacturerNode(),
            {
                "@type": "ItemList",
                name: "Dosya teli takımları",
                description: DOSYA_TELI_HUB.summary,
                url: absUrl(DOSYA_TELI_HUB.path),
                numberOfItems: DOSYA_TELI_VARIANTS.length,
                itemListElement: DOSYA_TELI_VARIANTS.map((variant, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    name: variant.h1,
                    url: absUrl(dosyaTeliVariantPath(variant.id)),
                })),
            },
        ],
    };
}

export function buildFaq(items: { question: string; answer: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };
}

export function buildDosyaTeliVariantBreadcrumb(variant: DosyaTeliVariant) {
    return breadcrumbList([
        { name: "Ana Sayfa", url: "/" },
        { name: "Üretim", url: "/hizmetler" },
        { name: "Dosya Teli", url: DOSYA_TELI_HUB.path },
        { name: variant.name, url: dosyaTeliVariantPath(variant.id) },
    ]);
}

export function buildDosyaTeliSizeBreadcrumb(record: DosyaTeliSizeRecord) {
    return breadcrumbList([
        { name: "Ana Sayfa", url: "/" },
        { name: "Üretim", url: "/hizmetler" },
        { name: "Dosya Teli", url: DOSYA_TELI_HUB.path },
        { name: record.variant.name, url: dosyaTeliVariantPath(record.variant.id) },
        { name: `${record.cm} cm`, url: dosyaTeliSizePath(record.variant.id, record.slug) },
    ]);
}

function breadcrumbList(items: { name: string; url: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absUrl(item.url),
        })),
    };
}

function walk(value: unknown, visit: (key: string) => void) {
    if (Array.isArray(value)) {
        value.forEach((item) => walk(item, visit));
        return;
    }
    if (value && typeof value === "object") {
        for (const [key, child] of Object.entries(value)) {
            visit(key);
            walk(child, visit);
        }
    }
}

/** JSON-LD'nin ayrıştığını ve uydurma teklif / puan içermediğini kontrol eder. */
export function validateDosyaTeliJsonLd(): string[] {
    const errors: string[] = [];
    const docs = [
        buildDosyaTeliHubGraph(),
        ...DOSYA_TELI_VARIANTS.flatMap((variant) => [
            buildDosyaTeliVariantGraph(variant),
            buildFaq(variant.faqs),
            buildDosyaTeliVariantBreadcrumb(variant),
        ]),
        ...getAllDosyaTeliSizes().flatMap((record) => [
            buildDosyaTeliSizeGraph(record),
            buildFaq(record.faqs),
            buildDosyaTeliSizeBreadcrumb(record),
        ]),
    ];

    docs.forEach((doc, index) => {
        let parsed: unknown;
        try {
            parsed = JSON.parse(JSON.stringify(doc));
        } catch (error) {
            errors.push(`doc ${index} JSON değil: ${String(error)}`);
            return;
        }
        const node = parsed as { "@context"?: string };
        if (node["@context"] !== "https://schema.org") {
            errors.push(`doc ${index} @context eksik`);
        }
        walk(parsed, (key) => {
            if (FORBIDDEN_KEYS.has(key.toLowerCase())) {
                errors.push(`doc ${index} yasak alan: ${key}`);
            }
        });
    });

    if (getAllDosyaTeliSizes().length !== 10) {
        errors.push(`boy sayısı ${getAllDosyaTeliSizes().length}, 10 olmalı`);
    }

    for (const record of getAllDosyaTeliSizes()) {
        const product = buildDosyaTeliProductNode(record);
        for (const field of ["name", "image", "description", "brand", "manufacturer", "size", "material"] as const) {
            if (product[field] == null || product[field] === "") {
                errors.push(`${record.variant.id}/${record.slug} Product.${field} boş`);
            }
        }
        const manufacturer = product.manufacturer as { "@id"?: string };
        if (manufacturer["@id"] !== VERAL_ORG_ID) {
            errors.push(`${record.slug} manufacturer @id uyuşmuyor`);
        }
        const parent = product.isVariantOf as { "@id"?: string };
        if (parent["@id"] !== variantGroupId(record.variant.id)) {
            errors.push(`${record.slug} isVariantOf yanlış`);
        }
        const crumb = buildDosyaTeliSizeBreadcrumb(record);
        if (crumb.itemListElement.length !== 5) {
            errors.push(`${record.slug} breadcrumb 5 öğe değil`);
        }
        const props = product.additionalProperty as { name: string; value?: unknown }[];
        if (!props.some((prop) => prop.name === "Uzunluk")) {
            errors.push(`${record.slug} Uzunluk additionalProperty yok`);
        }
        if (props.some((prop) => /bacak/i.test(prop.name))) {
            errors.push(`${record.slug} bacak property duruyor`);
        }
        const hasMikron = props.some((prop) => prop.name === "Mikron" && prop.value === "0.30 mm kalınlık");
        if (record.variant.id === "metal-takim" && !hasMikron) {
            errors.push(`${record.slug} Mikron yok`);
        }
        if (record.variant.id === "plastik-takim" && props.some((prop) => prop.name === "Mikron")) {
            errors.push(`${record.slug} plastik sayfada Mikron var`);
        }
        if (/paslanmaz/i.test(JSON.stringify(product))) {
            errors.push(`${record.slug} paslanmaz iddiası duruyor`);
        }
        if (record.faqs.length < 3) {
            errors.push(`${record.slug} FAQ 3'ten az`);
        }
    }

    return errors;
}

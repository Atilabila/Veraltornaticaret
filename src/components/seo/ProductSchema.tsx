import React from 'react';
import { absUrl, ORGANIZATION_ID, SITE_NAME, SITE_ORIGIN } from '@/lib/site';

interface ProductSchemaProps {
    product: {
        name: string;
        description: string;
        image: string;
        sku: string;
        price?: number;
        currency?: string;
        availability: 'InStock' | 'OutOfStock';
        brand?: string;
        url?: string;
    }
}

export const ProductSchema: React.FC<ProductSchemaProps> = ({ product }) => {
    const absoluteImageUrl = product.image ? absUrl(product.image) : '';
    let currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
    if (currentPath.startsWith('/product/')) {
        currentPath = currentPath.replace('/product/', '/urunler/');
    }
    const absoluteProductUrl = product.url
        ? absUrl(product.url)
        : currentPath
            ? absUrl(currentPath)
            : absUrl('/teklif-al');

    const schema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": product.name,
        "image": absoluteImageUrl ? [absoluteImageUrl] : undefined,
        "description": product.description || `${product.name} — ${SITE_NAME} Toptan Seri ve Özel Üretim`,
        "sku": product.sku,
        "mpn": product.sku,
        "brand": {
            "@type": "Brand",
            "name": product.brand || SITE_NAME
        },
        "manufacturer": {
            "@id": ORGANIZATION_ID
        },
        "offers": {
            "@type": "Offer",
            "url": absoluteProductUrl,
            "itemCondition": "https://schema.org/NewCondition",
            "availability": `https://schema.org/${product.availability}`,
            "businessFunction": "http://purl.org/goodrelations/v1#Sell",
            "seller": {
                "@type": "Organization",
                "@id": ORGANIZATION_ID,
                "name": SITE_NAME,
                "url": SITE_ORIGIN
            }
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
};

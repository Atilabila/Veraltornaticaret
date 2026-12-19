import React from "react";
import { ORGANIZATION_ID } from "@/lib/site";

export interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSchemaProps {
    items: FAQItem[];
}

export function FAQSchema({ items }: FAQSchemaProps) {
    if (!items || items.length === 0) {
        return null;
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "publisher": { "@id": ORGANIZATION_ID },
        "mainEntity": items.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer,
            },
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

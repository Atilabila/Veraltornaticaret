import { notFound } from "next/navigation";
import { getCachedProductBySlug } from "@/lib/supabase/products.server";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import { Product, PRODUCTS } from "@/lib/products";
import { PageShell } from "@/components/layout/PageShell";
import { absUrl } from "@/lib/site";

export const revalidate = 86400;

export function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        category: product.category,
        slug: product.slug,
    }));
}

// SEO için dinamik Metadata üretimi (Server Side)
export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
    const { category, slug } = await params;
    const dbProduct = await getCachedProductBySlug(slug);

    if (!dbProduct) return { title: "Ürün Bulunamadı | Veral Torna & Teneke" };

    const canonicalUrl = absUrl(`/koleksiyon/${category}/${slug}`);

    return {
        title: `${dbProduct.seo_title} | Veral Torna & Teneke`,
        description: dbProduct.seo_description,
        keywords: dbProduct.seo_keywords?.join(", ") || "",
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: dbProduct.seo_title,
            description: dbProduct.seo_description,
            url: canonicalUrl,
            images: [dbProduct.image],
        },
    };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
    const { slug } = await params;
    const dbProduct = await getCachedProductBySlug(slug);

    if (!dbProduct) {
        return notFound();
    }

    // Map DB product to Frontend Product interface
    const product: Product = {
        id: dbProduct.id,
        name: dbProduct.name,
        slug: dbProduct.slug,
        price: dbProduct.price,
        image: dbProduct.image,
        description: dbProduct.description,
        story: dbProduct.story,
        category: dbProduct.category,
        specs: {
            material: dbProduct.material,
            process: dbProduct.process,
            print: dbProduct.print,
            thickness: dbProduct.thickness,
            dims: dbProduct.dims,
            mounting: dbProduct.mounting,
        },
        seo: {
            title: dbProduct.seo_title,
            description: dbProduct.seo_description,
            keywords: dbProduct.seo_keywords || [],
        }
    };

    // JSON-LD Schema for SEO
    const jsonLd = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": product.seo?.title || product.name,
        "image": absUrl(product.image),
        "description": product.seo?.description || product.description,
        "brand": {
            "@type": "Brand",
            "name": "Veral Torna & Teneke"
        },
        "sku": product.id,
        "offers": {
            "@type": "Offer",
            "url": absUrl(`/koleksiyon/${product.category}/${product.slug}`),
            "priceCurrency": "TRY",
            "price": product.price,
            "availability": "https://schema.org/InStock",
            "itemCondition": "https://schema.org/NewCondition"
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PageShell variant="light" padded={false}>
                <ProductDetailClient product={product} />
            </PageShell>
        </>
    );
}

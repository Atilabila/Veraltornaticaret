import { revalidatePath, revalidateTag } from "next/cache";

/** Next.js 16 requires a profile; expire 0 makes the next request read fresh data. */
const IMMEDIATE = { expire: 0 } as const;

export function revalidateSiteContent() {
    revalidateTag("site-content", IMMEDIATE);
    revalidatePath("/");
    revalidatePath("/hizmetler");
    revalidatePath("/hizmetler/[slug]", "page");
    revalidatePath("/teklif-al");
    revalidatePath("/sitemap.xml");
}

export function revalidateProducts(slug?: string | null) {
    revalidateTag("products", IMMEDIATE);
    if (slug) {
        revalidateTag(`product-${slug}`, IMMEDIATE);
        revalidatePath(`/urunler/${slug}`);
    }
    revalidatePath("/koleksiyon/[category]/[slug]", "page");
    revalidatePath("/urunler/[slug]", "page");
    revalidatePath("/sitemap.xml");
}

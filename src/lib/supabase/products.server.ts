import "server-only";
import { unstable_cache } from "next/cache";
import { ProductService } from "./products.service";

/** Public product reads: cache so koleksiyon pages are not no-store on every hit. */
export function getCachedProductBySlug(slug: string) {
    return unstable_cache(
        async () => ProductService.getProductBySlug(slug),
        ["product-by-slug", slug],
        { revalidate: 86400, tags: ["products", `product-${slug}`] }
    )();
}

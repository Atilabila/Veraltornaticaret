import "server-only";
import { unstable_cache } from "next/cache";
import { ContentService } from "./content.service";
import type { SiteContent } from "@/store/useContentStore";

/** Public CMS reads: cache across requests so pages can stay static/ISR. */
export const getSiteContent = unstable_cache(
    async (): Promise<Partial<SiteContent> | null> => ContentService.getContent(),
    ["site-content-main-config"],
    { revalidate: 86400, tags: ["site-content"] }
);

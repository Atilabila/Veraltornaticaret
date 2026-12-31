import { absUrl, SITE_ORIGIN } from '@/lib/site'
import { MetadataRoute } from 'next'
import { getSiteContent } from '@/lib/supabase/content.server'
import type { SiteContent } from '@/store/useContentStore'
import { blogPosts } from '@/lib/blog-posts'
import { DOSYA_TELI_VARIANTS, dosyaTeliSizePath, dosyaTeliVariantPath } from '@/content/dosya-teli'

const PRIORITY_SERVICES: Record<string, number> = {
    'dosya-teli': 0.95,
    'metal-poster': 0.95,
    'takvim-tenekesi': 0.9,
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_ORIGIN
    // Canlı sitemap lastmod değerini koru; her istek/deploy damgası değişmesin.
    const lastMod = new Date('2026-12-27T19:46:38.670Z')

    let services: SiteContent['services'] = []

    try {
        const siteContent = await getSiteContent().catch(() => null)

        let servicesRaw = siteContent?.services || []
        if (!servicesRaw.find((s) => s.slug === 'dosya-teli')) {
            const { defaultContent } = await import('@/store/useContentStore')
            servicesRaw = defaultContent.services || []
        }
        services = servicesRaw
    } catch {
        services = []
    }

    // 1. Ana Statik Sayfalar
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: baseUrl,
            lastModified: lastMod,
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/hizmetler`,
            lastModified: lastMod,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: lastMod,
            changeFrequency: 'weekly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/sss`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/teklif-al`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/hakkimizda`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: 0.75,
        },
        {
            url: `${baseUrl}/iletisim`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: 0.75,
        },
        {
            url: `${baseUrl}/yazar/oguzcan-veral`,
            lastModified: lastMod,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/sartlar`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/gizlilik`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/kvkk`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/mesafeli-satis`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/on-bilgilendirme`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/iade-iptal`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
        {
            url: `${baseUrl}/cerez`,
            lastModified: lastMod,
            changeFrequency: 'yearly',
            priority: 0.4,
        },
    ]

    // 2. Hizmet Sayfaları (flagship metal-poster + dosya-teli 0.95 öncelikli; tek Torna hub)
    const serviceSlugSet = new Set<string>(['dosya-teli', 'metal-poster'])
    for (const service of services) {
        if (service.isActive !== false && service.slug) {
            serviceSlugSet.add(service.slug)
        }
    }

    const servicePages: MetadataRoute.Sitemap = Array.from(serviceSlugSet).map((slug) => ({
        url: absUrl(`/hizmetler/${slug}`),
        lastModified: lastMod,
        changeFrequency: 'weekly' as const,
        priority: PRIORITY_SERVICES[slug] ?? 0.8,
    }))

    // 2b. Torna tek hub (eski 8 alt sayfa 301 ile /hizmetler/torna'ya yönlendirilir)
    const tornaPages: MetadataRoute.Sitemap = [
        {
            url: absUrl('/hizmetler/torna'),
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.85,
        },
    ]

    // 2c. Dosya teli takım ve boy sayfaları (ana hub /hizmetler/dosya-teli 0.95 öncelikli)
    const dosyaTeliVariantPages: MetadataRoute.Sitemap = [
        ...DOSYA_TELI_VARIANTS.map((variant) => ({
            url: absUrl(dosyaTeliVariantPath(variant.id)),
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.85,
        })),
        ...DOSYA_TELI_VARIANTS.flatMap((variant) =>
            variant.sizes.map((size) => ({
                url: absUrl(dosyaTeliSizePath(variant.id, size.slug)),
                lastModified: lastMod,
                changeFrequency: 'weekly' as const,
                priority: 0.8,
            }))
        ),
    ]

    // 3. Blog Yazıları (dinamik olarak src/lib/blog-posts.ts kaynağından okunur)
    const blogPostPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
        url: absUrl(`/blog/${post.id}`),
        lastModified: lastMod,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    // Tekilleştirilmiş kanonik sitemap listesi
    const uniqueByUrl = new Map<string, MetadataRoute.Sitemap[number]>()
    for (const entry of [...staticPages, ...servicePages, ...dosyaTeliVariantPages, ...tornaPages, ...blogPostPages]) {
        const canonicalUrl = absUrl(entry.url)
        const existing = uniqueByUrl.get(canonicalUrl)
        if (!existing || (entry.priority ?? 0) > (existing.priority ?? 0)) {
            uniqueByUrl.set(canonicalUrl, { ...entry, url: canonicalUrl })
        }
    }

    return Array.from(uniqueByUrl.values())
}

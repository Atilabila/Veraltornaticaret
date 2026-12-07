import { SITE_ORIGIN } from '@/lib/site'
import { MetadataRoute } from 'next'
import { ContentService } from '@/lib/supabase/content.service'
import type { SiteContent } from '@/store/useContentStore'
import { getAllTornaSlugs } from '@/content/torna-pages'
import { DOSYA_TELI_HUB, DOSYA_TELI_VARIANTS, dosyaTeliSizePath, dosyaTeliVariantPath } from '@/content/dosya-teli'

// Blog gönderileri
const blogSlugs = [
    'takvim-tenekesi-imalati-izmir',
    'dosya-teli-ve-arsiv-sistemleri',
    'miknatisli-magnet-ve-metal-poster-estetigi',
    'endustriyel-metal-baski-rehberi',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = SITE_ORIGIN
    const lastMod = new Date()

    let services: SiteContent['services'] = []

    try {
        const siteContent = await ContentService.getContent().catch(() => null)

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
            priority: 0.85,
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
        }
    ]

    // 2. Hizmet Sayfaları
    const servicePages: MetadataRoute.Sitemap = services
        .filter(s => s.isActive !== false)
        .map(service => ({
            url: `${baseUrl}/hizmetler/${service.slug}`,
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }))

    // 2b. Torna hub + alt sayfalar
    const tornaPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}/hizmetler/torna`,
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.85,
        },
        ...getAllTornaSlugs().map((slug) => ({
            url: `${baseUrl}/hizmetler/torna/${slug}`,
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        })),
    ]

    // 2c. Dosya teli hub, takım sayfaları ve boy sayfaları
    const dosyaTeliPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}${DOSYA_TELI_HUB.path}`,
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.85,
        },
        ...DOSYA_TELI_VARIANTS.map((variant) => ({
            url: `${baseUrl}${dosyaTeliVariantPath(variant.id)}`,
            lastModified: lastMod,
            changeFrequency: 'weekly' as const,
            priority: 0.82,
        })),
        ...DOSYA_TELI_VARIANTS.flatMap((variant) =>
            variant.sizes.map((size) => ({
                url: `${baseUrl}${dosyaTeliSizePath(variant.id, size.slug)}`,
                lastModified: lastMod,
                changeFrequency: 'weekly' as const,
                priority: 0.8,
            }))
        ),
    ]

    const servicePagesWithoutDosyaHub = servicePages.filter(
        (page) => page.url !== `${baseUrl}${DOSYA_TELI_HUB.path}`
    )

    // 3. Blog Yazıları (E-E-A-T içerikleri)
    const blogPostPages: MetadataRoute.Sitemap = blogSlugs.map(slug => ({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: lastMod,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    return [...staticPages, ...servicePagesWithoutDosyaHub, ...dosyaTeliPages, ...tornaPages, ...blogPostPages]
}

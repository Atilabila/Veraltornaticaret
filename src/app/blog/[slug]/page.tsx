import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absUrl, SITE_ORIGIN } from "@/lib/site";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import BlogPostClient from "@/components/blog/BlogPostClient";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-posts";

const ORG_ID = `${SITE_ORIGIN}/#organization`;

export async function generateStaticParams() {
    return blogPosts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) return { title: "Rapor bulunamadı" };

    const canonicalUrl = absUrl(`/blog/${slug}`);

    return {
        title: post.title,
        description: post.excerpt,
        keywords: post.tags,
        alternates: {
            canonical: canonicalUrl,
        },
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [
                {
                    url: post.image,
                    width: 1200,
                    height: 900,
                    alt: post.title,
                },
            ],
            url: canonicalUrl,
            siteName: "Veral Torna & Teneke Ticaret",
            locale: "tr_TR",
            type: "article",
            publishedTime: post.datePublishedISO,
            modifiedTime: post.dateModifiedISO,
            authors: ["Oğuzcan Veral"],
        },
    };
}

export default async function BlogPostPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = getBlogPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const otherPosts = blogPosts
        .filter((item) => item.id !== slug)
        .slice(0, 3);

    const postUrl = absUrl(`/blog/${slug}`);
    const imageUrl = post.image.startsWith("http") ? post.image : absUrl(post.image);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Article",
                "@id": `${postUrl}#article`,
                headline: post.title,
                description: post.excerpt,
                inLanguage: "tr-TR",
                image: [imageUrl],
                datePublished: post.datePublishedISO,
                dateModified: post.dateModifiedISO,
                keywords: post.tags.join(", "),
                articleSection: post.category,
                author: {
                    "@type": "Person",
                    "@id": `${absUrl("/yazar/oguzcan-veral")}#person`,
                    name: "Oğuzcan Veral",
                    jobTitle: "İmalat Direktörü ve Teknik Editör",
                    url: absUrl("/yazar/oguzcan-veral"),
                },
                publisher: {
                    "@type": "Organization",
                    "@id": ORG_ID,
                    name: "Veral Torna & Teneke Ticaret",
                    foundingDate: "1983",
                    url: SITE_ORIGIN,
                    logo: {
                        "@type": "ImageObject",
                        url: absUrl("/veral-logo.png"),
                    },
                },
                mainEntityOfPage: {
                    "@type": "WebPage",
                    "@id": postUrl,
                },
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${postUrl}#breadcrumb`,
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Ana Sayfa",
                        item: SITE_ORIGIN,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Blog",
                        item: absUrl("/blog"),
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: post.title,
                        item: postUrl,
                    },
                ],
            },
        ],
    };

    return (
        <main id="icerik" className="min-h-screen bg-atl-bg text-atl-text">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <Navigation />

            <BlogPostClient post={post} slug={slug} otherPosts={otherPosts} />

            <Footer />
        </main>
    );
}

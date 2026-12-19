import React from "react";
import type { Metadata } from "next";
import { absUrl } from "@/lib/site";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { blogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
    title: "Teknik Raporlar ve Üretim Rehberleri",
    description:
        "1983'ten beri İzmir Alsancak'ta toptan dosya teli (plastik & metal takım, 14–24 cm), özel üretim UV metal poster, takvim tenekesi ve sac kesim teknik rehberleri.",
    alternates: {
        canonical: absUrl("/blog"),
    },
    openGraph: {
        title: "Teknik Raporlar ve Üretim Rehberleri | Veral Torna & Teneke Ticaret",
        description:
            "Toptan dosya teli seçim rehberi, 1200 DPI UV metal poster üretimi, DIN EN 10202 takvim tenekesi ve CNC giyotin sac kesim teknik bilgi bankası.",
        url: absUrl("/blog"),
        siteName: "Veral Torna & Teneke Ticaret",
        locale: "tr_TR",
        type: "website",
    },
};

const categories = [
    "TÜM KAYITLAR",
    "KIRTASİYE EKİPMANLARI",
    "DEKORASYON & SANAT",
    "ENDÜSTRİYEL İMALAT",
    "ENDÜSTRİYEL BASKI",
];

export default function BlogPage() {
    const breadcrumbs = [
        { name: "Ana Sayfa", url: "/" },
        { name: "Teknik Raporlar & Blog", url: "/blog" },
    ];

    return (
        <main id="icerik" className="min-h-screen bg-atl-bg text-atl-text">
            <Navigation />

            {/* Breadcrumb Bar */}
            <div className="mx-auto max-w-7xl px-4 pb-4 pt-28 md:px-8">
                <Breadcrumb items={breadcrumbs} className="text-atl-muted" />
            </div>

            {/* Blog List Client Container */}
            <BlogListClient posts={blogPosts} categories={categories} />

            <Footer />
        </main>
    );
}

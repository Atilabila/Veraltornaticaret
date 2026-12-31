/** @type {import('next').NextConfig} */
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default {
    // Force tracing to this repo so a parent lockfile cannot steal the root.
    outputFileTracingRoot: projectRoot,
    // Kök /bakir-dilimleme/ gibi URL'lerde otomatik slash-strip ara 308 yapmasın;
    // redirects() kuralları tek adımda /hizmetler/rulo-dilimleme'ye gitsin.
    // Diğer alt sayfa trailing-slash istekleri aşağıdaki /:path+/ kuralıyla 308 alır.
    skipTrailingSlashRedirect: true,
    skipProxyUrlNormalize: true,
    typescript: {
        ignoreBuildErrors: true,
    },
    compress: true,
    poweredByHeader: false,
    experimental: {
        optimizePackageImports: ["lucide-react"],
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "wswlhtglwpyragymrdhl.supabase.co",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "i.ibb.co",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "i.imgur.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "drive.google.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "lh3.googleusercontent.com",
                port: "",
                pathname: "/**",
            },
            {
                protocol: "https",
                hostname: "www.etias.com.tr",
                port: "",
                pathname: "/**",
            },
        ],
        formats: ["image/avif", "image/webp"],
        minimumCacheTTL: 31536000,
        dangerouslyAllowSVG: true,
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    {
                        key: "Strict-Transport-Security",
                        value: "max-age=63072000; includeSubDomains; preload",
                    },
                ],
            },
        ];
    },
    async redirects() {
        return [
            {
                source: '/product/:slug',
                destination: '/urunler/:slug',
                permanent: true,
            },
            {
                source: '/hizmetler/aluminyum-dilimleme',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            {
                source: '/hizmetler/bakir-dilimleme',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            // Kök eski URL'ler: tek adımda rulo (trailing slash varyantları ayrı — ara 308 olmasın)
            {
                source: '/aluminyum-dilimleme',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            {
                source: '/aluminyum-dilimleme/',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            {
                source: '/bakir-dilimleme',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            {
                source: '/bakir-dilimleme/',
                destination: '/hizmetler/rulo-dilimleme',
                permanent: true,
            },
            // Torna alt sayfalarını tek hub'a kalıcı 301 ile birleştir
            {
                source: '/hizmetler/torna/:slug',
                destination: '/hizmetler/torna',
                statusCode: 301,
            },
            {
                source: '/hizmetler/torna/:slug/',
                destination: '/hizmetler/torna',
                statusCode: 301,
            },
            // Eski koşullar URL'si → şartlar
            {
                source: '/kosullar',
                destination: '/sartlar',
                statusCode: 301,
            },
            {
                source: '/kosullar/',
                destination: '/sartlar',
                statusCode: 301,
            },
            // skipTrailingSlashRedirect açıkken alt sayfa sondaki / için tek adım 308.
            {
                source: '/:path+/',
                destination: '/:path+',
                permanent: true,
            },
        ]
    },
};

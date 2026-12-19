"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { SERVICE_IMAGES, serviceImageAlt, serviceImageFit } from "@/lib/service-stock-images";
import { ImageLightbox } from "@/components/media/ImageLightbox";

const HERO_SLIDES = [
    {
        src: SERVICE_IMAGES.dosyaTeli,
        caption: "Toptan dosya teli imalatı — 14–24 cm & akrep tel",
        href: "/hizmetler/dosya-teli",
    },
    {
        src: SERVICE_IMAGES.metalPoster,
        caption: "Toptan & özel üretim 1200 DPI UV metal poster",
        href: "/hizmetler/metal-poster",
    },
    {
        src: SERVICE_IMAGES.takvimTeneke,
        caption: "Takvim tenekesi seri üretimi — 31, 33, 48 cm",
        href: "/hizmetler/takvim-tenekesi",
    },
    {
        src: SERVICE_IMAGES.coilSlit,
        caption: "Rulo sac, alüminyum & bakır dilimleme",
        href: "/hizmetler/rulo-dilimleme",
    },
    {
        src: SERVICE_IMAGES.tefZili,
        caption: "Tef zili pres imalatı — 38 mm",
        href: "/hizmetler/tef-zili",
    },
    {
        src: SERVICE_IMAGES.giyotinCut,
        caption: "Giyotin sac kesim — ±0,05 mm tolerans",
        href: "/hizmetler/giyotin-kesim",
    },
] as const;

const FLAGSHIP_SEARCHED_SERVICES = [
    { label: "Toptan dosya teli imalatı", href: "/hizmetler/dosya-teli" },
    { label: "UV metal poster imalatı", href: "/hizmetler/metal-poster" },
    { label: "Takvim tenekesi üretimi", href: "/hizmetler/takvim-tenekesi" },
    { label: "Giyotin sac kesim", href: "/hizmetler/giyotin-kesim" },
    { label: "Rulo dilimleme", href: "/hizmetler/rulo-dilimleme" },
    { label: "Tef zili üretimi", href: "/hizmetler/tef-zili" },
    { label: "Torna atölyesi", href: "/hizmetler/torna" },
] as const;

const STATS = [
    { label: "Kuruluş", value: "1983 · İzmir" },
    { label: "Üretim Modeli", value: "Toptan & özel" },
    { label: "Sipariş", value: "Yazılı teklif" },
    { label: "Sevkiyat", value: "Türkiye geneli" },
];

export function AtolyeHero() {
    const reduceMotion = useReducedMotion();
    const [textIndex, setTextIndex] = useState(0);
    const [slideIndex, setSlideIndex] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;
        const textId = window.setInterval(() => {
            setTextIndex((current) => (current + 1) % FLAGSHIP_SEARCHED_SERVICES.length);
        }, 2800);
        const slideId = window.setInterval(() => {
            setSlideIndex((current) => (current + 1) % HERO_SLIDES.length);
        }, 4200);
        return () => {
            window.clearInterval(textId);
            window.clearInterval(slideId);
        };
    }, [reduceMotion]);

    const activeSlide = HERO_SLIDES[slideIndex];
    const activeAlt = serviceImageAlt(activeSlide.src, activeSlide.caption);
    const marqueeItems = [...FLAGSHIP_SEARCHED_SERVICES, ...FLAGSHIP_SEARCHED_SERVICES];

    return (
        <section className="atl-grain relative overflow-hidden border-b border-atl-line">
            <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
                <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-atl-brass/10 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-atl-brass/5 blur-3xl" />
            </div>

            <div className="relative mx-auto grid max-w-[1400px] gap-5 px-4 pb-6 pt-20 sm:gap-8 sm:px-6 sm:pb-8 sm:pt-28 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:pb-14 lg:pt-40">
                <div className="order-2 lg:order-1 lg:col-span-6">
                    <span className="atl-rise inline-flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-brass">
                        <span className="h-px w-6 bg-atl-brass sm:w-8" aria-hidden />
                        1983&apos;ten beri İzmir Alsancak · Toptan seri &amp; özel üretim
                    </span>
                    <h1 className="atl-rise atl-rise-2 mt-3 font-display text-4xl text-atl-text sm:mt-5 sm:text-5xl xl:text-6xl">
                        Toptan{" "}
                        <em className="not-italic text-atl-brass-light">dosya teli</em>{" "}
                        ve{" "}
                        <em className="not-italic text-atl-brass-light">UV metal poster</em>{" "}
                        imalatı
                    </h1>
                    <p className="atl-rise atl-rise-3 mt-4 max-w-xl text-base leading-relaxed text-atl-muted sm:mt-5 sm:text-lg">
                        Veral Torna &amp; Teneke Ticaret; 1983&apos;ten beri İzmir Alsancak atölyesinde plastik &amp; metal takım dosya teli (14–24 cm, akrep tel), 1200 DPI UV metal poster, takvim tenekesi, giyotin kesim ve rulo dilimleme üretimi yapar. Toptan seri ve özel üretim için yazılı teklif alın.
                    </p>
                    <div className="atl-rise atl-rise-3 mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                        <Link href="/teklif-al" className="btn-brass w-full min-h-12 sm:w-auto">
                            Toptan &amp; özel üretim teklifi al <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link href="/hizmetler/dosya-teli" className="btn-ghost-metal w-full min-h-12 sm:w-auto">
                            Dosya Teli
                        </Link>
                        <Link href="/hizmetler/metal-poster" className="btn-ghost-metal w-full min-h-12 sm:w-auto">
                            UV Metal Poster
                        </Link>
                    </div>

                    {/* Mobile: fade rotator · Desktop: horizontal marquee */}
                    <div className="atl-rise atl-rise-4 mt-5 border-t border-atl-line pt-4 sm:mt-8 sm:pt-5">
                        <div className="flex min-h-[2.25rem] flex-wrap items-center gap-x-3 gap-y-1 lg:hidden">
                            <span className="font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-muted">
                                Üretim hattı
                            </span>
                            <span aria-hidden className="hidden text-atl-line sm:inline">|</span>
                            {reduceMotion ? (
                                <Link
                                    href={FLAGSHIP_SEARCHED_SERVICES[0].href}
                                    className="font-display text-xl text-atl-brass-light hover:text-atl-text sm:text-2xl"
                                >
                                    {FLAGSHIP_SEARCHED_SERVICES[0].label}
                                </Link>
                            ) : (
                                <AnimatePresence initial={false} mode="wait">
                                    <m.span
                                        key={FLAGSHIP_SEARCHED_SERVICES[textIndex].label}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.28 }}
                                        className="font-display text-xl text-atl-brass-light sm:text-2xl"
                                    >
                                        <Link href={FLAGSHIP_SEARCHED_SERVICES[textIndex].href} className="hover:text-atl-text">
                                            {FLAGSHIP_SEARCHED_SERVICES[textIndex].label}
                                        </Link>
                                    </m.span>
                                </AnimatePresence>
                            )}
                        </div>

                        <div className="hidden lg:block">
                            <div className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-muted">
                                Öne çıkan üretim hatları
                            </div>
                            {reduceMotion ? (
                                <div className="flex flex-wrap gap-x-6 gap-y-2">
                                    {FLAGSHIP_SEARCHED_SERVICES.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="font-display text-xl text-atl-brass-light transition-colors hover:text-atl-text"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="atl-marquee overflow-hidden">
                                    <div className="atl-marquee-track flex w-max items-center gap-10">
                                        {marqueeItems.map((item, i) => (
                                            <Link
                                                key={`${item.href}-${i}`}
                                                href={item.href}
                                                className="shrink-0 font-display text-2xl text-atl-brass-light transition-colors hover:text-atl-text"
                                            >
                                                {item.label}
                                                <span aria-hidden className="ml-10 text-atl-line">
                                                    ·
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <figure className="atl-rise atl-rise-2 relative order-1 lg:order-2 lg:col-span-6">
                    <div className="atl-vignette relative aspect-[16/10] overflow-hidden border border-atl-line bg-atl-surface sm:aspect-[4/3]">
                        <ImageLightbox
                            src={activeSlide.src}
                            alt={activeAlt}
                            className="absolute inset-0 z-0 h-full"
                        >
                            <AnimatePresence initial={false} mode="wait">
                                <m.div
                                    key={activeSlide.src}
                                    initial={reduceMotion ? false : { opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={reduceMotion ? undefined : { opacity: 0 }}
                                    transition={{ duration: 0.45 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={activeSlide.src}
                                        alt={activeAlt}
                                        fill
                                        priority
                                        loading="eager"
                                        sizes="(min-width: 1024px) 640px, 92vw"
                                        className={serviceImageFit(activeSlide.src)}
                                    />
                                </m.div>
                            </AnimatePresence>
                        </ImageLightbox>
                        <span aria-hidden className="pointer-events-none absolute left-3 top-3 z-[2] h-5 w-5 border-l border-t border-atl-brass" />
                        <span aria-hidden className="pointer-events-none absolute right-3 top-3 z-[2] h-5 w-5 border-r border-t border-atl-brass" />
                        <span aria-hidden className="pointer-events-none absolute bottom-3 left-3 z-[2] h-5 w-5 border-b border-l border-atl-brass" />
                        <span aria-hidden className="pointer-events-none absolute bottom-3 right-3 z-[2] h-5 w-5 border-b border-r border-atl-brass" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/80 via-black/30 to-transparent p-3.5 sm:p-5">
                            <p className="font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-brass-light">
                                {activeSlide.caption}
                            </p>
                            <div className="pointer-events-auto mt-2.5 flex gap-1.5" role="tablist" aria-label="Atölye görselleri">
                                {HERO_SLIDES.map((slide, i) => (
                                    <button
                                        key={slide.src}
                                        type="button"
                                        role="tab"
                                        aria-selected={i === slideIndex}
                                        onClick={() => setSlideIndex(i)}
                                        className={`h-1.5 flex-1 transition-colors ${i === slideIndex ? "bg-atl-brass" : "bg-white/25"}`}
                                        aria-label={slide.caption}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </figure>
            </div>

            <div className="atl-band-lift relative border-t border-atl-line">
                <dl className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-atl-line sm:grid-cols-4 sm:divide-y-0">
                    {STATS.map((stat) => (
                        <div key={stat.label} className="px-3.5 py-4 sm:px-6 sm:py-6 lg:px-12">
                            <dt className="font-sans text-xs font-semibold uppercase tracking-[0.05em] text-atl-muted">{stat.label}</dt>
                            <dd className="mt-1 font-display text-lg text-atl-text sm:mt-1.5 sm:text-xl md:text-2xl">{stat.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

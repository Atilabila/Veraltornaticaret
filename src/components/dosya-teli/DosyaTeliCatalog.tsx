import Link from "next/link";
import Image from "next/image";
import { DOSYA_TELI_VARIANTS, dosyaTeliSizePath, dosyaTeliVariantPath } from "@/content/dosya-teli";
import { buildDosyaTeliHubGraph } from "@/lib/dosya-teli-schema";
import { PageContainer } from "@/components/layout/PageContainer";

export function DosyaTeliCatalog() {
    const schema = buildDosyaTeliHubGraph();

    return (
        <section id="boylar" className="scroll-mt-28 border-b border-atl-line bg-atl-surface py-16 lg:py-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
            <PageContainer>
                <h2 className="mb-3 font-display text-3xl text-atl-text">Dosya teli takımları ve boylar</h2>
                <p className="mb-10 max-w-3xl text-base leading-relaxed text-atl-muted">
                    Önce takım seçilir, sonra boy. Plastik takımda şerit beyaz plastiktir. Metal takımda şerit
                    fırçalanmış metaldir. İkisinde de iki paslanmaz çelik bacak vardır. Her takımın ve her boyun
                    kendi sayfası vardır. Fiyat, adet ve bacak boyu yazılı teklifte netleşir.
                </p>
                <div className="space-y-14">
                    {DOSYA_TELI_VARIANTS.map((variant) => (
                        <div key={variant.id}>
                            <h3 className="mb-2 font-display text-2xl text-atl-text">
                                <Link
                                    href={dosyaTeliVariantPath(variant.id)}
                                    className="hover:text-[var(--color-brand-accent)]"
                                >
                                    {variant.name}
                                </Link>
                            </h3>
                            <p className="mb-6 max-w-2xl text-sm leading-relaxed text-atl-muted">{variant.cardText}</p>
                            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                                {variant.sizes.map((size) => (
                                    <li key={size.slug}>
                                        <Link
                                            href={dosyaTeliSizePath(variant.id, size.slug)}
                                            className="group flex h-full flex-col border border-atl-line bg-atl-bg transition-colors hover:border-[var(--color-brand-accent)]"
                                        >
                                            <span className="relative aspect-square overflow-hidden bg-neutral-950">
                                                <Image
                                                    src={size.image}
                                                    alt={size.imageAlt}
                                                    fill
                                                    sizes="(min-width: 1280px) 240px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                                                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                                                />
                                            </span>
                                            <span className="flex flex-1 flex-col p-4">
                                                <span className="mb-1 text-lg font-bold text-atl-text group-hover:text-[var(--color-brand-accent)]">
                                                    {size.cm} cm
                                                </span>
                                                <span className="text-sm leading-relaxed text-atl-muted">{size.cardText}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </PageContainer>
        </section>
    );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AuthorCard } from "@/components/blog/AuthorCard";
import { WorkshopZoomFrame } from "@/components/media/WorkshopZoomFrame";

const MATERIAL_ROWS = [
    {
        material: "DKP sac",
        scope: "Fason plaka ebatlama",
        note: "Bıçak boşluğu malzeme kalınlığına göre ayarlanır",
    },
    {
        material: "Galvaniz sac",
        scope: "Fason plaka ebatlama",
        note: "Çapaksız, dik gönye kesim",
    },
    {
        material: "Paslanmaz sac",
        scope: "Fason plaka ebatlama",
        note: "Malzemeye uygun bıçak boşluğu ile ezilmeden kesim",
    },
    {
        material: "Elektrolitik teneke",
        scope: "Plaka ebatlama",
        note: "Matbaa ve ambalaj tedarikçileri için teneke kesimi",
    },
    {
        material: "Alüminyum levha",
        scope: "Fason plaka ebatlama",
        note: "Hat kapasitesi içindeki levhalar proje ölçüsüne göre kesilir",
    },
] as const;

const WORKSHOP_EVIDENCE = [
    {
        src: "/images/services/giyotin-kesim.webp",
        alt: "İzmir Alsancak atölyesinde ±0,05 mm toleranslı fason giyotin sac ve teneke kesim hattı",
        caption: "Alsancak atölyesi CNC dijital arka dayamalı giyotin makas hattı",
    },
    {
        src: "/images/veral-atolye-kepenk.webp",
        alt: "1983'ten beri İzmir Alsancak 1471 Sokak No:12/A adresindeki Veral Torna & Teneke Ticaret atölyesi",
        caption: "1471 Sokak No:12/A, Alsancak / İzmir — 1983’ten beri aktif üretim atölyesi",
    },
    {
        src: "/images/services/rulo-dilimleme.webp",
        alt: "Minimum 8 mm şerit genişliğinde rulo sac, alüminyum ve bakır dilimleme (slitting) hattı",
        caption: "Rulo malzemede ön şerit açma için dilimleme hattı ile entegre planlama",
    },
] as const;

const RELATED_LINKS = [
    {
        href: "/hizmetler/rulo-dilimleme",
        label: "Rulo sac dilimleme",
        text: "Bobin malzemede giyotin öncesi şerit açma ve sarım.",
    },
    {
        href: "/hizmetler/metal-poster",
        label: "UV metal poster imalatı",
        text: "Metal poster levhalarının özel ölçüde ebatlanması.",
    },
    {
        href: "/hizmetler/takvim-tenekesi",
        label: "Takvim tenekesi imalatı",
        text: "Elektrolitik teneke plaka kesimi sonrası seri çıta üretimi.",
    },
    {
        href: "/blog/giyotin-sac-kesim-ve-tolerans-standartlari",
        label: "Giyotin kesim tolerans rehberi",
        text: "Çapaksız gönye, kalınlık aralığı ve fason sipariş hazırlığı.",
    },
] as const;

export function GiyotinKesimEvidence() {
    return (
        <div className="space-y-12">
            <div className="space-y-4">
                <h2 className="font-display text-2xl text-atl-text">
                    Malzeme, kalınlık ve kesim kapsamı
                </h2>
                <p className="text-base leading-relaxed text-atl-muted">
                    Alsancak hattında DKP, galvaniz, paslanmaz, elektrolitik teneke ve alüminyum
                    levhalar 0,15–3,00 mm kalınlık ve 3.000 mm boya kadar ±0,05 mm toleransla
                    ebatlanır. Sipariş kalınlığı ve ölçü listesi iş emrinde netleştirilir.
                </p>
                <div className="overflow-x-auto border border-atl-line">
                    <table className="min-w-full text-left text-sm">
                        <caption className="sr-only">
                            Giyotin kesim malzeme ve kapsam özeti
                        </caption>
                        <thead className="bg-atl-bg text-xs font-mono uppercase tracking-wider text-atl-muted">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Malzeme</th>
                                <th className="px-4 py-3 font-semibold">Kesim kapsamı</th>
                                <th className="px-4 py-3 font-semibold">Hat notu</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MATERIAL_ROWS.map((row) => (
                                <tr key={row.material} className="border-t border-atl-line">
                                    <td className="px-4 py-3 font-semibold text-atl-text">{row.material}</td>
                                    <td className="px-4 py-3 text-atl-muted">{row.scope}</td>
                                    <td className="px-4 py-3 text-atl-muted">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-atl-muted">
                    Ortak hat kapasitesi: 3.000 mm boy · 0,15–3,00 mm kalınlık · ±0,05 mm tekrarlanabilir
                    hassasiyet. Rulo gelen malzeme için{" "}
                    <Link href="/hizmetler/rulo-dilimleme" className="font-semibold text-atl-text underline-offset-2 hover:underline">
                        rulo sac dilimleme
                    </Link>{" "}
                    hattı ile birlikte planlanır.
                </p>
            </div>

            <div className="space-y-4">
                <h2 className="font-display text-2xl text-atl-text">Atölye ve hat kanıtı</h2>
                <p className="text-base leading-relaxed text-atl-muted">
                    Kesim, İzmir Alsancak 1471 Sokak No:12/A adresindeki atölyede yapılır. Aşağıdaki
                    görseller mevcut üretim hattı ve atölye girişinden alınmıştır.
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {WORKSHOP_EVIDENCE.map((item) => (
                        <figure key={item.src} className="overflow-hidden border border-atl-line bg-atl-bg">
                            <WorkshopZoomFrame
                                src={item.src}
                                alt={item.alt}
                                sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 92vw"
                                className="relative aspect-[4/3] w-full overflow-hidden"
                            />
                            <figcaption className="border-t border-atl-line px-4 py-3 text-xs leading-relaxed text-atl-muted">
                                {item.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="font-display text-2xl text-atl-text">İlgili hizmetler ve rehber</h2>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {RELATED_LINKS.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="flex h-full flex-col border border-atl-line bg-atl-bg p-4 transition-colors hover:border-[var(--color-brand-accent)]"
                            >
                                <span className="font-semibold text-atl-text">{item.label}</span>
                                <span className="mt-1 text-sm text-atl-muted">{item.text}</span>
                                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-accent)]">
                                    Sayfayı aç <ArrowRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="space-y-3">
                <h2 className="font-display text-2xl text-atl-text">Teknik sorumlu imzası</h2>
                <p className="text-base leading-relaxed text-atl-muted">
                    Bu sayfadaki giyotin kesim kapsamı, İzmir Alsancak atölye uygulamasına göre
                    İmalat Direktörü ve Teknik Editör Oğuzcan Veral tarafından gözden geçirilir.
                </p>
                <AuthorCard />
            </div>
        </div>
    );
}

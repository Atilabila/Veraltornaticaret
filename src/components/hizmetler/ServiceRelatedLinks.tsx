import Link from "next/link";

const RELATED_BY_SLUG: Record<string, { href: string; label: string }[]> = {
    "rulo-dilimleme": [
        { href: "/hizmetler/giyotin-kesim", label: "Giyotin sac kesim" },
        { href: "/blog/giyotin-sac-kesim-ve-tolerans-standartlari", label: "Giyotin kesim tolerans rehberi" },
    ],
    "takvim-tenekesi": [
        { href: "/hizmetler/giyotin-kesim", label: "Giyotin sac ve teneke kesim" },
        { href: "/hizmetler/rulo-dilimleme", label: "Rulo sac dilimleme" },
    ],
    "miknatisli-magnet": [
        { href: "/hizmetler/giyotin-kesim", label: "Giyotin sac kesim" },
        { href: "/hizmetler/metal-poster", label: "UV metal poster imalatı" },
    ],
    "dosya-teli": [
        { href: "/hizmetler/giyotin-kesim", label: "Giyotin sac kesim" },
    ],
    "tef-zili": [
        { href: "/hizmetler/giyotin-kesim", label: "Giyotin sac kesim" },
    ],
};

export function ServiceRelatedLinks({ slug }: { slug: string }) {
    const links = RELATED_BY_SLUG[slug];
    if (!links?.length) return null;

    return (
        <div className="space-y-3 border border-atl-line bg-atl-bg p-6">
            <h2 className="font-display text-xl text-atl-text">İlgili üretim hatları</h2>
            <ul className="space-y-2 text-sm">
                {links.map((item) => (
                    <li key={item.href}>
                        <Link
                            href={item.href}
                            className="font-semibold text-atl-text underline-offset-2 hover:underline"
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

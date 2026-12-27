"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { InlineLinkedText } from "@/components/ui/InlineLinkedText";

export type SssItem = {
    category: string;
    question: string;
    answer: string;
};

export function SssAccordion({ items }: { items: SssItem[] }) {
    const [openIndices, setOpenIndices] = useState<number[]>(() =>
        items.map((_, index) => index)
    );

    const allOpen = openIndices.length === items.length;

    const toggleItem = (index: number) => {
        setOpenIndices((prev) =>
            prev.includes(index)
                ? prev.filter((i) => i !== index)
                : [...prev, index]
        );
    };

    const toggleAll = () => {
        setOpenIndices(allOpen ? [] : items.map((_, index) => index));
    };

    return (
        <div className="w-full">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-atl-muted">
                    {items.length} Teknik &amp; Ticari Soru
                </p>
                <button
                    type="button"
                    onClick={toggleAll}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-atl-line bg-atl-surface px-3.5 py-2 font-sans text-xs font-semibold text-atl-text transition-colors hover:border-atl-brass hover:text-atl-brass-light"
                >
                    <span>{allOpen ? "Tümünü Daralt" : "Tümünü Aç"}</span>
                </button>
            </div>

            <Separator className="mb-4 bg-atl-line" />

            <div className="space-y-3">
                {items.map((item, index) => {
                    const isOpen = openIndices.includes(index);
                    return (
                        <details
                            key={`${item.category}-${index}`}
                            open={isOpen}
                            className="group rounded-2xl border border-atl-line bg-atl-surface/90 transition-colors open:border-atl-brass/40"
                        >
                            <summary
                                onClick={(e) => {
                                    e.preventDefault();
                                    toggleItem(index);
                                }}
                                aria-expanded={isOpen}
                                className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-5 text-left select-none [&::-webkit-details-marker]:hidden sm:px-6"
                            >
                                <span className="space-y-1.5 pr-2">
                                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-atl-brass">
                                        {item.category}
                                    </span>
                                    <span className="block font-display text-lg leading-snug text-atl-text transition-colors group-hover:text-atl-brass-light sm:text-xl">
                                        {item.question}
                                    </span>
                                </span>
                                <ChevronDown
                                    aria-hidden
                                    className={`mt-1 h-5 w-5 shrink-0 text-atl-brass transition-transform duration-200 ${
                                        isOpen ? "rotate-180" : "rotate-0"
                                    }`}
                                />
                            </summary>
                            <div className="border-t border-atl-line/60 px-5 pb-5 pt-4 text-sm leading-relaxed text-atl-muted sm:px-6 sm:text-base">
                                <p>
                                    <InlineLinkedText text={item.answer} />
                                </p>
                            </div>
                        </details>
                    );
                })}
            </div>
        </div>
    );
}

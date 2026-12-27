import Link from "next/link";
import { parseInlineLinks } from "@/lib/inline-links";

const INLINE_LINK_CLASS =
    "text-atl-brass-light underline underline-offset-4 hover:text-atl-brass";

export function InlineLinkedText({ text }: { text: string }) {
    return (
        <>
            {parseInlineLinks(text).map((part, index) =>
                part.type === "link" ? (
                    <Link
                        key={`${part.href}-${index}`}
                        href={part.href}
                        className={INLINE_LINK_CLASS}
                    >
                        {part.value}
                    </Link>
                ) : (
                    part.value
                )
            )}
        </>
    );
}

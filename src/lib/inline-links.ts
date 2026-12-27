const INLINE_LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

export type InlineTextPart =
    | { type: "text"; value: string }
    | { type: "link"; value: string; href: string };

export function parseInlineLinks(text: string): InlineTextPart[] {
    const parts: InlineTextPart[] = [];
    const pattern = new RegExp(INLINE_LINK_PATTERN);
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(text)) !== null) {
        if (match.index > lastIndex) {
            parts.push({ type: "text", value: text.slice(lastIndex, match.index) });
        }
        parts.push({ type: "link", value: match[1], href: match[2] });
        lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
        parts.push({ type: "text", value: text.slice(lastIndex) });
    }

    return parts;
}

export function stripInlineLinks(text: string): string {
    return text.replace(INLINE_LINK_PATTERN, "$1");
}

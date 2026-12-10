const DESCRIPTION_MAX = 155;

export function blogDocumentTitle(title: string): string {
    const clean = title.replace(/\s+/g, " ").trim();
    if (clean.length >= 55) return clean;
    return `${clean} | Veral`;
}

export function blogMetaDescription(input: {
    description?: string | null;
    excerpt?: string | null;
    content?: string | null;
}): string {
    const explicit = normalizeSpace(input.description) || normalizeSpace(input.excerpt);
    if (explicit) return truncateWords(explicit, DESCRIPTION_MAX);
    return truncateWords(firstParagraph(input.content || ""), DESCRIPTION_MAX);
}

function firstParagraph(markdown: string): string {
    const lines = markdown.split(/\r?\n/);
    const parts: string[] = [];
    for (const raw of lines) {
        const line = raw.trim();
        if (!line) {
            if (parts.length) break;
            continue;
        }
        if (isHeadingLine(line)) continue;
        if (/^(giriş|giris)\s*:/i.test(line)) continue;
        parts.push(line.replace(/^[-*]\s+/, ""));
    }
    return stripMarkup(parts.join(" "));
}

function isHeadingLine(line: string): boolean {
    return /^#{1,6}\s+/.test(line) || /^<h[1-6](\s|>)/i.test(line);
}

function stripMarkup(text: string): string {
    return normalizeSpace(
        text
            .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
            .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
            .replace(/<\/?[^>]+>/g, " ")
            .replace(/[*_`]/g, "")
            .replace(/^(giriş|giris)\s*:\s*/i, "")
    );
}

function normalizeSpace(value?: string | null): string {
    return String(value || "").replace(/\s+/g, " ").trim();
}

export function truncateWords(text: string, max: number): string {
    const clean = normalizeSpace(text);
    if (clean.length <= max) return clean;
    const slice = clean.slice(0, max + 1);
    const lastSpace = slice.lastIndexOf(" ");
    return (lastSpace > 0 ? slice.slice(0, lastSpace) : clean.slice(0, max)).trim();
}

import assert from "node:assert/strict";
import test from "node:test";
import { blogDocumentTitle, blogMetaDescription } from "./blog-meta";

const takvim = `
## Giriş: Takvim Yayıncılığının Omurgası

Yılın son çeyreği geldiğinde, matbaalar ve yayınevleri için en kritik ürünlerden biri **takvim tenekesi** haline gelir.
`;

const rulo = `
## Rulo Sac Dilimlemede Hassasiyet Kriterleri

Matbaa, ambalaj ve kırtasiye sektörleri için geniş rulo tenekelerin istenilen genişlikte dar şeritlere ayrılması yüksek hassasiyet gerektiren bir slitting operasyonudur.
`;

const giyotin = `
## Hassas Sac Kesiminde Temel Mühendislik

Endüstriyel parça üretiminde ilk operasyon sacın doğru gönyede ve çapaksız ebatlanmasıdır.
`;

test("başlık 55 karakter ve üzerindeyse ek yok", () => {
    const title = "CNC Giyotin Sac Kesiminde Tolerans ve Çapaksız Gönye Kriterleri";
    assert.ok(title.length >= 55);
    assert.equal(blogDocumentTitle(title), title);
});

test("kısa başlığa yalnız | Veral eklenir", () => {
    assert.equal(blogDocumentTitle("Kısa başlık"), "Kısa başlık | Veral");
});

test("excerpt varsa gövde başlığı kullanılmaz", () => {
    const description = blogMetaDescription({
        excerpt: "Dairesel çelik disk bıçaklarla rulo dilme özeti.",
        content: takvim,
    });
    assert.equal(description, "Dairesel çelik disk bıçaklarla rulo dilme özeti.");
    assert.equal(description.includes("\n"), false);
});

test("excerpt yoksa ilk paragraf, başlık ve Giriş satırı atılır", () => {
    for (const content of [takvim, rulo, giyotin]) {
        const description = blogMetaDescription({ content });
        assert.equal(description.includes("\n"), false);
        assert.equal(/^#/.test(description), false);
        assert.equal(/^Giriş:/i.test(description), false);
        assert.ok(description.length > 0);
        assert.ok(description.length <= 155);
    }
    assert.match(blogMetaDescription({ content: takvim }), /^Yılın son çeyreği/);
    assert.match(blogMetaDescription({ content: rulo }), /^Matbaa, ambalaj/);
    assert.match(blogMetaDescription({ content: giyotin }), /^Endüstriyel parça/);
});

test("gövde 155 karakteri kelime sınırında keser", () => {
    const content = `## Başlık\n\n${"kelime ".repeat(40)}`;
    const description = blogMetaDescription({ content });
    assert.ok(description.length <= 155);
    assert.equal(description.endsWith(" "), false);
    assert.match(description, /kelime$/);
});

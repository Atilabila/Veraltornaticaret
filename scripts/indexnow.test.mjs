import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
    buildPayload,
    chunkUrls,
    filterIndexableUrls,
    findIndexNowKey,
    parseSitemapLocs,
    SITE_ORIGIN,
} from "./indexnow.mjs";

const KEY = "221c07c0ab03c665a43f39d517b3e7d6";

test("site haritasındaki loc adreslerini çözer", () => {
    const xml = `<?xml version="1.0"?>
<urlset>
  <loc>https://www.veralteneketicaret.com/mesafeli-satis</loc>
  <loc>https://www.veralteneketicaret.com/blog?q=a&amp;b=1</loc>
</urlset>`;
    assert.deepEqual(parseSitemapLocs(xml), [
        "https://www.veralteneketicaret.com/mesafeli-satis",
        "https://www.veralteneketicaret.com/blog?q=a&b=1",
    ]);
});

test("yalnız aynı hosttaki açık sayfaları bırakır", () => {
    const urls = filterIndexableUrls([
        `${SITE_ORIGIN}/hizmetler/`,
        `${SITE_ORIGIN}/hizmetler/`,
        `${SITE_ORIGIN}/admin/urunler`,
        `${SITE_ORIGIN}/siparis/abc`,
        `${SITE_ORIGIN}/api/admin/x`,
        "http://www.veralteneketicaret.com/blog",
        "https://veralteneketicaret.com/blog",
        "https://evil.example/hizmetler",
        "not a url",
        `${SITE_ORIGIN}/blog/yazi?utm=1#bolum`,
    ]);
    assert.deepEqual(urls, [
        `${SITE_ORIGIN}/hizmetler`,
        `${SITE_ORIGIN}/blog/yazi`,
    ]);
});

test("anahtar dosyası adı ve içeriği aynı olmalı", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "indexnow-"));
    try {
        writeFileSync(path.join(dir, `${KEY}.txt`), `${KEY}\n`);
        const found = findIndexNowKey(dir);
        assert.equal(found.key, KEY);
        assert.equal(found.keyLocation, `${SITE_ORIGIN}/${KEY}.txt`);
        writeFileSync(path.join(dir, "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.txt"), "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb");
        assert.throws(() => findIndexNowKey(dir), /tam bir 32/);
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test("repodaki anahtar dosyası okunur ve bildirim gövdesi hostu kilitler", () => {
    const keyInfo = findIndexNowKey();
    assert.equal(keyInfo.filename, `${KEY}.txt`);
    const payload = buildPayload(keyInfo, [`${SITE_ORIGIN}/sss`]);
    assert.equal(payload.host, "www.veralteneketicaret.com");
    assert.equal(payload.keyLocation, `${SITE_ORIGIN}/${KEY}.txt`);
    assert.deepEqual(payload.urlList, [`${SITE_ORIGIN}/sss`]);
    assert.equal(chunkUrls(["a", "b", "c"], 2).length, 2);
});

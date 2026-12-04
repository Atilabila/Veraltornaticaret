# IndexNow

Bing, Yandex ve diğer IndexNow katılımcılarına site haritasındaki adresleri bildirir. Anahtar gizlenmez: motor, kökteki dosyayı okuyarak siteyi doğrular.

Anahtar dosyası: `public/221c07c0ab03c665a43f39d517b3e7d6.txt`  
Canlı adres: `https://www.veralteneketicaret.com/221c07c0ab03c665a43f39d517b3e7d6.txt`

Dosyanın içinde yalnız anahtarın kendisi vardır. İçerik dosya adıyla aynı olmalıdır.

## Ne zaman

Bildirim, anahtar dosyası üretimde 200 dönüp anahtarı verdikten sonra çalışır. `npm run build` içine bağlanmaz: derleme bitmeden dosya henüz yayında değildir, IndexNow anahtarı doğrulayamaz.

## Elle

```bash
npm run indexnow -- --dry-run
npm run indexnow
```

`--dry-run` IndexNow’a POST yapmaz ve anahtar URL’sini kontrol etmez. Adres verilmezse canlı site haritasını okur; `--sitemap` bir dosya yolu da olabilir.

Yayın sonrası tam liste:

```bash
npm run indexnow
```

Betik `https://www.veralteneketicaret.com/sitemap.xml` okur. Yalnız `https://www.veralteneketicaret.com` adresleri gider. `/admin`, `/api`, `/hesabim`, `/siparis` ve benzeri yollar elenir. Sorgu ve parça atılır. Önce anahtar URL’si kontrol edilir; uyuşmazsa POST yapılmaz.

Tek sayfa:

```bash
node scripts/indexnow.mjs https://www.veralteneketicaret.com/blog/takvim-tenekesi-imalati-izmir
```

## Deploy sonrası

Üretim deploy’u bittikten ve anahtar URL’si doğrulandıktan sonra aynı komut:

```bash
curl -fsS https://www.veralteneketicaret.com/221c07c0ab03c665a43f39d517b3e7d6.txt
npm run indexnow
```

Başarı: HTTP 200 veya 202. Anahtar değişirse eski `public/*.txt` dosyasını silin, yeni 32 karakterlik hex dosyasını koyun, deploy edin, sonra betiği yeniden çalıştırın.

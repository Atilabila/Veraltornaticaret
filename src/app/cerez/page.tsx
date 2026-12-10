import type { Metadata } from "next";
import { absUrl } from "@/lib/site";
import { LegalPageLayout } from "@/components/layout/LegalPageLayout";

const description =
  "Veral çerez politikası: zorunlu, analitik ve işlevsel çerez türleri, amaçları ve tarayıcıdan yönetim seçenekleri özeti. Tel: 0507 165 13 15.";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description,
  alternates: { canonical: absUrl("/cerez") },
  openGraph: { url: absUrl("/cerez"), description },
  twitter: { description },
};

export default function CerezPolitikasiPage() {
  return (
    <LegalPageLayout title="Çerez Politikası" eyebrow="Çerez ve benzeri teknolojiler" updatedAt="16.11.2026">
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-atl-text">1. Amaç</h2>
        <p>
          Bu politika, <strong>Veral Torna &amp; Teneke Ticaret</strong> tarafından işletilen <strong>veralteneketicaret.com</strong> adresinde
          çerezlerin nasıl kullanıldığını açıklar.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-atl-text">2. Çerez türleri</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Zorunlu çerezler: oturum ve sepet</li>
          <li>Analitik çerezler: kullanım istatistikleri</li>
          <li>İşlevsel çerezler: tercihlerin hatırlanması</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-atl-text">3. Yönetim</h2>
        <p>Tarayıcı ayarlarından çerezleri silebilir veya engelleyebilirsiniz. Zorunlu çerezler kapatılırsa bazı işlevler çalışmayabilir.</p>
      </section>
    </LegalPageLayout>
  );
}

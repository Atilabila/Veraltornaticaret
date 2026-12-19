/** Verified local stock images for service cards & flagship pages (all paths under public/images/). */
export const SERVICE_IMAGES = {
  giyotinCut: "/images/services/giyotin-kesim.webp",
  coilSlit: "/images/services/rulo-dilimleme.webp",
  dosyaTeli: "/images/services/dosya-teli-plastik-takim.webp",
  dosyaTeliBulk: "/images/services/dosya-teli.jpg",
  dosyaTeliMetal: "/images/showcase/dosya-teli.webp",
  tefZili: "/images/services/tef-zili-38mm.webp",
  metalPoster: "/images/services/metal-tabelalar.webp",
  magnetPoster: "/images/services/metal-tabelalar.webp",
  magnetPosterDetail: "/images/services/magnet-poster.jpg",
  metalEtiket: "/images/showcase/metal-etiket.webp",
  takvimTeneke: "/images/services/takvim-tenekeleri-detay.webp",
  takvimTenekeSade: "/images/services/takvim-tenekeleri.webp",
  workshopEntrance: "/images/veral-atolye-kepenk.webp",
  factory: "/images/services/giyotin-kesim.webp",
} as const;

const STOCK = SERVICE_IMAGES;

const IMAGE_ALT: Record<string, string> = {
  [SERVICE_IMAGES.dosyaTeli]:
    "Veral Torna & Teneke Ticaret toptan dosya teli imalatı — plastik takım 14, 15, 17, 21, 24 cm ve akrep tel serisi",
  [SERVICE_IMAGES.dosyaTeliBulk]:
    "İzmir Alsancak atölyesinde seri üretilen toptan metal ve plastik takım dosya telleri",
  [SERVICE_IMAGES.dosyaTeliMetal]:
    "80 mm A4 standart uyumlu 0,30 mm sac metal takım dosya teli toptan seri üretim",
  [SERVICE_IMAGES.takvimTeneke]:
    "Veral takvim tenekeleri 31, 33 ve 48 cm — askı deliği detay görünümü, matbaa seri üretimi",
  [SERVICE_IMAGES.takvimTenekeSade]:
    "Veral takvim tenekeleri 31, 33 ve 48 cm askılı ve askısız duvar takvimi çıtaları",
  [SERVICE_IMAGES.tefZili]:
    "Veral tef zili — 38 mm çap, enstrüman üreticileri için toptan pres imalatı",
  [SERVICE_IMAGES.metalPoster]:
    "Veral İzmir Alsancak atölyesinde 1200x1200 DPI UV baskılı 1,5 mm metal poster ve kurumsal tabela örnekleri",
  [SERVICE_IMAGES.magnetPosterDetail]:
    "N35 neodyum mıknatıslı ve 3M VHB deliksiz montajlı özel üretim UV metal poster",
  [SERVICE_IMAGES.metalEtiket]:
    "Kurumsal promosyon ve endüstriyel kullanım için UV baskılı metal plaka ve tabela serisi",
  [SERVICE_IMAGES.giyotinCut]:
    "İzmir Alsancak atölyesinde ±0,05 mm toleranslı fason giyotin sac ve teneke kesim hattı",
  [SERVICE_IMAGES.coilSlit]:
    "Minimum 8 mm şerit genişliğinde rulo sac, alüminyum ve bakır dilimleme (slitting) hattı",
  [SERVICE_IMAGES.workshopEntrance]:
    "1983'ten beri İzmir Alsancak'ta faaliyet gösteren Veral Torna & Teneke Ticaret üretim atölyesi",
};

/** Portrait product posters carry size labels (14 CM, 31 cm, 38 MM) that must not be cropped. */
const POSTER_IMAGES = new Set<string>([
  SERVICE_IMAGES.dosyaTeli,
  SERVICE_IMAGES.takvimTeneke,
  SERVICE_IMAGES.takvimTenekeSade,
  SERVICE_IMAGES.tefZili,
]);

export function serviceImageAlt(src: string, fallback: string): string {
  const mapped = IMAGE_ALT[src];
  if (mapped) return mapped;
  const cleaned = (fallback || "").trim();
  return cleaned || "Veral Torna & Teneke Ticaret İzmir Alsancak metal imalat görseli";
}

export function serviceImageFit(src: string): string {
  return POSTER_IMAGES.has(src) ? "object-contain bg-neutral-900" : "object-cover";
}

function isRemoteProductImage(image?: string | null): boolean {
  const value = (image || "").trim();
  if (!value) return false;
  const lower = value.toLowerCase();
  if (lower.includes("placeholder") || lower.includes("supabase.co")) return false;
  return lower.startsWith("http://") || lower.startsWith("https://");
}

function matchStockByName(service: {
  slug?: string | null;
  title?: string | null;
}): string | null {
  const key = `${service.slug || ""} ${service.title || ""}`.toLowerCase();

  if (key.includes("giyotin") && (key.includes("rulo") || key.includes("dilim"))) {
    return STOCK.coilSlit;
  }
  if (key.includes("giyotin") || (key.includes("kesim") && !key.includes("dilim"))) {
    return STOCK.giyotinCut;
  }
  if (key.includes("dosya") || key.includes("teli") || key.includes("akrep")) {
    return STOCK.dosyaTeli;
  }
  if (key.includes("tef") || key.includes("zil")) {
    return STOCK.tefZili;
  }
  if (key.includes("metal-poster") || key.includes("poster")) {
    return STOCK.metalPoster;
  }
  if (key.includes("magnet") || key.includes("mıknat") || key.includes("miknat")) {
    return STOCK.magnetPosterDetail;
  }
  if (key.includes("takvim") || key.includes("teneke")) {
    return STOCK.takvimTeneke;
  }

  return null;
}

/**
 * Storefront cards: Verified local stock images first, then valid remote images (non-supabase).
 */
export function resolveServiceStockImage(service: {
  image?: string | null;
  slug?: string | null;
  title?: string | null;
}): string {
  const byName = matchStockByName(service);
  if (byName) return byName;

  if (isRemoteProductImage(service.image)) {
    return (service.image || "").trim();
  }

  const uploaded = (service.image || "").trim();
  if (uploaded && !uploaded.toLowerCase().includes("placeholder") && !uploaded.toLowerCase().includes("supabase.co")) {
    return uploaded;
  }

  return STOCK.factory;
}

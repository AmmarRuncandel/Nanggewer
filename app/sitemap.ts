import type { MetadataRoute } from "next";
import { ambil } from "@/lib/data/publik";
import { kreditTerpakai } from "@/lib/kredit";
import { urlPenuh } from "@/lib/situs";

type Frekuensi = MetadataRoute.Sitemap[number]["changeFrequency"];

const dasar: { jalur: string; prioritas: number; frekuensi: Frekuensi }[] = [
  { jalur: "/", prioritas: 1, frekuensi: "weekly" },
  { jalur: "/profil", prioritas: 0.9, frekuensi: "monthly" },
  { jalur: "/pemerintahan", prioritas: 0.8, frekuensi: "monthly" },
  { jalur: "/penduduk", prioritas: 0.8, frekuensi: "monthly" },
  { jalur: "/transparansi", prioritas: 0.8, frekuensi: "monthly" },
  { jalur: "/berita", prioritas: 0.8, frekuensi: "weekly" },
  { jalur: "/wisata", prioritas: 0.8, frekuensi: "monthly" },
  { jalur: "/umkm", prioritas: 0.8, frekuensi: "monthly" },
  { jalur: "/pembangunan", prioritas: 0.7, frekuensi: "monthly" },
  { jalur: "/produk-hukum", prioritas: 0.6, frekuensi: "monthly" },
  { jalur: "/layanan", prioritas: 0.6, frekuensi: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [berita, kredit] = await Promise.all([ambil("berita"), kreditTerpakai()]);
  const daftar = [...dasar];
  if (kredit.length > 0) daftar.push({ jalur: "/kredit-foto", prioritas: 0.2, frekuensi: "yearly" });
  return [
    ...daftar.map((h) => ({ url: urlPenuh(h.jalur), changeFrequency: h.frekuensi, priority: h.prioritas })),
    ...berita.map((b) => ({
      url: urlPenuh(`/berita/${b.slug}`),
      lastModified: b.tanggal,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: b.foto_url ? [b.foto_url.startsWith("/") ? urlPenuh(b.foto_url) : b.foto_url] : undefined,
    })),
  ];
}

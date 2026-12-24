import type { Metadata } from "next";

/**
 * Alamat publik situs, dipakai untuk canonical URL, sitemap, robots, Open Graph,
 * dan data terstruktur. Bisa diganti lewat NEXT_PUBLIC_SITE_URL tanpa mengubah kode.
 */
export const URL_SITUS = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.nanggewer-tasikmalaya.my.id").replace(/\/+$/, "");

export const NAMA_SITUS = "Desa Nanggewer";

/** Judul beranda: memuat kata yang dicari warga ("Nanggewer Tasikmalaya"). */
export const JUDUL_UTAMA = "Desa Nanggewer, Pagerageung, Tasikmalaya";

export const DESKRIPSI_UTAMA =
  "Situs resmi Pemerintah Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya, Jawa Barat: profil desa, aparatur, data penduduk, APBDes, berita, wisata, UMKM, dan layanan warga.";

export const KATA_KUNCI = [
  "Nanggewer",
  "Desa Nanggewer",
  "Nanggewer Tasikmalaya",
  "Desa Nanggewer Tasikmalaya",
  "Nanggewer Pagerageung",
  "Desa Nanggewer Kecamatan Pagerageung",
  "Kabupaten Tasikmalaya",
  "Pagerageung",
  "APBDes Nanggewer",
  "wisata Nanggewer",
  "UMKM Nanggewer",
  "Gunung Cakrabuana",
];

/** Pin "Kantor Desa Nanggewer" di Google Maps. */
export const PETA_KANTOR = "https://maps.app.goo.gl/pDd5M8vi4mNx4YqdA";

export const urlPenuh = (jalur = "/") => `${URL_SITUS}${jalur.startsWith("/") ? jalur : `/${jalur}`}`;

/** Mengubah data terstruktur menjadi isi <script type="application/ld+json"> yang aman. */
export const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

/** Gambar pratinjau tautan dan thumbnail: lambang desa (versi lama), persegi. */
export const GAMBAR_BAGIKAN = { url: "/desa/bagikan.png", width: 600, height: 600, alt: "Lambang Desa Nanggewer" };

/** Metadata satu halaman publik: judul, deskripsi, canonical, Open Graph, dan Twitter selaras. */
export function metaHalaman({ judul, deskripsi, jalur }: { judul: string; deskripsi: string; jalur: string }): Metadata {
  const judulPenuh = `${judul} | Desa Nanggewer, Tasikmalaya`;
  return {
    title: judul,
    description: deskripsi,
    alternates: { canonical: jalur },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "Desa Nanggewer, Tasikmalaya",
      url: jalur,
      title: judulPenuh,
      description: deskripsi,
      images: [GAMBAR_BAGIKAN],
    },
    twitter: { card: "summary", title: judulPenuh, description: deskripsi, images: [GAMBAR_BAGIKAN.url] },
  };
}

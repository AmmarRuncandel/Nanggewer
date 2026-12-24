import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { klienPublik } from "@/lib/supabase/server";
import { supabaseSiap } from "@/lib/supabase/konfigurasi";
import { dataBawaan } from "./bawaan";
import type { TabelPublik } from "./tipe";

type Tabel = keyof TabelPublik;

const urutan: Partial<Record<Tabel, { kolom: string; naik: boolean }[]>> = {
  profil_desa: [{ kolom: "id", naik: true }],
  berita: [{ kolom: "tanggal", naik: false }, { kolom: "id", naik: false }],
  apbdes: [{ kolom: "tahun", naik: false }, { kolom: "urutan", naik: true }],
  apbdes_tahun: [{ kolom: "tahun", naik: false }],
  pembangunan: [{ kolom: "tahun", naik: false }, { kolom: "id", naik: false }],
  produk_hukum: [{ kolom: "tanggal", naik: false }],
  liputan: [{ kolom: "tanggal", naik: false }],
};

/**
 * Membaca satu tabel publik, disimpan di cache sampai admin mengubahnya
 * (lihat updateTag di lib/admin/aksi.ts).
 */
export async function ambil<T extends Tabel>(tabel: T): Promise<TabelPublik[T][]> {
  "use cache";
  cacheTag(tabel);

  if (!supabaseSiap) {
    cacheLife("max");
    return dataBawaan[tabel] as TabelPublik[T][];
  }

  let kueri = klienPublik().from(tabel).select("*");
  if (tabel === "berita") kueri = kueri.eq("terbit", true);
  for (const { kolom, naik } of urutan[tabel] ?? [{ kolom: "urutan", naik: true }]) {
    kueri = kueri.order(kolom, { ascending: naik });
  }
  const { data, error } = await kueri;
  if (error) {
    // Situs tetap tampil dengan data bawaan, dan dicoba lagi dalam hitungan menit.
    console.error(`[data] gagal membaca tabel "${tabel}": ${error.message}`);
    cacheLife("minutes");
    return dataBawaan[tabel] as TabelPublik[T][];
  }
  cacheLife("hours");
  return data as TabelPublik[T][];
}

export async function ambilProfil() {
  const [profil] = await ambil("profil_desa");
  return profil ?? dataBawaan.profil_desa[0];
}

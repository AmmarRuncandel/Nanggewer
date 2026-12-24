import "server-only";
import { dataBawaan } from "@/lib/data/bawaan";
import { modePratinjau } from "@/lib/supabase/konfigurasi";
import { klienSesi } from "@/lib/supabase/server";
import type { Apbdes, ApbdesTahun } from "@/lib/data/tipe";
import type { Menu } from "./menu";
import { boleh, sesiAdmin } from "./sesi";

export type Baris = Record<string, unknown> & { id: number };

const PER_AMBIL = 1000; // batas bawaan Supabase per permintaan

export async function barisAdmin(menu: Pick<Menu, "tabel" | "urut">): Promise<{ baris: Baris[]; galat?: string }> {
  if (!boleh(await sesiAdmin())) return { baris: [] };
  if (modePratinjau) {
    return { baris: (dataBawaan[menu.tabel as keyof typeof dataBawaan] ?? []) as unknown as Baris[] };
  }

  const supabase = await klienSesi();
  const baris: Baris[] = [];
  for (let dari = 0; ; dari += PER_AMBIL) {
    let kueri = supabase.from(menu.tabel).select("*");
    for (const u of menu.urut) kueri = kueri.order(u.kolom, { ascending: u.naik });
    const { data, error } = await kueri.order("id").range(dari, dari + PER_AMBIL - 1);
    if (error) return { baris, galat: error.message };
    baris.push(...(data as Baris[]));
    if (data.length < PER_AMBIL) return { baris };
  }
}

/** Jumlah kiriman warga berstatus "Baru", untuk penanda di menu. */
export async function kirimanBaru(): Promise<Record<string, number>> {
  if (modePratinjau || !boleh(await sesiAdmin())) return {};
  const supabase = await klienSesi();
  const hitung = async (tabel: string) =>
    (await supabase.from(tabel).select("id", { count: "exact", head: true }).eq("status", "Baru")).count ?? 0;
  const [surat, pengaduan] = await Promise.all([hitung("permohonan_surat"), hitung("pengaduan")]);
  return { surat, pengaduan };
}

export async function kirimanTerakhir(tabel: "permohonan_surat" | "pengaduan"): Promise<Baris[]> {
  if (modePratinjau || !boleh(await sesiAdmin())) return [];
  const supabase = await klienSesi();
  const { data } = await supabase.from(tabel).select("*").order("dibuat_pada", { ascending: false }).limit(5);
  return (data ?? []) as Baris[];
}

/** Semua baris APBDes dan keterangan per tahun, untuk form komponen tetap. */
export async function apbdesAdmin(): Promise<{ baris: Apbdes[]; tahun: ApbdesTahun[]; galat?: string }> {
  if (!boleh(await sesiAdmin())) return { baris: [], tahun: [] };
  if (modePratinjau) return { baris: dataBawaan.apbdes, tahun: dataBawaan.apbdes_tahun };

  const supabase = await klienSesi();
  const [baris, tahun] = await Promise.all([
    supabase.from("apbdes").select("*").order("tahun", { ascending: false }).order("urutan"),
    supabase.from("apbdes_tahun").select("tahun, dasar_awal, dasar_perubahan, realisasi_per"),
  ]);
  if (baris.error) return { baris: [], tahun: [], galat: baris.error.message };
  // Tabel apbdes_tahun baru ada setelah db/08 dijalankan; form tetap bisa dibuka tanpanya.
  return { baris: baris.data as Apbdes[], tahun: (tahun.data ?? []) as ApbdesTahun[] };
}

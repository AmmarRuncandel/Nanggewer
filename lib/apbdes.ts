import type { Apbdes, JenisApbdes } from "@/lib/data/tipe";

/**
 * Komponen APBDes yang ditetapkan sistem (struktur Permendagri 20/2018).
 * Satu tahun anggaran = tepat satu baris per komponen di tabel apbdes.
 * Nama komponen tidak bisa diubah dari form admin.
 */
export const KOMPONEN_APBDES = [
  { jenis: "Pendapatan", kode: "A", label: "Pendapatan Desa", urutan: 1, wajib: true },
  { jenis: "Belanja", kode: "B", label: "Belanja Desa", urutan: 2, wajib: true },
  { jenis: "Penerimaan Pembiayaan", kode: "C", label: "Penerimaan Pembiayaan", urutan: 3, wajib: false },
  { jenis: "Pengeluaran Pembiayaan", kode: "D", label: "Pengeluaran Pembiayaan", urutan: 4, wajib: false },
] as const satisfies readonly { jenis: JenisApbdes; kode: string; label: string; urutan: number; wajib: boolean }[];

export type JenisKomponen = (typeof KOMPONEN_APBDES)[number]["jenis"];

export const JENIS_KOMPONEN = KOMPONEN_APBDES.map((k) => k.jenis) as JenisKomponen[];

export const labelKomponen = (jenis: string) =>
  KOMPONEN_APBDES.find((k) => k.jenis === jenis)?.label ?? jenis;

export interface NilaiKomponen {
  pendapatan: number;
  belanja: number;
  penerimaan: number;
  pengeluaran: number;
}

/** Surplus/Defisit, Pembiayaan Neto, dan SiLPA/SiKPA dari empat komponen. */
export function hitungApbdes(n: NilaiKomponen) {
  const surplusDefisit = n.pendapatan - n.belanja;
  const pembiayaanNeto = n.penerimaan - n.pengeluaran;
  return { ...n, surplusDefisit, pembiayaanNeto, silpa: surplusDefisit + pembiayaanNeto };
}

/** Mengambil nilai empat komponen dari baris satu tahun. "Pembiayaan" lama dihitung sebagai penerimaan. */
export function nilaiDariBaris(baris: Apbdes[], ambil: (b: Apbdes) => number): NilaiKomponen {
  const jumlah = (...jenis: JenisApbdes[]) =>
    baris.filter((b) => jenis.includes(b.jenis)).reduce((n, b) => n + ambil(b), 0);
  return {
    pendapatan: jumlah("Pendapatan"),
    belanja: jumlah("Belanja"),
    penerimaan: jumlah("Penerimaan Pembiayaan", "Pembiayaan"),
    pengeluaran: jumlah("Pengeluaran Pembiayaan"),
  };
}

export const anggaranBerlaku = (b: Pick<Apbdes, "anggaran" | "anggaran_perubahan">) =>
  b.anggaran_perubahan ?? b.anggaran;

export function capaianPersen(realisasi: number, berlaku: number): number {
  if (berlaku <= 0) return 0;
  return Math.round((realisasi / berlaku) * 1000) / 10;
}

/** Tahun anggaran paling awal yang bisa dipilih admin. */
export const TAHUN_AWAL = 2024;

/**
 * Tahun yang bisa dipilih admin: dari TAHUN_AWAL sampai tahun depan, mengikuti
 * tanggal hari ini (tahun 2028 dan seterusnya muncul sendiri), ditambah tahun
 * lain yang sudah punya data.
 */
export function pilihanTahun(tahunAda: number[], sekarang: number): number[] {
  const rentang = Array.from({ length: Math.max(0, sekarang + 1 - TAHUN_AWAL + 1) }, (_, i) => TAHUN_AWAL + i);
  return [...new Set([...tahunAda, ...rentang])].sort((a, b) => b - a);
}

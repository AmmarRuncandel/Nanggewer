"use server";

import { refresh, updateTag } from "next/cache";
import { ambil } from "@/lib/data/publik";
import { nomorWa } from "@/lib/format";
import { bacaIsian } from "@/lib/isian-surat";
import { supabaseSiap } from "@/lib/supabase/konfigurasi";
import { klienPublik } from "@/lib/supabase/server";

export interface HasilKirim {
  kode?: string;
  galat?: string;
  kolom?: Record<string, string>;
}

const BELUM_AKTIF = "Layanan online belum aktif. Untuk sementara, silakan datang ke kantor desa.";

const pesanGalat = (pesan: string) => {
  if (pesan.includes("TERLALU_SERING")) return "Terlalu banyak kiriman dalam waktu singkat. Coba lagi nanti atau hubungi kantor desa.";
  if (pesan.includes("DATA_TIDAK_VALID")) return "Ada isian yang belum sesuai. Periksa kembali lalu kirim ulang.";
  if (pesan.includes("JENIS_TIDAK_ADA")) return "Jenis surat ini sudah tidak tersedia. Muat ulang halaman lalu pilih jenis lain.";
  return "Kiriman belum tersimpan karena gangguan sambungan. Coba kirim sekali lagi.";
};

/** Memaksa daftar jenis surat dibaca ulang, lalu menampilkan formulir terbaru. */
function segarkanJenisSurat() {
  updateTag("layanan_surat");
  refresh();
}

const isi = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function ajukanSurat(_: HasilKirim, f: FormData): Promise<HasilKirim> {
  if (isi(f, "situs_web")) return { galat: pesanGalat("DATA_TIDAK_VALID") }; // jebakan bot
  const nik = isi(f, "nik").replace(/\D/g, "");
  const wa = nomorWa(isi(f, "whatsapp"));
  const kolom: Record<string, string> = {};
  if (nik.length !== 16) kolom.nik = "NIK harus 16 angka, sesuai KTP atau KK.";
  if (isi(f, "nama").length < 2) kolom.nama = "Isi nama lengkap.";
  if (!wa) kolom.whatsapp = "Nomor belum benar. Contoh: 081234567890.";
  if (!isi(f, "kampung")) kolom.kampung = "Pilih kampung.";
  if (isi(f, "keperluan").length < 3) kolom.keperluan = "Tuliskan untuk apa surat ini dipakai.";

  // Isian tambahan sesuai jenis surat yang dipilih.
  const jenis = (await ambil("layanan_surat")).find((l) => l.nama === isi(f, "jenis"));
  const tambahan: Record<string, string> = {};
  const daftar = bacaIsian(jenis?.isian);
  // Halaman yang dibuka masih versi lama: kolomnya belum ada di layar.
  if (daftar.some((i) => !f.has(`isian:${i.label}`))) {
    segarkanJenisSurat();
    return { galat: "Isian surat ini baru saja diperbarui. Lengkapi kolom yang baru muncul, lalu kirim lagi." };
  }
  daftar.forEach((i, n) => {
    let v = isi(f, `isian:${i.label}`);
    if (i.tipe === "nik") v = v.replace(/\D/g, "");
    if (!v) {
      if (i.wajib) kolom[`x${n}`] = `${i.label} wajib diisi.`;
    } else if (i.tipe === "nik" && v.length !== 16) kolom[`x${n}`] = `${i.label} harus 16 angka.`;
    else tambahan[i.label] = v;
  });
  if (Object.keys(kolom).length) return { kolom };
  if (!supabaseSiap) return { galat: BELUM_AKTIF };

  const { data, error } = await klienPublik().rpc("ajukan_surat", {
    p_jenis: isi(f, "jenis"),
    p_nik: nik,
    p_nama: isi(f, "nama"),
    p_whatsapp: wa,
    p_kampung: isi(f, "kampung"),
    p_rt: isi(f, "rt"),
    p_rw: isi(f, "rw"),
    p_keperluan: isi(f, "keperluan"),
    // Tanpa isian tambahan, parameternya tidak dikirim agar database lama tetap jalan.
    ...(Object.keys(tambahan).length && { p_data: tambahan }),
  });
  // Bisa terjadi bila daftar isian berubah di database tanpa lewat admin.
  if (error?.message.includes("DATA_TIDAK_VALID")) segarkanJenisSurat();
  return error ? { galat: pesanGalat(error.message) } : { kode: data as string };
}

export async function kirimPengaduan(_: HasilKirim, f: FormData): Promise<HasilKirim> {
  if (isi(f, "situs_web")) return { galat: pesanGalat("DATA_TIDAK_VALID") };
  const wa = nomorWa(isi(f, "whatsapp"));
  const kolom: Record<string, string> = {};
  // "lainnya" berarti warga menulis sendiri jenis pengaduannya.
  const lain = isi(f, "kategori") === "lainnya";
  const kategori = lain ? isi(f, "kategori_lain") : isi(f, "kategori");
  if (lain && kategori.length < 3) kolom.lain = "Tulis jenis pengaduannya, minimal 3 huruf.";
  if (isi(f, "whatsapp") && !wa) kolom.whatsapp = "Nomor belum benar. Kosongkan bila tidak ingin dihubungi.";
  if (isi(f, "lokasi").length < 3) kolom.lokasi = "Sebutkan kampung atau patokan tempatnya.";
  if (isi(f, "isi").length < 10) kolom.isi = "Ceritakan sedikit lebih rinci, minimal 10 huruf.";
  if (Object.keys(kolom).length) return { kolom };
  if (!supabaseSiap) return { galat: BELUM_AKTIF };

  const { data, error } = await klienPublik().rpc("kirim_pengaduan", {
    p_nama: isi(f, "nama"),
    p_whatsapp: wa,
    p_kategori: kategori,
    p_lokasi: isi(f, "lokasi"),
    p_isi: isi(f, "isi"),
  });
  return error ? { galat: pesanGalat(error.message) } : { kode: data as string };
}

export interface HasilLacak {
  galat?: string;
  tiket?: { perihal: string; status: string; catatan: string | null; dibuat_pada: string };
}

export async function lacakTiket(_: HasilLacak, f: FormData): Promise<HasilLacak> {
  const kode = isi(f, "kode").toUpperCase();
  if (!/^(SRT|ADU)-[0-9A-F]{10}$/.test(kode)) return { galat: "Kode diawali SRT- atau ADU-, lalu 10 huruf dan angka." };
  if (!supabaseSiap) return { galat: BELUM_AKTIF };

  const { data, error } = await klienPublik().rpc("lacak_tiket", { p_kode: kode });
  if (error) return { galat: "Status belum bisa dimuat. Coba lagi sebentar." };
  const tiket = (data as HasilLacak["tiket"][] | null)?.[0];
  return tiket ? { tiket } : { galat: "Kode ini tidak ditemukan. Periksa kembali huruf dan angkanya." };
}

export interface HasilPbb {
  galat?: string;
  tagihan?: { nama: string; kampung: string | null; tahun: number; jumlah: number; lunas: boolean }[];
}

export async function cekPbb(_: HasilPbb, f: FormData): Promise<HasilPbb> {
  const nop = isi(f, "nop").replace(/\D/g, "");
  if (nop.length !== 18) return { galat: "NOP terdiri dari 18 angka. Lihat di lembar SPPT." };
  if (!supabaseSiap) return { galat: BELUM_AKTIF };

  const { data, error } = await klienPublik().rpc("cek_pbb", { p_nop: nop });
  if (error) return { galat: "Data PBB belum bisa dimuat. Coba lagi sebentar." };
  const tagihan = (data ?? []) as NonNullable<HasilPbb["tagihan"]>;
  return tagihan.length ? { tagihan } : { galat: "NOP ini belum ada di data desa. Tanyakan ke kantor desa." };
}

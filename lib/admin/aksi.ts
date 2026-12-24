"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { modePratinjau, supabaseSiap, supabaseUrl } from "@/lib/supabase/konfigurasi";
import { klienSesi } from "@/lib/supabase/server";
import { KOMPONEN_APBDES, TAHUN_AWAL, type JenisKomponen } from "@/lib/apbdes";
import { cariMenu, MENU_LAYANAN, type Menu } from "./menu";
import { ambilProfil } from "@/lib/data/publik";
import { sesiAdmin } from "./sesi";
import { susunBaris } from "./validasi";

export interface HasilAksi {
  ok?: boolean;
  galat?: string;
  kolom?: Record<string, string>;
}

const asalUnggahan = `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/`;

/* ---------- Masuk dan keluar ---------- */

export async function masuk(_: HasilAksi, f: FormData): Promise<HasilAksi> {
  if (!supabaseSiap) return { galat: "Supabase belum terhubung." };
  const email = String(f.get("email") ?? "").trim();
  const password = String(f.get("sandi") ?? "");
  if (!email || !password) return { galat: "Isi email dan kata sandi." };

  const { error } = await (await klienSesi()).auth.signInWithPassword({ email, password });
  if (error) {
    const pesan: Record<string, string> = {
      invalid_credentials: "Email atau kata sandi salah.",
      email_not_confirmed: "Akun belum dikonfirmasi. Buka Authentication > Users di Supabase.",
      over_request_rate_limit: "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.",
    };
    return { galat: pesan[error.code ?? ""] ?? "Belum bisa masuk. Periksa sambungan lalu coba lagi." };
  }
  redirect("/nanggewer");
}

export async function keluar() {
  if (supabaseSiap) await (await klienSesi()).auth.signOut();
  redirect("/nanggewer");
}

/* ---------- Simpan dan hapus ---------- */

async function alasanDitolak(): Promise<string | null> {
  if (modePratinjau) return "Mode pratinjau tidak bisa menyimpan. Isi kunci Supabase di .env.local lebih dulu.";
  const sesi = await sesiAdmin();
  return sesi.status === "admin" ? null : "Sesi sudah berakhir. Muat ulang halaman lalu masuk lagi.";
}

function jelaskan(kode: string | undefined, menu: Menu): HasilAksi {
  if (kode === "23505") {
    const unik: Record<string, [string, string]> = {
      berita: ["slug", "Alamat tautan ini sudah dipakai berita lain."],
      pbb: ["nop", "NOP ini sudah punya tagihan untuk tahun yang sama."],
    };
    const [nama, pesan] = unik[menu.tabel] ?? ["nama", "Nama ini sudah ada."];
    return { kolom: { [nama]: pesan } };
  }
  if (kode === "42501") return { galat: "Akun ini tidak punya hak untuk mengubah data." };
  if (kode === "23514") return { galat: "Ada angka atau pilihan di luar batas yang diizinkan." };
  if (kode === "PGRST204" || kode === "PGRST205") return { galat: "Database belum versi terbaru. Jalankan file SQL terbaru di folder db (04 dan 05) di Supabase." };
  return { galat: "Perubahan belum tersimpan. Periksa sambungan lalu coba lagi." };
}

export async function simpan(kunci: string, id: number | null, nilai: Record<string, unknown>): Promise<HasilAksi> {
  const menu = cariMenu(kunci);
  if (!menu) return { galat: "Menu tidak dikenal." };
  if (menu.tabel === "apbdes") return { galat: "Gunakan tombol Simpan Seluruh di halaman ini." };
  if (id === null && (menu.kotakMasuk || menu.tunggal || menu.tanpaTambah)) return { galat: "Data ini tidak bisa ditambah dari sini." };
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (MENU_LAYANAN.has(kunci)) {
    const profil = await ambilProfil();
    if (!profil.layanan_warga_aktif) {
      return { galat: "Fitur layanan warga sedang dikunci. Aktifkan di Profil desa > Pengaturan Layanan." };
    }
  }

  const { baris, kolom } = susunBaris(menu, nilai, asalUnggahan);
  if (Object.keys(kolom).length) return { kolom };

  const tabel = (await klienSesi()).from(menu.tabel);
  const { data, error } =
    id === null ? await tabel.insert(baris).select("id") : await tabel.update(baris).eq("id", id).select("id");
  if (error) {
    console.error(`[admin] gagal menyimpan ${menu.tabel}:`, error.message);
    return jelaskan(error.code, menu);
  }
  if (!data.length) return { galat: "Data ini sudah tidak ada. Muat ulang halaman." };

  updateTag(menu.tabel);
  refresh();
  return { ok: true };
}

export async function hapus(kunci: string, id: number): Promise<HasilAksi> {
  const menu = cariMenu(kunci);
  if (!menu || menu.tunggal || menu.tanpaTambah || menu.tabel === "apbdes") return { galat: "Data ini tidak bisa dihapus." };
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (MENU_LAYANAN.has(kunci)) {
    const profil = await ambilProfil();
    if (!profil.layanan_warga_aktif) {
      return { galat: "Fitur layanan warga sedang dikunci. Aktifkan di Profil desa > Pengaturan Layanan." };
    }
  }

  const { error } = await (await klienSesi()).from(menu.tabel).delete().eq("id", id);
  if (error) {
    console.error(`[admin] gagal menghapus ${menu.tabel}:`, error.message);
    return jelaskan(error.code, menu);
  }
  updateTag(menu.tabel);
  if (menu.tabel === "lembaga") updateTag("lembaga_anggota");
  refresh();
  return { ok: true };
}

export async function aturLayananWarga(aktif: boolean): Promise<HasilAksi> {
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };

  const { data, error } = await (await klienSesi())
    .from("profil_desa")
    .update({ layanan_warga_aktif: aktif })
    .eq("id", 1)
    .select("id");
  if (error) {
    console.error("[admin] gagal mengubah pengaturan layanan warga:", error.message);
    if (error.code === "PGRST204" || error.code === "PGRST205") {
      return { galat: "Kolom layanan_warga_aktif belum ada. Jalankan db/06_apbdes_tahap_dan_layanan.sql di Supabase." };
    }
    return { galat: "Pengaturan belum tersimpan. Periksa sambungan lalu coba lagi." };
  }
  if (!data.length) return { galat: "Data profil desa belum ada di Supabase." };

  updateTag("profil_desa");
  refresh();
  return { ok: true };
}

/* ---------- APBDes: komponen tetap, satu kali simpan per tahun ---------- */

const PESAN_SQL_08 = "Database belum versi terbaru. Jalankan db/08_apbdes_komponen_tetap.sql di Supabase.";

function galatApbdes(kode: string | undefined, tindakan: string): HasilAksi {
  if (kode === "42P10" || kode === "PGRST204" || kode === "PGRST205") return { galat: PESAN_SQL_08 };
  if (kode === "42501") return { galat: "Akun ini tidak punya hak untuk mengubah data." };
  if (kode === "23514") return { galat: "Ada angka di luar batas yang diizinkan." };
  return { galat: `${tindakan} belum tersimpan. Periksa sambungan lalu coba lagi.` };
}

function tahunSah(tahun: unknown): tahun is number {
  return Number.isInteger(tahun) && Number(tahun) >= 2000 && Number(tahun) <= 2100;
}

/** "" -> null, "1500000" -> 1500000, selain itu galat. */
function nominal(mentah: unknown): { nilai: number | null } | { galat: string } {
  const teks = String(mentah ?? "").replace(/\D/g, "");
  if (!teks) return { nilai: null };
  const n = Number(teks);
  return Number.isSafeInteger(n) ? { nilai: n } : { galat: "Angka terlalu besar." };
}

function teksPendek(mentah: unknown): string | null {
  const t = String(mentah ?? "").trim().slice(0, 200);
  return t || null;
}

function selesaiApbdes(): HasilAksi {
  updateTag("apbdes");
  updateTag("apbdes_tahun");
  refresh();
  return { ok: true };
}

export interface IsianAnggaran {
  tahun: number;
  /** true = tambah data tahun baru; ditolak bila tahun itu sudah punya data. */
  baru: boolean;
  komponen: Partial<Record<JenisKomponen, { awal: string; perubahan: string }>>;
  dasarAwal: string;
  dasarPerubahan: string;
}

export async function simpanAnggaran(isi: IsianAnggaran): Promise<HasilAksi> {
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (!isi || typeof isi !== "object" || !tahunSah(isi.tahun)) return { galat: "Pilih tahun anggaran." };

  const tahunDepan = new Date().getFullYear() + 1;
  if (isi.baru === true && (isi.tahun < TAHUN_AWAL || isi.tahun > tahunDepan)) {
    return { galat: `Tahun anggaran baru hanya bisa ${TAHUN_AWAL} sampai ${tahunDepan}.` };
  }

  const kolom: Record<string, string> = {};
  const baris = KOMPONEN_APBDES.map((k) => {
    const awal = nominal(isi.komponen?.[k.jenis]?.awal);
    const ubah = nominal(isi.komponen?.[k.jenis]?.perubahan);
    if ("galat" in awal) kolom[`${k.jenis}.awal`] = awal.galat;
    else if (awal.nilai === null && k.wajib) kolom[`${k.jenis}.awal`] = `Anggaran Awal ${k.label} wajib diisi.`;
    if ("galat" in ubah) kolom[`${k.jenis}.perubahan`] = ubah.galat;
    return {
      tahun: isi.tahun,
      jenis: k.jenis,
      uraian: k.label,
      urutan: k.urutan,
      anggaran: "nilai" in awal ? (awal.nilai ?? 0) : 0,
      anggaran_perubahan: "nilai" in ubah ? ubah.nilai : null,
    };
  });
  if (Object.keys(kolom).length) return { kolom, galat: "Periksa isian yang ditandai." };

  const supabase = await klienSesi();
  const { count, error: galatCek } = await supabase
    .from("apbdes")
    .select("id", { count: "exact", head: true })
    .eq("tahun", isi.tahun);
  if (galatCek) return galatApbdes(galatCek.code, "Anggaran");
  if (isi.baru === true && count) {
    return { galat: `Anggaran tahun ${isi.tahun} sudah ada. Gunakan tombol Edit pada daftar untuk mengubahnya.` };
  }
  if (isi.baru !== true && !count) {
    return { galat: `Anggaran tahun ${isi.tahun} sudah tidak ada. Muat ulang halaman.` };
  }

  const { error } = await supabase.from("apbdes").upsert(baris, { onConflict: "tahun,jenis" });
  if (error) {
    console.error("[admin] gagal menyimpan anggaran:", error.message);
    return galatApbdes(error.code, "Anggaran");
  }

  const { error: galatTahun } = await supabase.from("apbdes_tahun").upsert(
    {
      tahun: isi.tahun,
      dasar_awal: teksPendek(isi.dasarAwal),
      dasar_perubahan: teksPendek(isi.dasarPerubahan),
      diperbarui_pada: new Date().toISOString(),
    },
    { onConflict: "tahun" },
  );
  if (galatTahun) {
    console.error("[admin] gagal menyimpan keterangan tahun anggaran:", galatTahun.message);
    return galatApbdes(galatTahun.code, "Dasar penetapan");
  }
  return selesaiApbdes();
}

export interface IsianRealisasi {
  tahun: number;
  realisasi: Partial<Record<JenisKomponen, string>>;
  realisasiPer: string;
}

export async function simpanRealisasi(isi: IsianRealisasi): Promise<HasilAksi> {
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (!isi || typeof isi !== "object" || !tahunSah(isi.tahun)) return { galat: "Pilih tahun anggaran." };

  const per = String(isi.realisasiPer ?? "").trim();
  if (per && (!/^\d{4}-\d{2}-\d{2}$/.test(per) || Number.isNaN(Date.parse(per)))) {
    return { kolom: { realisasi_per: "Tanggal belum benar." }, galat: "Periksa isian yang ditandai." };
  }

  const kolom: Record<string, string> = {};
  const baris = KOMPONEN_APBDES.map((k) => {
    const n = nominal(isi.realisasi?.[k.jenis]);
    if ("galat" in n) kolom[k.jenis] = n.galat;
    return { tahun: isi.tahun, jenis: k.jenis, uraian: k.label, urutan: k.urutan, realisasi: "nilai" in n ? (n.nilai ?? 0) : 0 };
  });
  if (Object.keys(kolom).length) return { kolom, galat: "Periksa isian yang ditandai." };

  const supabase = await klienSesi();
  const { count, error: galatCek } = await supabase
    .from("apbdes")
    .select("id", { count: "exact", head: true })
    .eq("tahun", isi.tahun);
  if (galatCek) return galatApbdes(galatCek.code, "Realisasi");
  if (!count) return { galat: `Anggaran tahun ${isi.tahun} belum diisi. Isi dulu di menu Input Anggaran.` };

  const { error } = await supabase.from("apbdes").upsert(baris, { onConflict: "tahun,jenis" });
  if (error) {
    console.error("[admin] gagal menyimpan realisasi:", error.message);
    return galatApbdes(error.code, "Realisasi");
  }

  const { error: galatTahun } = await supabase
    .from("apbdes_tahun")
    .upsert({ tahun: isi.tahun, realisasi_per: per || null, diperbarui_pada: new Date().toISOString() }, { onConflict: "tahun" });
  if (galatTahun) {
    console.error("[admin] gagal menyimpan tanggal realisasi:", galatTahun.message);
    return galatApbdes(galatTahun.code, "Tanggal realisasi");
  }
  return selesaiApbdes();
}

export async function hapusTahunApbdes(tahun: number): Promise<HasilAksi> {
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (!tahunSah(tahun)) return { galat: "Tahun tidak dikenal." };

  const supabase = await klienSesi();
  const { error } = await supabase.from("apbdes").delete().eq("tahun", tahun);
  if (error) {
    console.error("[admin] gagal menghapus anggaran:", error.message);
    return galatApbdes(error.code, "Penghapusan");
  }
  await supabase.from("apbdes_tahun").delete().eq("tahun", tahun);
  return selesaiApbdes();
}

/** Mengosongkan realisasi satu tahun tanpa menyentuh anggarannya. */
export async function hapusRealisasi(tahun: number): Promise<HasilAksi> {
  const ditolak = await alasanDitolak();
  if (ditolak) return { galat: ditolak };
  if (!tahunSah(tahun)) return { galat: "Tahun tidak dikenal." };

  const supabase = await klienSesi();
  const { error } = await supabase.from("apbdes").update({ realisasi: 0 }).eq("tahun", tahun);
  if (error) {
    console.error("[admin] gagal mengosongkan realisasi:", error.message);
    return galatApbdes(error.code, "Penghapusan realisasi");
  }
  const { error: galatTahun } = await supabase.from("apbdes_tahun").update({ realisasi_per: null }).eq("tahun", tahun);
  if (galatTahun) console.error("[admin] gagal mengosongkan tanggal realisasi:", galatTahun.message);
  return selesaiApbdes();
}

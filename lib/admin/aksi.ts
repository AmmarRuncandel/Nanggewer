"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { modePratinjau, supabaseSiap, supabaseUrl } from "@/lib/supabase/konfigurasi";
import { klienSesi } from "@/lib/supabase/server";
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
  if (!menu || menu.tunggal || menu.tanpaTambah) return { galat: "Data ini tidak bisa dihapus." };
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

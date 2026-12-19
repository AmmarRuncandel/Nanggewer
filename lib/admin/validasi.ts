import { keSlug, nomorWa } from "@/lib/format";
import type { Isian, Menu } from "./menu";

function bacaNilai(isian: Isian, mentah: unknown, asalUnggahan: string): { nilai?: unknown; galat?: string } {
  if (isian.tipe === "ya") return { nilai: mentah === true };
  if (isian.tipe === "daftar") {
    const baris = Array.isArray(mentah) ? mentah : String(mentah ?? "").split("\n");
    return { nilai: baris.map((b) => String(b).trim()).filter(Boolean) };
  }

  const teks = String(mentah ?? "").trim();
  if (!teks) return isian.wajib ? { galat: `${isian.label} wajib diisi.` } : { nilai: null };

  switch (isian.tipe) {
    case "angka":
    case "rupiah":
    case "lembaga": {
      const n = Number(teks);
      return Number.isSafeInteger(n) && n >= 0 ? { nilai: n } : { galat: "Isi dengan angka bulat, tanpa titik atau koma." };
    }
    case "desimal": {
      const n = Number(teks.replace(",", "."));
      return Number.isFinite(n) ? { nilai: n } : { galat: "Isi dengan angka, misalnya 4,5." };
    }
    case "tanggal":
      return /^\d{4}-\d{2}-\d{2}$/.test(teks) && !Number.isNaN(Date.parse(teks))
        ? { nilai: teks }
        : { galat: "Tanggal belum benar." };
    case "pilihan":
      return isian.pilihan?.includes(teks) ? { nilai: teks } : { galat: "Pilih salah satu." };
    case "wa": {
      const wa = nomorWa(teks);
      return wa ? { nilai: wa } : { galat: "Nomor belum benar. Contoh: 081234567890." };
    }
    case "gambar":
    case "berkas":
      // Hanya berkas situs sendiri atau hasil unggahan ke Supabase Storage.
      return /^\/(?!\/)/.test(teks) || teks.startsWith(asalUnggahan)
        ? { nilai: teks }
        : { galat: "Unggah berkas lewat tombol yang tersedia." };
    case "tautan":
      return /^(\/(?!\/)|https:\/\/)/.test(teks) ? { nilai: teks } : { galat: "Awali dengan / atau https://." };
    default:
      return { nilai: teks };
  }
}

/** Mengubah isian form menjadi baris tabel. Kolom di luar definisi menu diabaikan. */
export function susunBaris(menu: Menu, nilai: Record<string, unknown>, asalUnggahan: string) {
  const baris: Record<string, unknown> = {};
  const kolom: Record<string, string> = {};
  for (const isian of menu.isian) {
    if (isian.baca) continue;
    const hasil = bacaNilai(isian, nilai[isian.nama], asalUnggahan);
    if (hasil.galat) kolom[isian.nama] = hasil.galat;
    else baris[isian.nama] = hasil.nilai;
  }

  if ("urutan" in baris) baris.urutan ??= 0;
  if (menu.tabel === "berita" && !kolom.judul) {
    baris.slug = keSlug(String(baris.slug ?? baris.judul));
    if (!baris.slug) kolom.slug = "Isi alamat tautan dengan huruf atau angka.";
  }
  if (menu.tabel === "statistik") {
    if (baris.laki != null && baris.perempuan != null) baris.jumlah = Number(baris.laki) + Number(baris.perempuan);
    else if (baris.jumlah == null) kolom.jumlah ??= "Isi jumlah, atau isi laki-laki dan perempuan.";
  }
  if (menu.tabel === "pbb" && !kolom.nop) {
    baris.nop = String(baris.nop).replace(/\D/g, "");
    if (String(baris.nop).length !== 18) kolom.nop = "NOP harus 18 angka.";
  }
  if (menu.tabel === "pembangunan" && Number(baris.progres) > 100) kolom.progres = "Isi antara 0 dan 100.";
  return { baris, kolom };
}

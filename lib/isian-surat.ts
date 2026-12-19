/**
 * Isian tambahan tiap jenis surat ditulis admin satu baris per isian:
 *   "Agama: Islam / Kristen"      pilihan
 *   "Tanggal lahir"               tanggal (label diawali "Tanggal")
 *   "Nomor BPJS (boleh kosong)"   tidak wajib
 * Aturan yang sama dipakai fungsi ajukan_surat di database.
 */
export interface IsianSurat {
  label: string;
  wajib: boolean;
  pilihan: string[];
  tipe: "teks" | "tanggal" | "nik" | "angka";
}

export function bacaIsian(baris: string[] | null | undefined): IsianSurat[] {
  return (baris ?? []).flatMap((b) => {
    const opsional = /\(boleh kosong\)\s*$/i;
    const isi = b.trim().replace(opsional, "").trim();
    const [awal, ...sisa] = isi.split(":");
    const label = awal.trim();
    if (!label) return [];
    const pilihan = sisa.join(":").split("/").map((p) => p.trim()).filter(Boolean);
    const tipe = /^tanggal/i.test(label) ? "tanggal" : /^(nik|nomor kk)\b/i.test(label) ? "nik" : /^(nomor|penghasilan)/i.test(label) ? "angka" : "teks";
    return [{ label, wajib: !opsional.test(b), pilihan, tipe }];
  });
}

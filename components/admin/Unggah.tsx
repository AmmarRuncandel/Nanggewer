"use client";

import { FileText, LoaderCircle, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { klienBrowser } from "@/lib/supabase/browser";
import { supabaseSiap } from "@/lib/supabase/konfigurasi";

const SISI_TERPANJANG = 1600;
const BATAS_BYTE = 5 * 1024 * 1024; // sama dengan batas bucket "media"

/** Memperkecil foto kamera sebelum dikirim supaya hemat kuota dan cepat dibuka warga. */
async function perkecil(berkas: File): Promise<Blob> {
  const gambar = await createImageBitmap(berkas);
  const skala = Math.min(1, SISI_TERPANJANG / Math.max(gambar.width, gambar.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(gambar.width * skala);
  kanvas.height = Math.round(gambar.height * skala);
  kanvas.getContext("2d")!.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);
  gambar.close();
  return new Promise((selesai, gagal) =>
    kanvas.toBlob((b) => (b ? selesai(b) : gagal(new Error("kanvas kosong"))), "image/webp", 0.82),
  );
}

interface Props {
  id: string;
  jenis: "gambar" | "berkas";
  folder: string;
  nilai: string;
  ubah: (url: string) => void;
  onSibuk: (sibuk: boolean) => void;
}

export function Unggah({ id, jenis, folder, nilai, ubah, onSibuk }: Props) {
  const masukan = useRef<HTMLInputElement>(null);
  const [sibuk, setSibuk] = useState(false);
  const [galat, setGalat] = useState("");
  const gambar = jenis === "gambar";

  async function unggah(berkas: File) {
    setGalat("");
    if (!supabaseSiap) return setGalat("Unggahan aktif setelah Supabase terhubung.");
    if (!gambar && berkas.type !== "application/pdf") return setGalat("Pilih berkas PDF.");

    setSibuk(true);
    onSibuk(true);
    try {
      const isi = gambar ? await perkecil(berkas).catch(() => null) : berkas;
      if (!isi) return setGalat("Foto tidak bisa dibaca. Pakai JPG, PNG, atau WebP.");
      if (isi.size > BATAS_BYTE) return setGalat("Ukuran berkas lebih dari 5 MB.");

      const jalur = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${isi.type.split("/")[1]}`;
      const media = klienBrowser().storage.from("media");
      const { error } = await media.upload(jalur, isi, { contentType: isi.type, cacheControl: "31536000" });
      if (error) {
        console.error("[admin] gagal mengunggah:", error.message);
        return setGalat("Berkas belum terunggah. Periksa sambungan lalu coba lagi.");
      }
      ubah(media.getPublicUrl(jalur).data.publicUrl);
    } finally {
      setSibuk(false);
      onSibuk(false);
      if (masukan.current) masukan.current.value = "";
    }
  }

  const teksTombol = sibuk ? "Mengunggah" : `${nilai ? "Ganti" : "Pilih"} ${gambar ? "foto" : "PDF"}`;

  return (
    <div>
      <div className="flex items-center gap-4 rounded-xl border border-dashed border-[#b9b8a3] bg-gading p-3">
        {gambar && nilai ? (
          <Image src={nilai} alt="Foto saat ini" width={160} height={160} className="size-20 shrink-0 rounded-lg bg-pasir object-cover object-top" />
        ) : (
          <span className="grid size-20 shrink-0 place-items-center rounded-lg bg-pasir text-lumut">
            {gambar ? <Upload aria-hidden /> : <FileText aria-hidden />}
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" id={id} aria-label={teksTombol} disabled={sibuk} onClick={() => masukan.current?.click()} className="tombol tombol-garis">
            {sibuk && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
            {teksTombol}
          </button>
          {nilai && !gambar && (
            <a href={nilai} target="_blank" rel="noreferrer" className="tautan px-2">Buka PDF</a>
          )}
          {nilai && (
            <button
              type="button" disabled={sibuk} onClick={() => ubah("")}
              aria-label={gambar ? "Lepas foto" : "Lepas PDF"}
              className="grid size-11 place-items-center rounded-xl text-lumut hover:bg-pasir hover:text-bahaya"
            >
              <Trash2 aria-hidden className="size-5" />
            </button>
          )}
        </div>
        <input
          ref={masukan} type="file" hidden
          accept={gambar ? "image/jpeg,image/png,image/webp,image/avif" : "application/pdf"}
          onChange={(e) => e.target.files?.[0] && unggah(e.target.files[0])}
        />
      </div>
      <p role="alert" className="mt-1.5 text-sm font-medium text-bahaya empty:hidden">{galat}</p>
    </div>
  );
}

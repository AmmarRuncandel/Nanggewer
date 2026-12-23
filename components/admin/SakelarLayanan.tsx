"use client";

import { LoaderCircle, Lock, Unlock } from "lucide-react";
import { useState, useTransition } from "react";
import { aturLayananWarga } from "@/lib/admin/aksi";

export function SakelarLayanan({ aktifAwal }: { aktifAwal: boolean }) {
  const [aktif, setAktif] = useState(aktifAwal);
  const [pesan, setPesan] = useState("");
  const [galat, setGalat] = useState("");
  const [memproses, mulai] = useTransition();

  const ubah = (target: boolean) => {
    setPesan("");
    setGalat("");
    mulai(async () => {
      const hasil = await aturLayananWarga(target).catch(() => ({
        galat: "Sambungan terputus. Coba lagi.",
      }));
      if ("ok" in hasil && hasil.ok) {
        setAktif(target);
        setPesan(
          target
            ? "Layanan warga diaktifkan dan tampil di situs publik."
            : "Layanan warga dinonaktifkan dan dikunci.",
        );
      } else {
        setGalat(("galat" in hasil && hasil.galat) || "Gagal menyimpan pengaturan.");
      }
    });
  };

  return (
    <section
      id="pengaturan-layanan"
      className="mt-6 scroll-mt-24 rounded-panel border border-garis bg-gading p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-2xl">Pengaturan Layanan Warga</h2>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-sm font-semibold ${
                aktif ? "bg-pucuk text-hutan" : "bg-jerami text-tinta"
              }`}
            >
              {aktif ? <Unlock aria-hidden className="size-3.5" /> : <Lock aria-hidden className="size-3.5" />}
              {aktif ? "Aktif di situs" : "Dikunci sementara"}
            </span>
          </div>
          <p className="mt-2 text-lumut">
            Mengatur apakah fitur layanan warga (pengajuan surat, pelacakan kode, pengaduan, dan cek PBB) ditampilkan untuk pengunjung situs serta dibuka pengelolaannya di panel admin.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={aktif}
          disabled={memproses}
          onClick={() => ubah(!aktif)}
          className={`tombol min-w-44 ${aktif ? "tombol-garis" : "tombol-utama"}`}
        >
          {memproses && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
          {memproses
            ? "Menyimpan..."
            : aktif
              ? "Nonaktifkan layanan"
              : "Aktifkan layanan"}
        </button>
      </div>

      {pesan && (
        <p role="status" className="mt-3 text-sm font-medium text-daun-tua">
          {pesan}
        </p>
      )}
      {galat && (
        <p role="alert" className="mt-3 text-sm font-medium text-bahaya">
          {galat}
        </p>
      )}
    </section>
  );
}

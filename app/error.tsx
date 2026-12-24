"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { HalamanGalat } from "@/components/situs/HalamanGalat";

const langgan = (ubah: () => void) => {
  window.addEventListener("online", ubah);
  window.addEventListener("offline", ubah);
  return () => {
    window.removeEventListener("online", ubah);
    window.removeEventListener("offline", ubah);
  };
};

export default function Galat({ error, retry }: { error: unknown; retry: () => void }) {
  const luring = !useSyncExternalStore(langgan, () => navigator.onLine, () => true);

  useEffect(() => {
    console.error(error);
  }, [error]);

  const aksi = (
    <>
      <button type="button" onClick={() => retry()} className="tombol tombol-utama">Coba lagi</button>
      <Link href="/" className="tombol tombol-garis">Ke beranda</Link>
    </>
  );

  return luring ? (
    <HalamanGalat kode="Offline" judul="Sinyal sedang terputus" aksi={aksi}>
      Perangkat Anda tampaknya tidak terhubung ke internet. Periksa sinyal atau data seluler, lalu coba lagi.
    </HalamanGalat>
  ) : (
    <HalamanGalat kode="500" judul="Ada yang tidak beres" aksi={aksi}>
      Halaman ini gagal dimuat. Biasanya hanya sementara, jadi coba muat ulang. Kalau tetap begini, hubungi kantor desa.
    </HalamanGalat>
  );
}

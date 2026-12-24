"use client";

import { useEffect, useState, type ReactNode } from "react";

type Tab = "desa" | "media";

/**
 * Dua bagian halaman Berita: kabar dari pemerintah desa dan tulisan media luar.
 * Kedua isi tetap ada di halaman (yang tidak dipilih hanya disembunyikan), jadi mesin pencari tetap membacanya.
 * Alamat /berita#media langsung membuka bagian media.
 */
export function TabBerita({ desa, media, jumlahDesa, jumlahMedia }: { desa: ReactNode; media: ReactNode; jumlahDesa: number; jumlahMedia: number }) {
  const [tab, setTab] = useState<Tab>(jumlahDesa === 0 && jumlahMedia > 0 ? "media" : "desa");

  useEffect(() => {
    const dariAlamat = () => {
      const h = window.location.hash;
      if (h === "#media" || h === "#liputan") setTab("media");
      else if (h === "#desa") setTab("desa");
    };
    dariAlamat();
    window.addEventListener("hashchange", dariAlamat);
    return () => window.removeEventListener("hashchange", dariAlamat);
  }, []);

  const pilih = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", t === "media" ? "#media" : window.location.pathname);
  };

  const daftar: { id: Tab; label: string; jumlah: number }[] = [
    { id: "desa", label: "Berita desa", jumlah: jumlahDesa },
    { id: "media", label: "Berita media", jumlah: jumlahMedia },
  ];

  return (
    <>
      <div role="tablist" aria-label="Jenis berita" className="mb-8 flex flex-wrap gap-2 border-b border-garis pb-5">
        {daftar.map((t) => {
          const dipilih = tab === t.id;
          return (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={dipilih}
              aria-controls={`panel-${t.id}`}
              onClick={() => pilih(t.id)}
              className={`tombol rounded-full ${dipilih ? "bg-hutan text-tulang" : "border border-garis bg-gading text-tinta hover:bg-pucuk"}`}
            >
              {t.label}
              <span className={`text-sm ${dipilih ? "text-padi" : "text-lumut"}`}>{t.jumlah}</span>
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="panel-desa" aria-labelledby="tab-desa" hidden={tab !== "desa"}>{desa}</div>
      <div role="tabpanel" id="panel-media" aria-labelledby="tab-media" hidden={tab !== "media"}>{media}</div>
    </>
  );
}

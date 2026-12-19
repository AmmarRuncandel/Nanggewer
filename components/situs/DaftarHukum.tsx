"use client";

import { ChevronLeft, ChevronRight, Eye, FileDown, Search } from "lucide-react";
import { useRef, useState } from "react";
import type { ProdukHukum } from "@/lib/data/tipe";
import { tanggal } from "@/lib/format";

const PER_HALAMAN = 10;

const jenisHukum: { nilai: ProdukHukum["jenis"]; label: string }[] = [
  { nilai: "Peraturan Desa", label: "Perdes" },
  { nilai: "Peraturan Kepala Desa", label: "Perkades" },
  { nilai: "Keputusan Kepala Desa", label: "SK Kepala Desa" },
];

const tahunDari = (h: ProdukHukum) => h.tanggal.slice(0, 4);

/** Supabase Storage mengirim berkas sebagai unduhan bila alamatnya diberi ?download=nama. */
function alamatUnduh(h: ProdukHukum) {
  const nama = `${h.nomor} ${h.judul}`.replace(/[^\p{L}\p{N}]+/gu, " ").trim().slice(0, 100);
  return `${h.berkas_url}?download=${encodeURIComponent(`${nama}.pdf`)}`;
}

/** Arsip peraturan: disaring menurut tahun dan jenis, dicari, lalu dibagi per halaman. */
export function DaftarHukum({ hukum }: { hukum: ProdukHukum[] }) {
  const [cari, setCari] = useState("");
  const [tahun, setTahun] = useState("");
  const [jenis, setJenis] = useState("");
  const [halaman, setHalaman] = useState(1);
  const atas = useRef<HTMLDivElement>(null);

  const daftarTahun = [...new Set(hukum.map(tahunDari))].sort().reverse();
  const kata = cari.trim().toLowerCase();
  const cocok = hukum.filter(
    (h) =>
      (!tahun || tahunDari(h) === tahun) &&
      (!jenis || h.jenis === jenis) &&
      (!kata || `${h.judul} ${h.nomor}`.toLowerCase().includes(kata)),
  );
  const jumlahHalaman = Math.max(1, Math.ceil(cocok.length / PER_HALAMAN));
  const tampil = cocok.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN);

  const saring = (ubah: () => void) => {
    ubah();
    setHalaman(1);
  };
  const pindah = (ke: number) => {
    setHalaman(ke);
    atas.current?.scrollIntoView();
    atas.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
        <div>
          <label htmlFor="cari-hukum" className="mb-1.5 block font-medium">Cari judul atau nomor</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-lumut" />
            <input
              id="cari-hukum"
              type="search"
              value={cari}
              onChange={(e) => saring(() => setCari(e.target.value))}
              className="isian pl-11"
            />
          </div>
        </div>
        <div>
          <label htmlFor="tahun-hukum" className="mb-1.5 block font-medium">Tahun</label>
          <select id="tahun-hukum" value={tahun} onChange={(e) => saring(() => setTahun(e.target.value))} className="isian">
            <option value="">Semua tahun</option>
            {daftarTahun.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div role="group" aria-label="Saring menurut jenis" className="mt-5 flex flex-wrap gap-2">
        {[{ nilai: "", label: "Semua jenis" }, ...jenisHukum].map((j) => (
          <button
            key={j.nilai}
            type="button"
            aria-pressed={jenis === j.nilai}
            onClick={() => saring(() => setJenis(j.nilai))}
            className={`tombol ${jenis === j.nilai ? "bg-padi" : "tombol-garis"}`}
          >
            {j.label}
          </button>
        ))}
      </div>

      <div ref={atas} tabIndex={-1} className="mt-8 outline-none">
        <p aria-live="polite" className="mb-3 text-lumut">
          {cocok.length} dokumen{jumlahHalaman > 1 && `, halaman ${halaman} dari ${jumlahHalaman}`}
        </p>
        {tampil.length === 0 ? (
          <p className="border-y border-garis py-8">Tidak ada dokumen yang cocok. Coba kata lain, atau pilih semua tahun dan semua jenis.</p>
        ) : (
          <ul className="divide-y divide-garis border-y border-garis">
            {tampil.map((h) => (
              <li key={h.id} className="grid items-center gap-x-8 gap-y-4 py-5 md:grid-cols-[1fr_auto]">
                <div className="min-w-0">
                  <p className="font-medium text-daun-tua">{h.jenis}</p>
                  <h2 className="mt-0.5 text-xl">{h.judul}</h2>
                  <p className="mt-1 text-lumut">{h.nomor}, ditetapkan <time dateTime={h.tanggal}>{tanggal(h.tanggal)}</time></p>
                </div>
                {h.berkas_url ? (
                  <div className="flex gap-2">
                    <a href={h.berkas_url} target="_blank" rel="noopener noreferrer" aria-label={`Lihat ${h.judul}`} className="tombol tombol-garis">
                      <Eye aria-hidden className="size-5" />
                      Lihat
                    </a>
                    <a href={alamatUnduh(h)} aria-label={`Unduh ${h.judul}`} className="tombol tombol-utama">
                      <FileDown aria-hidden className="size-5" />
                      Unduh
                    </a>
                  </div>
                ) : (
                  <p className="text-lumut">Berkas belum diunggah</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {jumlahHalaman > 1 && (
        <nav aria-label="Halaman dokumen" className="mt-8 flex items-center justify-between gap-3 max-[22rem]:[&_svg]:hidden">
          <button type="button" disabled={halaman === 1} onClick={() => pindah(halaman - 1)} className="tombol tombol-garis disabled:opacity-40">
            <ChevronLeft aria-hidden className="size-5" />
            Sebelumnya
          </button>
          <button type="button" disabled={halaman === jumlahHalaman} onClick={() => pindah(halaman + 1)} className="tombol tombol-garis disabled:opacity-40">
            Berikutnya
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </nav>
      )}
    </>
  );
}

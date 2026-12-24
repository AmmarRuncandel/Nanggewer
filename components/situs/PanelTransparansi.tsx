"use client";

import { FileText } from "lucide-react";
import { useMemo, useState } from "react";
import { Progres } from "@/components/situs/Grafik";
import { Kosong } from "@/components/situs/Kosong";
import {
  anggaranBerlaku, capaianPersen, hitungApbdes, KOMPONEN_APBDES, nilaiDariBaris,
} from "@/lib/apbdes";
import type { Apbdes, ApbdesTahun } from "@/lib/data/tipe";
import { rupiah, tanggal } from "@/lib/format";

type Tab = "ringkasan" | "awal" | "perubahan" | "realisasi";

const TABS: { id: Tab; label: string }[] = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "awal", label: "Anggaran Awal" },
  { id: "perubahan", label: "Anggaran Perubahan" },
  { id: "realisasi", label: "Realisasi" },
];

const neto = (n: number) => (n < 0 ? `(${rupiah(Math.abs(n))})` : rupiah(n));

/** Baris "Pembiayaan" lama ikut dihitung sebagai Penerimaan Pembiayaan. */
const barisKomponen = (baris: Apbdes[], jenis: string) =>
  baris.filter((b) => b.jenis === jenis || (jenis === "Penerimaan Pembiayaan" && b.jenis === "Pembiayaan"));

const jumlahkan = (baris: Apbdes[], f: (b: Apbdes) => number) => baris.reduce((n, b) => n + f(b), 0);

interface Props {
  apbdes: Apbdes[];
  keterangan?: ApbdesTahun[];
}

export function PanelTransparansi({ apbdes, keterangan = [] }: Props) {
  const tahunTersedia = useMemo(() => [...new Set(apbdes.map((a) => a.tahun))].sort((a, b) => b - a), [apbdes]);
  const [tahun, setTahun] = useState<number>(() => tahunTersedia[0] ?? 2026);
  const [tab, setTab] = useState<Tab>("ringkasan");

  const berjalan = useMemo(() => apbdes.filter((a) => a.tahun === tahun), [apbdes, tahun]);
  const info = keterangan.find((k) => k.tahun === tahun);
  const adaPerubahan = berjalan.some((b) => b.anggaran_perubahan != null);
  const adaRealisasi = berjalan.some((b) => b.realisasi > 0);

  const ringkas = useMemo(
    () => ({
      awal: hitungApbdes(nilaiDariBaris(berjalan, (b) => b.anggaran)),
      perubahan: hitungApbdes(nilaiDariBaris(berjalan, anggaranBerlaku)),
      realisasi: hitungApbdes(nilaiDariBaris(berjalan, (b) => b.realisasi)),
    }),
    [berjalan],
  );

  if (apbdes.length === 0) {
    return (
      <Kosong judul="Rincian APBDes belum diterbitkan">
        Angka anggaran tampil di sini setelah dimasukkan oleh pemerintah desa. Untuk sementara, rinciannya dapat ditanyakan langsung di kantor desa.
      </Kosong>
    );
  }

  const aktif = tab === "awal" ? ringkas.awal : tab === "realisasi" ? ringkas.realisasi : ringkas.perubahan;
  const labelAktif =
    tab === "awal" ? "Anggaran Awal" : tab === "realisasi" ? "Realisasi" : adaPerubahan ? "Anggaran Perubahan" : "Anggaran Berlaku";

  const sumber = [
    info?.dasar_awal && `APBDes: ${info.dasar_awal}`,
    info?.dasar_perubahan && `Perubahan: ${info.dasar_perubahan}`,
    info?.realisasi_per && `Realisasi per ${tanggal(info.realisasi_per)}`,
  ].filter(Boolean);

  return (
    <div className="space-y-8">
      {/* Tahap anggaran dan pilihan tahun */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-garis pb-4">
        <div role="tablist" aria-label="Tahap anggaran" className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const dipilih = tab === t.id;
            return (
              <button
                key={t.id} type="button" role="tab" aria-selected={dipilih} onClick={() => setTab(t.id)}
                className={`tombol min-h-10 rounded-full px-4 py-1.5 text-[0.9375rem] ${
                  dipilih ? "bg-hutan text-tulang" : "border border-garis bg-gading text-tinta hover:bg-pucuk"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="filter-tahun-apbdes" className="text-sm font-medium text-lumut">Tahun Anggaran</label>
          <select
            id="filter-tahun-apbdes" value={tahun} onChange={(e) => setTahun(Number(e.target.value))}
            className="isian w-auto min-w-28"
          >
            {tahunTersedia.map((th) => <option key={th} value={th}>{th}</option>)}
          </select>
        </div>
      </div>

      {sumber.length > 0 && (
        <p className="flex items-start gap-2 text-[0.9375rem] text-lumut">
          <FileText aria-hidden className="mt-0.5 size-4 shrink-0 text-daun" />
          <span>{sumber.join(" · ")}</span>
        </p>
      )}

      {/* Hitungan otomatis */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Pendapatan Desa</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-daun-tua">{rupiah(aktif.pendapatan)}</p>
          <p className="mt-1 text-xs text-lumut">Belanja Desa: {rupiah(aktif.belanja)}</p>
        </div>
        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Surplus / (Defisit)</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-tinta">{neto(aktif.surplusDefisit)}</p>
          <p className="mt-1 text-xs text-lumut">Pendapatan − Belanja</p>
        </div>
        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Pembiayaan Neto</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-tinta">{neto(aktif.pembiayaanNeto)}</p>
          <p className="mt-1 text-xs text-lumut">
            Penerimaan {rupiah(aktif.penerimaan)} − Pengeluaran {rupiah(aktif.pengeluaran)}
          </p>
        </div>
        <div className="rounded-panel border border-garis bg-jerami p-5">
          <p className="text-sm text-tinta/80">SiLPA / SiKPA</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-hutan">{neto(aktif.silpa)}</p>
          <p className="mt-1 text-xs text-tinta/75">Surplus/(Defisit) + Pembiayaan Neto · {labelAktif}</p>
        </div>
      </div>

      {tab === "ringkasan" && (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-panel border border-garis bg-gading">
            <table className="w-full min-w-[46rem] text-left">
              <caption className="sr-only">Ringkasan APBDes Desa Nanggewer Tahun {tahun}</caption>
              <thead>
                <tr className="border-b border-garis text-sm text-lumut">
                  <th scope="col" className="px-5 py-3.5 font-medium">Uraian</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Anggaran Awal</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Anggaran Perubahan</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Realisasi</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Capaian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis/70 tabular-nums">
                {KOMPONEN_APBDES.map((k) => {
                  const baris = barisKomponen(berjalan, k.jenis);
                  const awal = jumlahkan(baris, (b) => b.anggaran);
                  const ubah = baris.some((b) => b.anggaran_perubahan != null) ? jumlahkan(baris, anggaranBerlaku) : null;
                  const realisasi = jumlahkan(baris, (b) => b.realisasi);
                  return (
                    <tr key={k.jenis} className="hover:bg-pasir/50">
                      <th scope="row" className="px-5 py-3.5 font-medium text-tinta">
                        <span className="mr-2 text-lumut">{k.kode}.</span>{k.label}
                      </th>
                      <td className="px-5 py-3.5 text-right">{rupiah(awal)}</td>
                      <td className="px-5 py-3.5 text-right">{ubah != null ? rupiah(ubah) : <span className="text-lumut">—</span>}</td>
                      <td className="px-5 py-3.5 text-right font-medium text-daun-tua">
                        {adaRealisasi ? rupiah(realisasi) : <span className="text-lumut">—</span>}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-hutan">
                        {adaRealisasi ? `${capaianPersen(realisasi, ubah ?? awal)}%` : <span className="font-normal text-lumut">—</span>}
                      </td>
                    </tr>
                  );
                })}
                {(
                  [
                    ["Surplus / (Defisit)", "surplusDefisit"],
                    ["Pembiayaan Neto", "pembiayaanNeto"],
                    ["SiLPA / SiKPA", "silpa"],
                  ] as const
                ).map(([label, kunci], i) => (
                  <tr key={kunci} className={i === 2 ? "bg-jerami/60" : "bg-pasir/40"}>
                    <th scope="row" className={`px-5 py-3.5 ${i === 2 ? "font-semibold text-hutan" : "font-medium text-tinta"}`}>{label}</th>
                    <td className="px-5 py-3.5 text-right">{neto(ringkas.awal[kunci])}</td>
                    <td className="px-5 py-3.5 text-right">
                      {adaPerubahan ? neto(ringkas.perubahan[kunci]) : <span className="text-lumut">—</span>}
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-daun-tua">
                      {adaRealisasi ? neto(ringkas.realisasi[kunci]) : <span className="text-lumut">—</span>}
                    </td>
                    <td className="px-5 py-3.5" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-lumut">
            Capaian dihitung terhadap anggaran berlaku: Anggaran Perubahan bila sudah ditetapkan, atau Anggaran Awal bila belum ada perubahan.
          </p>
        </div>
      )}

      {tab === "perubahan" && !adaPerubahan && (
        <Kosong judul={`Anggaran Perubahan Tahun ${tahun} belum ditetapkan`}>
          Saat ini acuan yang berlaku masih menggunakan Anggaran Awal Tahun {tahun}. Data perubahan akan tampil setelah diinput oleh pemerintah desa.
        </Kosong>
      )}

      {tab === "realisasi" && !adaRealisasi && (
        <Kosong judul={`Realisasi Tahun ${tahun} belum diterbitkan`}>
          Realisasi anggaran akan tampil setelah dilaporkan oleh pemerintah desa.
        </Kosong>
      )}

      {(tab === "awal" || (tab === "perubahan" && adaPerubahan) || (tab === "realisasi" && adaRealisasi)) && (
        <div className="grid gap-5 sm:grid-cols-2">
          {KOMPONEN_APBDES.map((k) => {
            const baris = barisKomponen(berjalan, k.jenis);
            const berlaku = jumlahkan(baris, anggaranBerlaku);
            const nilai =
              tab === "awal" ? jumlahkan(baris, (b) => b.anggaran) : tab === "perubahan" ? berlaku : jumlahkan(baris, (b) => b.realisasi);
            const pct = capaianPersen(nilai, berlaku);
            return (
              <div key={k.jenis} className="rounded-panel border border-garis bg-gading p-6">
                <p className="text-sm font-semibold text-lumut">{k.kode}. {labelAktif}</p>
                <h3 className="mt-1 text-2xl">{k.label}</h3>
                <p className="mt-2 font-judul text-3xl font-semibold tabular-nums text-daun-tua">{rupiah(nilai)}</p>
                {tab === "realisasi" && (
                  <div className="mt-4">
                    <Progres nilai={Math.min(100, Math.round(pct))} label={`Realisasi ${k.label}`} />
                    <p className="mt-1 text-sm tabular-nums text-lumut">{pct}% dari anggaran berlaku {rupiah(berlaku)}</p>
                  </div>
                )}
                {tab === "perubahan" && (
                  <p className="mt-1 text-sm tabular-nums text-lumut">
                    Anggaran Awal {rupiah(jumlahkan(baris, (b) => b.anggaran))}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

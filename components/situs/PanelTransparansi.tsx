"use client";

import { useMemo, useState } from "react";
import { Progres } from "@/components/situs/Grafik";
import { Kosong } from "@/components/situs/Kosong";
import type { Apbdes } from "@/lib/data/tipe";
import { rupiah } from "@/lib/format";

type Tab = "ringkasan" | "awal" | "perubahan" | "realisasi";

const TABS: { id: Tab; label: string }[] = [
  { id: "ringkasan", label: "Ringkasan" },
  { id: "awal", label: "Awal" },
  { id: "perubahan", label: "Perubahan" },
  { id: "realisasi", label: "Realisasi" },
];

function anggaranBerlaku(b: Apbdes): number {
  return b.anggaran_perubahan != null ? b.anggaran_perubahan : b.anggaran;
}

function capaianPersen(realisasi: number, berlaku: number): number {
  if (berlaku <= 0) return 0;
  return Math.round((realisasi / berlaku) * 1000) / 10;
}

function formatNominalNeto(n: number): string {
  return n < 0 ? `-${rupiah(Math.abs(n))}` : rupiah(n);
}

function hitungRingkas(baris: Apbdes[], ambilNilai: (b: Apbdes) => number) {
  const sum = (jenis: Apbdes["jenis"][]) =>
    baris.filter((b) => jenis.includes(b.jenis)).reduce((acc, b) => acc + ambilNilai(b), 0);

  const pendapatan = sum(["Pendapatan"]);
  const belanja = sum(["Belanja"]);
  const penerimaanPembiayaan = sum(["Penerimaan Pembiayaan", "Pembiayaan"]);
  const pengeluaranPembiayaan = sum(["Pengeluaran Pembiayaan"]);

  const surplusDefisit = pendapatan - belanja;
  const pembiayaanNeto = penerimaanPembiayaan - pengeluaranPembiayaan;
  const silpa = surplusDefisit + pembiayaanNeto;

  return {
    pendapatan,
    belanja,
    penerimaanPembiayaan,
    pengeluaranPembiayaan,
    surplusDefisit,
    pembiayaanNeto,
    silpa,
  };
}

const KELOMPOK_URUT: { label: string; jenis: Apbdes["jenis"][] }[] = [
  { label: "Pendapatan Desa", jenis: ["Pendapatan"] },
  { label: "Belanja Desa", jenis: ["Belanja"] },
  { label: "Penerimaan Pembiayaan", jenis: ["Penerimaan Pembiayaan", "Pembiayaan"] },
  { label: "Pengeluaran Pembiayaan", jenis: ["Pengeluaran Pembiayaan"] },
];

export function PanelTransparansi({ apbdes }: { apbdes: Apbdes[] }) {
  const tahunTersedia = useMemo(
    () => [...new Set(apbdes.map((a) => a.tahun))].sort((a, b) => b - a),
    [apbdes],
  );

  const [tahun, setTahun] = useState<number>(() => tahunTersedia[0] ?? 2026);
  const [tab, setTab] = useState<Tab>("ringkasan");

  const berjalan = useMemo(
    () => apbdes.filter((a) => a.tahun === tahun),
    [apbdes, tahun],
  );

  const adaPerubahan = useMemo(
    () => berjalan.some((b) => b.anggaran_perubahan != null),
    [berjalan],
  );

  const ringkasAwal = useMemo(() => hitungRingkas(berjalan, (b) => b.anggaran), [berjalan]);
  const ringkasPerubahan = useMemo(
    () => hitungRingkas(berjalan, (b) => b.anggaran_perubahan ?? b.anggaran),
    [berjalan],
  );
  const ringkasRealisasi = useMemo(() => hitungRingkas(berjalan, (b) => b.realisasi), [berjalan]);

  if (apbdes.length === 0) {
    return (
      <Kosong judul="Rincian APBDes belum diterbitkan">
        Angka anggaran tampil di sini setelah dimasukkan oleh pemerintah desa. Untuk sementara, rinciannya dapat ditanyakan langsung di kantor desa.
      </Kosong>
    );
  }

  const ringkasAktif =
    tab === "awal"
      ? ringkasAwal
      : tab === "perubahan"
        ? ringkasPerubahan
        : tab === "realisasi"
          ? ringkasRealisasi
          : ringkasPerubahan;

  return (
    <div className="space-y-8">
      {/* Bar kontrol: Tab 4 tahap + Filter Tahun Anggaran */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-garis pb-4">
        <div role="tablist" aria-label="Tahap anggaran" className="flex flex-wrap gap-2">
          {TABS.map((t) => {
            const aktif = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={aktif}
                onClick={() => setTab(t.id)}
                className={`tombol min-h-10 rounded-full px-4 py-1.5 text-[0.9375rem] ${
                  aktif
                    ? "bg-hutan text-tulang"
                    : "border border-garis bg-gading text-tinta hover:bg-pucuk"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <label htmlFor="filter-tahun-apbdes" className="text-sm font-medium text-lumut">
            Tahun Anggaran
          </label>
          <select
            id="filter-tahun-apbdes"
            value={tahun}
            onChange={(e) => setTahun(Number(e.target.value))}
            className="isian w-auto min-w-28"
          >
            {tahunTersedia.map((th) => (
              <option key={th} value={th}>
                {th}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Kartu perhitungan otomatis */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Pendapatan Desa</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-daun-tua">
            {rupiah(ringkasAktif.pendapatan)}
          </p>
          <p className="mt-1 text-xs text-lumut">
            Belanja: {rupiah(ringkasAktif.belanja)}
          </p>
        </div>

        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Surplus / (Defisit)</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-tinta">
            {formatNominalNeto(ringkasAktif.surplusDefisit)}
          </p>
          <p className="mt-1 text-xs text-lumut">Pendapatan − Belanja</p>
        </div>

        <div className="rounded-panel border border-garis bg-gading p-5">
          <p className="text-sm text-lumut">Pembiayaan Neto</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-tinta">
            {formatNominalNeto(ringkasAktif.pembiayaanNeto)}
          </p>
          <p className="mt-1 text-xs text-lumut">
            Penerimaan {rupiah(ringkasAktif.penerimaanPembiayaan)} − Pengeluaran {rupiah(ringkasAktif.pengeluaranPembiayaan)}
          </p>
        </div>

        <div className="rounded-panel border border-garis bg-jerami p-5">
          <p className="text-sm text-tinta/80">SiLPA</p>
          <p className="mt-1.5 font-judul text-2xl font-semibold tabular-nums text-hutan">
            {formatNominalNeto(ringkasAktif.silpa)}
          </p>
          <p className="mt-1 text-xs text-tinta/75">Surplus / (Defisit) + Pembiayaan Neto</p>
        </div>
      </div>

      {/* Isi Tab */}
      {tab === "ringkasan" && (
        <div className="space-y-6">
          <div className="overflow-x-auto rounded-panel border border-garis bg-gading">
            <table className="w-full min-w-[44rem] text-left">
              <thead>
                <tr className="border-b border-garis text-sm text-lumut">
                  <th className="px-5 py-3.5 font-medium">Uraian Komponen</th>
                  <th className="px-5 py-3.5 text-right font-medium">Anggaran Awal</th>
                  <th className="px-5 py-3.5 text-right font-medium">Anggaran Perubahan</th>
                  <th className="px-5 py-3.5 text-right font-medium">Realisasi</th>
                  <th className="px-5 py-3.5 text-right font-medium">Capaian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis/70">
                {berjalan.map((b) => {
                  const berlaku = anggaranBerlaku(b);
                  const pct = capaianPersen(b.realisasi, berlaku);
                  return (
                    <tr key={b.id} className="hover:bg-pasir/50">
                      <td className="px-5 py-3.5">
                        <span className="block font-medium text-tinta">{b.uraian}</span>
                        <span className="text-xs text-lumut">{b.jenis}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-tinta">
                        {rupiah(b.anggaran)}
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-tinta">
                        {b.anggaran_perubahan != null ? rupiah(b.anggaran_perubahan) : (
                          <span className="text-lumut">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium tabular-nums text-daun-tua">
                        {rupiah(b.realisasi)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-hutan">
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-lumut">
            Acuan Anggaran Berlaku menggunakan Anggaran Perubahan apabila sudah ditetapkan, atau Anggaran Awal apabila belum ada perubahan.
          </p>
        </div>
      )}

      {tab === "perubahan" && !adaPerubahan ? (
        <Kosong judul={`Anggaran Perubahan Tahun ${tahun} belum ditetapkan`}>
          Saat ini acuan yang berlaku masih menggunakan Anggaran Awal Tahun {tahun}. Data perubahan akan tampil setelah diinput oleh pemerintah desa.
        </Kosong>
      ) : (
        tab !== "ringkasan" && (
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {KELOMPOK_URUT.map(({ label, jenis }) => {
              const baris = berjalan.filter((a) => jenis.includes(a.jenis));
              if (baris.length === 0) return null;

              const totalNilai = baris.reduce((n, x) => {
                if (tab === "awal") return n + x.anggaran;
                if (tab === "perubahan") return n + (x.anggaran_perubahan ?? x.anggaran);
                return n + x.realisasi;
              }, 0);

              const totalBerlaku = baris.reduce((n, x) => n + anggaranBerlaku(x), 0);

              return (
                <div key={label} className="rounded-panel border border-garis bg-gading p-6">
                  <h3 className="text-2xl">{label}</h3>
                  <p className="mt-2 font-judul text-3xl font-semibold tabular-nums text-daun-tua">
                    {rupiah(totalNilai)}
                  </p>
                  {tab === "realisasi" && (
                    <p className="text-sm text-lumut">
                      Capaian {capaianPersen(totalNilai, totalBerlaku)}% dari anggaran berlaku ({rupiah(totalBerlaku)})
                    </p>
                  )}
                  <ul className="mt-6 space-y-5">
                    {baris.map((b) => {
                      const berlaku = anggaranBerlaku(b);
                      const nilaiTab =
                        tab === "awal"
                          ? b.anggaran
                          : tab === "perubahan"
                            ? (b.anggaran_perubahan ?? b.anggaran)
                            : b.realisasi;
                      const pct = capaianPersen(b.realisasi, berlaku);
                      return (
                        <li key={b.id}>
                          <div className="mb-1.5 flex items-baseline justify-between gap-3">
                            <p className="font-medium">{b.uraian}</p>
                            <span className="shrink-0 font-semibold tabular-nums text-tinta">
                              {rupiah(nilaiTab)}
                            </span>
                          </div>
                          {tab === "realisasi" && (
                            <>
                              <Progres nilai={Math.min(100, Math.round(pct))} label={`Realisasi ${b.uraian}`} />
                              <p className="mt-1 text-sm tabular-nums text-lumut">
                                {pct}% dari anggaran berlaku {rupiah(berlaku)}
                              </p>
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}

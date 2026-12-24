"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, CalendarDays, CircleCheck, Info, Landmark, LoaderCircle, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, useTransition, type ReactNode } from "react";
import { hapusRealisasi, hapusTahunApbdes, simpanAnggaran, simpanRealisasi, type HasilAksi } from "@/lib/admin/aksi";
import {
  anggaranBerlaku, capaianPersen, hitungApbdes, KOMPONEN_APBDES, pilihanTahun, type JenisKomponen,
} from "@/lib/apbdes";
import type { Apbdes, ApbdesTahun } from "@/lib/data/tipe";
import { angka, rupiah, tanggal } from "@/lib/format";

type Mode = "anggaran" | "realisasi";

interface Props {
  mode: Mode;
  judul: string;
  keterangan?: string;
  baris: Apbdes[];
  tahun: ApbdesTahun[];
  galat?: string;
}

const tahunIni = () => Number(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric" }).format(new Date()));
const keTeks = (n: number | null | undefined) => (n == null ? "" : String(n));
const keAngka = (t: string) => (t ? Number(t) : 0);
const neto = (n: number) => (n < 0 ? `(${rupiah(Math.abs(n))})` : rupiah(n));

type Tampilan = { jenis: "daftar" } | { jenis: "form"; tahun: number; baru: boolean };

/**
 * Halaman APBDes admin: daftar (preview) data per tahun lebih dulu, lalu form
 * satu kartu untuk menambah atau mengedit seluruh komponen sekaligus.
 */
export function FormApbdes({ mode, judul, keterangan, baris, tahun: keteranganTahun, galat }: Props) {
  const tahunAda = useMemo(() => [...new Set(baris.map((b) => b.tahun))].sort((a, b) => b - a), [baris]);
  const tahunKosong = useMemo(() => pilihanTahun(tahunAda, tahunIni()).filter((t) => !tahunAda.includes(t)), [tahunAda]);
  const [tampil, setTampil] = useState<Tampilan>({ jenis: "daftar" });
  const [berubah, setBerubah] = useState(false);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    if (!pesan) return;
    const t = setTimeout(() => setPesan(""), 3500);
    return () => clearTimeout(t);
  }, [pesan]);

  useEffect(() => {
    if (!berubah) return;
    const cegah = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", cegah);
    return () => window.removeEventListener("beforeunload", cegah);
  }, [berubah]);

  const buka = (t: Tampilan) => {
    setBerubah(false);
    setTampil(t);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const tutup = (kabar?: string) => {
    if (kabar) setPesan(kabar);
    buka({ jenis: "daftar" });
  };
  const batal = () => {
    if (berubah && !window.confirm("Isian yang belum disimpan akan hilang. Tetap kembali ke daftar?")) return;
    tutup();
  };
  const tambah = () =>
    buka({ jenis: "form", baru: true, tahun: tahunKosong.includes(tahunIni()) ? tahunIni() : (tahunKosong[0] ?? tahunIni()) });

  const barisDari = (t: number) => baris.filter((b) => b.tahun === t);
  const infoDari = (t: number) => keteranganTahun.find((k) => k.tahun === t) ?? null;

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl text-hutan sm:text-4xl">{judul}</h1>
          {keterangan && <p className="mt-2 max-w-2xl text-lumut">{keterangan}</p>}
        </div>
        {!galat && tampil.jenis === "daftar" && mode === "anggaran" && tahunAda.length > 0 && (
          <button type="button" onClick={tambah} className="tombol tombol-utama">
            <Plus aria-hidden className="size-5" />
            Tambah anggaran
          </button>
        )}
      </div>

      {galat ? (
        <p role="alert" className="mt-7 rounded-xl bg-jerami px-4 py-3">
          Data anggaran tidak bisa dibaca dari Supabase. Pastikan file SQL di folder <strong>db</strong> sudah dijalankan sampai{" "}
          <strong>08_apbdes_komponen_tetap.sql</strong>, lalu muat ulang halaman.
        </p>
      ) : tampil.jenis === "daftar" ? (
        tahunAda.length === 0 ? (
          <div className="mt-8 max-w-4xl rounded-panel bg-gading px-6 py-14 text-center">
            <Landmark aria-hidden className="mx-auto size-9 text-daun" strokeWidth={1.6} />
            <p className="mt-4 font-judul text-xl font-semibold">Belum ada data anggaran</p>
            <p className="mx-auto mt-1 max-w-md text-lumut">
              {mode === "anggaran"
                ? "Tambahkan anggaran satu tahun sekaligus. Setelah disimpan, datanya tampil di sini dan di halaman Transparansi."
                : "Realisasi diisi untuk tahun yang sudah punya anggaran. Isi anggarannya lebih dulu."}
            </p>
            {mode === "anggaran" ? (
              <button type="button" onClick={tambah} className="tombol tombol-utama mt-6">
                <Plus aria-hidden className="size-5" />
                Tambah anggaran
              </button>
            ) : (
              <Link href="/nanggewer/apbdes-anggaran" className="tombol tombol-utama mt-6">Buka Input Anggaran</Link>
            )}
          </div>
        ) : (
          <div className="mt-7 max-w-4xl space-y-6">
            {tahunAda.map((t) => (
              <PratinjauTahun
                key={t} mode={mode} tahun={t} baris={barisDari(t)} info={infoDari(t)}
                onEdit={() => buka({ jenis: "form", baru: false, tahun: t })}
                onTerhapus={setPesan}
              />
            ))}
          </div>
        )
      ) : (
        <div className="mt-7 max-w-4xl overflow-hidden rounded-panel bg-gading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-garis px-5 py-5 sm:px-7">
            <div>
              <button type="button" onClick={batal} className="inline-flex min-h-11 items-center gap-2 font-semibold text-daun-tua hover:text-daun">
                <ArrowLeft aria-hidden className="size-5" />
                Kembali ke daftar
              </button>
              <h2 className="mt-1 text-2xl">
                {mode === "realisasi"
                  ? `Realisasi tahun ${tampil.tahun}`
                  : tampil.baru ? "Tambah anggaran" : `Edit anggaran tahun ${tampil.tahun}`}
              </h2>
            </div>
            {tampil.baru ? (
              <div className="w-full sm:w-56">
                <label htmlFor="tahun-anggaran" className="mb-1.5 block font-medium">Tahun Anggaran</label>
                <select
                  id="tahun-anggaran" value={tampil.tahun} className="isian tabular-nums"
                  onChange={(e) => setTampil({ jenis: "form", baru: true, tahun: Number(e.target.value) })}
                >
                  {tahunKosong.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-pucuk px-3 py-1 text-sm font-semibold text-hutan">
                <CircleCheck aria-hidden className="size-4" />
                Data tersimpan dimuat
              </span>
            )}
          </div>

          {mode === "anggaran" ? (
            <KartuAnggaran
              key={`${tampil.tahun}:${tampil.baru}`} tahun={tampil.tahun} baru={tampil.baru}
              baris={tampil.baru ? [] : barisDari(tampil.tahun)} info={tampil.baru ? null : infoDari(tampil.tahun)}
              onBerubah={setBerubah} onTersimpan={tutup} onBatal={batal}
            />
          ) : (
            <KartuRealisasi
              key={tampil.tahun} tahun={tampil.tahun} baru={false} baris={barisDari(tampil.tahun)} info={infoDari(tampil.tahun)}
              onBerubah={setBerubah} onTersimpan={tutup} onBatal={batal}
            />
          )}
        </div>
      )}

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-50 flex justify-center">
        <AnimatePresence>
          {pesan && (
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
              className="flex items-center gap-2.5 rounded-xl bg-hutan px-4 py-3 font-medium text-tulang shadow-lg shadow-hutan/25"
            >
              <CircleCheck aria-hidden className="size-5 text-padi" />
              {pesan}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/* ------------------------- Preview data per tahun ------------------------- */

function PratinjauTahun({
  mode, tahun, baris, info, onEdit, onTerhapus,
}: {
  mode: Mode;
  tahun: number;
  baris: Apbdes[];
  info: ApbdesTahun | null;
  onEdit: () => void;
  onTerhapus: (pesan: string) => void;
}) {
  const [tanya, setTanya] = useState(false);
  const [galat, setGalat] = useState("");
  const [menghapus, mulai] = useTransition();

  const komponen = KOMPONEN_APBDES.map((k) => ({ ...k, b: baris.find((x) => x.jenis === k.jenis) }));
  const adaPerubahan = baris.some((b) => b.anggaran_perubahan != null);
  const adaRealisasi = baris.some((b) => b.realisasi > 0);
  const ambil = (f: (b: Apbdes) => number) => {
    const n = (j: string) => { const b = baris.find((x) => x.jenis === j); return b ? f(b) : 0; };
    return hitungApbdes({ pendapatan: n("Pendapatan"), belanja: n("Belanja"), penerimaan: n("Penerimaan Pembiayaan"), pengeluaran: n("Pengeluaran Pembiayaan") });
  };
  const silpaAwal = ambil((b) => b.anggaran).silpa;
  const silpaBerlaku = ambil(anggaranBerlaku).silpa;
  const silpaRealisasi = ambil((b) => b.realisasi).silpa;

  const keterangan = [
    info?.dasar_awal,
    info?.dasar_perubahan && `Perubahan: ${info.dasar_perubahan}`,
    mode === "realisasi" && info?.realisasi_per && `Realisasi per ${tanggal(info.realisasi_per)}`,
  ].filter(Boolean);

  const hapus = () =>
    mulai(async () => {
      const h = await (mode === "anggaran" ? hapusTahunApbdes(tahun) : hapusRealisasi(tahun)).catch(
        (): HasilAksi => ({ galat: "Sambungan terputus. Coba lagi." }),
      );
      if (h.ok) {
        setTanya(false);
        onTerhapus(mode === "anggaran" ? `Data anggaran tahun ${tahun} dihapus` : `Realisasi tahun ${tahun} dikosongkan`);
      } else setGalat(h.galat ?? "Belum bisa dihapus.");
    });

  const bisaHapus = mode === "anggaran" || adaRealisasi;

  return (
    <section aria-labelledby={`apbdes-${tahun}`} className="overflow-hidden rounded-panel bg-gading">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-garis px-5 py-4 sm:px-6">
        <div>
          <h2 id={`apbdes-${tahun}`} className="text-2xl">Tahun Anggaran {tahun}</h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
            <span className={`rounded-full px-2.5 py-0.5 font-semibold ${adaPerubahan ? "bg-pucuk text-hutan" : "bg-pasir text-lumut"}`}>
              {adaPerubahan ? "Ada perubahan" : "Belum ada perubahan"}
            </span>
            {mode === "realisasi" && (
              <span className={`rounded-full px-2.5 py-0.5 font-semibold ${adaRealisasi ? "bg-pucuk text-hutan" : "bg-jerami text-tinta"}`}>
                {adaRealisasi ? "Realisasi terisi" : "Realisasi belum diisi"}
              </span>
            )}
            {keterangan.length > 0 && <span className="text-lumut">{keterangan.join(" · ")}</span>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onEdit} className="tombol tombol-garis min-h-10 px-3.5">
            <Pencil aria-hidden className="size-4" />
            {mode === "realisasi" && !adaRealisasi ? "Isi realisasi" : "Edit"}
          </button>
          {bisaHapus && (
            <button
              type="button" onClick={() => { setGalat(""); setTanya(true); }}
              className="tombol tombol-garis min-h-10 px-3.5 text-bahaya" aria-label={`Hapus ${mode === "anggaran" ? "anggaran" : "realisasi"} tahun ${tahun}`}
            >
              <Trash2 aria-hidden className="size-4" />
              {mode === "anggaran" ? "Hapus" : "Kosongkan"}
            </button>
          )}
        </div>
      </div>

      {tanya && (
        <div role="alertdialog" aria-label="Konfirmasi hapus" className="flex flex-wrap items-center gap-3 border-b border-garis bg-jerami/70 px-5 py-3 sm:px-6">
          <p className="mr-auto font-medium">
            {mode === "anggaran"
              ? `Hapus seluruh anggaran dan realisasi tahun ${tahun}? Data di halaman Transparansi ikut hilang.`
              : `Kosongkan seluruh realisasi tahun ${tahun}? Anggarannya tetap ada.`}
          </p>
          <button type="button" onClick={() => setTanya(false)} disabled={menghapus} className="tombol tombol-garis min-h-10">Batal</button>
          <button type="button" onClick={hapus} disabled={menghapus} className="tombol min-h-10 bg-bahaya text-gading hover:bg-bahaya/90">
            {menghapus && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
            Ya, {mode === "anggaran" ? "hapus" : "kosongkan"}
          </button>
        </div>
      )}
      {galat && <p role="alert" className="border-b border-garis px-5 py-3 font-medium text-bahaya sm:px-6">{galat}</p>}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left text-[0.9375rem]">
          <thead>
            <tr className="border-b border-garis text-sm text-lumut">
              <th scope="col" className="px-5 py-2.5 font-medium sm:px-6">Komponen</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">{mode === "anggaran" ? "Anggaran Awal" : "Anggaran Berlaku"}</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">{mode === "anggaran" ? "Anggaran Perubahan" : "Realisasi"}</th>
              {mode === "realisasi" && <th scope="col" className="px-5 py-2.5 text-right font-medium sm:px-6">Capaian</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-garis/70 tabular-nums">
            {komponen.map(({ jenis, kode, label, b }) => (
              <tr key={jenis}>
                <th scope="row" className="px-5 py-2.5 font-medium sm:px-6"><span className="mr-1.5 text-lumut">{kode}.</span>{label}</th>
                {mode === "anggaran" ? (
                  <>
                    <td className="px-4 py-2.5 text-right">{rupiah(b?.anggaran ?? 0)}</td>
                    <td className="px-4 py-2.5 text-right">
                      {b?.anggaran_perubahan != null ? rupiah(b.anggaran_perubahan) : <span className="text-lumut">—</span>}
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-2.5 text-right">{rupiah(b ? anggaranBerlaku(b) : 0)}</td>
                    <td className="px-4 py-2.5 text-right font-medium text-daun-tua">
                      {adaRealisasi ? rupiah(b?.realisasi ?? 0) : <span className="text-lumut">—</span>}
                    </td>
                    <td className="px-5 py-2.5 text-right font-semibold text-hutan sm:px-6">
                      {adaRealisasi && b ? `${angka(capaianPersen(b.realisasi, anggaranBerlaku(b)))}%` : <span className="font-normal text-lumut">—</span>}
                    </td>
                  </>
                )}
              </tr>
            ))}
            <tr className="bg-jerami/60">
              <th scope="row" className="px-5 py-2.5 font-semibold text-hutan sm:px-6">SiLPA / SiKPA</th>
              <td className="px-4 py-2.5 text-right font-semibold text-hutan">{neto(mode === "anggaran" ? silpaAwal : silpaBerlaku)}</td>
              <td className="px-4 py-2.5 text-right font-semibold text-hutan">
                {mode === "anggaran"
                  ? adaPerubahan ? neto(silpaBerlaku) : <span className="font-normal text-lumut">—</span>
                  : adaRealisasi ? neto(silpaRealisasi) : <span className="font-normal text-lumut">—</span>}
              </td>
              {mode === "realisasi" && <td />}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

interface PropsKartu {
  tahun: number;
  baru: boolean;
  baris: Apbdes[];
  info: ApbdesTahun | null;
  onBerubah: (b: boolean) => void;
  onTersimpan: (pesan: string) => void;
  onBatal: () => void;
}

/* ---------------------------- Input Anggaran ---------------------------- */

type NilaiAnggaran = Record<JenisKomponen, { awal: string; perubahan: string }>;

function KartuAnggaran({ tahun, baru, baris, info, onBerubah, onTersimpan, onBatal }: PropsKartu) {
  const [nilai, setNilai] = useState<NilaiAnggaran>(() =>
    Object.fromEntries(
      KOMPONEN_APBDES.map((k) => {
        const b = baris.find((x) => x.jenis === k.jenis);
        return [k.jenis, { awal: keTeks(b?.anggaran), perubahan: keTeks(b?.anggaran_perubahan) }];
      }),
    ) as NilaiAnggaran,
  );
  const [dasarAwal, setDasarAwal] = useState(info?.dasar_awal ?? "");
  const [dasarPerubahan, setDasarPerubahan] = useState(info?.dasar_perubahan ?? "");
  const [kolom, setKolom] = useState<Record<string, string>>({});
  const [galat, setGalat] = useState("");
  const [menyimpan, mulai] = useTransition();

  const ubah = (jenis: JenisKomponen, bagian: "awal" | "perubahan", isi: string) => {
    setNilai((n) => ({ ...n, [jenis]: { ...n[jenis], [bagian]: isi } }));
    setKolom((k) => ({ ...k, [`${jenis}.${bagian}`]: "" }));
    onBerubah(true);
  };

  const ambil = (f: (v: NilaiAnggaran[JenisKomponen]) => number) => ({
    pendapatan: f(nilai.Pendapatan),
    belanja: f(nilai.Belanja),
    penerimaan: f(nilai["Penerimaan Pembiayaan"]),
    pengeluaran: f(nilai["Pengeluaran Pembiayaan"]),
  });
  const adaPerubahan = KOMPONEN_APBDES.some((k) => nilai[k.jenis].perubahan !== "");
  const awal = hitungApbdes(ambil((v) => keAngka(v.awal)));
  const berlaku = hitungApbdes(ambil((v) => (v.perubahan !== "" ? keAngka(v.perubahan) : keAngka(v.awal))));

  const kirim = () =>
    mulai(async () => {
      const hasil = await simpanAnggaran({ tahun, baru, komponen: nilai, dasarAwal, dasarPerubahan }).catch(
        (): HasilAksi => ({ galat: "Sambungan terputus. Isian masih ada, coba simpan lagi." }),
      );
      if (hasil.ok) return onTersimpan(`Anggaran tahun ${tahun} disimpan`);
      setKolom(hasil.kolom ?? {});
      setGalat(hasil.galat ?? "Periksa isian yang ditandai.");
      const pertama = Object.keys(hasil.kolom ?? {})[0];
      if (pertama) document.getElementById(`isian-${pertama.replace(/\W+/g, "-")}`)?.focus();
    });

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); kirim(); }}>
      <div className="divide-y divide-garis/70 px-5 sm:px-7">
        {KOMPONEN_APBDES.map((k) => (
          <fieldset key={k.jenis} className="py-6">
            <legend className="contents">
              <JudulKomponen kode={k.kode} label={k.label} />
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <IsianRupiah
                id={`${k.jenis}.awal`} label="Anggaran Awal" nilai={nilai[k.jenis].awal} galat={kolom[`${k.jenis}.awal`]}
                wajib={k.wajib} placeholder={k.wajib ? "Wajib diisi" : "0"}
                ubah={(v) => ubah(k.jenis, "awal", v)}
              />
              <IsianRupiah
                id={`${k.jenis}.perubahan`} label="Anggaran Perubahan" nilai={nilai[k.jenis].perubahan}
                galat={kolom[`${k.jenis}.perubahan`]} placeholder="Opsional"
                bantuan="Kosongkan bila belum ada perubahan."
                ubah={(v) => ubah(k.jenis, "perubahan", v)}
              />
            </div>
          </fieldset>
        ))}

        <fieldset className="py-6">
          <legend className="contents">
            <h2 className="text-xl">Dasar penetapan</h2>
            <p className="mt-1 text-[0.9375rem] text-lumut">Opsional. Tampil di halaman Transparansi sebagai sumber data.</p>
          </legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <IsianTeks
              id="dasar-awal" label="APBDes ditetapkan dengan" nilai={dasarAwal} placeholder="Peraturan Desa Nomor 8 Tahun 2025"
              ubah={(v) => { setDasarAwal(v); onBerubah(true); }}
            />
            <IsianTeks
              id="dasar-perubahan" label="Perubahan ditetapkan dengan" nilai={dasarPerubahan}
              placeholder={adaPerubahan ? "Peraturan Desa Nomor ... Tahun ..." : "Diisi bila ada perubahan"}
              ubah={(v) => { setDasarPerubahan(v); onBerubah(true); }}
            />
          </div>
        </fieldset>

        <div className="py-6">
          <h2 className="text-xl">Hitungan otomatis</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-garis">
            <table className="w-full min-w-[30rem] text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-garis bg-pasir/60 text-sm text-lumut">
                  <th scope="col" className="px-4 py-2.5 font-medium">Uraian</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">Anggaran Awal</th>
                  <th scope="col" className="px-4 py-2.5 text-right font-medium">Anggaran Berlaku</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-garis/70 tabular-nums">
                <BarisHitung label="Surplus / (Defisit)" ket="Pendapatan − Belanja" a={awal.surplusDefisit} b={berlaku.surplusDefisit} />
                <BarisHitung label="Pembiayaan Neto" ket="Penerimaan − Pengeluaran Pembiayaan" a={awal.pembiayaanNeto} b={berlaku.pembiayaanNeto} />
                <BarisHitung label="SiLPA / SiKPA" ket="Surplus/(Defisit) + Pembiayaan Neto" a={awal.silpa} b={berlaku.silpa} tebal />
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-sm text-lumut">Anggaran Berlaku memakai Anggaran Perubahan bila diisi, selain itu Anggaran Awal.</p>
        </div>
      </div>

      <KakiSimpan galat={menyimpan ? "" : galat} menyimpan={menyimpan} label="Simpan Seluruh Anggaran" onBatal={onBatal} />
    </form>
  );
}

/* ---------------------------- Input Realisasi ---------------------------- */

type NilaiRealisasi = Record<JenisKomponen, string>;

function KartuRealisasi({ tahun, baris, info, onBerubah, onTersimpan, onBatal }: PropsKartu) {
  const [nilai, setNilai] = useState<NilaiRealisasi>(() =>
    Object.fromEntries(
      KOMPONEN_APBDES.map((k) => {
        const b = baris.find((x) => x.jenis === k.jenis);
        return [k.jenis, b && b.realisasi > 0 ? String(b.realisasi) : ""];
      }),
    ) as NilaiRealisasi,
  );
  const [per, setPer] = useState(info?.realisasi_per ?? "");
  const [kolom, setKolom] = useState<Record<string, string>>({});
  const [galat, setGalat] = useState("");
  const [menyimpan, mulai] = useTransition();
  const tanpaAnggaran = baris.length === 0;

  const ubah = (jenis: JenisKomponen, isi: string) => {
    setNilai((n) => ({ ...n, [jenis]: isi }));
    setKolom((k) => ({ ...k, [jenis]: "" }));
    onBerubah(true);
  };

  const hasil = hitungApbdes({
    pendapatan: keAngka(nilai.Pendapatan),
    belanja: keAngka(nilai.Belanja),
    penerimaan: keAngka(nilai["Penerimaan Pembiayaan"]),
    pengeluaran: keAngka(nilai["Pengeluaran Pembiayaan"]),
  });

  const kirim = () =>
    mulai(async () => {
      const h = await simpanRealisasi({ tahun, realisasi: nilai, realisasiPer: per }).catch(
        (): HasilAksi => ({ galat: "Sambungan terputus. Isian masih ada, coba simpan lagi." }),
      );
      if (h.ok) return onTersimpan(`Realisasi tahun ${tahun} disimpan`);
      setKolom(h.kolom ?? {});
      setGalat(h.galat ?? "Periksa isian yang ditandai.");
    });

  if (tanpaAnggaran) {
    return (
      <div className="px-5 py-12 text-center sm:px-7">
        <Info aria-hidden className="mx-auto size-9 text-daun" strokeWidth={1.6} />
        <p className="mt-4 font-judul text-xl font-semibold">Anggaran tahun {tahun} belum diisi</p>
        <p className="mx-auto mt-1 max-w-md text-lumut">Realisasi dihitung terhadap anggaran. Isi anggarannya lebih dulu, lalu kembali ke halaman ini.</p>
        <Link href="/nanggewer/apbdes-anggaran" className="tombol tombol-utama mt-6">Buka Input Anggaran</Link>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); kirim(); }}>
      <div className="divide-y divide-garis/70 px-5 sm:px-7">
        <div className="py-6 sm:w-1/2 sm:pr-2">
          <label htmlFor="isian-realisasi_per" className="mb-1.5 block font-medium">
            Data realisasi per tanggal <span className="font-normal text-lumut">(boleh kosong)</span>
          </label>
          <div className="relative">
            <CalendarDays aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-[1.125rem] -translate-y-1/2 text-lumut" />
            <input
              id="isian-realisasi_per" type="date" value={per} className="isian pl-10"
              aria-invalid={kolom.realisasi_per ? true : undefined}
              onChange={(e) => { setPer(e.target.value); setKolom((k) => ({ ...k, realisasi_per: "" })); onBerubah(true); }}
            />
          </div>
          <p className={`mt-1.5 text-sm ${kolom.realisasi_per ? "font-medium text-bahaya" : "text-lumut"}`}>
            {kolom.realisasi_per || "Misalnya akhir semester I atau akhir tahun anggaran."}
          </p>
        </div>

        {KOMPONEN_APBDES.map((k) => {
          const b = baris.find((x) => x.jenis === k.jenis);
          const acuan = b ? anggaranBerlaku(b) : 0;
          const pct = capaianPersen(keAngka(nilai[k.jenis]), acuan);
          return (
            <fieldset key={k.jenis} className="py-6">
              <legend className="contents">
                <JudulKomponen kode={k.kode} label={k.label} />
              </legend>
              <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
                <IsianRupiah
                  id={k.jenis} label="Realisasi" nilai={nilai[k.jenis]} galat={kolom[k.jenis]} placeholder="0"
                  ubah={(v) => ubah(k.jenis, v)}
                />
                <div className="rounded-xl bg-pasir/60 px-4 py-3 sm:mt-7">
                  <p className="flex items-baseline justify-between gap-3 text-[0.9375rem]">
                    <span className="text-lumut">
                      Anggaran {b?.anggaran_perubahan != null ? "Perubahan" : "Awal"}
                    </span>
                    <span className="font-semibold tabular-nums">{rupiah(acuan)}</span>
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-pucuk" aria-hidden>
                    <div className="h-full rounded-full bg-daun transition-[width]" style={{ width: `${Math.min(100, pct)}%` }} />
                  </div>
                  <p className="mt-1.5 text-sm tabular-nums text-lumut">Capaian {angka(pct)}%</p>
                </div>
              </div>
            </fieldset>
          );
        })}

        <div className="py-6">
          <h2 className="text-xl">Hitungan otomatis</h2>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Surplus / (Defisit)", nilai: hasil.surplusDefisit },
              { label: "Pembiayaan Neto", nilai: hasil.pembiayaanNeto },
              { label: "SiLPA / SiKPA", nilai: hasil.silpa },
            ].map((x, i) => (
              <div key={x.label} className={`rounded-xl px-4 py-3 ${i === 2 ? "bg-jerami" : "bg-pasir/60"}`}>
                <dt className="text-sm text-lumut">{x.label}</dt>
                <dd className="mt-0.5 font-judul text-lg font-semibold tabular-nums text-hutan">{neto(x.nilai)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <KakiSimpan galat={menyimpan ? "" : galat} menyimpan={menyimpan} label="Simpan Seluruh Realisasi" onBatal={onBatal} />
    </form>
  );
}

/* ------------------------------ Bagian kecil ------------------------------ */

function JudulKomponen({ kode, label }: { kode: string; label: string }) {
  return (
    <h2 className="flex items-center gap-3 text-xl">
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-pucuk font-sans text-base font-bold text-hutan">
        {kode}
      </span>
      {label}
    </h2>
  );
}

function BarisHitung({ label, ket, a, b, tebal }: { label: string; ket: string; a: number; b: number; tebal?: boolean }) {
  return (
    <tr className={tebal ? "bg-jerami/60" : ""}>
      <th scope="row" className="px-4 py-2.5 font-normal">
        <span className={`block ${tebal ? "font-semibold text-hutan" : "font-medium"}`}>{label}</span>
        <span className="text-xs text-lumut">{ket}</span>
      </th>
      <td className="px-4 py-2.5 text-right">{neto(a)}</td>
      <td className={`px-4 py-2.5 text-right ${tebal ? "font-semibold text-hutan" : ""}`}>{neto(b)}</td>
    </tr>
  );
}

interface PropsIsian {
  id: string;
  label: string;
  nilai: string;
  ubah: (v: string) => void;
  galat?: string;
  bantuan?: string;
  placeholder?: string;
  wajib?: boolean;
}

function Bungkus({ id, label, galat, bantuan, wajib, children }: Omit<PropsIsian, "nilai" | "ubah"> & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {!wajib && <span className="font-normal text-lumut"> (boleh kosong)</span>}
      </label>
      {children}
      {(galat || bantuan) && (
        <p id={`${id}-info`} className={`mt-1.5 text-sm ${galat ? "font-medium text-bahaya" : "text-lumut"}`}>{galat || bantuan}</p>
      )}
    </div>
  );
}

function IsianRupiah(p: PropsIsian) {
  const id = `isian-${p.id.replace(/\W+/g, "-")}`;
  return (
    <Bungkus {...p} id={id}>
      <div className="relative">
        <span aria-hidden className="absolute inset-y-0 left-3.5 grid place-items-center text-lumut">Rp</span>
        <input
          id={id} inputMode="numeric" autoComplete="off" placeholder={p.placeholder}
          className="isian pl-11 tabular-nums"
          aria-invalid={p.galat ? true : undefined}
          aria-required={p.wajib || undefined}
          aria-describedby={p.galat || p.bantuan ? `${id}-info` : undefined}
          value={p.nilai && angka(Number(p.nilai))}
          onChange={(e) => p.ubah(e.target.value.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 15))}
        />
      </div>
    </Bungkus>
  );
}

function IsianTeks(p: PropsIsian) {
  const id = `isian-${p.id}`;
  return (
    <Bungkus {...p} id={id}>
      <input
        id={id} value={p.nilai} maxLength={200} placeholder={p.placeholder} className="isian"
        onChange={(e) => p.ubah(e.target.value)}
      />
    </Bungkus>
  );
}

function KakiSimpan({ galat, menyimpan, label, onBatal }: { galat: string; menyimpan: boolean; label: string; onBatal: () => void }) {
  return (
    <div className="sticky bottom-0 border-t border-garis bg-gading px-5 py-4 sm:px-7">
      <p role="alert" className="mb-3 font-medium text-bahaya empty:hidden">{galat}</p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={menyimpan} className="tombol tombol-utama w-full sm:w-auto sm:min-w-64">
          {menyimpan && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
          {menyimpan ? "Menyimpan" : label}
        </button>
        <button type="button" onClick={onBatal} disabled={menyimpan} className="tombol tombol-garis w-full sm:w-auto">Batal</button>
      </div>
    </div>
  );
}

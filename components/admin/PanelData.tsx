"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CircleCheck, Lock, Plus, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { cariMenu } from "@/lib/admin/menu";
import { angka } from "@/lib/format";
import { FormIsian, type Baris, type Opsi } from "./FormIsian";
import { Laci } from "./Laci";
import { labelKolom, Sel } from "./Sel";

interface Props {
  kunci: string;
  baris: Baris[];
  opsi: Opsi;
  terkunci?: boolean;
  galat?: string;
}

const PER_HALAMAN = 25;

export function PanelData({ kunci, baris, opsi, terkunci, galat }: Props) {
  const menu = cariMenu(kunci)!;
  const jalur = usePathname();
  const buka = Number(useSearchParams().get("buka"));
  const [pilih, setPilih] = useState<Baris | "baru" | null>(() => baris.find((b) => b.id === buka) ?? null);
  const [kata, setKata] = useState("");
  const [saring, setSaring] = useState("");
  const [halaman, setHalaman] = useState(0);
  const [pesan, setPesan] = useState("");

  useEffect(() => {
    if (!pesan) return;
    const t = setTimeout(() => setPesan(""), 3500);
    return () => clearTimeout(t);
  }, [pesan]);

  const tutup = (kabar?: string) => {
    setPilih(null);
    if (kabar) setPesan(kabar);
    if (buka) window.history.replaceState(null, "", jalur);
  };

  const pemberitahuan = (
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
  );

  const judul = (
    <div>
      <h1 className="text-3xl text-hutan sm:text-4xl">{menu.label}</h1>
      {menu.keterangan && <p className="mt-2 max-w-2xl text-lumut">{menu.keterangan}</p>}
    </div>
  );

  if (galat) {
    return (
      <>
        {judul}
        <p role="alert" className="mt-7 rounded-xl bg-jerami px-4 py-3">
          Data tidak bisa dibaca dari Supabase. Pastikan <strong>db/01_schema.sql</strong> sudah dijalankan, lalu muat ulang halaman.
        </p>
      </>
    );
  }

  if (menu.tunggal) {
    return (
      <>
        {judul}
        {baris[0] ? (
          <FormIsian
            key={JSON.stringify(baris[0])} menu={menu} baris={baris[0]} opsi={opsi}
            onTersimpan={() => setPesan(`${menu.label} disimpan`)}
            className="mt-7 max-w-4xl rounded-panel bg-gading [&>div:last-child]:rounded-b-panel"
          />
        ) : (
          <p className="mt-7 rounded-xl bg-jerami px-4 py-3">
            {menu.label} belum ada. Jalankan <strong>db/02_seed.sql</strong> di Supabase, lalu muat ulang halaman.
          </p>
        )}
        {pemberitahuan}
      </>
    );
  }

  const labelSaring = menu.saring ? labelKolom(menu, menu.saring).toLowerCase() : "";
  const namaSaring = (v: unknown) => {
    if (menu.saring === "lembaga_id") return opsi.lembaga.find((l) => l.id === v)?.nama ?? "-";
    if (menu.saring === "tampil_di") {
      return ({ layanan: "Mode layanan", "non-layanan": "Non-layanan", keduanya: "Hybrid (keduanya)" } as Record<string, string>)[String(v)] ?? String(v);
    }
    return String(v);
  };
  const pilihanSaring = menu.saring ? [...new Set(baris.map((b) => b[menu.saring!]).filter((v) => v != null))] : [];

  const cari = kata.trim().toLowerCase();
  const hasil = baris.filter(
    (b) =>
      (!saring || String(b[menu.saring!]) === saring) &&
      (!cari || menu.cari.some((k) => String(b[k] ?? "").toLowerCase().includes(cari))),
  );
  const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / PER_HALAMAN));
  const ke = Math.min(halaman, jumlahHalaman - 1);
  const tampil = hasil.slice(ke * PER_HALAMAN, (ke + 1) * PER_HALAMAN);

  const adaFoto = menu.kolom.includes("foto_url");
  const [utama, ...lain] = menu.kolom.filter((k) => k !== "foto_url");
  const judulBaris = (b: Baris) => (
    <span className="flex items-center gap-3">
      {adaFoto &&
        (b.foto_url ? (
          <Image src={String(b.foto_url)} alt="" width={96} height={96} className="size-11 shrink-0 rounded-lg bg-pasir object-cover object-top" />
        ) : (
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-lg bg-pasir text-lumut">
            <menu.Ikon className="size-5" />
          </span>
        ))}
      <span className="line-clamp-2 font-semibold">{String(b[utama])}</span>
    </span>
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        {judul}
        {!menu.kotakMasuk && !menu.tanpaTambah && !terkunci && (
          <button type="button" onClick={() => setPilih("baru")} className="tombol tombol-utama">
            <Plus aria-hidden className="size-5" />
            Tambah {menu.satuan}
          </button>
        )}
      </div>

      {terkunci && (
        <div role="note" className="mt-6 flex items-start gap-3 rounded-xl bg-jerami px-4 py-3 text-tinta">
          <Lock aria-hidden className="mt-0.5 size-5 shrink-0 text-hutan" />
          <p className="text-[0.9375rem]">
            Fitur layanan warga saat ini masih dikunci. Anda tetap dapat membuka dan melihat data, namun perubahan atau penambahan data dinonaktifkan. Untuk membukanya, ubah pengaturan di{" "}
            <Link href="/nanggewer/status-layanan" className="tautan">
              Pengaturan layanan
            </Link>
            .
          </p>
        </div>
      )}

      {baris.length === 0 ? (
        <div className="mt-8 rounded-panel bg-gading px-6 py-14 text-center">
          <menu.Ikon aria-hidden className="mx-auto size-9 text-daun" strokeWidth={1.6} />
          <p className="mt-4 font-judul text-xl font-semibold">Belum ada {menu.satuan}</p>
          <p className="mx-auto mt-1 max-w-md text-lumut">
            {menu.kotakMasuk
              ? "Kiriman warga dari halaman Layanan akan masuk ke sini."
              : "Setelah ditambahkan, datanya langsung dipakai di situs."}
          </p>
        </div>
      ) : (
        <>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="relative min-w-56 flex-1 sm:max-w-sm">
              <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-[1.125rem] -translate-y-1/2 text-lumut" />
              <input
                type="search" aria-label={`Cari ${menu.satuan}`} placeholder={`Cari ${menu.satuan}`} value={kata}
                onChange={(e) => {
                  setKata(e.target.value);
                  setHalaman(0);
                }}
                className="isian pl-10"
              />
            </div>
            {pilihanSaring.length > 1 && (
              <select
                aria-label={`Saring menurut ${labelSaring}`} value={saring}
                onChange={(e) => {
                  setSaring(e.target.value);
                  setHalaman(0);
                }}
                className="isian w-auto max-w-full"
              >
                <option value="">Semua {labelSaring}</option>
                {pilihanSaring.map((v) => <option key={String(v)} value={String(v)}>{namaSaring(v)}</option>)}
              </select>
            )}
            <p className="text-lumut sm:ml-auto">{angka(hasil.length)} {menu.satuan}</p>
          </div>

          <div className="mt-4 overflow-hidden rounded-panel bg-gading">
            {tampil.length === 0 ? (
              <p className="px-6 py-12 text-center text-lumut">Tidak ada yang cocok. Coba kata lain atau hapus saringan.</p>
            ) : menu.kunci === "bantuan" && !saring ? (
              <div className="divide-y divide-garis">
                {(
                  [
                    { kode: "layanan", judul: "Mode Layanan", ket: "Tampil saat fitur layanan warga aktif" },
                    { kode: "non-layanan", judul: "Non-Layanan", ket: "Tampil saat fitur layanan warga ditutup" },
                    { kode: "keduanya", judul: "Hybrid (Keduanya)", ket: "Selalu tampil di mode layanan maupun non-layanan" },
                  ] as const
                ).map((grup) => {
                  const itemGrup = hasil.filter(
                    (b) =>
                      (b.tampil_di ?? (String(b.tautan ?? "").startsWith("/layanan") ? "layanan" : "keduanya")) ===
                      grup.kode,
                  );
                  return (
                    <div key={grup.kode} className="p-5">
                      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h2 className="text-lg font-semibold text-hutan">{grup.judul}</h2>
                          <p className="text-sm text-lumut">{grup.ket}</p>
                        </div>
                        <span className="text-sm text-lumut">{itemGrup.length} pertanyaan</span>
                      </div>
                      {itemGrup.length === 0 ? (
                        <p className="rounded-xl bg-pasir/60 px-4 py-3 text-sm text-lumut">Belum ada pertanyaan pada kelompok ini.</p>
                      ) : (
                        <ul className="divide-y divide-garis/70 rounded-xl border border-garis/70 bg-tulang/50">
                          {itemGrup.map((b) => (
                            <li key={b.id}>
                              <button
                                type="button"
                                onClick={() => setPilih(b)}
                                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-pucuk/45"
                              >
                                <span className="min-w-0 flex-1">
                                  <span className="block font-semibold text-tinta">{String(b.pertanyaan)}</span>
                                  <span className="mt-0.5 block truncate text-sm text-lumut">{String(b.jawaban)}</span>
                                </span>
                                <Sel menu={menu} baris={b} nama="tampil_di" opsi={opsi} />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                <table className="hidden w-full text-left md:table">
                  <thead>
                    <tr className="border-b border-garis text-sm text-lumut">
                      {[utama, ...lain].map((k) => (
                        <th key={k} scope="col" className="px-5 py-3 font-medium">{labelKolom(menu, k)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tampil.map((b) => (
                      <tr
                        key={b.id} onClick={() => setPilih(b)}
                        className="cursor-pointer border-b border-garis/70 transition-colors last:border-0 hover:bg-pucuk/45"
                      >
                        {/* Klik pada tombol naik ke baris; tombolnya ada untuk papan ketik. */}
                        <th scope="row" className="max-w-sm px-5 py-3 font-normal">
                          <button type="button" className="block text-left">{judulBaris(b)}</button>
                        </th>
                        {lain.map((k) => (
                          <td key={k} className="max-w-xs px-5 py-3 tabular-nums">
                            <span className="line-clamp-2"><Sel menu={menu} baris={b} nama={k} opsi={opsi} /></span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <ul className="divide-y divide-garis/70 md:hidden">
                  {tampil.map((b) => (
                    <li key={b.id}>
                      <button type="button" onClick={() => setPilih(b)} className="block w-full px-4 py-3.5 text-left active:bg-pucuk/45">
                        {judulBaris(b)}
                        <span className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[0.9375rem]">
                          {lain.filter((k) => b[k] != null && b[k] !== "").map((k) => (
                            <span key={k} className="contents">
                              <span className="text-lumut">{labelKolom(menu, k)}</span>
                              <span className="line-clamp-1"><Sel menu={menu} baris={b} nama={k} opsi={opsi} /></span>
                            </span>
                          ))}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {jumlahHalaman > 1 && (
            <nav aria-label="Halaman data" className="mt-4 flex items-center justify-end gap-2">
              <p className="mr-2 text-lumut">Halaman {ke + 1} dari {jumlahHalaman}</p>
              <button type="button" aria-label="Halaman sebelumnya" disabled={ke === 0} onClick={() => setHalaman(ke - 1)} className="tombol tombol-garis px-3">
                <ChevronLeft aria-hidden className="size-5" />
              </button>
              <button type="button" aria-label="Halaman berikutnya" disabled={ke === jumlahHalaman - 1} onClick={() => setHalaman(ke + 1)} className="tombol tombol-garis px-3">
                <ChevronRight aria-hidden className="size-5" />
              </button>
            </nav>
          )}
        </>
      )}

      {pilih && (
        <Laci
          key={pilih === "baru" ? "baru" : pilih.id}
          menu={menu} baris={pilih === "baru" ? null : pilih} opsi={opsi} terkunci={terkunci} tutup={tutup}
        />
      )}
      {pemberitahuan}
    </>
  );
}

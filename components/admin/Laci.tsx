"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, useTransition } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { hapus, type HasilAksi } from "@/lib/admin/aksi";
import type { Menu } from "@/lib/admin/menu";
import { nomorWa, tanggal, tautanWa } from "@/lib/format";
import { FormIsian, type Baris, type Opsi } from "./FormIsian";
import { Sel } from "./Sel";

interface Props {
  menu: Menu;
  /** null berarti menambah data baru. */
  baris: Baris | null;
  opsi: Opsi;
  terkunci?: boolean;
  tutup: (kabar?: string) => void;
}

/** Panel samping untuk menambah, mengubah, dan menghapus satu data. */
export function Laci({ menu, baris, opsi, terkunci, tutup }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [berubah, setBerubah] = useState(false);
  const [tanya, setTanya] = useState<"hapus" | "buang" | null>(null);
  const [galat, setGalat] = useState("");
  const [menghapus, mulai] = useTransition();

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  const cobaTutup = () => (berubah ? setTanya("buang") : tutup());
  const satuan = menu.satuan.charAt(0).toUpperCase() + menu.satuan.slice(1);

  const buang = () =>
    mulai(async () => {
      const hasil = await hapus(menu.kunci, baris!.id).catch((): HasilAksi => ({ galat: "Sambungan terputus. Coba lagi." }));
      if (hasil.ok) tutup(`${satuan} dihapus`);
      else setGalat(hasil.galat ?? "Belum bisa dihapus.");
    });

  return (
    <dialog
      ref={dialog}
      aria-labelledby="judul-laci"
      onCancel={(e) => {
        e.preventDefault();
        cobaTutup();
      }}
      onClose={() => tutup()}
      onMouseDown={(e) => e.target === e.currentTarget && cobaTutup()}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-tinta backdrop:bg-hutan/55 sm:w-[38rem]"
    >
      <motion.div
        initial={{ x: 56, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full flex-col bg-gading"
      >
        <div className="flex items-start justify-between gap-4 border-b border-garis px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <h2 id="judul-laci" className="line-clamp-2 text-2xl">
              {baris ? String(baris[menu.kolom[0]]) : `Tambah ${menu.satuan}`}
            </h2>
            {menu.kotakMasuk && baris && baris.kode != null && (
              <p className="mt-1 text-lumut">Kode {String(baris.kode)}, masuk {tanggal(String(baris.dibuat_pada))}</p>
            )}
          </div>
          <button
            type="button" aria-label="Tutup" onClick={cobaTutup}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-xl text-lumut hover:bg-pasir hover:text-tinta"
          >
            <X aria-hidden />
          </button>
        </div>

        <FormIsian
          menu={menu} baris={baris} opsi={opsi} terkunci={terkunci} onBerubah={setBerubah}
          onTersimpan={() => tutup(`${satuan} ${baris ? "disimpan" : "ditambahkan"}`)}
          className="flex min-h-0 flex-1 flex-col"
          kepala={(menu.kotakMasuk || menu.tanpaTambah) && baris && <DataWarga menu={menu} baris={baris} opsi={opsi} />}
          kaki={
            baris && !menu.tanpaTambah && !terkunci && (
              <button type="button" onClick={() => setTanya("hapus")} className="tombol ml-auto text-bahaya hover:bg-pasir">
                <Trash2 aria-hidden className="size-5" />
                Hapus
              </button>
            )
          }
        />

        <AnimatePresence>
          {tanya && (
            <motion.div
              role="alertdialog" aria-labelledby="judul-tanya"
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-x-0 bottom-0 bg-hutan px-5 py-6 text-tulang sm:px-7"
            >
              <p id="judul-tanya" className="font-judul text-xl font-semibold">
                {tanya === "hapus" ? `Hapus ${menu.satuan} ini?` : "Buang perubahan?"}
              </p>
              <p className="mt-1 text-tulang/85">
                {tanya === "buang"
                  ? "Yang sudah diketik belum disimpan."
                  : menu.kunci === "lembaga"
                    ? "Semua anggotanya ikut terhapus dan tidak bisa dikembalikan."
                    : "Data yang dihapus tidak bisa dikembalikan."}
              </p>
              <p role="alert" className="mt-2 font-medium text-padi empty:hidden">{galat}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button" autoFocus disabled={menghapus}
                  onClick={() => {
                    setTanya(null);
                    setGalat("");
                  }}
                  className="tombol tombol-padi"
                >
                  {tanya === "hapus" ? "Jangan hapus" : "Lanjut mengisi"}
                </button>
                <button
                  type="button" disabled={menghapus} onClick={() => (tanya === "hapus" ? buang() : tutup())}
                  className="tombol border border-tulang/40 hover:bg-tulang/10"
                >
                  {tanya === "buang" ? "Buang" : menghapus ? "Menghapus" : "Hapus"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </dialog>
  );
}

function DataWarga({ menu, baris, opsi }: { menu: Menu; baris: Baris; opsi: Opsi }) {
  const wa = nomorWa(baris.whatsapp as string | null);
  const sapaan = baris.nama ? `Halo ${baris.nama},` : "Halo,";
  return (
    <div className="mb-7 rounded-2xl bg-tulang p-5">
      <dl className="grid gap-x-5 gap-y-3.5 sm:grid-cols-2">
        {menu.isian.filter((i) => i.baca).map((i) => (
          <div key={i.nama} className={i.separuh ? "" : "sm:col-span-2"}>
            <dt className="text-sm text-lumut">{i.label}</dt>
            <dd className="whitespace-pre-line break-words"><Sel menu={menu} baris={baris} nama={i.nama} opsi={opsi} /></dd>
          </div>
        ))}
        {Array.isArray(baris.data) &&
          (baris.data as { label: string; nilai: string }[]).map((d) => (
            <div key={d.label}>
              <dt className="text-sm text-lumut">{d.label}</dt>
              <dd className="break-words">{/^tanggal/i.test(d.label) ? tanggal(d.nilai) : d.nilai}</dd>
            </div>
          ))}
      </dl>
      {wa && (
        <a
          href={tautanWa(wa, `${sapaan} kami dari Kantor Desa Nanggewer. Mengenai ${menu.satuan} dengan kode ${baris.kode}: `)}
          target="_blank" rel="noreferrer" className="tombol tombol-garis mt-5"
        >
          <FaWhatsapp aria-hidden className="size-5 text-daun" />
          Balas lewat WhatsApp
        </a>
      )}
    </div>
  );
}

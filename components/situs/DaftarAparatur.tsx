"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { PiUser } from "react-icons/pi";
import type { Aparatur, KelompokAparatur } from "@/lib/data/tipe";

const susunan: { judul: string; isi: string; kelompok: KelompokAparatur[] }[] = [
  { judul: "Sekretariat desa", isi: "Administrasi, keuangan, dan perencanaan", kelompok: ["Sekretaris Desa", "Kepala Urusan"] },
  { judul: "Pelaksana teknis", isi: "Pemerintahan, kesejahteraan, dan pelayanan", kelompok: ["Kepala Seksi"] },
  { judul: "Kewilayahan", isi: "Perpanjangan tangan Kepala Desa di lima kampung", kelompok: ["Kepala Kewilayahan"] },
  { judul: "Staf", isi: "Membantu pekerjaan harian kantor desa", kelompok: ["Staf"] },
];

const jabatanLengkap = (a: Aparatur) => (a.wilayah ? `${a.jabatan} Kampung ${a.wilayah}` : a.jabatan);

function Foto({ a, className }: { a: Aparatur; className: string }) {
  return a.foto_url ? (
    <Image src={a.foto_url} alt={`Foto ${a.nama}`} width={376} height={470} className={`${className} object-cover object-top`} />
  ) : (
    <span className={`${className} grid place-items-center bg-pucuk text-daun`}><PiUser className="size-12" aria-hidden /></span>
  );
}

export function DaftarAparatur({ aparatur }: { aparatur: Aparatur[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [pilih, setPilih] = useState<Aparatur | null>(null);
  const kades = aparatur.find((a) => a.kelompok === "Kepala Desa");

  const buka = (a: Aparatur) => {
    setPilih(a);
    dialog.current?.showModal();
  };

  return (
    <>
      {kades && (
        <div className="grid items-center gap-6 rounded-panel bg-hutan p-6 text-tulang sm:grid-cols-[11rem_1fr] sm:gap-10 md:p-8">
          <Foto a={kades} className="aspect-[4/5] w-44 rounded-2xl" />
          <div>
            <h2 className="text-3xl md:text-4xl">{kades.nama}</h2>
            <p className="mt-2 text-lg text-padi">{kades.jabatan}</p>
            {kades.tugas && <p className="mt-4 max-w-xl text-tulang/85">{kades.tugas}</p>}
          </div>
        </div>
      )}

      <div>
      {susunan.map((s) => {
        const orang = aparatur.filter((a) => s.kelompok.includes(a.kelompok));
        if (orang.length === 0) return null;
        return (
          <section key={s.judul} className="grid gap-6 py-12 not-first:border-t not-first:border-garis lg:grid-cols-[12rem_1fr] lg:gap-10 xl:grid-cols-[15rem_1fr]">
            <div>
              <h2 className="text-2xl">{s.judul}</h2>
              <p className="mt-2 text-lumut">{s.isi}</p>
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-5">
              {orang.map((a) => (
                <li key={a.id}>
                  <button type="button" onClick={() => buka(a)} className="group block w-full text-left">
                    <span className="block overflow-hidden rounded-2xl">
                      <Foto a={a} className="aspect-[4/5] w-full transition-transform duration-300 group-hover:scale-[1.03]" />
                    </span>
                    <span className="mt-3 block font-judul text-lg font-semibold leading-tight group-hover:text-daun">{a.nama}</span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-lumut">
                      {a.wilayah ? `Kampung ${a.wilayah}` : a.jabatan}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="nama-aparatur"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onClose={() => setPilih(null)}
        className="m-auto w-[min(40rem,calc(100vw-2rem))] rounded-panel bg-gading p-0 text-tinta backdrop:bg-hutan/60"
      >
        {pilih && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="relative grid gap-6 p-6 sm:grid-cols-[12rem_1fr]">
            <Foto a={pilih} className="aspect-[4/5] w-40 rounded-2xl sm:w-full" />
            <div className="pr-8">
              <h3 id="nama-aparatur" className="text-2xl">{pilih.nama}</h3>
              <dl className="mt-4 space-y-3">
                <div><dt className="text-sm text-lumut">Jabatan</dt><dd className="font-medium">{jabatanLengkap(pilih)}</dd></div>
                {pilih.nipd && <div><dt className="text-sm text-lumut">NIPD</dt><dd className="font-medium tabular-nums">{pilih.nipd}</dd></div>}
                <div>
                  <dt className="text-sm text-lumut">Tugas</dt>
                  <dd>
                    {pilih.tugas ??
                      (pilih.wilayah
                        ? `Membina ketenteraman dan ketertiban, mengawasi pembangunan, serta menjadi penghubung warga Kampung ${pilih.wilayah} dengan pemerintah desa.`
                        : "Membantu pelaksanaan administrasi dan pelayanan di kantor desa.")}
                  </dd>
                </div>
              </dl>
            </div>
            <button type="button" aria-label="Tutup" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-xl hover:bg-pucuk">
              <X className="size-5" />
            </button>
          </motion.div>
        )}
      </dialog>
    </>
  );
}

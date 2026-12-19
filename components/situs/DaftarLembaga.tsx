"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Lembaga, LembagaAnggota } from "@/lib/data/tipe";

export function DaftarLembaga({ lembaga, anggota }: { lembaga: Lembaga[]; anggota: LembagaAnggota[] }) {
  const [id, setId] = useState(lembaga[0]?.id);
  const aktif = lembaga.find((l) => l.id === id) ?? lembaga[0];
  if (!aktif) return null;

  const milik = anggota.filter((a) => a.lembaga_id === aktif.id);
  const bagian = [...new Set(milik.map((a) => a.bagian))];

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-12">
      <div role="tablist" aria-label="Lembaga desa" className="-mx-5 flex gap-1 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0">
        {lembaga.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            id={`tab-${l.id}`}
            aria-selected={l.id === aktif.id}
            aria-controls="panel-lembaga"
            onClick={() => setId(l.id)}
            className={`relative shrink-0 rounded-xl px-4 py-3 text-left font-judul text-lg font-semibold ${l.id === aktif.id ? "" : "text-lumut hover:text-daun"}`}
          >
            {l.id === aktif.id && (
              <motion.span layoutId="penanda-lembaga" className="absolute inset-0 rounded-xl bg-padi" transition={{ type: "spring", stiffness: 420, damping: 38 }} />
            )}
            <span className="relative">{l.singkatan}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={aktif.id}
          id="panel-lembaga"
          role="tabpanel"
          aria-labelledby={`tab-${aktif.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="min-w-0 lg:min-h-120"
        >
          <h3 className="text-2xl">{aktif.nama}</h3>
          {aktif.deskripsi && <p className="mt-2 max-w-2xl text-lumut">{aktif.deskripsi}</p>}
          {bagian.map((b) => (
            <div key={b ?? "semua"} className="mt-7">
              {b && <h4 className="mb-1 font-judul text-lg font-semibold text-daun-tua">{b}</h4>}
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {milik.filter((a) => a.bagian === b).map((a) => (
                  <li key={a.id} className="flex items-baseline justify-between gap-4 border-b border-[#d0ceb8] py-2.5">
                    <span className="font-medium">{a.nama}</span>
                    <span className="text-right text-[0.9375rem] leading-snug text-lumut">{a.jabatan}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {milik.length === 0 && <p className="mt-6 text-lumut">Daftar anggota belum diisi.</p>}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

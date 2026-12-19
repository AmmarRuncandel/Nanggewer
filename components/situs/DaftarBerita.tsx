"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Berita } from "@/lib/data/tipe";
import { KartuBerita } from "./KartuBerita";

export function DaftarBerita({ berita }: { berita: Berita[] }) {
  const [pilih, setPilih] = useState<string>("Semua");
  const kategori = ["Semua", ...new Set(berita.map((b) => b.kategori))];
  const tampil = pilih === "Semua" ? berita : berita.filter((b) => b.kategori === pilih);

  return (
    <>
      {kategori.length > 2 && (
        <div role="group" aria-label="Saring menurut kategori" className="mb-8 flex flex-wrap gap-2">
          {kategori.map((k) => (
            <button key={k} type="button" aria-pressed={k === pilih} onClick={() => setPilih(k)} className={`tombol ${k === pilih ? "bg-padi" : "tombol-garis"}`}>
              {k}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {tampil.map((b) => (
            <motion.li key={b.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <KartuBerita berita={b} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}

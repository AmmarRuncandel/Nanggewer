"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CircleHelp, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Faq } from "@/lib/data/tipe";

export function Bantuan({ faq }: { faq: Faq[] }) {
  const [terbuka, setTerbuka] = useState(false);
  const [pilih, setPilih] = useState<number | null>(null);
  const kotak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!terbuka) return;
    const tombol = (e: KeyboardEvent) => e.key === "Escape" && setTerbuka(false);
    const klik = (e: PointerEvent) => !kotak.current?.contains(e.target as Node) && setTerbuka(false);
    document.addEventListener("keydown", tombol);
    document.addEventListener("pointerdown", klik);
    return () => {
      document.removeEventListener("keydown", tombol);
      document.removeEventListener("pointerdown", klik);
    };
  }, [terbuka]);

  return (
    <div ref={kotak} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      <AnimatePresence>
        {terbuka && (
          <motion.section
            id="panel-bantuan"
            aria-label="Bantuan"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.18 }}
            className="max-h-[70dvh] w-[min(22rem,calc(100vw-2rem))] origin-bottom-right overflow-y-auto rounded-panel border border-garis bg-gading p-5 shadow-[0_18px_40px_-18px_rgb(20_58_34/0.45)]"
          >
            <h2 className="text-xl">Ada yang bisa dibantu?</h2>
            <ul className="mt-3 divide-y divide-garis">
              {faq.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    aria-expanded={pilih === f.id}
                    onClick={() => setPilih(pilih === f.id ? null : f.id)}
                    className="flex w-full items-center justify-between gap-3 py-3 text-left font-medium hover:text-daun"
                  >
                    {f.pertanyaan}
                    <ChevronDown className={`size-4 shrink-0 transition-transform ${pilih === f.id ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {pilih === f.id && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden text-[0.9375rem] text-lumut"
                      >
                        <p>{f.jawaban}</p>
                        {f.tautan && (
                          <Link href={f.tautan} onClick={() => setTerbuka(false)} className="tautan mb-4 mt-2 inline-block">
                            {f.label_tautan ?? "Buka halaman"}
                          </Link>
                        )}
                        {!f.tautan && <div className="h-4" />}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </motion.section>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={terbuka}
        aria-controls="panel-bantuan"
        aria-label={terbuka ? "Tutup bantuan" : "Buka bantuan"}
        onClick={() => setTerbuka((v) => !v)}
        className="grid size-13 place-items-center rounded-full bg-padi text-tinta shadow-[0_8px_22px_-8px_rgb(20_58_34/0.6)] hover:bg-padi-tua"
      >
        {terbuka ? <X className="size-6" /> : <CircleHelp className="size-6" />}
      </button>
    </div>
  );
}

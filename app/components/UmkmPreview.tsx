"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X, Phone } from "lucide-react";
import { umkmItems, type UmkmItem } from "../data/desa";

export function UmkmPreview() {
  const [selected, setSelected] = useState<UmkmItem | null>(null);

  return (
    <section className="py-16 lg:py-20 border-y border-white/10 bg-primary/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Lapak Desa & UMKM
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-xl">
              Produk unggulan hasil karya petani dan pengrajin Desa Nanggewer.
            </p>
          </div>
          <Link
            href="/layanan#lapak-umkm"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline shrink-0"
          >
            Semua Produk
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {umkmItems.map((item) => (
            <div
              key={item.id}
              className="group glass-card flex flex-col rounded-2xl overflow-hidden hover:border-secondary/45 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-secondary">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-bold text-white leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted">{item.seller}</p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-base font-bold text-white font-mono">
                      {item.price}
                    </span>
                    <span className="text-[11px] text-muted">{item.unit}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="rounded-full bg-secondary hover:bg-secondary/90 px-4 py-1.5 text-xs font-bold text-[#0c2207] transition-colors"
                  >
                    Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Glass Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="umkm-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="w-full max-w-lg rounded-3xl glass-card-strong overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative aspect-[16/10]">
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 rounded-full bg-black/65 p-2 text-white hover:bg-black/85"
                  aria-label="Tutup modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-secondary">
                  {selected.category}
                </span>
                <h3
                  id="umkm-modal-title"
                  className="mt-1 text-xl font-bold text-white"
                >
                  {selected.name}
                </h3>
                <p className="text-sm text-muted mt-0.5">{selected.seller}</p>
                <p className="mt-4 text-sm text-white/85 leading-relaxed">
                  {selected.description}
                </p>
                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white/5 p-4 border border-white/10">
                  <div>
                    <span className="text-xs text-muted">Harga Produk</span>
                    <p className="text-lg font-bold text-secondary font-mono">
                      {selected.price}{" "}
                      <span className="text-xs font-sans font-normal text-muted">
                        per {selected.unit}
                      </span>
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/${selected.phone}?text=${encodeURIComponent(
                      `Halo, saya tertarik memesan ${selected.name} dari Lapak Desa Nanggewer.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-light px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-secondary/50 transition-colors"
                  >
                    <Phone className="h-4 w-4 text-secondary" />
                    Pesan via WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

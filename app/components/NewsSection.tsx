"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { newsItems, type NewsItem } from "../data/desa";

const categories: Array<"Semua" | NewsItem["category"]> = [
  "Semua",
  "Pemerintahan",
  "Pembangunan",
  "Kegiatan Warga",
  "Pengumuman",
];

export function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | NewsItem["category"]
  >("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? newsItems
      : newsItems.filter((item) => item.category === selectedCategory);

  const lead = filtered[0];
  const rest = filtered.slice(1, 4);

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Berita & Informasi Desa
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted max-w-xl">
              Kabar terbaru seputar pemerintahan, pembangunan, dan kegiatan warga.
            </p>
          </div>
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline shrink-0"
          >
            Semua Berita
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Pagination / Filter Pills (Primary & Secondary palette) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "bg-secondary text-[#0c2207] font-bold"
                    : "glass-card text-white/80 hover:border-secondary/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {lead && (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Lead Article Glass Card */}
            <article className="lg:col-span-7 group glass-card rounded-3xl overflow-hidden">
              <Link href={`/berita#${lead.slug}`} className="block">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={lead.image}
                    alt={lead.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="font-semibold text-secondary">
                      {lead.category}
                    </span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {lead.date}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-secondary transition-colors">
                    {lead.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                    {lead.excerpt}
                  </p>
                </div>
              </Link>
            </article>

            {/* Glass Secondary List */}
            <div className="lg:col-span-5 space-y-4">
              {rest.map((item) => (
                <article
                  key={item.id}
                  className="group glass-card rounded-2xl p-4 hover:border-secondary/40 transition-colors"
                >
                  <Link
                    href={`/berita#${item.slug}`}
                    className="flex gap-4 items-center"
                  >
                    <div className="h-20 w-24 rounded-xl overflow-hidden shrink-0 border border-white/10">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span className="font-semibold text-secondary">
                          {item.category}
                        </span>
                        <span>•</span>
                        <span className="truncate">{item.date}</span>
                      </div>
                      <h4 className="mt-1 text-sm sm:text-base font-bold text-white leading-snug line-clamp-2 group-hover:text-secondary transition-colors">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

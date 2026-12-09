"use client";

import { useState } from "react";
import { Calendar, Search, User } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { newsItems, villageInfo, type NewsItem } from "../data/desa";

const categories: Array<"Semua" | NewsItem["category"]> = [
  "Semua",
  "Pemerintahan",
  "Pembangunan",
  "Kegiatan Warga",
  "Pengumuman",
];

export default function BeritaPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"Semua" | NewsItem["category"]>(
    "Semua"
  );

  const filtered = newsItems.filter((item) => {
    const matchCat = category === "Semua" || item.category === category;
    const matchQuery =
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div>
      <PageHeader
        title={`Berita & Agenda ${villageInfo.name}`}
        description="Arsip informasi kegiatan pemerintahan desa, pembangunan wilayah, pengumuman Posyandu, dan berita pemberdayaan masyarakat."
      />

      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  category === cat
                    ? "bg-secondary text-[#0c2207] font-bold"
                    : "glass-card text-white/80 hover:border-secondary/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berita desa..."
              className="w-full rounded-full border border-white/15 bg-white/10 backdrop-blur-md pl-10 pr-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="glass-card rounded-3xl p-12 text-center">
            <p className="text-base font-semibold text-white">
              Tidak ada berita yang cocok dengan kata kunci tersebut.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("Semua");
              }}
              className="mt-4 rounded-full bg-secondary px-5 py-2 text-sm font-bold text-[#0c2207]"
            >
              Tampilkan Semua Berita
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                id={item.slug}
                className="scroll-mt-24 glass-card rounded-2xl overflow-hidden flex flex-col hover:border-secondary/45 transition-colors"
              >
                <div className="aspect-[16/10]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted mb-2">
                      <span className="font-semibold text-secondary">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.date}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <User className="h-3.5 w-3.5 text-secondary" />
                      {item.author}
                    </span>
                    <span className="font-medium text-secondary">
                      {item.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

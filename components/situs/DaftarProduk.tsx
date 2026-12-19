"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import type { Produk } from "@/lib/data/tipe";
import { nomorWa, tautanWa } from "@/lib/format";
import { GambarProduk } from "./GambarProduk";

const kategoriProduk: { nilai: Produk["kategori"]; label: string }[] = [
  { nilai: "Olahan", label: "Olahan" },
  { nilai: "Pertanian", label: "Hasil pertanian" },
  { nilai: "Budidaya", label: "Budidaya" },
];

const adaRincian = (p: Produk) => Boolean(p.deskripsi || p.harga || p.foto_url || nomorWa(p.whatsapp));

/** Katalog usaha warga: produk dengan rincian tampil lebih dulu, sisanya sebagai kisi foto per kategori. */
export function DaftarProduk({ produk }: { produk: Produk[] }) {
  const [cari, setCari] = useState("");
  const [kategori, setKategori] = useState("");

  const kata = cari.trim().toLowerCase();
  const cocok = produk.filter(
    (p) =>
      (!kategori || p.kategori === kategori) &&
      (!kata || [p.nama, p.deskripsi, p.lokasi].join(" ").toLowerCase().includes(kata)),
  );
  const rinci = cocok.filter(adaRincian);
  const ringkas = kategoriProduk
    .map((k) => ({ ...k, isi: cocok.filter((p) => p.kategori === k.nilai && !adaRincian(p)) }))
    .filter((k) => k.isi.length > 0);

  return (
    <>
      <div className="grid items-end gap-4 lg:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor="cari-produk" className="mb-1.5 block font-medium">Cari produk</label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-lumut" />
            <input id="cari-produk" type="search" value={cari} onChange={(e) => setCari(e.target.value)} className="isian pl-11" />
          </div>
        </div>
        <div role="group" aria-label="Saring menurut kategori" className="flex flex-wrap gap-2">
          {[{ nilai: "", label: "Semua" }, ...kategoriProduk].map((k) => (
            <button
              key={k.nilai}
              type="button"
              aria-pressed={kategori === k.nilai}
              onClick={() => setKategori(k.nilai)}
              className={`tombol ${kategori === k.nilai ? "bg-padi" : "tombol-garis"}`}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-6 text-lumut">{cocok.length} produk</p>
      {cocok.length === 0 && (
        <p className="mt-3 border-y border-garis py-8">Tidak ada produk yang cocok. Coba kata lain, atau pilih semua kategori.</p>
      )}

      {rinci.length > 0 && (
        <ul className="mt-6 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {rinci.map((p) => (
            <li key={p.id} className="flex gap-5">
              <GambarProduk p={p} ukuran="9rem" className="size-28 shrink-0 rounded-2xl sm:size-36" />
              <div className="min-w-0">
                <h2 className="text-2xl">{p.nama}</h2>
                <p className="text-lumut">{p.lokasi ?? p.kategori}</p>
                {p.deskripsi && <p className="mt-2">{p.deskripsi}</p>}
                {p.harga && <p className="mt-2 font-semibold">{p.harga}</p>}
                {nomorWa(p.whatsapp) && (
                  <a
                    href={tautanWa(p.whatsapp!, `Halo, saya ingin memesan ${p.nama} dari Desa Nanggewer.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tombol tombol-utama mt-3"
                  >
                    <FaWhatsapp aria-hidden className="size-5" />
                    Pesan lewat WhatsApp
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {ringkas.map((k) => (
        <section key={k.nilai} className="mt-12 border-t border-garis pt-8">
          <h2 className="text-2xl">{k.nilai === "Olahan" && rinci.length > 0 ? "Olahan lainnya" : k.label}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
            {k.isi.map((p) => (
              <li key={p.id}>
                <GambarProduk p={p} ukuran="(min-width: 1024px) 14rem, 45vw" className="aspect-[4/3] rounded-2xl" />
                <span className="mt-2.5 block text-lg font-medium">{p.nama}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

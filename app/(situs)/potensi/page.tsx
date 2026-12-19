import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { GambarProduk } from "@/components/situs/GambarProduk";
import { GambarWisata } from "@/components/situs/GambarWisata";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { ambil } from "@/lib/data/publik";
import { angka, nomorWa, tautanWa } from "@/lib/format";

export const metadata: Metadata = {
  title: "Potensi desa",
  description: "Wisata alam, olahan, hasil tani, dan budidaya warga Desa Nanggewer.",
};

export default async function HalamanPotensi() {
  const [wisata, produk, galeri] = await Promise.all([ambil("wisata"), ambil("produk"), ambil("galeri")]);
  const rinci = produk.filter((p) => p.deskripsi || p.harga || p.foto_url);
  const ringkas = (["Olahan", "Pertanian", "Budidaya"] as const)
    .map((k) => ({ kategori: k, isi: produk.filter((p) => p.kategori === k && !rinci.includes(p)) }))
    .filter((k) => k.isi.length > 0);
  const label = { Olahan: "Olahan lainnya", Pertanian: "Hasil pertanian", Budidaya: "Budidaya" };

  return (
    <>
      <JudulHalaman judul="Wisata dan hasil desa">
        Tiga tempat wisata alam dan beragam usaha warga di lima kampung.
      </JudulHalaman>

      <section id="wisata" className="wadah space-y-14 pb-20 md:space-y-20">
        {wisata.map((w, i) => (
          <article key={w.id} className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
            <div className={`relative aspect-[3/2] overflow-hidden rounded-panel ${i % 2 ? "md:order-2" : ""}`}>
              <GambarWisata w={w} ukuran="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div>
              <h2 className="judul-bagian">{w.nama}</h2>
              <p className="mt-2 text-lumut">{w.lokasi}{w.jarak_km != null && <>, ± {angka(w.jarak_km)} km dari kantor desa</>}</p>
              <p className="mt-5 text-lg">{w.deskripsi}</p>
              {w.kegiatan?.length > 0 && (
                <ul aria-label="Yang bisa dilakukan" className="mt-5 flex flex-wrap gap-2">
                  {w.kegiatan.map((k) => <li key={k} className="rounded-lg bg-pucuk px-3 py-1 font-medium text-hutan">{k}</li>)}
                </ul>
              )}
              {w.akses && <p className="mt-5 border-l-4 border-padi pl-4">{w.akses}</p>}
            </div>
          </article>
        ))}
      </section>

      <section id="produk" className="bg-jerami py-18 md:py-24">
        <div className="wadah">
          <h2 className="judul-bagian">Usaha warga</h2>
          <ul className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {rinci.map((p) => (
              <li key={p.id} className="flex gap-5">
                <GambarProduk p={p} ukuran="9rem" className="size-28 shrink-0 rounded-2xl sm:size-36" />
                <div>
                  <h3 className="text-2xl">{p.nama}</h3>
                  {p.lokasi && <p className="text-lumut">{p.lokasi}</p>}
                  {p.deskripsi && <p className="mt-2">{p.deskripsi}</p>}
                  {p.harga && <p className="mt-2 font-semibold">{p.harga}</p>}
                  {nomorWa(p.whatsapp) && (
                    <a href={tautanWa(p.whatsapp!, `Halo, saya ingin memesan ${p.nama} dari Desa Nanggewer.`)} target="_blank" rel="noopener noreferrer" className="tombol tombol-utama mt-3">
                      <FaWhatsapp aria-hidden className="size-5" />Pesan lewat WhatsApp
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          {ringkas.map((k) => (
            <div key={k.kategori} className="mt-12 border-t border-tinta/20 pt-8">
              <h3 className="text-2xl">{label[k.kategori]}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                {k.isi.map((p) => (
                  <li key={p.id}>
                    <GambarProduk p={p} ukuran="(min-width: 1024px) 14rem, 45vw" className="aspect-[4/3] rounded-2xl" />
                    <span className="mt-2.5 block text-lg font-medium">{p.nama}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-10 max-w-2xl text-lumut">Usaha budidaya dijalankan dengan tiga cara: mitra, maklun, dan mandiri.</p>
          {produk.some((p) => !p.foto_url) && (
            <p className="mt-2 max-w-2xl text-lumut">
              Sebagian foto produk adalah ilustrasi, bukan barang dari Nanggewer. <Link href="/kredit-foto" className="tautan">Kredit foto</Link>
            </p>
          )}
        </div>
      </section>

      {galeri.length > 0 && (
        <section id="galeri" className="wadah py-18 md:py-24">
          <h2 className="judul-bagian mb-8">Galeri</h2>
          <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {galeri.map((g) => (
              <li key={g.id} className="mb-5 break-inside-avoid">
                <figure>
                  <Image src={g.foto_url} alt={g.judul} width={800} height={600} sizes="(min-width: 1024px) 33vw, 100vw" className="h-auto w-full rounded-panel" />
                  <figcaption className="mt-2 text-lumut">{g.judul}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

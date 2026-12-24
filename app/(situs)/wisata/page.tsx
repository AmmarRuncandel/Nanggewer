import type { Metadata } from "next";
import Image from "next/image";
import { GambarWisata } from "@/components/situs/GambarWisata";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { ambil } from "@/lib/data/publik";
import { angka } from "@/lib/format";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Wisata Desa Nanggewer",
  deskripsi:
    "Tempat wisata alam di Desa Nanggewer, Pagerageung, Tasikmalaya di kaki Gunung Cakrabuana, lengkap dengan lokasi dan cara ke sana.",
  jalur: "/wisata",
});

export default async function HalamanWisata() {
  const [wisata, galeri] = await Promise.all([ambil("wisata"), ambil("galeri")]);

  return (
    <>
      <JudulHalaman judul="Wisata alam Nanggewer">
        Tempat untuk berjalan-jalan di kaki Gunung Cakrabuana, beserta cara menuju ke sana.
      </JudulHalaman>

      <section id="wisata" className="wadah space-y-14 pb-24 md:space-y-20">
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

      {galeri.length > 0 && (
        <section id="galeri" className="wadah pb-24">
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

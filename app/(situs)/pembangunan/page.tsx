import type { Metadata } from "next";
import Image from "next/image";
import { Progres } from "@/components/situs/Grafik";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil } from "@/lib/data/publik";
import { rupiah } from "@/lib/format";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Pembangunan desa",
  deskripsi:
    "Daftar kegiatan pembangunan dan infrastruktur Desa Nanggewer, Tasikmalaya, lengkap dengan lokasi, anggaran, sumber dana, dan progres.",
  jalur: "/pembangunan",
});

export default async function HalamanPembangunan() {
  const pembangunan = await ambil("pembangunan");

  return (
    <>
      <JudulHalaman judul="Pembangunan desa">
        Kegiatan pembangunan fisik dan infrastruktur Desa Nanggewer beserta anggaran dan progresnya.
      </JudulHalaman>

      <section id="pembangunan" className="wadah pb-20">
        {pembangunan.length === 0 ? (
          <Kosong judul="Belum ada kegiatan yang dicatat">
            Kegiatan pembangunan akan tampil lengkap dengan lokasi, anggaran, dan progresnya.
          </Kosong>
        ) : (
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {pembangunan.map((p) => (
              <li key={p.id}>
                {p.foto_url && (
                  <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-panel">
                    <Image src={p.foto_url} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  </div>
                )}
                <h2 className="text-xl">{p.judul}</h2>
                <p className="mt-1 text-lumut">{p.lokasi}, {p.tahun}</p>
                <p className="my-3 font-semibold tabular-nums">
                  {rupiah(p.anggaran)}
                  {p.sumber_dana && <span className="font-normal text-lumut"> dari {p.sumber_dana}</span>}
                </p>
                <Progres nilai={p.progres} label={`Progres ${p.judul}`} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

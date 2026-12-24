import type { Metadata } from "next";
import { DaftarAparatur } from "@/components/situs/DaftarAparatur";
import { DaftarLembaga } from "@/components/situs/DaftarLembaga";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { ambil } from "@/lib/data/publik";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Pemerintahan desa",
  deskripsi:
    "Kepala Desa, perangkat desa, kepala kewilayahan, dan lembaga kemasyarakatan Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya.",
  jalur: "/pemerintahan",
});

export default async function HalamanPemerintahan() {
  const [aparatur, lembaga, anggota] = await Promise.all([
    ambil("aparatur"), ambil("lembaga"), ambil("lembaga_anggota"),
  ]);

  return (
    <>
      <JudulHalaman judul="Mereka yang mengurus desa">
        Susunan organisasi Pemerintah Desa Nanggewer tahun 2026. Pilih nama untuk melihat tugasnya.
      </JudulHalaman>
      <div className="wadah pb-12"><DaftarAparatur aparatur={aparatur} /></div>
      <section id="lembaga" className="bg-pasir py-18 md:py-24">
        <div className="wadah">
          <h2 className="judul-bagian mb-8">Lembaga desa</h2>
          <DaftarLembaga lembaga={lembaga} anggota={anggota} />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { PanelTransparansi } from "@/components/situs/PanelTransparansi";
import { ambil } from "@/lib/data/publik";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "APBDes dan transparansi anggaran",
  deskripsi:
    "Anggaran Pendapatan dan Belanja Desa (APBDes) Nanggewer, Tasikmalaya: anggaran awal, anggaran perubahan, pembiayaan, dan realisasi tiap tahun.",
  jalur: "/transparansi",
});

export default async function HalamanTransparansi() {
  const [apbdes, keterangan] = await Promise.all([ambil("apbdes"), ambil("apbdes_tahun")]);

  return (
    <>
      <JudulHalaman judul="Uang desa, terbuka untuk warga">
        Anggaran Pendapatan dan Belanja Desa (APBDes) Nanggewer: anggaran awal, anggaran perubahan, pembiayaan, dan realisasinya.
      </JudulHalaman>

      <section id="apbdes" className="wadah pb-20">
        <h2 className="judul-bagian mb-7">APBDes</h2>
        <PanelTransparansi apbdes={apbdes} keterangan={keterangan} />
      </section>
    </>
  );
}

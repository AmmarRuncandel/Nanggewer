import type { Metadata } from "next";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { PanelTransparansi } from "@/components/situs/PanelTransparansi";
import { ambil } from "@/lib/data/publik";

export const metadata: Metadata = {
  title: "APBDes — Transparansi",
  description: "Anggaran pendapatan, belanja, pembiayaan, dan realisasi Desa Nanggewer.",
};

export default async function HalamanTransparansi() {
  const apbdes = await ambil("apbdes");

  return (
    <>
      <JudulHalaman judul="Uang desa, terbuka untuk warga">
        Anggaran pendapatan, belanja, pembiayaan, dan realisasi Desa Nanggewer.
      </JudulHalaman>

      <section id="apbdes" className="wadah pb-20">
        <h2 className="judul-bagian mb-7">APBDes</h2>
        <PanelTransparansi apbdes={apbdes} />
      </section>
    </>
  );
}

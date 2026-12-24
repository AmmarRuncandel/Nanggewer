import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { kreditFoto } from "@/lib/foto-contoh";
import { kreditTerpakai } from "@/lib/kredit";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Kredit foto",
  deskripsi:
    "Pembuat dan lisensi foto ilustrasi yang dipakai di situs Desa Nanggewer, Tasikmalaya.",
  jalur: "/kredit-foto",
});

export default async function HalamanKredit() {
  const terpakai = await kreditTerpakai();
  // Semua foto contoh sudah diganti foto asli: halaman ini tidak lagi diperlukan.
  if (terpakai.length === 0) notFound();
  return (
    <>
      <JudulHalaman judul="Kredit foto">
        Foto ilustrasi dari Wikimedia Commons, dipotong dan diperkecil. Foto ini tidak diambil di Desa Nanggewer dan akan diganti dengan foto asli.
      </JudulHalaman>
      <ul className="wadah grid gap-x-8 gap-y-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {terpakai.map((kunci) => {
          const k = kreditFoto[kunci];
          return (
          <li key={kunci} className="flex items-center gap-4">
            <Image src={`/contoh/${kunci}.webp`} alt="" width={160} height={160} className="size-20 shrink-0 rounded-xl object-cover" />
            <div>
              <h2 className="text-lg first-letter:uppercase">{kunci.replaceAll("-", " ")}</h2>
              <p className="text-lumut">{k.pembuat}, {k.lisensi}</p>
              <a href={k.sumber} target="_blank" rel="noopener noreferrer" className="tautan">Lihat sumber</a>
            </div>
          </li>
          );
        })}
      </ul>
    </>
  );
}

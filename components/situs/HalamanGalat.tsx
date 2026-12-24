import Image from "next/image";
import type { ReactNode } from "react";

/** Tampilan satu halaman galat (404, 500, tanpa sinyal, dan sejenisnya) dengan gaya situs. */
export function HalamanGalat({
  kode,
  judul,
  children,
  aksi,
}: {
  kode: string;
  judul: string;
  children: ReactNode;
  aksi: ReactNode;
}) {
  return (
    <main className="wadah grid min-h-[75dvh] content-center justify-items-start gap-5 py-20">
      <Image src="/desa/icon.png" alt="" width={64} height={72} className="h-14 w-auto" />
      <p className="font-judul text-7xl font-bold leading-none text-padi-tua md:text-8xl" aria-hidden>
        {kode}
      </p>
      <h1 className="max-w-xl text-3xl font-bold text-hutan md:text-4xl">{judul}</h1>
      <p className="max-w-lg text-lg text-lumut">{children}</p>
      <div className="mt-1 flex flex-wrap gap-3">{aksi}</div>
    </main>
  );
}

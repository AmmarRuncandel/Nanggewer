import Image from "next/image";
import type { Produk } from "@/lib/data/tipe";
import { contohProduk } from "@/lib/foto-contoh";
import { IkonProduk } from "./IkonProduk";

/** Foto asli, foto contoh, atau ikon bila keduanya belum ada. */
export function GambarProduk({ p, ukuran, className }: { p: Produk; ukuran: string; className: string }) {
  const src = p.foto_url || contohProduk(p);
  return (
    <span className={`relative block overflow-hidden bg-pucuk ${className}`}>
      {src ? (
        <Image src={src} alt={p.foto_url ? p.nama : ""} fill sizes={ukuran} className="object-cover" />
      ) : (
        <IkonProduk nama={p.nama} className="absolute inset-0 m-auto size-2/5 text-daun-tua" />
      )}
    </span>
  );
}

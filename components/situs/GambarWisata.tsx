import Image from "next/image";
import type { Wisata } from "@/lib/data/tipe";
import { contohWisata } from "@/lib/foto-contoh";

/** Foto asli bila sudah diunggah admin; sebelum itu, foto contoh yang diberi tanda. */
export function GambarWisata({ w, ukuran }: { w: Wisata; ukuran: string }) {
  return (
    <>
      <Image src={w.foto_url || contohWisata(w)} alt={w.foto_url ? w.nama : ""} fill sizes={ukuran} className="object-cover" />
      {!w.foto_url && (
        <span className="absolute bottom-3 left-3 rounded-lg bg-hutan/85 px-2.5 py-1 text-sm text-tulang">Foto ilustrasi</span>
      )}
    </>
  );
}

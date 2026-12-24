import "server-only";
import { ambil } from "@/lib/data/publik";
import { kunciProduk, kunciWisata, type Kunci } from "@/lib/foto-contoh";

/**
 * Foto contoh yang masih tampil di situs, yaitu milik produk dan wisata yang belum punya foto asli.
 * Kosong berarti halaman kredit foto tidak diperlukan lagi.
 */
export async function kreditTerpakai(): Promise<Kunci[]> {
  const [produk, wisata] = await Promise.all([ambil("produk"), ambil("wisata")]);
  const kunci = new Set<Kunci>();
  for (const p of produk) { const k = kunciProduk(p); if (k) kunci.add(k); }
  for (const w of wisata) { const k = kunciWisata(w); if (k) kunci.add(k); }
  return [...kunci];
}

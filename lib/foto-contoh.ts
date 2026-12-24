import type { Produk, Wisata } from "@/lib/data/tipe";

/**
 * Foto contoh berlisensi bebas dari Wikimedia Commons di public/contoh.
 * Dipakai selama admin belum mengunggah foto asli, dan selalu ditandai di situs.
 * Lisensi CC BY mewajibkan nama pembuat ditampilkan: lihat halaman /kredit-foto.
 */
export const kreditFoto = {
  "cipatani": { pembuat: "Jefri Wungko", lisensi: "CC0", sumber: "https://commons.wikimedia.org/w/index.php?curid=157196462" },
  "paralayang": { pembuat: "ihsanadity", lisensi: "CC BY 2.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=63820399" },
  "curug": { pembuat: "Ardiishere", lisensi: "CC0", sumber: "https://commons.wikimedia.org/w/index.php?curid=155673766" },
  "gula-aren": { pembuat: "Ecstatic KKN7", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Gula_Aren_sudah_Jadi.jpg" },
  "madu-teuweul": { pembuat: "Martini Rahman", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Budidaya_Madu_Kelulut.jpg" },
  "madu-tawon": { pembuat: "USDA NRCS", lisensi: "Domain publik", sumber: "https://commons.wikimedia.org/wiki/File:2540_NRCS_projects_(38285697255).jpg" },
  "kerupuk-kulit": { pembuat: "Midori", lisensi: "CC BY 3.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=10491374" },
  "comring": { pembuat: "Salm Abdullah", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Comro_1.jpg" },
  "dodol": { pembuat: "Joseagush", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/File:Dodol_Side_View.jpg" },
  "wajik": { pembuat: "Joseagush", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=85650725" },
  "padi": { pembuat: "F1fans", lisensi: "CC BY-SA 3.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=15808611" },
  "aren": { pembuat: "Nasution007", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/wiki/Special:Redirect/page/152490489" },
  "rempah": { pembuat: "Herusutimbul", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=107930867" },
  "kopi": { pembuat: "Seriany Tonglo", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=157472698" },
  "durian": { pembuat: "Rruunnaa", lisensi: "CC0", sumber: "https://commons.wikimedia.org/wiki/File:Durian_rn.jpg" },
  "domba": { pembuat: "Kukuh Bhahari", lisensi: "CC BY-SA 4.0", sumber: "https://commons.wikimedia.org/w/index.php?curid=139670490" },
  "ikan-hias": { pembuat: "JuicyTomato56", lisensi: "CC0", sumber: "https://commons.wikimedia.org/wiki/File:Koi_fish_in_pond_1.jpg" },
  "ikan-tawar": { pembuat: "Syam Ciremai", lisensi: "CC BY-SA 3.0", sumber: "https://commons.wikimedia.org/wiki/File:Kolam_Ikan_-_Manggari,_Lebakwangi,_Kuningan_-_panoramio.jpg" },
  "puyuh": { pembuat: "Fumikas Sagisavas", lisensi: "CC0", sumber: "https://commons.wikimedia.org/wiki/File:Quail_eggs_(1).jpg" },
  "ayam": { pembuat: "Kani Ronningen, U.S. Army", lisensi: "Domain publik", sumber: "https://commons.wikimedia.org/wiki/File:Chicken_farm_in_Iraq.JPG" },
} as const;

export type Kunci = keyof typeof kreditFoto;
const alamat = (k: Kunci) => `/contoh/${k}.webp`;

const wisata: Record<Wisata["ilustrasi"], Kunci> = { bendungan: "cipatani", bukit: "paralayang", curug: "curug" };
export const contohWisata = (w: Wisata) => alamat(wisata[w.ilustrasi]);
/** Kunci foto contoh yang sedang tampil untuk wisata ini; null bila sudah memakai foto asli. */
export const kunciWisata = (w: Wisata): Kunci | null => (w.foto_url ? null : wisata[w.ilustrasi]);

const produk: [RegExp, Kunci][] = [
  [/teuweul|klanceng|trigona/i, "madu-teuweul"],
  [/madu/i, "madu-tawon"],
  [/dodol/i, "dodol"],
  [/gula/i, "gula-aren"],
  [/kerupuk kulit/i, "kerupuk-kulit"],
  [/comring|comro/i, "comring"],
  [/wajik/i, "wajik"],
  [/padi|beras/i, "padi"],
  [/^aren/i, "aren"],
  [/rempah|kapulaga/i, "rempah"],
  [/kopi/i, "kopi"],
  [/durian/i, "durian"],
  [/domba|kambing/i, "domba"],
  [/ikan hias|koi/i, "ikan-hias"],
  [/ikan/i, "ikan-tawar"],
  [/ayam/i, "ayam"],
  [/puyuh/i, "puyuh"],
];
const cariKunciProduk = (p: Produk): Kunci | null => produk.find(([pola]) => pola.test(p.nama))?.[1] ?? null;
export function contohProduk(p: Produk): string | null {
  const kunci = cariKunciProduk(p);
  return kunci ? alamat(kunci) : null;
}
/** Kunci foto contoh yang sedang tampil untuk produk ini; null bila sudah memakai foto asli. */
export const kunciProduk = (p: Produk): Kunci | null => (p.foto_url ? null : cariKunciProduk(p));

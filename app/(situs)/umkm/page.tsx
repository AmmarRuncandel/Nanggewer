import type { Metadata } from "next";
import Link from "next/link";
import { DaftarProduk } from "@/components/situs/DaftarProduk";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil } from "@/lib/data/publik";
import { kreditTerpakai } from "@/lib/kredit";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Produk UMKM Nanggewer",
  deskripsi:
    "Produk olahan, hasil tani, dan budidaya warga Desa Nanggewer, Pagerageung, Tasikmalaya, seperti gula aren, madu teuweul, dan kerupuk kulit.",
  jalur: "/umkm",
});

export default async function HalamanUmkm() {
  const produk = await ambil("produk");
  return (
    <>
      <JudulHalaman judul="UMKM warga Nanggewer">
        Olahan, hasil tani, dan budidaya dari lima kampung.
      </JudulHalaman>
      <div className="wadah pb-24">
        {produk.length > 0 ? (
          <DaftarProduk produk={produk} />
        ) : (
          <Kosong judul="Belum ada produk yang dicatat">Produk warga akan tampil di sini setelah ditambahkan oleh pemerintah desa.</Kosong>
        )}
        {produk.some((p) => p.kategori === "Budidaya") && (
          <p className="mt-12 max-w-2xl text-lumut">Usaha budidaya dijalankan dengan tiga cara: mitra, maklun, dan mandiri.</p>
        )}
        {(await kreditTerpakai()).length > 0 && produk.some((p) => !p.foto_url) && (
          <p className="mt-2 max-w-2xl text-lumut">
            Sebagian foto produk adalah ilustrasi, bukan barang dari Nanggewer. <Link href="/kredit-foto" className="tautan">Kredit foto</Link>
          </p>
        )}
      </div>
    </>
  );
}

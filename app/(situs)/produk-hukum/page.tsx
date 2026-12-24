import type { Metadata } from "next";
import { DaftarHukum } from "@/components/situs/DaftarHukum";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil } from "@/lib/data/publik";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Produk hukum desa",
  deskripsi:
    "Peraturan Desa, Peraturan Kepala Desa, dan Keputusan Kepala Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya.",
  jalur: "/produk-hukum",
});

export default async function HalamanProdukHukum() {
  const hukum = await ambil("produk_hukum");
  return (
    <>
      <JudulHalaman judul="Produk hukum desa">
        Peraturan Desa, Peraturan Kepala Desa, dan Keputusan Kepala Desa yang bisa dibaca dan diunduh warga.
      </JudulHalaman>
      <div className="wadah pb-24">
        {hukum.length > 0 ? (
          <DaftarHukum hukum={hukum} />
        ) : (
          <Kosong judul="Belum ada peraturan yang diunggah">
            Dokumen akan tampil di sini setelah diunggah oleh pemerintah desa. Untuk sementara, dokumennya dapat ditanyakan langsung di kantor desa.
          </Kosong>
        )}
      </div>
    </>
  );
}

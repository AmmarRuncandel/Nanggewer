import type { Metadata } from "next";
import { DaftarBerita } from "@/components/situs/DaftarBerita";
import { DaftarLiputan } from "@/components/situs/DaftarLiputan";
import { TabBerita } from "@/components/situs/TabBerita";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil } from "@/lib/data/publik";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Berita Desa Nanggewer",
  deskripsi:
    "Kabar terbaru, kegiatan warga, dan pengumuman resmi Pemerintah Desa Nanggewer, Kecamatan Pagerageung, Kabupaten Tasikmalaya.",
  jalur: "/berita",
});

export default async function HalamanBerita() {
  const [berita, liputan] = await Promise.all([ambil("berita"), ambil("liputan")]);
  return (
    <>
      <JudulHalaman judul="Berita">Kabar resmi dari pemerintah desa, dan tulisan media tentang Nanggewer.</JudulHalaman>
      <div className="wadah pb-24">
        <TabBerita
          jumlahDesa={berita.length}
          jumlahMedia={liputan.length}
          desa={
            berita.length > 0 ? (
              <DaftarBerita berita={berita} />
            ) : (
              <Kosong judul="Belum ada berita desa">
                Berita pertama akan tampil di sini setelah diterbitkan oleh pemerintah desa.
              </Kosong>
            )
          }
          media={
            liputan.length > 0 ? (
              <>
                <p className="mb-6 max-w-2xl text-lumut">Tulisan di media dan penelitian tentang Nanggewer. Tautan membuka artikel di situs aslinya.</p>
                <DaftarLiputan liputan={liputan} />
              </>
            ) : (
              <Kosong judul="Belum ada berita media">Tulisan media tentang Nanggewer akan tampil di sini.</Kosong>
            )
          }
        />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import { DaftarBerita } from "@/components/situs/DaftarBerita";
import { DaftarLiputan } from "@/components/situs/DaftarLiputan";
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
      <JudulHalaman judul="Kabar desa">Berita, kegiatan warga, dan pengumuman dari pemerintah desa.</JudulHalaman>
      <div className="wadah pb-24">
        {berita.length > 0 && <DaftarBerita berita={berita} />}
        {liputan.length > 0 && (
          <section id="liputan" className={berita.length > 0 ? "mt-18" : ""}>
            <h2 className="judul-bagian mb-7">Nanggewer di media</h2>
            <DaftarLiputan liputan={liputan} />
          </section>
        )}
        {berita.length + liputan.length === 0 && (
          <Kosong judul="Belum ada berita">
            Berita pertama akan tampil di sini setelah diterbitkan oleh pemerintah desa.
          </Kosong>
        )}
      </div>
    </>
  );
}

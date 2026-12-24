import type { Metadata } from "next";
import { FormLacak, FormPbb, FormPengaduan, FormSurat } from "@/components/situs/FormulirLayanan";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil, ambilProfil } from "@/lib/data/publik";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Layanan warga",
  deskripsi:
    "Ajukan surat keterangan, lacak permohonan, sampaikan pengaduan, dan cek tagihan PBB secara daring di Desa Nanggewer, Pagerageung, Tasikmalaya.",
  jalur: "/layanan",
});

const dua = "wadah grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16";

export default async function HalamanLayanan() {
  const [profil, semua, dusun] = await Promise.all([ambilProfil(), ambil("layanan_surat"), ambil("dusun")]);

  if (!profil.layanan_warga_aktif) {
    return (
      <>
        <JudulHalaman judul="Layanan warga">
          Pengurusan surat, pengaduan, dan informasi PBB Desa Nanggewer.
        </JudulHalaman>
        <section className="wadah pb-20">
          <Kosong judul="Layanan warga daring sedang dinonaktifkan sementara">
            Untuk pengajuan surat keterangan, penyampaian aspirasi, atau pengecekan PBB, silakan datang langsung ke Kantor {profil.nama} pada jam pelayanan.
          </Kosong>
        </section>
      </>
    );
  }

  const layanan = semua.filter((l) => l.aktif);

  return (
    <>
      <JudulHalaman judul="Layanan warga">
        Urus surat dan sampaikan pengaduan dari rumah, lalu pantau dengan kode yang Anda terima.
      </JudulHalaman>

      <section id="surat" className={`${dua} pb-20`}>
        <div>
          <h2 className="judul-bagian">Ajukan surat</h2>
          <p className="mt-4 text-lumut">
            Petugas memeriksa data Anda, lalu mengabari lewat WhatsApp saat surat siap diambil di kantor desa.
          </p>
        </div>
        {layanan.length > 0 ? (
          <FormSurat layanan={layanan} kampung={dusun.map((d) => d.nama)} />
        ) : (
          <Kosong judul="Belum ada surat yang bisa diajukan online">Silakan datang langsung ke kantor desa.</Kosong>
        )}
      </section>

      <section id="lacak" className="bg-hutan py-16 text-tulang md:py-20">
        <div className={dua}>
          <div>
            <h2 className="judul-bagian">Lacak permohonan</h2>
            <p className="mt-4 text-tulang/80">Pakai kode yang muncul setelah Anda mengirim surat atau pengaduan.</p>
          </div>
          <FormLacak />
        </div>
      </section>

      <section id="pengaduan" className="bg-pasir py-18 md:py-24">
        <div className={dua}>
          <div>
            <h2 className="judul-bagian">Tulis pengaduan</h2>
            <p className="mt-4 text-lumut">Laporan atau saran untuk desa. Anda tidak wajib menyebutkan nama.</p>
          </div>
          <FormPengaduan />
        </div>
      </section>

      <section id="pbb" className={`${dua} py-18 md:py-24`}>
        <div>
          <h2 className="judul-bagian">Cek PBB</h2>
          <p className="mt-4 text-lumut">
            NOP tertulis di lembar SPPT Pajak Bumi dan Bangunan. Nama wajib pajak disamarkan.
          </p>
        </div>
        <FormPbb />
      </section>
    </>
  );
}

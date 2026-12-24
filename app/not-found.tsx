import Link from "next/link";
import { HalamanGalat } from "@/components/situs/HalamanGalat";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <HalamanGalat
      kode="404"
      judul="Halaman tidak ditemukan"
      aksi={
        <>
          <Link href="/" className="tombol tombol-utama">Ke beranda</Link>
          <Link href="/berita" className="tombol tombol-garis">Lihat berita</Link>
          <Link href="/layanan" className="tombol tombol-garis">Layanan desa</Link>
        </>
      }
    >
      Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan. Coba mulai lagi dari beranda.
    </HalamanGalat>
  );
}

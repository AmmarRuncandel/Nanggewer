import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <main className="wadah grid min-h-[70dvh] content-center gap-5 py-20">
      <h1 className="text-5xl font-bold text-hutan">Halaman tidak ditemukan</h1>
      <p className="max-w-lg text-lg text-lumut">Alamatnya mungkin salah ketik atau halamannya sudah dipindahkan.</p>
      <div><Link href="/" className="tombol tombol-utama">Ke beranda</Link></div>
    </main>
  );
}

import type { Metadata } from "next";
import { BatangDatar, BatangGender, Legenda, PiramidaUmur } from "@/components/situs/Grafik";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { ambil, ambilProfil } from "@/lib/data/publik";
import { angka, persen } from "@/lib/format";
import { metaHalaman } from "@/lib/situs";

export const metadata: Metadata = metaHalaman({
  judul: "Data penduduk",
  deskripsi:
    "Jumlah penduduk Desa Nanggewer, Tasikmalaya menurut kampung, jenis kelamin, umur, pendidikan, dan pekerjaan.",
  jalur: "/penduduk",
});

export default async function HalamanPenduduk() {
  const [profil, dusun, statistik] = await Promise.all([ambilProfil(), ambil("dusun"), ambil("statistik")]);
  const laki = dusun.reduce((n, d) => n + d.laki, 0);
  const perempuan = dusun.reduce((n, d) => n + d.perempuan, 0);
  const kk = dusun.reduce((n, d) => n + d.jumlah_kk, 0);
  const menurut = (k: string) => statistik.filter((s) => s.kategori === k);
  const umur = menurut("umur").map((s) => ({ id: s.id, label: s.label, laki: s.laki ?? 0, perempuan: s.perempuan ?? 0 }));
  const pendidikan = menurut("pendidikan");
  const pekerjaan = menurut("pekerjaan");

  return (
    <>
      <JudulHalaman judul={`${angka(laki + perempuan)} jiwa, ${angka(kk)} keluarga`}>
        {angka(laki)} laki-laki ({angka(persen(laki, laki + perempuan))}%) dan {angka(perempuan)} perempuan ({angka(persen(perempuan, laki + perempuan))}%)
        {profil.periode_data && <>, menurut pendataan {profil.periode_data}</>}.
      </JudulHalaman>

      <section className="wadah grid gap-12 pb-20 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <h2 className="judul-bagian">Menurut kampung</h2>
          <p className="mt-4 text-lumut">Panjang batang menunjukkan jumlah jiwa di tiap kampung.</p>
          <div className="mt-6"><Legenda /></div>
        </div>
        <BatangGender data={dusun.map((d) => ({ id: d.id, label: d.nama, laki: d.laki, perempuan: d.perempuan, keterangan: `${angka(d.jumlah_kk)} KK` }))} />
      </section>

      {umur.length > 0 && (
        <section className="bg-pasir py-18 md:py-24">
          <div className="wadah">
            <h2 className="judul-bagian">Menurut umur</h2>
            <div className="mx-auto mt-8 max-w-4xl"><PiramidaUmur data={umur} /></div>
          </div>
        </section>
      )}

      {(pendidikan.length > 0 || pekerjaan.length > 0) && (
        <section className="wadah py-18 md:py-24">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div><h2 className="judul-bagian mb-7">Menurut pendidikan</h2><BatangDatar data={pendidikan} /></div>
            <div><h2 className="judul-bagian mb-7">Menurut pekerjaan</h2><BatangDatar data={pekerjaan} /></div>
          </div>
          <p className="mt-10 max-w-2xl text-lumut">
            Dalam Profil Desa 2026, tabel pendidikan dan pekerjaan saling melengkapi: jumlah keduanya sama dengan seluruh penduduk.
          </p>
        </section>
      )}

      <section className="bg-jerami py-18 md:py-24">
        <div className="wadah">
          <h2 className="judul-bagian">Penggunaan lahan</h2>
          <p className="mt-3 text-lumut md:hidden">Geser tabel ke samping untuk melihat semua kolom.</p>
          <div tabIndex={0} role="region" aria-label="Tabel penggunaan lahan" className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[40rem] text-right tabular-nums">
              <caption className="sr-only">Luas lahan tiap kampung dalam hektare</caption>
              <thead>
                <tr className="border-b-2 border-tinta/70 [&>th]:py-3 [&>th]:font-semibold">
                  <th scope="col" className="sticky left-0 bg-jerami pr-3 text-left">Kampung</th><th scope="col">Permukiman</th><th scope="col">Sawah</th>
                  <th scope="col">Kebun dan hutan</th><th scope="col">Fasilitas umum</th><th scope="col">Jumlah (ha)</th>
                </tr>
              </thead>
              <tbody>
                {dusun.map((d) => (
                  <tr key={d.id} className="border-b border-tinta/15 [&>*]:py-3">
                    <th scope="row" className="sticky left-0 bg-jerami pr-3 text-left font-medium">{d.nama}</th>
                    <td>{angka(d.luas_pemukiman)}</td><td>{angka(d.luas_sawah)}</td><td>{angka(d.luas_kebun_hutan)}</td><td>{angka(d.luas_fasilitas)}</td>
                    <td className="font-semibold">{angka(d.luas_pemukiman + d.luas_sawah + d.luas_kebun_hutan + d.luas_fasilitas)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

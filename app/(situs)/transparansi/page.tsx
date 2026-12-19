import { FileDown } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Progres } from "@/components/situs/Grafik";
import { JudulHalaman } from "@/components/situs/JudulHalaman";
import { Kosong } from "@/components/situs/Kosong";
import { ambil } from "@/lib/data/publik";
import type { Apbdes } from "@/lib/data/tipe";
import { persen, rupiah, tanggal } from "@/lib/format";

export const metadata: Metadata = {
  title: "Transparansi",
  description: "APBDes, pembangunan, dan produk hukum Desa Nanggewer.",
};

const jumlah = (b: Apbdes[], k: "anggaran" | "realisasi") => b.reduce((n, x) => n + x[k], 0);

export default async function HalamanTransparansi() {
  const [apbdes, pembangunan, hukum] = await Promise.all([
    ambil("apbdes"), ambil("pembangunan"), ambil("produk_hukum"),
  ]);
  const tahun = apbdes[0]?.tahun;
  const berjalan = apbdes.filter((a) => a.tahun === tahun);
  const kelompok = (["Pendapatan", "Belanja", "Pembiayaan"] as const)
    .map((jenis) => ({ jenis, baris: berjalan.filter((a) => a.jenis === jenis) }))
    .filter((k) => k.baris.length > 0);

  return (
    <>
      <JudulHalaman judul="Uang desa, terbuka untuk warga">
        Anggaran, pembangunan, dan peraturan yang berlaku di Desa Nanggewer.
      </JudulHalaman>

      <section id="apbdes" className="wadah pb-18">
        <h2 className="judul-bagian mb-7">APBDes {tahun}</h2>
        {kelompok.length === 0 ? (
          <Kosong judul="Rincian APBDes belum diterbitkan">
            Angka anggaran tampil di sini setelah dimasukkan oleh pemerintah desa. Untuk sementara, rinciannya dapat ditanyakan langsung di kantor desa.
          </Kosong>
        ) : (
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {kelompok.map(({ jenis, baris }) => (
              <div key={jenis}>
                <h3 className="text-2xl">{jenis}</h3>
                <p className="mt-2 font-judul text-3xl font-semibold tabular-nums text-daun-tua">{rupiah(jumlah(baris, "anggaran"))}</p>
                <p className="text-lumut">Terealisasi {rupiah(jumlah(baris, "realisasi"))}</p>
                <ul className="mt-6 space-y-5">
                  {baris.map((b) => (
                    <li key={b.id}>
                      <p className="mb-1.5 font-medium">{b.uraian}</p>
                      <Progres nilai={persen(b.realisasi, b.anggaran)} label={`Realisasi ${b.uraian}`} />
                      <p className="mt-1 text-[0.9375rem] tabular-nums text-lumut">{rupiah(b.realisasi)} dari {rupiah(b.anggaran)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>

      <section id="pembangunan" className="bg-pasir py-18 md:py-24">
        <div className="wadah">
          <h2 className="judul-bagian mb-7">Pembangunan</h2>
          {pembangunan.length === 0 ? (
            <Kosong judul="Belum ada kegiatan yang dicatat">
              Kegiatan pembangunan akan tampil lengkap dengan lokasi, anggaran, dan progresnya.
            </Kosong>
          ) : (
            <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {pembangunan.map((p) => (
                <li key={p.id}>
                  {p.foto_url && (
                    <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-panel">
                      <Image src={p.foto_url} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <h3 className="text-xl">{p.judul}</h3>
                  <p className="mt-1 text-lumut">{p.lokasi}, {p.tahun}</p>
                  <p className="my-3 font-semibold tabular-nums">
                    {rupiah(p.anggaran)}
                    {p.sumber_dana && <span className="font-normal text-lumut"> dari {p.sumber_dana}</span>}
                  </p>
                  <Progres nilai={p.progres} label={`Progres ${p.judul}`} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="produk-hukum" className="wadah py-18 md:py-24">
        <h2 className="judul-bagian mb-7">Produk hukum desa</h2>
        {hukum.length === 0 ? (
          <Kosong judul="Belum ada peraturan yang diunggah">
            Peraturan Desa, Peraturan Kepala Desa, dan Keputusan Kepala Desa akan dapat dibaca dan diunduh di sini.
          </Kosong>
        ) : (
          <ul className="divide-y divide-garis border-y border-garis">
            {hukum.map((h) => (
              <li key={h.id} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
                <div className="max-w-2xl">
                  <h3 className="text-xl">{h.judul}</h3>
                  <p className="mt-1 text-lumut">{h.nomor}, ditetapkan <time dateTime={h.tanggal}>{tanggal(h.tanggal)}</time></p>
                </div>
                {h.berkas_url && (
                  <a href={h.berkas_url} target="_blank" rel="noopener noreferrer" className="tombol tombol-garis">
                    <FileDown aria-hidden className="size-5" />
                    Buka berkas
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

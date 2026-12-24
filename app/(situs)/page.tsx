import { ArrowRight, Eye, FileText, Landmark, MapPinned, MessageSquareText, Mountain, ReceiptText, Scale, Search, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { BatangGender, Legenda } from "@/components/situs/Grafik";
import { HeroKampung } from "@/components/situs/HeroKampung";
import { DaftarLiputan } from "@/components/situs/DaftarLiputan";
import { GambarProduk } from "@/components/situs/GambarProduk";
import { GambarWisata } from "@/components/situs/GambarWisata";
import { KartuBerita } from "@/components/situs/KartuBerita";
import { ambil, ambilProfil } from "@/lib/data/publik";
import { angka, nomorWa, tanggal } from "@/lib/format";
import { DESKRIPSI_UTAMA, JUDUL_UTAMA, PETA_KANTOR } from "@/lib/situs";

export const metadata: Metadata = {
  title: { absolute: `${JUDUL_UTAMA} | Situs Resmi Desa` },
  description: DESKRIPSI_UTAMA,
  alternates: { canonical: "/" },
};

const layanan = [
  { href: "/layanan#surat", Ikon: FileText, judul: "Ajukan surat", isi: "SKTM dan keterangan belum kawin" },
  { href: "/layanan#lacak", Ikon: Search, judul: "Lacak permohonan", isi: "Cek status dengan kode Anda" },
  { href: "/layanan#pengaduan", Ikon: MessageSquareText, judul: "Tulis pengaduan", isi: "Boleh tanpa menyebut nama" },
  { href: "/layanan#pbb", Ikon: ReceiptText, judul: "Cek PBB", isi: "Cari tagihan dengan NOP" },
];

const fiturPublik = [
  { href: "/transparansi", Ikon: Landmark, judul: "Transparansi APBDes", isi: "Anggaran dan realisasi desa" },
  { href: "/penduduk", Ikon: Users, judul: "Data penduduk", isi: "Statistik warga dan wilayah" },
  { href: "/produk-hukum", Ikon: Scale, judul: "Produk hukum", isi: "Perdes, Perkades, dan SK desa" },
  { href: "/wisata", Ikon: Mountain, judul: "Wisata desa", isi: "Destinasi alam Nanggewer" },
];

export default async function Beranda() {
  const [profil, dusun, aparatur, wisata, produk, berita, liputan, hukum] = await Promise.all([
    ambilProfil(),
    ambil("dusun"),
    ambil("aparatur"),
    ambil("wisata"),
    ambil("produk"),
    ambil("berita"),
    ambil("liputan"),
    ambil("produk_hukum"),
  ]);

  const kades = aparatur.find((a) => a.kelompok === "Kepala Desa");
  const perangkat = aparatur.filter((a) => a !== kades);
  const foto = Object.fromEntries(aparatur.filter((a) => a.wilayah).map((a) => [a.wilayah!, a.foto_url]));
  const jiwa = dusun.reduce((n, d) => n + d.laki + d.perempuan, 0);
  const keluarga = dusun.reduce((n, d) => n + d.jumlah_kk, 0);
  const unggulan = produk.filter((p) => p.unggulan).slice(0, 4);
  const [utama, ...lainnya] = wisata.slice(0, 3);
  const barFitur = profil.layanan_warga_aktif ? layanan : fiturPublik;
  const waKantor = nomorWa(profil.whatsapp);
  const hukumTerbaru = hukum.slice(0, 4);
  const jumlahJenis = [
    { label: "Peraturan Desa", n: hukum.filter((h) => h.jenis === "Peraturan Desa").length },
    { label: "Peraturan Kepala Desa", n: hukum.filter((h) => h.jenis === "Peraturan Kepala Desa").length },
    { label: "Keputusan Kepala Desa", n: hukum.filter((h) => h.jenis === "Keputusan Kepala Desa").length },
  ];

  return (
    <>
      <HeroKampung
        nama={profil.nama}
        motto={profil.motto}
        artiMotto={profil.arti_motto}
        lokasi={`Kecamatan ${profil.kecamatan}, ${profil.kabupaten}`}
        dusun={dusun}
        foto={foto}
      />

      <section aria-labelledby="judul-layanan" className="relative bg-hutan text-tulang">
        {/* Tepi atas bergelombang, meneruskan bentuk petak sawah di atasnya. */}
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-full z-10 h-5 w-full translate-y-px md:h-8">
          <path d="M0 30C180 4 380 2 600 22S1040 48 1440 12V48H0Z" className="fill-hutan" />
        </svg>
        <h2 id="judul-layanan" className="sr-only">{profil.layanan_warga_aktif ? "Layanan warga" : "Informasi desa"}</h2>
        <ul className="wadah flex flex-col gap-5 pt-5 pb-10 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-between">
          {barFitur.map(({ href, Ikon, judul, isi }) => (
            <li key={href}>
              <Link href={href} className="group flex items-center gap-3.5 rounded-full">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-tulang/10 text-padi transition-colors group-hover:bg-padi group-hover:text-hutan">
                  <Ikon aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block font-judul text-lg font-semibold group-hover:text-padi">{judul}</span>
                  <span className="block text-sm text-tulang/75">{isi}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {kades && (
        <section className="wadah grid items-center gap-10 py-18 md:grid-cols-[18rem_1fr] md:gap-16 md:py-26">
          {kades.foto_url && (
            <Image
              src={kades.foto_url}
              alt={`Foto ${kades.nama}, ${kades.jabatan}`}
              width={376}
              height={470}
              className="w-full max-w-72 rounded-panel object-cover"
            />
          )}
          <div>
            <h2 className="judul-bagian">{kades.nama}, {kades.jabatan}</h2>
            {profil.kutipan_kades && (
              <>
                <blockquote className="mt-5 max-w-2xl text-xl leading-relaxed">“{profil.kutipan_kades}”</blockquote>
                <p className="mt-3 text-lumut">Dari kata pengantar Profil Desa Nanggewer 2026</p>
              </>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ul className="flex -space-x-3" aria-hidden>
                {perangkat.filter((a) => a.foto_url).slice(0, 8).map((a) => (
                  <li key={a.id}>
                    <Image src={a.foto_url!} alt="" width={96} height={120} className="size-12 rounded-full border-2 border-tulang object-cover object-top" />
                  </li>
                ))}
              </ul>
              <Link href="/pemerintahan" className="tautan">Kenali {aparatur.length} aparatur desa</Link>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="judul-hukum" className="bg-hutan py-18 text-tulang md:py-24">
        <div className="wadah grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 font-medium text-padi">
              <Scale aria-hidden className="size-5" />
              Keterbukaan informasi
            </p>
            <h2 id="judul-hukum" className="judul-bagian mt-3 text-tulang">Produk hukum desa</h2>
            <p className="mt-4 max-w-md text-lg text-tulang/80">
              Peraturan dan keputusan yang ditetapkan Pemerintah {profil.nama} dapat dibaca dan diunduh oleh setiap warga.
            </p>
            {hukum.length > 0 && (
              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
                {jumlahJenis.map((j) => (
                  <div key={j.label}>
                    <dt className="text-sm text-tulang/70">{j.label}</dt>
                    <dd className="mt-1 font-judul text-3xl font-semibold text-padi">{angka(j.n)}</dd>
                  </div>
                ))}
              </dl>
            )}
            <Link href="/produk-hukum" className="tombol tombol-padi mt-8">
              Lihat semua produk hukum
              <ArrowRight aria-hidden className="size-5" />
            </Link>
          </div>
          {hukumTerbaru.length > 0 ? (
            <ul className="divide-y divide-tulang/15 border-y border-tulang/15">
              {hukumTerbaru.map((h) => (
                <li key={h.id} className="grid items-center gap-x-6 gap-y-3 py-5 sm:grid-cols-[1fr_auto]">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-padi">{h.jenis}</p>
                    <h3 className="mt-0.5 text-xl">{h.judul}</h3>
                    <p className="mt-1 text-tulang/70">
                      {h.nomor}, ditetapkan <time dateTime={h.tanggal}>{tanggal(h.tanggal)}</time>
                    </p>
                  </div>
                  {h.berkas_url && (
                    <a
                      href={h.berkas_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Lihat ${h.judul}`}
                      className="tombol border border-tulang/30 text-tulang hover:bg-tulang/10"
                    >
                      <Eye aria-hidden className="size-5" />
                      Lihat
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="self-center rounded-panel border border-tulang/20 p-6 text-tulang/80">
              Dokumen peraturan akan tampil di sini setelah diunggah pemerintah desa. Untuk sementara, salinannya dapat ditanyakan langsung di kantor desa.
            </p>
          )}
        </div>
      </section>

      <section className="bg-pasir py-18 md:py-24">
        <div className="wadah grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <h2 className="judul-bagian">{angka(jiwa)} jiwa dalam {angka(keluarga)} keluarga</h2>
            {profil.periode_data && <p className="mt-3 text-lumut">Data {profil.periode_data}</p>}
            <dl className="mt-8 divide-y divide-[#d0ceb8] border-y border-[#d0ceb8]">
              {[
                ["Luas wilayah", `${angka(profil.luas_ha)} hektare`],
                ["Ketinggian", profil.ketinggian_mdpl ? `± ${angka(profil.ketinggian_mdpl)} mdpl` : null],
                ["Rukun warga dan tetangga", `${profil.jumlah_rw} RW, ${profil.jumlah_rt} RT`],
                ["Berdiri sejak", String(profil.tahun_berdiri)],
              ].map(([k, v]) => v && (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="text-lumut">{k}</dt>
                  <dd className="shrink-0 text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/penduduk" className="tautan mt-6 inline-block">Lihat data penduduk lengkap</Link>
          </div>
          <div>
            <div className="mb-6"><Legenda /></div>
            <BatangGender
              data={dusun.map((d) => ({
                id: d.id,
                label: d.nama,
                laki: d.laki,
                perempuan: d.perempuan,
                keterangan: `${angka(d.jumlah_kk)} KK`,
              }))}
            />
          </div>
        </div>
      </section>

      {utama && (
        <section className="wadah py-18 md:py-26">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="judul-bagian">Tempat untuk dikunjungi</h2>
            <Link href="/wisata" className="tautan">Cara menuju lokasi</Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <article className="flex flex-col">
              <div className="relative min-h-64 flex-1 overflow-hidden rounded-panel md:min-h-88">
                <GambarWisata w={utama} ukuran="(min-width: 1024px) 60vw, 100vw" />
              </div>
              <h3 className="mt-4 text-2xl">{utama.nama}</h3>
              <p className="mt-1 max-w-2xl text-lumut">{utama.deskripsi}</p>
            </article>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {lainnya.map((w) => (
                <article key={w.id}>
                  <div className="relative h-48 overflow-hidden rounded-panel">
                    <GambarWisata w={w} ukuran="(min-width: 1024px) 36vw, 50vw" />
                  </div>
                  <h3 className="mt-3 text-xl">{w.nama}</h3>
                  <p className="mt-1 text-lumut">
                    {w.lokasi}
                    {w.jarak_km != null && <>, ± {angka(w.jarak_km)} km dari kantor desa</>}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {unggulan.length > 0 && (
        <section className="bg-jerami py-18 md:py-24">
          <div className="wadah grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 className="judul-bagian">Buatan warga Nanggewer</h2>
              <p className="mt-4 text-lg">
                Pohon aren ada di lambang desa. Gula dari niranya menjadi olahan utama warga Kampung Nyalenghor.
              </p>
              <Link href="/umkm" className="tautan mt-6 inline-block">Lihat semua UMKM</Link>
            </div>
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {unggulan.map((p) => (
                <li key={p.id} className="flex gap-5">
                  <GambarProduk p={p} ukuran="7rem" className="size-24 shrink-0 rounded-2xl sm:size-28" />
                  <div>
                    <h3 className="text-xl">{p.nama}</h3>
                    <p className="mt-1">{p.deskripsi}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {berita.length > 0 ? (
        <section className="wadah pt-18 md:pt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="judul-bagian">Kabar desa</h2>
            <Link href="/berita" className="tautan">Semua berita</Link>
          </div>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {berita.slice(0, 3).map((b) => (
              <li key={b.id}><KartuBerita berita={b} /></li>
            ))}
          </ul>
        </section>
      ) : liputan.length > 0 && (
        <section className="wadah pt-18 md:pt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="judul-bagian">Nanggewer di media</h2>
            <Link href="/berita" className="tautan">Semua liputan</Link>
          </div>
          <DaftarLiputan liputan={liputan.slice(0, 3)} />
        </section>
      )}

      <section id="kantor" className="wadah grid items-center gap-10 py-18 md:grid-cols-2 md:gap-16 md:py-26">
        <div>
          <h2 className="judul-bagian">Datang ke kantor desa</h2>
          <p className="mt-4 text-lg">{profil.alamat}</p>
          {profil.jam_layanan && <p className="mt-2 text-lumut">Buka {profil.jam_layanan}</p>}
          <dl className="mt-6 space-y-2">
            {[
              ["Dari ibu kota kecamatan", profil.jarak_kecamatan],
              ["Dari ibu kota kabupaten", profil.jarak_kabupaten],
            ].map(([k, v]) => v && (
              <div key={k}>
                <dt className="inline text-lumut">{k}: </dt>
                <dd className="inline font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={PETA_KANTOR} target="_blank" rel="noopener noreferrer" className="tombol tombol-utama">
                <MapPinned aria-hidden className="size-5" />
                Buka di Google Maps
              </a>
              {waKantor && (
                <a
                  href={`https://wa.me/${waKantor}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tombol tombol-garis"
                >
                  <FaWhatsapp aria-hidden className="size-5 text-daun" />
                  Hubungi via WhatsApp
                </a>
              )}
          </div>
        </div>
        {profil.peta_url && (
          <Link href="/profil#wilayah" className="block overflow-hidden rounded-panel border border-garis">
            <Image
              src={profil.peta_url}
              alt="Peta wilayah Desa Nanggewer dan lima kampungnya"
              width={1358}
              height={1417}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </Link>
        )}
      </section>
    </>
  );
}

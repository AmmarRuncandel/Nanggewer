import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { LencanaStatus } from "@/components/admin/Sel";
import { kirimanBaru, kirimanTerakhir, type Baris } from "@/lib/admin/data";
import { cariMenu } from "@/lib/admin/menu";
import { boleh, sesiAdmin } from "@/lib/admin/sesi";
import { ambil, ambilProfil } from "@/lib/data/publik";
import { tanggal } from "@/lib/format";

// Menunggu pemeriksaan sesi lebih dulu, jadi tidak dituntut tampil seketika.
export const instant = false;

export default function HalamanRingkasan() {
  return (
    <>
      <h1 className="text-3xl text-hutan sm:text-4xl">Ringkasan</h1>
      <Suspense fallback={<div aria-busy="true" className="mt-7 h-96 animate-pulse rounded-panel bg-pasir" />}>
        <Isi />
      </Suspense>
    </>
  );
}

async function Isi() {
  if (!boleh(await sesiAdmin())) return null;
  const [baru, surat, pengaduan, belum, profil] = await Promise.all([
    kirimanBaru(), kirimanTerakhir("permohonan_surat"), kirimanTerakhir("pengaduan"), yangBelumDiisi(), ambilProfil(),
  ]);
  const layananTerkunci = !profil.layanan_warga_aktif;

  return (
    <div className="mt-7 grid items-start gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="space-y-6">
        {layananTerkunci && (
          <p role="note" className="rounded-xl bg-jerami px-4 py-3 text-[0.9375rem] text-tinta">
            Fitur layanan warga saat ini masih dikunci untuk publik. Anda dapat mengaktifkannya di menu{" "}
            <Link href="/nanggewer/status-layanan" className="tautan">Pengaturan layanan</Link>.
          </p>
        )}
        <KotakMasuk kunci="surat" baru={baru.surat ?? 0} baris={surat} />
        <KotakMasuk kunci="pengaduan" baru={baru.pengaduan ?? 0} baris={pengaduan} />
      </div>

      <section className="rounded-panel bg-jerami p-6">
        {belum.length === 0 ? (
          <>
            <h2 className="text-2xl">Isi situs sudah lengkap</h2>
            <p className="mt-2 text-lumut">Semua bagian halaman warga sudah punya data.</p>
          </>
        ) : (
          <>
            <h2 className="text-2xl">Masih perlu diisi</h2>
            <p className="mt-2 text-tinta/75">Belum ada di dokumen desa, jadi bagiannya masih kosong di situs.</p>
            <ul className="mt-4 divide-y divide-padi-tua/35">
              {belum.map((b) => (
                <li key={b.label}>
                  <Link href={b.href} className="group flex min-h-12 items-center justify-between gap-3 font-medium">
                    {b.label}
                    <ChevronRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}

function KotakMasuk({ kunci, baru, baris }: { kunci: string; baru: number; baris: Baris[] }) {
  const menu = cariMenu(kunci)!;
  const [judul, keterangan] = menu.kolom;
  return (
    <section className="overflow-hidden rounded-panel bg-gading">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 pb-3 pt-5">
        <div>
          <h2 className="text-2xl">{menu.label}</h2>
          <p className="mt-1 text-lumut">{baru > 0 ? `${baru} belum dibaca` : "Tidak ada yang menunggu"}</p>
        </div>
        {baris.length > 0 && <Link href={`/nanggewer/${kunci}`} className="tautan">Lihat semua</Link>}
      </div>
      {baris.length === 0 ? (
        <p className="border-t border-garis/70 px-6 py-6 text-lumut">Kiriman warga dari halaman Layanan akan tampil di sini.</p>
      ) : (
        <ul className="divide-y divide-garis/70 border-t border-garis/70">
          {baris.map((b) => (
            <li key={b.id}>
              <Link href={`/nanggewer/${kunci}?buka=${b.id}`} className="flex items-center gap-4 px-6 py-3 transition-colors hover:bg-pucuk/45">
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{String(b[judul])}</span>
                  <span className="block truncate text-[0.9375rem] text-lumut">
                    {String(b[keterangan])}, {tanggal(String(b.dibuat_pada))}
                  </span>
                </span>
                <LencanaStatus status={String(b.status)} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

async function yangBelumDiisi() {
  const [profil, apbdes, berita, hukum, pembangunan, wisata, galeri, produk] = await Promise.all([
    ambilProfil(), ambil("apbdes"), ambil("berita"), ambil("produk_hukum"), ambil("pembangunan"),
    ambil("wisata"), ambil("galeri"), ambil("produk"),
  ]);
  const diProfil = (nama: string) => `/nanggewer/profil#isian-${nama}`;
  return [
    { label: "Visi", href: diProfil("visi"), kosong: !profil.visi },
    { label: "Misi", href: diProfil("misi"), kosong: !profil.misi?.length },
    { label: "Jam layanan kantor", href: diProfil("jam_layanan"), kosong: !profil.jam_layanan },
    { label: "Telepon atau WhatsApp kantor", href: diProfil("telepon"), kosong: !profil.telepon && !profil.whatsapp },
    { label: "APBDes", href: "/nanggewer/apbdes-anggaran", kosong: !apbdes.length },
    { label: "Kegiatan pembangunan", href: "/nanggewer/pembangunan", kosong: !pembangunan.length },
    { label: "Produk hukum", href: "/nanggewer/produk-hukum", kosong: !hukum.length },
    { label: "Berita pertama", href: "/nanggewer/berita", kosong: !berita.length },
    { label: "Foto tempat wisata", href: "/nanggewer/wisata", kosong: wisata.some((w) => !w.foto_url) },
    { label: "Foto produk warga", href: "/nanggewer/produk", kosong: produk.some((p) => !p.foto_url) },
    { label: "Foto galeri", href: "/nanggewer/galeri", kosong: !galeri.length },
    { label: "Nomor WhatsApp penjual produk", href: "/nanggewer/produk", kosong: produk.length > 0 && !produk.some((p) => p.whatsapp) },
  ].filter((b) => b.kosong);
}

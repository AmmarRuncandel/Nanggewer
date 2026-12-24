import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import type { ProfilDesa } from "@/lib/data/tipe";
import { nomorWa } from "@/lib/format";

const kolom = [
  {
    judul: "Tentang desa",
    tautan: [
      ["/", "Beranda"],
      ["/profil", "Sejarah dan wilayah"],
      ["/pemerintahan", "Perangkat desa"],
      ["/pemerintahan#lembaga", "Lembaga desa"],
      ["/penduduk", "Data penduduk"],
      ["/wisata", "Wisata"],
      ["/umkm", "UMKM"],
    ],
  },
  {
    judul: "Untuk warga",
    tautan: [
      ["/layanan#surat", "Ajukan surat"],
      ["/layanan#lacak", "Lacak permohonan"],
      ["/layanan#pengaduan", "Tulis pengaduan"],
      ["/layanan#pbb", "Cek PBB"],
      ["/transparansi", "Anggaran desa"],
      ["/produk-hukum", "Produk hukum"],
    ],
  },
] as const;

const kolomTanpaLayanan = [
  kolom[0],
  {
    judul: "Informasi publik",
    tautan: [
      ["/transparansi", "Anggaran desa"],
      ["/pembangunan", "Pembangunan desa"],
      ["/produk-hukum", "Produk hukum"],
      ["/berita", "Kabar dan liputan"],
      ["/#kantor", "Kantor desa"],
    ],
  },
] as const;

export function KakiSitus({ profil, layananAktif = false, adaKredit = false }: { profil: ProfilDesa; layananAktif?: boolean; adaKredit?: boolean }) {
  const wa = nomorWa(profil.whatsapp);
  const daftarKolom = layananAktif ? kolom : kolomTanpaLayanan;

  return (
    <footer className="bg-hutan text-tulang">
      <div className="wadah grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1.5fr] lg:gap-8 xl:gap-10">
        <div className="flex items-start gap-4">
          <Image src="/desa/icon.png" alt="Lambang Desa Nanggewer" width={64} height={72} className="h-20 w-auto" />
          <div>
            <p className="font-judul text-xl font-semibold">{profil.nama}</p>
            <p className="mt-1 text-tulang/80">
              Kecamatan {profil.kecamatan}
              <br />
              Kabupaten {profil.kabupaten}
            </p>
            <p className="mt-3 text-padi">{profil.motto}</p>
          </div>
        </div>

        {daftarKolom.map((k) => (
          <nav key={k.judul} aria-label={k.judul}>
            <h2 className="text-lg">{k.judul}</h2>
            <ul className="mt-3 space-y-1">
              {k.tautan.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-tulang/80 hover:text-padi">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-lg">Kantor desa</h2>
          <ul className="mt-4 space-y-3 text-tulang/80 [&_svg]:mt-1 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-padi">
            <li className="flex gap-3"><MapPin aria-hidden />{profil.alamat}</li>
            {profil.jam_layanan && <li className="flex gap-3"><Clock aria-hidden />{profil.jam_layanan}</li>}
            {profil.telepon && (
              <li className="flex gap-3"><Phone aria-hidden /><a href={`tel:${profil.telepon}`} className="hover:text-padi">{profil.telepon}</a></li>
            )}
            {wa && (
              <li className="flex gap-3"><FaWhatsapp aria-hidden /><a href={`https://wa.me/${wa}`} className="hover:text-padi">WhatsApp kantor desa</a></li>
            )}
            {profil.email && (
              <li className="flex gap-3"><Mail aria-hidden /><a href={`mailto:${profil.email}`} className="break-all hover:text-padi">{profil.email}</a></li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-tulang/15">
        <div className="wadah flex flex-wrap justify-between gap-x-6 py-4 text-sm text-tulang/70">
          <p className="py-1">Pemerintah {profil.nama}, 2026</p>
          {adaKredit && <Link href="/kredit-foto" className="py-1 hover:text-padi">Kredit foto</Link>}
        </div>
      </div>
    </footer>
  );
}

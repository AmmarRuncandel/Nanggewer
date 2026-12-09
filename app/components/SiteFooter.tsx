import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { villageInfo } from "../data/desa";

export function SiteFooter() {
  return (
    <footer className="bg-[#071504]/85 backdrop-blur-xl text-white border-t border-white/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-secondary ring-1 ring-secondary/50 font-bold text-sm">
                DN
              </div>
              <div>
                <h2 className="text-base font-bold text-white">
                  {villageInfo.name}
                </h2>
                <p className="text-xs text-muted">
                  {villageInfo.subdistrict}, {villageInfo.regency}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              {villageInfo.tagline}. Portal resmi penyedia informasi publik,
              transparansi anggaran, dan layanan administrasi warga.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-secondary mb-4">
              Jelajahi Portal
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/profil" className="hover:text-secondary transition-colors">
                  Profil & Sejarah Desa
                </Link>
              </li>
              <li>
                <Link href="/penduduk" className="hover:text-secondary transition-colors">
                  Statistik Kependudukan
                </Link>
              </li>
              <li>
                <Link href="/transparansi" className="hover:text-secondary transition-colors">
                  Transparansi APBDes 2026
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-secondary transition-colors">
                  Berita & Agenda Desa
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-secondary transition-colors">
                  Lapak UMKM & Lembaga
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-secondary mb-4">
              Layanan Warga
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/layanan#surat-mandiri"
                  className="hover:text-secondary transition-colors"
                >
                  Pengajuan Surat Online
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan#cek-pbb"
                  className="hover:text-secondary transition-colors"
                >
                  Cek Tagihan PBB Digital
                </Link>
              </li>
              <li>
                <Link
                  href="/layanan#pengaduan"
                  className="hover:text-secondary transition-colors"
                >
                  Layanan Pengaduan & Aspirasi
                </Link>
              </li>
              <li>
                <Link
                  href="/transparansi#produk-hukum"
                  className="hover:text-secondary transition-colors"
                >
                  Produk Hukum & Perdes
                </Link>
              </li>
              <li>
                <a
                  href="https://www.gunungsari-tasikmalaya.desa.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-secondary transition-colors"
                >
                  Referensi Portal Tasikmalaya
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-secondary mb-4">
              Kantor Pemerintah Desa
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                <span>{villageInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                <span>{villageInfo.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-secondary shrink-0" />
                <span className="break-all">{villageInfo.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-secondary shrink-0" />
                <span>{villageInfo.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            © 2026 Pemerintah {villageInfo.name}. Hak cipta dilindungi
            undang-undang.
          </p>
          <p>Keterbukaan informasi dan pelayanan publik digital desa.</p>
        </div>
      </div>
    </footer>
  );
}

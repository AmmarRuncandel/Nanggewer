import Link from "next/link";
import {
  BarChart3,
  Users,
  MapPin,
  ArrowRight,
  Compass,
  ExternalLink,
} from "lucide-react";
import {
  villageInfo,
  populationStats,
  apbdesSummary,
  tourismItems,
  formatRupiah,
} from "./data/desa";
import { HeroSlider } from "./components/HeroSlider";
import { FadeIn } from "./components/FadeIn";
import { NewsSection } from "./components/NewsSection";
import { UmkmPreview } from "./components/UmkmPreview";

export default function HomePage() {
  const malePercent = Math.round(
    (populationStats.male / populationStats.total) * 100
  );
  const femalePercent = 100 - malePercent;

  const spendingItems = apbdesSummary.items
    .filter((i) => i.category === "Belanja")
    .slice(0, 4);

  return (
    <div>
      {/* 5-SLIDE AUTO-PLAYING HERO CAROUSEL */}
      <HeroSlider />

      {/* SAMBUTAN KEPALA DESA */}
      <FadeIn>
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl glass-card">
                <div className="aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/4]">
                  <img
                    src={villageInfo.kades.photo}
                    alt={villageInfo.kades.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 border-t border-white/10">
                  <p className="font-bold text-base text-white">
                    {villageInfo.kades.name}
                  </p>
                  <p className="text-xs text-secondary mt-0.5">
                    {villageInfo.kades.role}, {villageInfo.kades.period}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Tata Kelola Desa yang Terbuka dan Melayani
                </h2>
                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {villageInfo.kades.message}
                </p>
              </div>

              <blockquote className="border-l-4 border-secondary pl-5 py-1 text-sm sm:text-base font-medium text-white/90 leading-relaxed">
                “{villageInfo.kades.quote}”
              </blockquote>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="glass-card rounded-2xl p-4">
                  <span className="block text-xs text-muted">Luas Wilayah</span>
                  <span className="mt-1 block text-lg font-bold text-secondary font-mono">
                    {villageInfo.areaSummary.totalArea}
                  </span>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <span className="block text-xs text-muted">Dusun</span>
                  <span className="mt-1 block text-lg font-bold text-secondary font-mono">
                    {villageInfo.areaSummary.hamlets} Dusun
                  </span>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <span className="block text-xs text-muted">Rukun Warga</span>
                  <span className="mt-1 block text-lg font-bold text-secondary font-mono">
                    {villageInfo.areaSummary.rw} RW
                  </span>
                </div>
                <div className="glass-card rounded-2xl p-4">
                  <span className="block text-xs text-muted">Rukun Tetangga</span>
                  <span className="mt-1 block text-lg font-bold text-secondary font-mono">
                    {villageInfo.areaSummary.rt} RT
                  </span>
                </div>
              </div>

              <div>
                <Link
                  href="/profil"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
                >
                  Profil Lengkap Pemerintah Desa
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </FadeIn>

      {/* DATA PENDUDUK & APBDES */}
      <FadeIn>
      <section className="py-16 lg:py-20 border-y border-white/10 bg-primary/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Demografi */}
            <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="inline-flex items-center gap-2 text-lg font-bold text-white">
                    <Users className="h-5 w-5 text-secondary" />
                    Statistik Penduduk
                  </h2>
                  <Link
                    href="/penduduk"
                    className="text-xs font-semibold text-secondary hover:underline"
                  >
                    Detail
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-primary/60 border border-white/15 p-4">
                    <span className="text-xs text-white/80">Total Jiwa</span>
                    <p className="mt-1 text-2xl font-extrabold text-white font-mono">
                      {populationStats.total.toLocaleString("id-ID")}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <span className="text-xs text-muted">Kepala Keluarga</span>
                    <p className="mt-1 text-2xl font-extrabold text-secondary font-mono">
                      {populationStats.families.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-white/90">
                    <span>
                      Laki-laki: {populationStats.male.toLocaleString("id-ID")} ({malePercent}%)
                    </span>
                    <span>
                      Perempuan: {populationStats.female.toLocaleString("id-ID")} ({femalePercent}%)
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden flex">
                    <div
                      className="bg-primary-light h-full"
                      style={{ width: `${malePercent}%` }}
                    />
                    <div
                      className="bg-secondary h-full"
                      style={{ width: `${femalePercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-muted">
                <span>Pemilih Tetap: {populationStats.voters.toLocaleString("id-ID")}</span>
                <Link
                  href="/penduduk"
                  className="inline-flex items-center gap-1 font-semibold text-secondary"
                >
                  Lihat Grafik
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* APBDes */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="inline-flex items-center gap-2 text-lg font-bold text-white">
                    <BarChart3 className="h-5 w-5 text-secondary" />
                    Transparansi APBDes {apbdesSummary.year}
                  </h2>
                  <span className="rounded-full bg-secondary/20 border border-secondary/40 px-3 py-1 text-xs font-bold text-secondary">
                    Serapan {apbdesSummary.realizedPercent}%
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <span className="text-xs text-muted">Total Pendapatan</span>
                    <p className="mt-1 text-lg sm:text-xl font-bold text-secondary font-mono">
                      {formatRupiah(apbdesSummary.totalIncome)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <span className="text-xs text-muted">Total Belanja</span>
                    <p className="mt-1 text-lg sm:text-xl font-bold text-white font-mono">
                      {formatRupiah(apbdesSummary.totalSpending)}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {spendingItems.map((item) => {
                    const pct = Math.round((item.realized / item.budget) * 100);
                    return (
                      <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-3 text-xs">
                          <span className="font-medium text-white/90 truncate">
                            {item.label}
                          </span>
                          <span className="font-mono font-semibold text-secondary shrink-0">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary-light to-secondary"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <Link
                  href="/transparansi"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:underline"
                >
                  Rincian APBDes & Pembangunan
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      </FadeIn>

      {/* BERITA & AGENDA */}
      <FadeIn>
        <NewsSection />
      </FadeIn>

      {/* LAPAK UMKM */}
      <FadeIn>
        <UmkmPreview />
      </FadeIn>

      {/* POTENSI WISATA */}
      <FadeIn>
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Potensi Wisata Desa
              </h2>
              <p className="mt-2 text-sm sm:text-base text-muted max-w-xl">
                Destinasi wisata alam dan edukasi pertanian yang dikelola warga.
              </p>
            </div>
            <Link
              href="/profil#potensi"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:underline shrink-0"
            >
              Galeri & Potensi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tourismItems.map((spot) => (
              <div
                key={spot.id}
                className="group glass-card rounded-2xl overflow-hidden flex flex-col hover:border-secondary/45 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-secondary">
                      {spot.category}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {spot.name}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                      <Compass className="h-3.5 w-3.5 text-secondary" />
                      {spot.location}
                    </p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {spot.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-muted">{spot.openHours}</span>
                    <span className="font-semibold text-secondary">
                      {spot.ticket}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </FadeIn>

      {/* PETA LOKASI & CTA */}
      <FadeIn>
      <section className="py-14 lg:py-16 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Ajukan Surat atau Sampaikan Aspirasi Warga
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-2xl">
                Layanan administrasi online tersedia untuk pengajuan surat
                keterangan, pengecekan PBB-P2, dan pelaporan aspirasi warga.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/layanan#surat-mandiri"
                  className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 px-6 py-3 text-sm font-bold text-[#0c2207] transition-colors"
                >
                  Buka Layanan Mandiri
                </Link>
                <Link
                  href="/layanan#pengaduan"
                  className="inline-flex items-center justify-center rounded-full glass-card hover:bg-white/15 px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  Kirim Pengaduan
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-white/5 p-3.5 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-white/90">
                  <span className="font-semibold inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-secondary" />
                    Kantor {villageInfo.name}
                  </span>
                  <span className="text-secondary font-mono">
                    {villageInfo.areaSummary.altitude}
                  </span>
                </div>
                <div className="h-48 rounded-xl overflow-hidden bg-primary/30">
                  <iframe
                    title="Peta Google Maps Desa Nanggewer"
                    src="https://maps.google.com/maps?q=-7.0987863,108.1616425&t=&z=17&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-muted leading-relaxed">
                    {villageInfo.address}
                  </p>
                  <a
                    href="https://www.google.com/maps?q=-7.0987863,108.1616425&z=17&hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline shrink-0"
                  >
                    Buka Maps
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </FadeIn>
    </div>
  );
}

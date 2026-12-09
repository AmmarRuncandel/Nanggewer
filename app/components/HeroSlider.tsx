"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Landmark,
  MapPin,
  MessageSquareWarning,
  Store,
} from "lucide-react";
import { heroSlides } from "../data/desa";

const quickServices = [
  {
    title: "Layanan Surat",
    desc: "Ajukan surat domisili, usaha, dan pengantar online.",
    href: "/layanan#surat-mandiri",
    icon: FileText,
    slideIndex: 1,
  },
  {
    title: "Transparansi APBDes",
    desc: "Pantau pendapatan dan realisasi belanja desa.",
    href: "/transparansi",
    icon: Landmark,
    slideIndex: 2,
  },
  {
    title: "Lapak UMKM",
    desc: "Belanja produk asli petani dan pengrajin lokal.",
    href: "/layanan#lapak-umkm",
    icon: Store,
    slideIndex: 3,
  },
  {
    title: "Pengaduan Warga",
    desc: "Kirim aspirasi lengkap dengan kode pelacakan.",
    href: "/layanan#pengaduan",
    icon: MessageSquareWarning,
    slideIndex: 4,
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = heroSlides[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-b border-white/10"
      aria-label="Sorotan Utama Desa Nanggewer"
    >
      {/* Background Images with smooth crossfade */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c2207]/85 via-[#0c2207]/70 to-[#0c2207]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-14 sm:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Active Slide Copy */}
          <div className="max-w-2xl space-y-6 min-h-[260px] sm:min-h-[280px] flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 rounded-full glass-card px-3.5 py-1.5 text-xs sm:text-sm font-medium text-secondary w-fit">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>{current.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.14]">
              {current.title}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              {current.description}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary hover:bg-secondary/90 px-6 py-3.5 text-sm font-bold text-[#0c2207] shadow-lg transition-colors"
              >
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={current.secondaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full glass-card hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                {current.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Slider Controls & Indicators */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full glass-card hover:bg-white/15 text-white transition-colors"
              aria-label="Slide sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 px-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-8 bg-secondary"
                      : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              className="flex h-10 w-10 items-center justify-center rounded-full glass-card hover:bg-white/15 text-white transition-colors"
              aria-label="Slide berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Glass Quick Service Cards (synced visually with active slide) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickServices.map((svc) => {
            const Icon = svc.icon;
            const isHighlighted = activeIndex === svc.slideIndex;
            return (
              <Link
                key={svc.title}
                href={svc.href}
                className={`group glass-card rounded-2xl p-5 transition-all flex items-start gap-4 ${
                  isHighlighted
                    ? "border-secondary/70 bg-white/[0.12] shadow-lg"
                    : "hover:border-secondary/50 hover:bg-white/[0.1]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isHighlighted
                      ? "bg-secondary text-[#0c2207] border-secondary"
                      : "bg-primary/50 text-secondary border-secondary/30 group-hover:bg-secondary group-hover:text-[#0c2207]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-bold text-white group-hover:text-secondary transition-colors">
                    {svc.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/75 leading-relaxed">
                    {svc.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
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
  },
  {
    title: "Transparansi APBDes",
    desc: "Pantau pendapatan dan realisasi belanja desa.",
    href: "/transparansi",
    icon: Landmark,
  },
  {
    title: "Lapak UMKM",
    desc: "Belanja produk asli petani dan pengrajin lokal.",
    href: "/layanan#lapak-umkm",
    icon: Store,
  },
  {
    title: "Pengaduan Warga",
    desc: "Kirim aspirasi lengkap dengan kode pelacakan.",
    href: "/layanan#pengaduan",
    icon: MessageSquareWarning,
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = heroSlides[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % heroSlides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) {
      goPrev();
    } else if (delta < -45) {
      goNext();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden border-b border-white/10 select-none touch-pan-y"
      aria-label="Sorotan Utama Desa Nanggewer"
    >
      {/* Background Images with smooth crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c2207]/85 via-[#0c2207]/72 to-[#0c2207]" />
      </div>

      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragEnd={(_, info) => {
          if (info.offset.x > 50) goPrev();
          else if (info.offset.x < -50) goNext();
        }}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-14 sm:pb-16 min-h-[580px] sm:min-h-[600px] flex flex-col justify-between"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-10"
          >
            {/* Main Slide Copy */}
            <div className="max-w-2xl space-y-5">
              {current.location && (
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-secondary">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{current.location}</span>
                </p>
              )}

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.14]">
                {current.title}
              </h1>

              <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
                {current.description}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center justify-center rounded-full bg-secondary hover:bg-secondary/90 px-6 py-3.5 text-sm font-bold text-[#0c2207] shadow-lg transition-colors"
                >
                  {current.ctaLabel}
                </Link>
                <Link
                  href={current.secondaryHref}
                  className="inline-flex items-center justify-center rounded-full glass-card hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  {current.secondaryLabel}
                </Link>
              </div>
            </div>

            {/* Slide 1: Show all 4 Quick Service cards; Slides 2-5: Focus only on that feature */}
            {activeIndex === 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickServices.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <Link
                      key={svc.title}
                      href={svc.href}
                      className="group glass-card rounded-2xl p-5 hover:border-secondary/50 hover:bg-white/[0.1] transition-all flex items-start gap-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/50 text-secondary border border-secondary/30 group-hover:bg-secondary group-hover:text-[#0c2207] transition-colors">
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
            ) : (
              current.highlights && (
                <div className="glass-card rounded-2xl p-5 sm:p-6 max-w-2xl">
                  <ul className="space-y-3">
                    {current.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </motion.div>
        </AnimatePresence>

        {/* Minimal Dot Indicators (No next/prev buttons; swipe/touch supported) */}
        <div className="mt-10 flex items-center gap-2">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-8 bg-secondary"
                  : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, FileText } from "lucide-react";
import { villageInfo } from "../data/desa";

const navLinks = [
  { href: "/", label: "Beranda" },
  {
    href: "/profil",
    label: "Profil",
    children: [
      { href: "/profil#sambutan", label: "Sambutan Kepala Desa" },
      { href: "/profil#visi-misi", label: "Visi, Misi & Sejarah" },
      { href: "/profil#sotk", label: "Perangkat & SOTK" },
      { href: "/profil#potensi", label: "Potensi & Galeri" },
    ],
  },
  { href: "/penduduk", label: "Penduduk" },
  { href: "/transparansi", label: "Transparansi" },
  { href: "/berita", label: "Berita" },
  { href: "/layanan", label: "Layanan & UMKM" },
];

const IDLE_HIDE_DELAY_MS = 3500;
const TOP_THRESHOLD_PX = 72;

export function SiteHeader() {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const lastScrollY = useRef(0);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setVisible(true);
    setMobileOpen(false);
  }

  const clearIdleTimer = () => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  };

  // Reset scroll tracking reference when pathname changes
  useEffect(() => {
    lastScrollY.current = typeof window !== "undefined" ? window.scrollY : 0;
  }, [pathname]);

  // Handle scroll direction + idle auto-hide timer when scrolled away from top
  useEffect(() => {
    const scheduleIdleHide = () => {
      clearIdleTimer();
      if (
        typeof window !== "undefined" &&
        window.scrollY > TOP_THRESHOLD_PX &&
        !mobileOpen &&
        !isHovering
      ) {
        idleTimerRef.current = setTimeout(() => {
          if (window.scrollY > TOP_THRESHOLD_PX && !mobileOpen && !isHovering) {
            setVisible(false);
          }
        }, IDLE_HIDE_DELAY_MS);
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (mobileOpen) {
        setVisible(true);
        clearIdleTimer();
        lastScrollY.current = currentY;
        return;
      }

      if (currentY <= TOP_THRESHOLD_PX) {
        // At top of page: always visible, never auto-hide
        setVisible(true);
        clearIdleTimer();
      } else if (currentY > lastScrollY.current + 6) {
        // Scrolling down: hide immediately
        setVisible(false);
        clearIdleTimer();
      } else if (currentY < lastScrollY.current - 6) {
        // Scrolling up: show and start idle auto-hide countdown
        setVisible(true);
        scheduleIdleHide();
      } else if (visible) {
        // Any small scroll while visible refreshes the idle timer
        scheduleIdleHide();
      }

      lastScrollY.current = currentY;
    };

    // Start/clear idle timer if visibility or hover state changes
    if (visible) {
      scheduleIdleHide();
    } else {
      clearIdleTimer();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearIdleTimer();
    };
  }, [mobileOpen, isHovering, visible]);

  return (
    <>
      <header
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none transition-all duration-300 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "-translate-y-28 opacity-0"
        }`}
      >
        <div className="pointer-events-auto mx-auto max-w-7xl rounded-full bg-gradient-to-b from-white/[0.15] via-primary/[0.22] to-[#0c2207]/55 backdrop-blur-2xl border border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.32),0_12px_40px_rgba(0,0,0,0.4)] px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 shrink-0 pl-1"
          >
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-primary text-white ring-1 ring-secondary/60">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-4 w-4 sm:h-5 sm:w-5"
                aria-hidden="true"
              >
                <path
                  d="M12 3L4 7v5.5c0 4.9 3.4 9.5 8 10.7 4.6-1.2 8-5.8 8-10.7V7l-8-4z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="#153F09"
                />
                <path
                  d="M8.5 14c1.8-1.6 5.2-1.6 7 0M10 11c1.2-1.1 2.8-1.1 4 0"
                  stroke="#FFCB3D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-sm sm:text-base font-extrabold tracking-tight text-white">
              {villageInfo.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Navigasi Utama"
          >
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div key={item.href} className="relative group">
                    <Link
                      href={item.href}
                      className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? "text-secondary font-semibold"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
                      {active && (
                        <span className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(255,203,61,0.75)]" />
                      )}
                    </Link>
                    <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute left-0 top-full pt-3 w-52">
                      <div className="rounded-2xl bg-[#0e2908]/90 backdrop-blur-xl border border-white/15 p-1.5 shadow-2xl">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="block rounded-xl px-3.5 py-2 text-sm text-white/85 hover:bg-primary/40 hover:text-secondary transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-secondary font-semibold"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(255,203,61,0.75)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Pill CTA + Mobile Burger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/layanan#surat-mandiri"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-light px-5 py-2 text-xs sm:text-sm font-semibold text-white ring-1 ring-secondary/50 shadow-md transition-colors"
            >
              <FileText className="h-3.5 w-3.5 text-secondary" />
              Ajukan Surat
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 hover:bg-white/15 p-2 text-white transition-colors"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 text-secondary" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Glass Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/45 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.nav
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              aria-label="Menu Mobile"
              className="lg:hidden fixed inset-x-3 top-20 z-50 rounded-3xl bg-[#0d2607]/90 backdrop-blur-2xl border border-white/15 shadow-2xl p-4 space-y-1 max-h-[calc(100vh-6rem)] overflow-y-auto"
            >
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <div key={item.href} className="space-y-1">
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "bg-primary/40 text-secondary font-semibold border border-secondary/30"
                          : "text-white/85 hover:bg-white/10"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-secondary" />
                      )}
                    </Link>
                    {item.children && (
                      <div className="pl-4 ml-3 border-l border-white/15 space-y-0.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-xl px-3 py-1.5 text-xs text-white/70 hover:text-secondary"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/15">
                <Link
                  href="/layanan#surat-mandiri"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-bold text-[#0c2207]"
                >
                  <FileText className="h-4 w-4" />
                  Ajukan Surat Mandiri
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

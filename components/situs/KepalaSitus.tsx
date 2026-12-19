"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/pemerintahan", label: "Pemerintahan" },
  { href: "/penduduk", label: "Penduduk" },
  { href: "/potensi", label: "Potensi" },
  { href: "/transparansi", label: "Transparansi" },
  { href: "/berita", label: "Berita" },
];

const DIAM_MS = 2500;

/**
 * Navbar hilang saat menggulir ke bawah, muncul saat menggulir ke atas, lalu
 * hilang lagi setelah diam. Di puncak halaman, atau selama navbar sedang
 * ditunjuk kursor atau papan ketik, navbar tetap tampil.
 */
function useSembunyi(terkunci: boolean) {
  const kepala = useRef<HTMLElement>(null);
  const [sembunyi, setSembunyi] = useState(false);

  useEffect(() => {
    if (terkunci) return;
    // Di layar sentuh, :hover menempel setelah disentuh, jadi tidak dihitung.
    const penahan = matchMedia("(hover: hover)").matches ? ":hover, :has(:focus-visible)" : ":has(:focus-visible)";
    let terakhir = window.scrollY;
    let jeda: ReturnType<typeof setTimeout>;

    const tungguDiam = () => {
      clearTimeout(jeda);
      jeda = setTimeout(() => {
        if (window.scrollY < 80) return;
        if (kepala.current?.matches(penahan)) tungguDiam();
        else setSembunyi(true);
      }, DIAM_MS);
    };
    const gulir = () => {
      const y = Math.max(0, window.scrollY);
      if (y < 80) setSembunyi(false);
      else if (Math.abs(y - terakhir) < 6) return; // abaikan getaran kecil jari
      else setSembunyi(y > terakhir);
      terakhir = y;
      tungguDiam();
    };

    tungguDiam();
    window.addEventListener("scroll", gulir, { passive: true });
    return () => {
      clearTimeout(jeda);
      window.removeEventListener("scroll", gulir);
    };
  }, [terkunci]);

  return { kepala, sembunyi: sembunyi && !terkunci, tampilkan: () => setSembunyi(false) };
}

interface Props {
  nama: string;
  kecamatan: string;
}

/** Penanda menu aktif menyusul di alamat dinamis; kepala situs tetap langsung tampil. */
export function KepalaSitus(props: Props) {
  return (
    <Suspense fallback={<Kepala {...props} jalur="" />}>
      <KepalaBerjalur {...props} />
    </Suspense>
  );
}

const KepalaBerjalur = (props: Props) => <Kepala {...props} jalur={usePathname()} />;

function Kepala({ nama, kecamatan, jalur }: Props & { jalur: string }) {
  const [terbuka, setTerbuka] = useState(false);
  const { kepala, sembunyi, tampilkan } = useSembunyi(terbuka);

  useEffect(() => {
    if (!terbuka) return;
    const tutup = (e: KeyboardEvent) => e.key === "Escape" && setTerbuka(false);
    document.addEventListener("keydown", tutup);
    return () => document.removeEventListener("keydown", tutup);
  }, [terbuka]);

  const aktif = (href: string) => jalur === href || jalur.startsWith(`${href}/`);

  return (
    <header
      ref={kepala}
      onFocus={tampilkan}
      className={`sticky top-0 z-50 border-b border-garis bg-tulang transition-transform duration-300 ease-out motion-reduce:transition-none ${sembunyi ? "-translate-y-full" : ""}`}
    >
      <div className="wadah flex h-16 items-center justify-between gap-4 md:h-18">
        <Link href="/" onClick={() => setTerbuka(false)} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <Image src="/desa/lambang.png" alt="" width={36} height={44} priority className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block font-judul text-lg font-semibold">{nama}</span>
            <span className="block text-[0.8125rem] text-lumut">Kecamatan {kecamatan}</span>
          </span>
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center lg:flex">
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              aria-current={aktif(m.href) ? "page" : undefined}
              className={`relative px-2 py-2 text-[0.9375rem] xl:px-3.5 font-medium transition-colors ${
                aktif(m.href) ? "text-daun-tua" : "text-tinta/80 hover:text-daun"
              }`}
            >
              {m.label}
              {aktif(m.href) && (
                <motion.span
                  layoutId="penanda-menu"
                  className="absolute inset-x-2 bottom-0 xl:inset-x-3.5 h-[3px] rounded-full bg-padi"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/layanan" className="tombol tombol-utama hidden whitespace-nowrap text-[0.9375rem] sm:inline-flex">
            Layanan warga
          </Link>
          <button
            type="button"
            onClick={() => setTerbuka((v) => !v)}
            aria-expanded={terbuka}
            aria-controls="menu-ponsel"
            aria-label={terbuka ? "Tutup menu" : "Buka menu"}
            className="grid size-11 place-items-center rounded-xl hover:bg-pucuk lg:hidden"
          >
            {terbuka ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {terbuka && (
          <motion.nav
            id="menu-ponsel"
            aria-label="Menu utama"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-garis bg-tulang lg:hidden"
          >
            <div className="wadah grid max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain py-3">
              {[...menu, { href: "/layanan", label: "Layanan warga" }].map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setTerbuka(false)}
                  aria-current={aktif(m.href) ? "page" : undefined}
                  className={`rounded-xl px-3 py-3 text-lg font-medium ${aktif(m.href) ? "bg-pucuk text-daun-tua" : ""}`}
                >
                  {m.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

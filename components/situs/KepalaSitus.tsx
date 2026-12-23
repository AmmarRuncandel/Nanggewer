"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

interface Tautan {
  href: string;
  label: string;
}
interface Kelompok {
  label: string;
  isi: Tautan[];
}

const menu: (Tautan | Kelompok)[] = [
  { href: "/", label: "Beranda" },
  {
    label: "Desa",
    isi: [
      { href: "/profil", label: "Profil" },
      { href: "/pemerintahan", label: "Pemerintahan" },
      { href: "/penduduk", label: "Penduduk" },
    ],
  },
  {
    label: "Peluang desa",
    isi: [
      { href: "/wisata", label: "Wisata" },
      { href: "/umkm", label: "UMKM" },
    ],
  },
  { href: "/produk-hukum", label: "Produk hukum" },
  {
    label: "Transparansi",
    isi: [
      { href: "/transparansi", label: "APBDes" },
      { href: "/pembangunan", label: "Pembangunan" },
    ],
  },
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
  layananAktif?: boolean;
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

function Kepala({ nama, kecamatan, layananAktif = false, jalur }: Props & { jalur: string }) {
  const [terbuka, setTerbuka] = useState(false); // menu ponsel
  const [kelompok, setKelompok] = useState<string | null>(null); // kelompok yang sedang dibuka
  const { kepala, sembunyi, tampilkan } = useSembunyi(terbuka || kelompok !== null);

  const tutup = () => {
    setTerbuka(false);
    setKelompok(null);
  };

  useEffect(() => {
    if (!terbuka && !kelompok) return;
    const awal = window.scrollY;
    const tutupSemua = () => {
      setTerbuka(false);
      setKelompok(null);
    };
    const tombol = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Kembalikan fokus ke tombol pembuka agar tidak hilang bersama isinya.
      kepala.current?.querySelector<HTMLElement>("button[aria-expanded=true]")?.focus();
      tutupSemua();
    };
    const luar = (e: PointerEvent) => !kepala.current?.contains(e.target as Node) && tutupSemua();
    const gulir = () => !terbuka && Math.abs(window.scrollY - awal) > 60 && tutupSemua();
    document.addEventListener("keydown", tombol);
    document.addEventListener("pointerdown", luar);
    window.addEventListener("scroll", gulir, { passive: true });
    return () => {
      document.removeEventListener("keydown", tombol);
      document.removeEventListener("pointerdown", luar);
      window.removeEventListener("scroll", gulir);
    };
  }, [terbuka, kelompok, kepala]);

  const aktif = (href: string) => jalur === href || jalur.startsWith(`${href}/`);
  const kelompokAktif = (k: Kelompok) => k.isi.some((m) => aktif(m.href));
  const gantiKelompok = (label: string) => setKelompok((k) => (k === label ? null : label));

  const bukaPonsel = () => {
    setTerbuka(!terbuka);
    // Kelompok halaman yang sedang dibuka langsung terbentang.
    setKelompok(terbuka ? null : (menu.find((m): m is Kelompok => "isi" in m && kelompokAktif(m))?.label ?? null));
  };

  const gayaMenu = (nyala: boolean) =>
    `relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[0.9375rem] font-medium transition-colors xl:px-3.5 ${
      nyala ? "text-daun-tua" : "text-tinta/80 hover:text-daun"
    }`;
  const penanda = (
    <motion.span
      layoutId="penanda-menu"
      className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-padi xl:inset-x-3.5"
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
    />
  );

  return (
    <header
      ref={kepala}
      onFocus={tampilkan}
      className={`sticky top-0 z-50 border-b border-garis bg-tulang transition-transform duration-300 ease-out motion-reduce:transition-none ${sembunyi ? "-translate-y-full" : ""}`}
    >
      <div className="wadah flex h-16 items-center justify-between gap-4 md:h-18">
        <Link href="/" onClick={tutup} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <Image src="/desa/lambang.png" alt="" width={36} height={44} priority className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block font-judul text-lg font-semibold">{nama}</span>
            <span className="block text-[0.8125rem] text-lumut">Kecamatan {kecamatan}</span>
          </span>
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center lg:flex">
          {menu.map((m) =>
            "isi" in m ? (
              <div
                key={m.label}
                className="relative"
                onBlur={(e) => {
                  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setKelompok((k) => (k === m.label ? null : k));
                }}
              >
                <button
                  type="button"
                  aria-expanded={kelompok === m.label}
                  onClick={() => gantiKelompok(m.label)}
                  className={gayaMenu(kelompokAktif(m) || kelompok === m.label)}
                >
                  {m.label}
                  <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${kelompok === m.label ? "rotate-180" : ""}`} />
                  {kelompokAktif(m) && penanda}
                </button>
                <AnimatePresence>
                  {kelompok === m.label && !terbuka && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto", transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
                      exit={{ height: 0, transition: { duration: 0.16 } }}
                      className="absolute left-1/2 top-[calc(100%+0.625rem)] min-w-48 -translate-x-1/2 overflow-hidden rounded-2xl border border-garis bg-tulang shadow-lg shadow-hutan/10"
                    >
                      <ul className="grid gap-1 p-2">
                        {m.isi.map((t) => (
                          <li key={t.href}>
                            <Link
                              href={t.href}
                              onClick={tutup}
                              aria-current={aktif(t.href) ? "page" : undefined}
                              className={`block whitespace-nowrap rounded-xl px-4 py-2.5 font-medium transition-colors ${aktif(t.href) ? "bg-pucuk text-daun-tua" : "hover:bg-pasir"}`}
                            >
                              {t.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link key={m.href} href={m.href} onClick={tutup} aria-current={aktif(m.href) ? "page" : undefined} className={gayaMenu(aktif(m.href))}>
                {m.label}
                {aktif(m.href) && penanda}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={layananAktif ? "/layanan" : "/#kantor"}
            onClick={tutup}
            className="tombol tombol-utama hidden whitespace-nowrap text-[0.9375rem] sm:inline-flex"
          >
            {layananAktif ? "Layanan warga" : "Kontak desa"}
          </Link>
          <button
            type="button"
            onClick={bukaPonsel}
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
            <div className="wadah max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain py-3">
              {[...menu, layananAktif ? { href: "/layanan", label: "Layanan warga" } : { href: "/#kantor", label: "Kontak desa" }].map((m) =>
                "isi" in m ? (
                  <div key={m.label}>
                    <button
                      type="button"
                      aria-expanded={kelompok === m.label}
                      onClick={() => gantiKelompok(m.label)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-lg font-medium ${kelompokAktif(m) ? "text-daun-tua" : ""}`}
                    >
                      {m.label}
                      <ChevronDown aria-hidden className={`size-5 transition-transform duration-200 ${kelompok === m.label ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {kelompok === m.label && (
                        <motion.ul
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          {m.isi.map((t) => (
                            <li key={t.href}>
                              <Link
                                href={t.href}
                                onClick={tutup}
                                aria-current={aktif(t.href) ? "page" : undefined}
                                className={`block rounded-xl py-2.5 pl-7 pr-3 text-lg ${aktif(t.href) ? "bg-pucuk font-medium text-daun-tua" : "text-tinta/80"}`}
                              >
                                {t.label}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={m.href}
                    href={m.href}
                    onClick={tutup}
                    aria-current={aktif(m.href) ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-lg font-medium ${aktif(m.href) ? "bg-pucuk text-daun-tua" : ""}`}
                  >
                    {m.label}
                  </Link>
                ),
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

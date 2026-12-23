"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, LayoutDashboard, LogOut, Menu as IkonMenu, SlidersHorizontal, X, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { keluar } from "@/lib/admin/aksi";
import { daftarMenu, grupMenu } from "@/lib/admin/menu";

interface Props {
  nama: string;
  pratinjau: boolean;
  baru: Record<string, number>;
  children: ReactNode;
}

const barisMenu =
  "relative flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-[0.9375rem] transition-colors duration-150";

export function Kerangka({ nama, pratinjau, baru, children }: Props) {
  const laci = useRef<HTMLDialogElement>(null);

  return (
    <div className="flex-1 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a href="#isi-admin" className="tombol tombol-padi fixed left-4 top-3 z-60 -translate-y-20 focus:translate-y-0">
        Lewati ke isi
      </a>

      <aside className="sticky top-0 hidden h-dvh bg-hutan text-tulang lg:block">
        <IsiMenu id="lebar" nama={nama} pratinjau={pratinjau} baru={baru} />
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between bg-hutan px-4 py-2.5 text-tulang lg:hidden">
        <Merek />
        <button
          type="button"
          aria-label="Buka menu"
          onClick={() => laci.current?.showModal()}
          className="grid size-11 place-items-center rounded-xl hover:bg-tulang/10"
        >
          <IkonMenu aria-hidden />
        </button>
      </header>
      <dialog
        ref={laci}
        aria-label="Menu admin"
        onClick={(e) => {
          // Menutup saat latar atau salah satu tautan ditekan.
          if (e.target === e.currentTarget || (e.target as Element).closest("a")) e.currentTarget.close();
        }}
        className="m-0 h-dvh max-h-none w-[min(19rem,86vw)] max-w-none bg-hutan p-0 text-tulang backdrop:bg-hutan/60 lg:hidden"
      >
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => laci.current?.close()}
          className="absolute right-3 top-3.5 z-10 grid size-11 place-items-center rounded-xl hover:bg-tulang/10"
        >
          <X aria-hidden />
        </button>
        <IsiMenu id="sempit" nama={nama} pratinjau={pratinjau} baru={baru} />
      </dialog>

      <main id="isi-admin" className="min-w-0 px-4 pb-24 pt-7 sm:px-8 lg:px-10 lg:pt-10">
        {pratinjau && (
          <p className="mb-7 rounded-xl bg-jerami px-4 py-3">
            Mode pratinjau. Data ini contoh dari dokumen desa dan belum bisa disimpan. Isi kunci Supabase di{" "}
            <strong>.env.local</strong>, lalu jalankan ulang server.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}

function Merek() {
  return (
    <span className="flex items-center gap-3">
      <Image src="/desa/lambang.png" alt="" width={72} height={72} className="size-9 object-contain" />
      <span className="font-judul text-lg font-semibold leading-tight">Admin Nanggewer</span>
    </span>
  );
}

function IsiMenu({ id, nama, pratinjau, baru }: Omit<Props, "children"> & { id: string }) {
  const jalur = usePathname();
  const nav = useRef<HTMLElement>(null);

  // Menu aktif di bawah lipatan ikut terlihat saat halaman dibuka langsung.
  useEffect(() => {
    nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" });
  }, [jalur]);

  const tautan = (href: string, label: string, Ikon: LucideIcon, jumlah = 0) => {
    const aktif = jalur === href;
    return (
      <Link
        key={href}
        href={href}
        aria-current={aktif ? "page" : undefined}
        className={`${barisMenu} ${aktif ? "font-semibold text-tinta" : "text-tulang/85 hover:bg-tulang/10 hover:text-tulang"}`}
      >
        {aktif && (
          <motion.span
            layoutId={`aktif-${id}`}
            transition={{ type: "spring", stiffness: 500, damping: 42 }}
            className="absolute inset-0 rounded-xl bg-padi"
          />
        )}
        <Ikon aria-hidden className="relative size-[1.125rem] shrink-0" />
        <span className="relative flex-1">{label}</span>
        {jumlah > 0 && (
          <span className={`relative rounded-full px-2 text-sm font-semibold ${aktif ? "bg-hutan text-tulang" : "bg-padi text-tinta"}`}>
            {jumlah}
            <span className="sr-only"> kiriman baru</span>
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <Merek />
      </div>
      <motion.nav
        ref={nav}
        layoutScroll
        aria-label="Menu admin"
        className="flex-1 overflow-y-auto px-3 pb-6"
      >
        {tautan("/nanggewer", "Ringkasan", LayoutDashboard)}
        {tautan("/nanggewer/status-layanan", "Pengaturan layanan", SlidersHorizontal)}
        {grupMenu.map((grup) => (
          <div key={grup} className="mt-5">
            <h2 className="px-3 pb-1.5 font-sans text-sm font-medium tracking-normal text-tulang/60">{grup}</h2>
            {daftarMenu
              .filter((m) => m.grup === grup)
              .map((m) => tautan(`/nanggewer/${m.kunci}`, m.label, m.Ikon, baru[m.kunci]))}
          </div>
        ))}
      </motion.nav>
      <div className="border-t border-tulang/15 px-3 py-3">
        <p className="truncate px-3 pb-1 text-sm text-tulang/70">{nama}</p>
        <Link href="/" target="_blank" className={`${barisMenu} text-tulang/85 hover:bg-tulang/10 hover:text-tulang`}>
          <ArrowUpRight aria-hidden className="size-[1.125rem]" />
          Lihat situs
        </Link>
        {!pratinjau && (
          <form action={keluar}>
            <button type="submit" className={`${barisMenu} text-tulang/85 hover:bg-tulang/10 hover:text-tulang`}>
              <LogOut aria-hidden className="size-[1.125rem]" />
              Keluar
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { Suspense, type ReactNode } from "react";
import { Kerangka } from "@/components/admin/Kerangka";
import { FormMasuk } from "@/components/admin/Masuk";
import { keluar } from "@/lib/admin/aksi";
import { kirimanBaru } from "@/lib/admin/data";
import { sesiAdmin, type Sesi } from "@/lib/admin/sesi";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Menunggu pemeriksaan sesi lebih dulu, jadi tidak dituntut tampil seketika.
export const instant = false;

type Tertahan = Exclude<Sesi["status"], "admin" | "pratinjau">;

export default function LayoutAdmin({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div aria-busy="true" className="flex-1" />}>
      <Gerbang>{children}</Gerbang>
    </Suspense>
  );
}

async function Gerbang({ children }: { children: ReactNode }) {
  const sesi = await sesiAdmin();
  if (sesi.status === "admin" || sesi.status === "pratinjau") {
    return (
      <Kerangka nama={sesi.nama} pratinjau={sesi.status === "pratinjau"} baru={await kirimanBaru()}>
        {children}
      </Kerangka>
    );
  }
  return <HalamanMasuk status={sesi.status} />;
}

const pesan: Record<Tertahan, { judul: string; isi: string }> = {
  keluar: { judul: "Admin Desa Nanggewer", isi: "Masuk dengan akun petugas desa." },
  "tanpa-kunci": {
    judul: "Supabase belum terhubung",
    isi: "Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY di pengaturan server, lalu jalankan ulang.",
  },
  "tanpa-tabel": {
    judul: "Tabel database belum ada",
    isi: "Di SQL Editor Supabase, jalankan db/01_schema.sql, db/02_seed.sql, lalu db/03_admin.sql. Setelah itu muat ulang halaman ini.",
  },
  "bukan-admin": {
    judul: "Akun ini belum menjadi admin",
    isi: "Tulis email akun ini di db/03_admin.sql, jalankan di SQL Editor Supabase, lalu muat ulang halaman ini.",
  },
};

function HalamanMasuk({ status }: { status: Tertahan }) {
  return (
    <main className="grid flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="relative hidden overflow-hidden bg-hutan text-tulang lg:block">
        <p className="p-12 font-judul text-6xl font-semibold leading-[1.05]">
          Cai Nu
          <br />
          Jadi Mukti
        </p>
        {/* Sengkedan sawah, senada dengan gambar di beranda */}
        <svg aria-hidden viewBox="0 0 600 420" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[56%] w-full">
          <path d="M0 96C130 40 250 70 350 110S520 130 600 70V420H0Z" className="fill-daun-tua" />
          <path d="M0 176C120 130 230 150 340 190S520 210 600 160V420H0Z" className="fill-daun" />
          <path d="M0 256C140 214 240 236 350 268S520 284 600 244V420H0Z" className="fill-pucuk" />
          <path d="M0 334C130 300 250 318 360 342S520 354 600 326V420H0Z" className="fill-padi" />
        </svg>
      </div>
      <div className="grid place-items-center px-5 py-16">
        <div className="w-full max-w-sm">
          <Image src="/desa/lambang.png" alt="" width={128} height={128} className="size-16 object-contain" />
          <h1 className="mt-6 text-3xl text-hutan">{pesan[status].judul}</h1>
          <p className="mb-8 mt-2 text-lumut">{pesan[status].isi}</p>
          {status === "keluar" && <FormMasuk />}
          {(status === "tanpa-tabel" || status === "bukan-admin") && (
            <form action={keluar}>
              <button type="submit" className="tombol tombol-garis">Keluar dari akun ini</button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}

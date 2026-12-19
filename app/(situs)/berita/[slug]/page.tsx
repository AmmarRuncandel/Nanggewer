import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ambil } from "@/lib/data/publik";
import { tanggal } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

async function cari(slug: string) {
  return (await ambil("berita")).find((b) => b.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const berita = await cari((await params).slug);
  if (!berita) return { title: "Berita tidak ditemukan" };
  return {
    title: berita.judul,
    description: berita.ringkasan,
    openGraph: {
      title: berita.judul,
      description: berita.ringkasan,
      images: berita.foto_url ? [berita.foto_url] : undefined,
    },
  };
}

export default function HalamanIsiBerita({ params }: Props) {
  return (
    <div className="wadah pb-24 pt-10">
      <Link href="/berita" className="inline-flex min-h-11 items-center gap-2 font-semibold text-daun-tua hover:text-daun">
        <ArrowLeft aria-hidden className="size-5" />
        Semua berita
      </Link>
      <Suspense fallback={<div className="mt-6 h-96 max-w-3xl animate-pulse rounded-panel bg-pasir" />}>
        <Isi params={params} />
      </Suspense>
    </div>
  );
}

async function Isi({ params }: Props) {
  const b = await cari((await params).slug);
  if (!b) notFound();

  return (
    <article className="mt-5 max-w-3xl">
      <h1 className="text-[clamp(2rem,1.4rem+2.6vw,3.25rem)] font-bold text-hutan">{b.judul}</h1>
      <p className="mt-4 text-lumut">
        {b.kategori}, <time dateTime={b.tanggal}>{tanggal(b.tanggal)}</time>
        {b.penulis && <>, ditulis {b.penulis}</>}
      </p>
      {b.foto_url && (
        <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-panel bg-pucuk">
          <Image src={b.foto_url} alt="" fill priority sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" />
        </div>
      )}
      <div className="mt-8 max-w-[42rem] space-y-5 text-lg leading-relaxed">
        {b.isi.split(/\n{2,}/).map((p, i) => (
          <p key={i} className="whitespace-pre-line">{p}</p>
        ))}
      </div>
    </article>
  );
}

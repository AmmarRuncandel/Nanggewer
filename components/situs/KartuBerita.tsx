import Image from "next/image";
import Link from "next/link";
import type { Berita } from "@/lib/data/tipe";
import { tanggal } from "@/lib/format";

export function KartuBerita({ berita: b }: { berita: Berita }) {
  return (
    <article className="group relative">
      {b.foto_url && (
        <div className="relative mb-4 aspect-[3/2] overflow-hidden rounded-panel bg-pucuk">
          <Image src={b.foto_url} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
        </div>
      )}
      <p className="text-[0.9375rem] text-lumut">
        {b.kategori}, <time dateTime={b.tanggal}>{tanggal(b.tanggal)}</time>
      </p>
      <h3 className="mt-1.5 text-xl leading-snug">
        <Link href={`/berita/${b.slug}`} className="after:absolute after:inset-0 group-hover:text-daun">
          {b.judul}
        </Link>
      </h3>
      <p className="mt-2 text-lumut">{b.ringkasan}</p>
    </article>
  );
}

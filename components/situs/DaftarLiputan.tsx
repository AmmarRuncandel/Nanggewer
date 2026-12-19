import { ArrowUpRight } from "lucide-react";
import type { Liputan } from "@/lib/data/tipe";
import { tanggal } from "@/lib/format";

/** Tautan ke artikel media dan penelitian di luar situs. */
export function DaftarLiputan({ liputan }: { liputan: Liputan[] }) {
  return (
    <ul className="border-b border-garis">
      {liputan.map((l) => (
        <li key={l.id} className="border-t border-garis">
          <a href={l.tautan} target="_blank" rel="noopener noreferrer" className="group grid gap-x-10 gap-y-1 py-6 md:grid-cols-[12rem_1fr_auto]">
            <span className="text-lumut">
              <span className="block font-semibold text-daun-tua">{l.media}</span>
              {tanggal(l.tanggal)}
            </span>
            <span className="max-w-2xl">
              <span className="block font-judul text-xl font-semibold leading-snug group-hover:text-daun">{l.judul}</span>
              <span className="mt-1.5 block text-lumut">{l.ringkasan}</span>
              <span className="sr-only"> Terbuka di tab baru</span>
            </span>
            <ArrowUpRight aria-hidden className="hidden size-6 text-daun transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
          </a>
        </li>
      ))}
    </ul>
  );
}

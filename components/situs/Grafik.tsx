"use client";

import { motion } from "framer-motion";
import { angka, persen } from "@/lib/format";

// Pemicunya dipasang di wadah, bukan di batang: batang selebar nol tidak
// pernah dianggap terlihat oleh browser.
const pemicu = {
  initial: "awal",
  whileInView: "tampil",
  viewport: { once: true, amount: 0.15 },
};
const tumbuh = { variants: { awal: { scaleX: 0 }, tampil: { scaleX: 1 } } };

export function Legenda() {
  return (
    <ul className="flex gap-5 text-[0.9375rem]">
      <li className="flex items-center gap-2"><span className="size-3.5 rounded bg-daun" />Laki-laki</li>
      <li className="flex items-center gap-2"><span className="size-3.5 rounded bg-padi-tua" />Perempuan</li>
    </ul>
  );
}

interface BarisGender {
  id: number;
  label: string;
  laki: number;
  perempuan: number;
  keterangan?: string;
}

/** Batang bertumpuk laki-laki dan perempuan; panjangnya mengikuti jumlah jiwa. */
export function BatangGender({ data }: { data: BarisGender[] }) {
  const maks = Math.max(...data.map((d) => d.laki + d.perempuan), 1);
  return (
    <motion.ul {...pemicu} className="space-y-5">
      {data.map((d, i) => (
        <li key={d.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="font-semibold">{d.label}</span>
            <span className="text-[0.9375rem] tabular-nums text-lumut">
              <strong className="font-semibold text-tinta">{angka(d.laki + d.perempuan)}</strong> jiwa
              {d.keterangan && <>, {d.keterangan}</>}
            </span>
          </div>
          <motion.div
            {...tumbuh}
            transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 flex h-7 origin-left gap-0.5 text-sm font-semibold tabular-nums"
            style={{ width: `${persen(d.laki + d.perempuan, maks)}%` }}
          >
            <div className="flex basis-0 items-center bg-daun px-2.5 text-gading" style={{ flexGrow: d.laki }}>
              {angka(d.laki)}
            </div>
            <div className="flex basis-0 items-center justify-end rounded-r-md bg-padi-tua px-2.5" style={{ flexGrow: d.perempuan }}>
              {angka(d.perempuan)}
            </div>
          </motion.div>
        </li>
      ))}
    </motion.ul>
  );
}

/** Piramida penduduk, kelompok umur tertua di atas. */
export function PiramidaUmur({ data }: { data: BarisGender[] }) {
  const maks = Math.max(...data.flatMap((d) => [d.laki, d.perempuan]), 1);
  return (
    <motion.table {...pemicu} className="w-full table-fixed border-separate border-spacing-y-0.5 text-[0.9375rem] tabular-nums">
      <caption className="sr-only">Jumlah penduduk menurut kelompok umur dan jenis kelamin</caption>
      <thead>
        <tr className="font-semibold">
          <th scope="col" className="pb-2 text-right">Laki-laki</th>
          <th scope="col" className="w-18 pb-2 text-center">Umur</th>
          <th scope="col" className="pb-2 text-left">Perempuan</th>
        </tr>
      </thead>
      <tbody>
        {data.toReversed().map((d) => (
          <tr key={d.id} className="group">
            <td className="rounded-l-lg group-hover:bg-pucuk">
              <div className="flex items-center justify-end gap-2.5">
                <span>{angka(d.laki)}</span>
                <span className="block w-[70%] sm:w-[82%]">
                  <motion.span
                    {...tumbuh}
                    transition={{ duration: 0.6 }}
                    className="ml-auto block h-5 origin-right rounded-l-md bg-daun"
                    style={{ width: `${persen(d.laki, maks)}%` }}
                  />
                </span>
              </div>
            </td>
            <th scope="row" className="text-center font-medium group-hover:bg-pucuk">{d.label}</th>
            <td className="rounded-r-lg group-hover:bg-pucuk">
              <div className="flex items-center gap-2.5">
                <span className="block w-[70%] sm:w-[82%]">
                  <motion.span
                    {...tumbuh}
                    transition={{ duration: 0.6 }}
                    className="block h-5 origin-left rounded-r-md bg-padi-tua"
                    style={{ width: `${persen(d.perempuan, maks)}%` }}
                  />
                </span>
                <span>{angka(d.perempuan)}</span>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </motion.table>
  );
}

/** Batang datar satu warna untuk membandingkan jumlah. */
export function BatangDatar({ data }: { data: { id: number; label: string; jumlah: number }[] }) {
  const maks = Math.max(...data.map((d) => d.jumlah), 1);
  return (
    <motion.ul {...pemicu} className="space-y-2.5 text-[0.9375rem]">
      {data.map((d) => (
        <li key={d.id} className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3">
          <span>{d.label}</span>
          <span>
            <motion.span
              {...tumbuh}
              transition={{ duration: 0.6 }}
              className="block h-5 min-w-0.5 origin-left rounded-r-md bg-daun"
              style={{ width: `${persen(d.jumlah, maks)}%` }}
            />
          </span>
          <span className="text-right font-semibold tabular-nums">{angka(d.jumlah)}</span>
        </li>
      ))}
    </motion.ul>
  );
}

/** Progres dengan nilai tertulis di sampingnya. */
export function Progres({ nilai, label }: { nilai: number; label: string }) {
  const n = Math.min(100, Math.max(0, nilai));
  return (
    <motion.div {...pemicu} className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-valuenow={Math.round(n)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="h-3 flex-1 overflow-hidden rounded-full bg-pucuk"
      >
        <motion.div
          {...tumbuh}
          transition={{ duration: 0.7 }}
          className="h-full origin-left rounded-full bg-daun"
          style={{ width: `${n}%` }}
        />
      </div>
      <span className="w-12 text-right font-semibold tabular-nums">{Math.round(nilai)}%</span>
    </motion.div>
  );
}

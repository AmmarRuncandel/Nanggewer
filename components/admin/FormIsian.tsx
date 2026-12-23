"use client";

import { LoaderCircle } from "lucide-react";
import { useRef, useState, useTransition, type ReactNode } from "react";
import { Kolom } from "@/components/ui/Kolom";
import { simpan, type HasilAksi } from "@/lib/admin/aksi";
import type { Isian, Menu } from "@/lib/admin/menu";
import { angka } from "@/lib/format";
import { Unggah } from "./Unggah";

export type Baris = Record<string, unknown> & { id: number };

export interface Opsi {
  lembaga: { id: number; nama: string }[];
  kampung: string[];
}

type Nilai = Record<string, string | boolean>;

const hariIni = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date());

function keIsian(isian: Isian, mentah: unknown): string | boolean {
  if (isian.tipe === "ya") return mentah === true;
  if (mentah == null) return "";
  if (Array.isArray(mentah)) return mentah.join("\n");
  if (isian.tipe === "desimal") return String(mentah).replace(".", ",");
  return String(mentah);
}

function nilaiAwal(menu: Menu, baris: Baris | null): Nilai {
  return Object.fromEntries(
    menu.isian
      .filter((i) => !i.baca)
      .map((i) => [i.nama, keIsian(i, baris ? baris[i.nama] : i.awal === "hari-ini" ? hariIni() : i.awal)]),
  );
}

interface Props {
  menu: Menu;
  baris: Baris | null;
  opsi: Opsi;
  onTersimpan: () => void;
  onBerubah?: (berubah: boolean) => void;
  /** Tombol tambahan di samping tombol simpan. */
  kaki?: ReactNode;
  /** Isi tambahan di atas form, misalnya data kiriman warga. */
  kepala?: ReactNode;
  terkunci?: boolean;
  className?: string;
}

export function FormIsian({ menu, baris, opsi, onTersimpan, onBerubah, kaki, kepala, terkunci, className }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [nilai, setNilai] = useState<Nilai>(() => nilaiAwal(menu, baris));
  const [kolom, setKolom] = useState<Record<string, string>>({});
  const [galat, setGalat] = useState("");
  const [mengunggah, setMengunggah] = useState(false);
  const [menyimpan, mulai] = useTransition();

  const ubah = (nama: string, isi: string | boolean) => {
    setNilai((n) => ({ ...n, [nama]: isi }));
    if (kolom[nama]) setKolom((k) => ({ ...k, [nama]: "" }));
    onBerubah?.(true);
  };

  const kirim = () =>
    mulai(async () => {
      const hasil = await simpan(menu.kunci, baris?.id ?? null, nilai).catch(
        (): HasilAksi => ({ galat: "Sambungan terputus. Isian masih ada, coba simpan lagi." }),
      );
      if (hasil.ok) {
        setGalat("");
        return onTersimpan();
      }
      setKolom(hasil.kolom ?? {});
      setGalat(hasil.galat ?? "Periksa isian yang ditandai.");
      const pertama = menu.isian.find((i) => hasil.kolom?.[i.nama]);
      if (pertama) form.current?.querySelector<HTMLElement>(`#isian-${pertama.nama}`)?.focus();
    });

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        kirim();
      }}
      className={className}
    >
      <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
        {kepala}
        <div className="grid gap-5 sm:grid-cols-2">
          {menu.isian.filter((i) => !i.baca).map((i) => (
            <Bidang key={i.nama} isian={i}>
              <Kontrol
                isian={i} nilai={nilai[i.nama]} galat={kolom[i.nama]} opsi={opsi} folder={menu.tabel}
                ubah={(v) => ubah(i.nama, v)} onSibuk={setMengunggah}
              />
            </Bidang>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 border-t border-garis bg-gading px-5 py-4 sm:px-7">
        <p role="alert" className="mb-3 font-medium text-bahaya empty:hidden">{menyimpan ? "" : galat}</p>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={menyimpan || mengunggah || terkunci} className="tombol tombol-utama min-w-32">
            {menyimpan && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
            {terkunci ? "Dikunci" : menyimpan ? "Menyimpan" : "Simpan"}
          </button>
          {kaki}
        </div>
      </div>
    </form>
  );
}

function Bidang({ isian, children }: { isian: Isian; children: ReactNode }) {
  return (
    <>
      {isian.bagian && (
        <h2 className="text-xl not-first:mt-4 not-first:border-t not-first:border-garis not-first:pt-7 sm:col-span-2">{isian.bagian}</h2>
      )}
      <div className={isian.separuh ? "" : "sm:col-span-2"}>{children}</div>
    </>
  );
}

interface PropsKontrol {
  isian: Isian;
  nilai: string | boolean;
  galat?: string;
  opsi: Opsi;
  folder: string;
  ubah: (v: string | boolean) => void;
  onSibuk: (s: boolean) => void;
}

function Kontrol({ isian: i, nilai, galat, opsi, folder, ubah, onSibuk }: PropsKontrol) {
  const id = `isian-${i.nama}`;

  if (i.tipe === "ya") {
    return (
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
        <input
          id={id} type="checkbox" role="switch" checked={nilai === true} onChange={(e) => ubah(e.target.checked)}
          className="relative h-7 w-12 shrink-0 cursor-pointer appearance-none rounded-full bg-[#7d8577] transition-colors before:absolute before:left-1 before:top-1 before:size-5 before:rounded-full before:bg-gading before:transition-transform checked:bg-daun checked:before:translate-x-5"
        />
        {i.label}
      </label>
    );
  }

  const teks = String(nilai ?? "");
  const umum = {
    id,
    className: "isian",
    "aria-invalid": galat ? true : undefined,
    "aria-required": i.wajib || undefined,
    "aria-describedby": galat || i.bantuan ? `${id}-info` : undefined,
  };
  const bungkus = (isi: ReactNode) => (
    <Kolom id={id} label={i.label} galat={galat || undefined} bantuan={i.bantuan} opsional={!i.wajib}>{isi}</Kolom>
  );

  switch (i.tipe) {
    case "paragraf":
    case "daftar":
      return bungkus(
        <textarea {...umum} rows={i.nama === "isi" || i.nama === "sejarah" ? 10 : 4} value={teks} onChange={(e) => ubah(e.target.value)} />,
      );
    case "pilihan":
    case "kampung":
    case "lembaga": {
      const pilihan =
        i.tipe === "lembaga"
          ? opsi.lembaga.map((l) => ({ nilai: String(l.id), label: l.nama }))
          : (i.tipe === "kampung" ? opsi.kampung : [...(i.pilihan ?? [])]).map((p) => ({ nilai: p, label: p }));
      // Nilai lama yang tidak ada di daftar tetap dipertahankan.
      if (teks && !pilihan.some((p) => p.nilai === teks)) pilihan.push({ nilai: teks, label: teks });
      return bungkus(
        <select {...umum} value={teks} onChange={(e) => ubah(e.target.value)}>
          <option value="">{i.wajib ? "Pilih" : "Tidak ada"}</option>
          {pilihan.map((p) => <option key={p.nilai} value={p.nilai}>{p.label}</option>)}
        </select>,
      );
    }
    case "gambar":
    case "berkas":
      return bungkus(<Unggah id={id} jenis={i.tipe} folder={folder} nilai={teks} ubah={ubah} onSibuk={onSibuk} />);
    case "rupiah":
      return bungkus(
        <div className="relative">
          <span aria-hidden className="absolute inset-y-0 left-3.5 grid place-items-center text-lumut">Rp</span>
          <input
            {...umum} className="isian pl-11 tabular-nums" inputMode="numeric" value={teks && angka(Number(teks))}
            onChange={(e) => ubah(e.target.value.replace(/\D/g, "").slice(0, 15))}
          />
        </div>,
      );
    case "angka":
      return bungkus(
        <input {...umum} inputMode="numeric" value={teks} onChange={(e) => ubah(e.target.value.replace(/\D/g, "").slice(0, 9))} />,
      );
    case "tanggal":
      return bungkus(<input {...umum} type="date" value={teks} onChange={(e) => ubah(e.target.value)} />);
    default:
      return bungkus(
        <input
          {...umum} value={teks} onChange={(e) => ubah(e.target.value)}
          inputMode={i.tipe === "desimal" ? "decimal" : i.tipe === "wa" ? "tel" : undefined}
        />,
      );
  }
}

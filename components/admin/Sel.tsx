import type { ReactNode } from "react";
import type { Menu } from "@/lib/admin/menu";
import { angka, rupiah, tanggal } from "@/lib/format";
import type { Baris, Opsi } from "./FormIsian";

const labelYa: Record<string, [string, string]> = {
  terbit: ["Terbit", "Draf"],
  lunas: ["Lunas", "Belum lunas"],
  aktif: ["Aktif", "Nonaktif"],
};

const warnaStatus: Record<string, string> = {
  Baru: "bg-padi text-tinta",
  Diproses: "bg-jerami text-tinta",
  Ditindaklanjuti: "bg-jerami text-tinta",
  "Siap diambil": "bg-pucuk text-hutan",
  Selesai: "bg-pucuk text-hutan",
  Ditolak: "bg-pasir text-bahaya",
};

const modeFaq: Record<string, { label: string; kelas: string }> = {
  layanan: { label: "Mode layanan", kelas: "bg-pucuk text-hutan" },
  "non-layanan": { label: "Non-layanan", kelas: "bg-pasir text-tinta" },
  keduanya: { label: "Hybrid (keduanya)", kelas: "bg-jerami text-tinta" },
};

export const labelKolom = (menu: Menu, nama: string) =>
  menu.isian.find((i) => i.nama === nama)?.label ?? { dibuat_pada: "Masuk", kode: "Kode", nama: "Pemohon" }[nama] ?? nama;

export function Lencana({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold ${className}`}>{children}</span>
  );
}

export const LencanaStatus = ({ status }: { status: string }) => (
  <Lencana className={warnaStatus[status] ?? "bg-pasir"}>{status}</Lencana>
);

/** Menampilkan satu nilai sesuai jenis isiannya. */
export function Sel({ menu, baris, nama, opsi }: { menu: Menu; baris: Baris; nama: string; opsi: Opsi }): ReactNode {
  const v = baris[nama];
  if (nama === "status") return <LencanaStatus status={String(v)} />;
  if (nama === "tampil_di") {
    const info = modeFaq[String(v ?? "keduanya")] ?? modeFaq.keduanya;
    return <Lencana className={info.kelas}>{info.label}</Lencana>;
  }
  if (typeof v === "boolean") {
    const [ya, tidak] = labelYa[nama] ?? ["Ya", "Tidak"];
    return <Lencana className={v ? "bg-pucuk text-hutan" : "bg-pasir text-lumut"}>{v ? ya : tidak}</Lencana>;
  }
  if (v == null || v === "") return <span className="text-lumut">-</span>;
  if (nama === "dibuat_pada") return tanggal(String(v));
  if (nama === "lembaga_id") return opsi.lembaga.find((l) => l.id === v)?.nama ?? "-";
  if (nama === "progres") return `${v}%`;

  switch (menu.isian.find((i) => i.nama === nama)?.tipe) {
    case "rupiah": return rupiah(Number(v));
    case "tanggal": return tanggal(String(v));
    case "desimal": return angka(Number(v));
    case "angka": return nama === "tahun" || nama === "mulai" ? String(v) : angka(Number(v));
    default: return String(v);
  }
}

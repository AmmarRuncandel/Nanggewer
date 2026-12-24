// Membuat db/02_seed.sql dari lib/data/bawaan.ts. Jalankan: npm run db:seed
import { writeFileSync } from "node:fs";
import { dataBawaan } from "../lib/data/bawaan.ts";

const teks = (s) => `'${String(s).replaceAll("'", "''")}'`;
const nilai = (v) => {
  if (v === null || v === undefined) return "null";
  if (Array.isArray(v)) return v.length ? `array[${v.map(teks).join(", ")}]` : "'{}'";
  if (typeof v === "string") return teks(v);
  return String(v);
};

const blok = Object.entries(dataBawaan).map(([tabel, baris]) => {
  if (baris.length === 0) {
    return `-- ${tabel}: belum ada di dokumen desa, isi lewat /nanggewer`;
  }
  const kolom = Object.keys(baris[0]);
  const isi = baris.map((b) => `  (${kolom.map((k) => nilai(b[k])).join(", ")})`).join(",\n");
  const urut =
    tabel === "profil_desa" || !kolom.includes("id")
      ? ""
      : `\nselect setval(pg_get_serial_sequence('public.${tabel}', 'id'), (select max(id) from public.${tabel}));`;
  return `insert into public.${tabel} (${kolom.join(", ")}) values\n${isi}\non conflict do nothing;${urut}`;
});

writeFileSync(
  new URL("../db/02_seed.sql", import.meta.url),
  `-- =====================================================================
-- Data awal Desa Nanggewer, disalin dari dokumen resmi tahun 2026.
-- Dibuat otomatis oleh scripts/buat-seed.mjs. Jangan diubah langsung.
-- Baris yang sudah ada tidak ditimpa, jadi editan admin tetap aman.
-- =====================================================================

${blok.join("\n\n")}
`,
);
console.log("db/02_seed.sql selesai dibuat");

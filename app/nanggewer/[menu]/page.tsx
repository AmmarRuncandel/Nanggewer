import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FormApbdes } from "@/components/admin/FormApbdes";
import { PanelData } from "@/components/admin/PanelData";
import { apbdesAdmin, barisAdmin } from "@/lib/admin/data";
import { cariMenu, MENU_LAYANAN } from "@/lib/admin/menu";
import { boleh, sesiAdmin } from "@/lib/admin/sesi";
import { ambilProfil } from "@/lib/data/publik";

// Menunggu pemeriksaan sesi lebih dulu, jadi tidak dituntut tampil seketika.
export const instant = false;

type Props = { params: Promise<{ menu: string }> };

export default function HalamanMenu({ params }: Props) {
  return (
    <Suspense fallback={<Memuat />}>
      <Isi params={params} />
    </Suspense>
  );
}

async function Isi({ params }: Props) {
  const menu = cariMenu((await params).menu);
  if (!boleh(await sesiAdmin())) return null;
  if (!menu) notFound();

  if (menu.tabel === "apbdes") {
    const data = await apbdesAdmin();
    return (
      <FormApbdes
        key={menu.kunci}
        mode={menu.kunci === "apbdes-realisasi" ? "realisasi" : "anggaran"}
        judul={menu.label}
        keterangan={menu.keterangan}
        baris={data.baris}
        tahun={data.tahun}
        galat={data.galat}
      />
    );
  }

  const urut = [{ kolom: "urutan", naik: true }];
  const opsi = (tipe: string, tabel: string) =>
    menu.isian.some((i) => i.tipe === tipe) ? barisAdmin({ tabel, urut }) : { baris: [] };
  const [data, lembaga, dusun, profil] = await Promise.all([
    barisAdmin(menu),
    opsi("lembaga", "lembaga"),
    opsi("kampung", "dusun"),
    ambilProfil(),
  ]);

  return (
    <PanelData
      key={menu.kunci}
      kunci={menu.kunci}
      baris={data.baris}
      galat={data.galat}
      terkunci={MENU_LAYANAN.has(menu.kunci) && !profil.layanan_warga_aktif}
      opsi={{
        lembaga: lembaga.baris.map((l) => ({ id: l.id, nama: String(l.singkatan) })),
        kampung: dusun.baris.map((d) => String(d.nama)),
      }}
    />
  );
}

function Memuat() {
  return (
    <div aria-busy="true" className="animate-pulse">
      <div className="h-10 w-64 rounded-xl bg-pasir" />
      <div className="mt-7 h-11 w-80 max-w-full rounded-xl bg-pasir" />
      <div className="mt-4 h-96 rounded-panel bg-pasir" />
    </div>
  );
}

import { Suspense } from "react";
import { SakelarLayanan } from "@/components/admin/SakelarLayanan";
import { boleh, sesiAdmin } from "@/lib/admin/sesi";
import { ambilProfil } from "@/lib/data/publik";

export const instant = false;

export default function HalamanStatusLayanan() {
  return (
    <>
      <h1 className="text-3xl text-hutan sm:text-4xl">Pengaturan layanan</h1>
      <Suspense fallback={<div aria-busy="true" className="mt-7 h-44 animate-pulse rounded-panel bg-pasir" />}>
        <Isi />
      </Suspense>
    </>
  );
}

async function Isi() {
  if (!boleh(await sesiAdmin())) return null;
  const profil = await ambilProfil();

  return <SakelarLayanan aktifAwal={Boolean(profil.layanan_warga_aktif)} />;
}

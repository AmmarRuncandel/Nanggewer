import { Kerangka, KerangkaTeks, SedangMemuat } from "@/components/ui/Kerangka";

export default function MemuatBerita() {
  return (
    <SedangMemuat label="Memuat berita">
      <article className="wadah max-w-3xl pb-24 pt-12">
        <Kerangka className="h-4 w-32" />
        <Kerangka className="mt-5 h-10 w-full md:h-12" />
        <Kerangka className="mt-3 h-10 w-2/3 md:h-12" />
        <Kerangka className="mt-8 aspect-video w-full" />
        <KerangkaTeks baris={5} className="mt-8" />
        <KerangkaTeks baris={4} className="mt-6" />
      </article>
    </SedangMemuat>
  );
}

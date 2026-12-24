import { Kerangka, KerangkaTeks, SedangMemuat } from "@/components/ui/Kerangka";

export default function MemuatHalaman() {
  return (
    <SedangMemuat>
      <div className="wadah pb-10 pt-12 md:pb-14 md:pt-18">
        <Kerangka className="h-12 w-3/4 max-w-xl md:h-14" />
        <KerangkaTeks baris={2} className="mt-5 max-w-2xl" />
      </div>
      <div className="wadah grid gap-6 pb-24 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="grid gap-4 rounded-panel border border-garis bg-gading p-4">
            <Kerangka className="aspect-4/3 w-full" />
            <Kerangka className="h-6 w-4/5" />
            <KerangkaTeks baris={2} />
          </div>
        ))}
      </div>
    </SedangMemuat>
  );
}

import { Kerangka, SedangMemuat } from "@/components/ui/Kerangka";

export default function MemuatAdmin() {
  return (
    <SedangMemuat label="Memuat data">
      <div className="grid gap-4 p-6">
        <Kerangka className="h-9 w-56" />
        <Kerangka className="h-11 w-full max-w-md" />
        {Array.from({ length: 6 }, (_, i) => (
          <Kerangka key={i} className="h-14 w-full" />
        ))}
      </div>
    </SedangMemuat>
  );
}

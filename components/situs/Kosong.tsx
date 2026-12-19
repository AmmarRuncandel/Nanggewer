import type { ReactNode } from "react";

export function Kosong({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div className="rounded-panel border border-dashed border-[#b9b8a3] px-6 py-10">
      <h3 className="text-xl">{judul}</h3>
      <p className="mt-2 max-w-prose text-lumut">{children}</p>
    </div>
  );
}

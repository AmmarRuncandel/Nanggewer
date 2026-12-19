import type { ReactNode } from "react";

export function JudulHalaman({ judul, children }: { judul: string; children?: ReactNode }) {
  return (
    <div className="wadah pb-10 pt-12 md:pb-14 md:pt-18">
      <h1 className="max-w-4xl text-[clamp(2.25rem,1.5rem+3vw,3.75rem)] font-bold text-hutan">{judul}</h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-lumut">{children}</p>}
    </div>
  );
}

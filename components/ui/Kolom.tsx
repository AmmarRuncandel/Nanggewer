import type { ReactNode } from "react";

interface Props {
  id: string;
  label: string;
  galat?: string;
  bantuan?: string;
  opsional?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label, isian, petunjuk, dan pesan galat dalam satu susunan. */
export function Kolom({ id, label, galat, bantuan, opsional, className, children }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {opsional && <span className="font-normal text-lumut"> (boleh kosong)</span>}
      </label>
      {children}
      {(galat ?? bantuan) && (
        <p id={`${id}-info`} className={`mt-1.5 text-sm ${galat ? "font-medium text-bahaya" : "text-lumut"}`}>
          {galat ?? bantuan}
        </p>
      )}
    </div>
  );
}

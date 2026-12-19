"use client";

import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useActionState, useState } from "react";
import { masuk } from "@/lib/admin/aksi";

export function FormMasuk() {
  const [hasil, aksi, menunggu] = useActionState(masuk, {});
  const [email, setEmail] = useState("");
  const [lihat, setLihat] = useState(false);

  return (
    <form action={aksi} className="space-y-5">
      <div>
        <label htmlFor="email" className="mb-1.5 block font-medium">Email</label>
        <input
          id="email" name="email" type="email" autoComplete="username" required
          value={email} onChange={(e) => setEmail(e.target.value)} className="isian"
        />
      </div>
      <div>
        <label htmlFor="sandi" className="mb-1.5 block font-medium">Kata sandi</label>
        <div className="relative">
          <input id="sandi" name="sandi" type={lihat ? "text" : "password"} autoComplete="current-password" required className="isian pr-12" />
          <button
            type="button"
            aria-label={lihat ? "Sembunyikan kata sandi" : "Lihat kata sandi"}
            onClick={() => setLihat(!lihat)}
            className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-xl text-lumut hover:text-tinta"
          >
            {lihat ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
      <p role="alert" className="font-medium text-bahaya empty:hidden">{menunggu ? "" : hasil.galat}</p>
      <button type="submit" disabled={menunggu} className="tombol tombol-utama w-full">
        {menunggu && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {menunggu ? "Memeriksa" : "Masuk"}
      </button>
    </form>
  );
}

"use client";

import { useSyncExternalStore } from "react";

const langgan = (ubah: () => void) => {
  window.addEventListener("online", ubah);
  window.addEventListener("offline", ubah);
  return () => {
    window.removeEventListener("online", ubah);
    window.removeEventListener("offline", ubah);
  };
};

/** Pita kecil di bawah layar saat perangkat kehilangan sinyal. Hilang sendiri begitu tersambung lagi. */
export function StatusSinyal() {
  const daring = useSyncExternalStore(langgan, () => navigator.onLine, () => true);
  if (daring) return null;
  return (
    <div
      role="status"
      className="fixed inset-x-3 bottom-3 z-60 mx-auto max-w-md rounded-xl bg-hutan px-4 py-3 text-center text-sm font-semibold text-gading shadow-lg"
    >
      Sinyal terputus. Halaman yang sudah terbuka tetap bisa dibaca.
    </div>
  );
}

import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { modePratinjau, supabaseSiap } from "@/lib/supabase/konfigurasi";
import { klienSesi } from "@/lib/supabase/server";

export type Sesi =
  | { status: "admin" | "pratinjau"; nama: string }
  | { status: "keluar" | "tanpa-kunci" | "tanpa-tabel" | "bukan-admin" };

/** Dibaca ulang di setiap permintaan; hasilnya dipakai bersama dalam satu render. */
export const sesiAdmin = cache(async (): Promise<Sesi> => {
  await connection();
  if (modePratinjau) return { status: "pratinjau", nama: "Pratinjau" };
  if (!supabaseSiap) return { status: "tanpa-kunci" };

  const supabase = await klienSesi();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { status: "keluar" };

  const { data: admin, error } = await supabase
    .from("admin")
    .select("nama")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (error) {
    console.error("[admin] gagal memeriksa hak admin:", error.message);
    return { status: error.code === "PGRST205" ? "tanpa-tabel" : "bukan-admin" };
  }
  return admin ? { status: "admin", nama: admin.nama } : { status: "bukan-admin" };
});

export const boleh = (s: Sesi) => s.status === "admin" || s.status === "pratinjau";

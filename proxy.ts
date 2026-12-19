import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseKey, supabaseSiap, supabaseUrl } from "./lib/supabase/konfigurasi";

// Hanya memperbarui token sesi admin. Pemeriksaan hak akses ada di
// lib/admin/sesi.ts dan di Row Level Security.
export async function proxy(request: NextRequest) {
  let respons = NextResponse.next({ request });
  if (!supabaseSiap) return respons;

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(daftar, header) {
        for (const { name, value } of daftar) request.cookies.set(name, value);
        respons = NextResponse.next({ request });
        for (const { name, value, options } of daftar) respons.cookies.set(name, value, options);
        for (const [kunci, nilai] of Object.entries(header)) respons.headers.set(kunci, nilai);
      },
    },
  });
  await supabase.auth.getClaims();

  return respons;
}

export const config = { matcher: ["/nanggewer", "/nanggewer/:path*"] };

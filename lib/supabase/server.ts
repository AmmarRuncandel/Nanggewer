import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { supabaseKey, supabaseUrl } from "./konfigurasi";

/** Tanpa sesi. Aman dipakai di dalam "use cache" karena tidak membaca cookie. */
export function klienPublik() {
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

/** Membawa sesi admin yang sedang masuk. */
export async function klienSesi() {
  const toples = await cookies();
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => toples.getAll(),
      setAll(daftar) {
        try {
          for (const { name, value, options } of daftar) toples.set(name, value, options);
        } catch {
          // Server Component tidak boleh menulis cookie; proxy.ts yang memperbaruinya.
        }
      },
    },
  });
}

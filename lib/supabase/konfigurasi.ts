// Dua nilai ini aman terlihat di browser. Perlindungan data ada di
// Row Level Security (db/01_schema.sql), bukan pada kerahasiaan kunci.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";

export const supabaseSiap = supabaseUrl !== "" && supabaseKey !== "";

/**
 * Tanpa kunci Supabase, halaman admin tetap bisa dilihat saat `npm run dev`
 * memakai data bawaan (tidak bisa menyimpan). Tidak pernah aktif di produksi.
 */
export const modePratinjau = !supabaseSiap && process.env.NODE_ENV !== "production";

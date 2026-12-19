"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./konfigurasi";

export function klienBrowser() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}

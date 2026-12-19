"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Semua animasi mengikuti pengaturan "kurangi gerakan" di perangkat pengguna. */
export function Gerak({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

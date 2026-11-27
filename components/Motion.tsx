"use client";
import { MotionConfig } from "framer-motion";
/** Toate animațiile Framer Motion respectă prefers-reduced-motion. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

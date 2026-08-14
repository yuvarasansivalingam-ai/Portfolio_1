"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Wraps the app with Framer Motion's MotionConfig so that every animation
 * (whileInView, whileHover, layout, etc.) automatically respects the user's
 * prefers-reduced-motion setting without each component needing to check it
 * individually. reducedMotion="user" honors the OS/browser preference.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

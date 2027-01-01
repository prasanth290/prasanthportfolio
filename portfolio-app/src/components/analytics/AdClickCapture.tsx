"use client";

import { useEffect } from "react";
import { saveAdTracking } from "@/lib/ad-tracking";

/** Runs on every page, so the ad click is remembered even when the first page has no form. */
export function AdClickCapture() {
  useEffect(() => saveAdTracking(), []);
  return null;
}

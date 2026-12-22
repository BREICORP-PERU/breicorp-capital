"use client";

import { useSyncExternalStore } from "react";

const key = "breicorp-motion";
const change = "breicorp-motion-change";
const media = "(prefers-reduced-motion: reduce)";
let override: boolean | undefined;

function preference() {
  if (override !== undefined) return override;
  try { return localStorage.getItem(key) !== "off"; } catch { return true; }
}

function subscribe(callback: () => void) {
  const query = window.matchMedia(media);
  query.addEventListener("change", callback);
  window.addEventListener(change, callback);
  window.addEventListener("storage", callback);
  return () => {
    query.removeEventListener("change", callback);
    window.removeEventListener(change, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useMotionEnabled() {
  return useSyncExternalStore(subscribe, () => preference() && !window.matchMedia(media).matches, () => false);
}

export default function MotionSettings() {
  const enabled = useMotionEnabled();
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(media).matches, () => false);
  return (
    <button type="button" role="switch" aria-checked={enabled} disabled={reduced}
      className="motion-settings" onClick={() => {
        try {
          localStorage.setItem(key, enabled ? "off" : "on");
          override = undefined;
        } catch { override = !enabled; }
        window.dispatchEvent(new Event(change));
      }}>
      <span className="motion-switch" aria-hidden="true"><span /></span>
      Efectos visuales
      {reduced && <span className="sr-only"> (movimiento reducido activo)</span>}
    </button>
  );
}

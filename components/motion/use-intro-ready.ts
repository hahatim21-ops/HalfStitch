"use client";

import { useEffect, useState } from "react";

/** true once the preloader has finished (immediately on repeat visits). */
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("hs-seen") || !html.classList.contains("hs-loading")) {
      // either a repeat visit, or the preloader already finished
      const t = setTimeout(() => setReady(true), html.classList.contains("hs-seen") ? 50 : 1250);
      const on = () => setReady(true);
      window.addEventListener("hs-preloader-done", on);
      return () => {
        clearTimeout(t);
        window.removeEventListener("hs-preloader-done", on);
      };
    }
    const on = () => setReady(true);
    window.addEventListener("hs-preloader-done", on);
    return () => window.removeEventListener("hs-preloader-done", on);
  }, []);
  return ready;
}

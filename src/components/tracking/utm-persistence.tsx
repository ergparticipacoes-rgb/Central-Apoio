"use client";

import { useEffect } from "react";
import { captureAndPersistUtmFromUrl } from "@/lib/utm";

/**
 * Executa uma vez no cliente: lê UTMs da URL, mescla com localStorage e persiste.
 * Deve ficar próximo ao root (ex.: layout).
 */
export function UtmPersistence() {
  useEffect(() => {
    const snapshot = captureAndPersistUtmFromUrl();
    if (process.env.NODE_ENV === "development" && Object.keys(snapshot).length > 0) {
      console.log("[marketing][utm_persisted]", JSON.stringify(snapshot));
    }
  }, []);

  return null;
}

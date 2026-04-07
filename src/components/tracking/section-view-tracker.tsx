"use client";

import { useEffect, useRef } from "react";
import { trackCTAView } from "@/lib/tracking";

type SectionViewTrackerProps = {
  /** Nome lógico para o funil (ex.: hero, faq). */
  section: string;
  /** `id` do elemento da seção no DOM. */
  elementId: string;
  /** Proporção visível para disparar (0–1). */
  threshold?: number;
};

/**
 * Dispara `trackCTAView` uma vez quando a seção entra no viewport.
 */
export function SectionViewTracker({
  section,
  elementId,
  threshold = 0.35,
}: SectionViewTrackerProps) {
  const fired = useRef(false);

  useEffect(() => {
    const el = document.getElementById(elementId);
    if (!el || fired.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        if (hit && !fired.current) {
          fired.current = true;
          trackCTAView(section);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [section, elementId, threshold]);

  return null;
}

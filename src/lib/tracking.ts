import type { LeadAnalyticsPayload } from "@/constants/tracking";
import { getUtmSnapshotForEvent } from "@/lib/utm";

type GtagFn = (...args: unknown[]) => void;

function getGtag(): GtagFn | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { gtag?: GtagFn }).gtag;
}

function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push(payload);
}

function logMarketingEvent(
  channel: string,
  payload: Record<string, unknown>,
): void {
  const line = JSON.stringify({ channel, ...payload, ts: Date.now() });
  if (process.env.NODE_ENV === "development") {
    console.log("[marketing]", line);
  }
}

/**
 * Evento genérico — útil para GTM (dataLayer) e GA4 (gtag).
 *
 * Integração futura:
 * - GTM: ouvir `event` no dataLayer com estes nomes ou usar GA4 Event Tag.
 * - GA4: `gtag('event', name, params)` já é chamado quando `gtag` existir.
 * - Meta Pixel: `fbq('track', 'Contact', { ...params })` ou evento custom.
 */
export function trackEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  const merged = { event: name, ...params };
  pushDataLayer(merged);
  const gtag = getGtag();
  gtag?.("event", name, params);
  logMarketingEvent("trackEvent", { name, params: params ?? {} });

  /* Meta Pixel exemplo:
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'CustomEvent', { event_name: name, ...params });
  }
  */
}

/** Exposição de uma área com CTA (para remarketing / funil). */
export function trackCTAView(section: string): void {
  const utm = typeof window !== "undefined" ? getUtmSnapshotForEvent() : {};

  const payload = {
    section,
    ...utm,
  };

  pushDataLayer({
    event: "cta_section_view",
    ...payload,
  });

  getGtag()?.("event", "cta_section_view", {
    section,
    ...utm,
  });

  logMarketingEvent("cta_section_view", payload);

  /* GTM: criar trigger Custom Event = cta_section_view */
  /* GA4: evento recomendado custom ou `view_promotion` com creative_name = section */
  /* Meta: fbq('trackCustom', 'SectionView', { section }) */
}

export type WhatsAppClickMeta = {
  cta_label?: string;
  cta_variant?: "primary" | "secondary";
};

/**
 * Conversão principal — clique no WhatsApp.
 * Inclui UTMs persistidos / na URL para atribuição.
 */
export function trackWhatsAppClick(
  section: string,
  meta: WhatsAppClickMeta = {},
): void {
  const utm = typeof window !== "undefined" ? getUtmSnapshotForEvent() : {};

  const payload = {
    section,
    cta_label: meta.cta_label,
    cta_variant: meta.cta_variant,
    ...utm,
  };

  console.log("CTA click:", section, {
    cta_label: meta.cta_label,
    cta_variant: meta.cta_variant,
  });

  pushDataLayer({
    event: "whatsapp_click",
    ...payload,
  });

  getGtag()?.("event", "whatsapp_click", payload);

  logMarketingEvent("whatsapp_click", payload);

  /* GTM: trigger whatsapp_click → enviar para GA4 / Ads */
  /* GA4: marcar como conversão (marcar evento no GA) ou usar generate_lead */
  /* Meta: fbq('track', 'Contact', { content_name: section, ...utm }) */
}

/** Compatível com chamadas antigas — delega para `trackWhatsAppClick`. */
export function trackWhatsAppLead(payload: Omit<LeadAnalyticsPayload, "event">): void {
  trackWhatsAppClick(payload.placement, {
    cta_label: payload.label,
    cta_variant: payload.cta_variant,
  });
}

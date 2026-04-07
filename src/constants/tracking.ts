/**
 * Contrato de tracking: nomes estáveis para GA4 / Meta / dataLayer.
 * Eventos ativos (ver lib/tracking.ts):
 * - `cta_section_view` — seção visível no viewport
 * - `whatsapp_click` — clique em CTA WhatsApp (com UTMs quando houver)
 *
 * Defina os IDs em .env (ver .env.example).
 */
export const trackingEnv = {
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  /** GTM opcional — injetado em components/tracking/third-party-scripts */
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
} as const;

/** Nome legado — novos listeners devem usar `whatsapp_click` no dataLayer */
export const LeadAnalyticsEvent = {
  WHATSAPP_CTA_CLICK: "whatsapp_cta_click",
} as const;

export type LeadAnalyticsPayload = {
  event: (typeof LeadAnalyticsEvent)[keyof typeof LeadAnalyticsEvent];
  placement: string;
  label: string;
  cta_variant: "primary" | "secondary";
};

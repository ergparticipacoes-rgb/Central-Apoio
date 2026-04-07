/**
 * Identidade Central Vida Nova — canais em .env (telefone, URL pública).
 */
export const site = {
  brand: {
    name: "Central Vida Nova",
    tagline: "Apoio Familiar e Encaminhamento Terapêutico",
  },
  whatsapp: {
    fallbackPhoneDigits: "5513982259477",
  },
  anchors: {
    top: "topo",
    confidence: "confianca-rapida",
    alerts: "alertas",
    howItWorks: "como-funciona",
    positioning: "posicionamento",
    faq: "faq",
    finalCta: "cta-final",
  },
} as const;

import { WHATSAPP_LEAD_MESSAGE } from "@/constants/copy";

type BuildOptions = {
  section?: string;
  presetMessage?: string;
};

/**
 * Retorna sempre a mensagem institucional única.
 * `section` e `presetMessage`, se passados, são ignorados — o rastreio de origem
 * fica apenas em `trackWhatsAppClick(placement, …)`, não no texto do WhatsApp.
 */
export function buildWhatsAppLeadMessage(_options?: BuildOptions): string {
  return WHATSAPP_LEAD_MESSAGE;
}

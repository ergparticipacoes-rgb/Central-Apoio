import { site } from "@/constants/site";
import { buildWhatsAppLeadMessage } from "@/lib/whatsapp-message";

export function getWhatsAppPhone(): string {
  return (
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE?.replace(/\D/g, "") ||
    site.whatsapp.fallbackPhoneDigits
  );
}

/** URL completa para abrir o WhatsApp com texto já codificado. */
export function getWhatsAppUrlWithText(message: string): string {
  const phone = getWhatsAppPhone();
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

/**
 * Link completo com a mensagem padrão única.
 * `source` e `presetMessage` permanecem na assinatura por compatibilidade; não alteram o texto enviado.
 */
export function getWhatsAppLink(
  _source?: string,
  _presetMessage?: string,
): string {
  return getWhatsAppUrlWithText(buildWhatsAppLeadMessage());
}

/** Href com a mesma mensagem padrão única. */
export function getWhatsAppHref(_message?: string): string {
  return getWhatsAppUrlWithText(buildWhatsAppLeadMessage());
}

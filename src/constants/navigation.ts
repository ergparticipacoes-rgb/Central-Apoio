import { site } from "@/constants/site";

/** Links âncora do header — alinhados aos `id` das seções. */
export const headerNav = [
  { href: `#${site.anchors.alerts}`, label: "Sinais de alerta" },
  { href: `#${site.anchors.howItWorks}`, label: "Como funciona" },
  { href: `#${site.anchors.positioning}`, label: "Posicionamento" },
  { href: `#${site.anchors.faq}`, label: "FAQ" },
] as const;

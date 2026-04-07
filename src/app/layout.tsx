import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { JsonLd } from "@/app/json-ld";
import { ThirdPartyScripts } from "@/components/tracking/third-party-scripts";
import { UtmPersistence } from "@/components/tracking/utm-persistence";
import { FloatingWhatsAppButton } from "@/components/ui/floating-whatsapp-button";
import { SkipLink } from "@/components/ui/skip-link";
import { site } from "@/constants/site";
import { getPublicSiteUrl } from "@/lib/site-url";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = getPublicSiteUrl();
const titleDefault = `${site.brand.name} | ${site.brand.tagline}`;
const description =
  "Orientação familiar pelo WhatsApp com escuta qualificada e encaminhamento responsável em situações com álcool, drogas ou crise emocional. Clareza para decidir, sem promessas irreais.";

export const viewport: Viewport = {
  themeColor: "#090807",
  width: "device-width",
  initialScale: 1,
  /** Habilita env(safe-area-inset-*) no iOS (notch / home indicator) */
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: titleDefault,
    template: `%s | ${site.brand.name}`,
  },
  description,
  keywords: [
    "Central Vida Nova",
    "apoio familiar",
    "orientação álcool e drogas",
    "crise emocional família",
    "encaminhamento terapêutico",
    "triagem inicial",
    "WhatsApp orientação",
  ],
  applicationName: site.brand.name,
  creator: site.brand.name,
  publisher: site.brand.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.brand.name,
    title: titleDefault,
    description,
    /* Adicione /public/og.png (1200×630) e descomente:
    images: [{ url: "/og.png", width: 1200, height: 630, alt: site.brand.name }],
    */
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description,
    /* images: ["/og.png"], */
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full min-w-0 flex-col bg-stone-950 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] font-sans text-stone-100 sm:pb-[calc(5rem+env(safe-area-inset-bottom,0px))]">
        <JsonLd />
        <SkipLink />
        <ThirdPartyScripts />
        <UtmPersistence />
        {children}
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}

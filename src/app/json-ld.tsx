import { site } from "@/constants/site";
import { getPublicSiteUrl } from "@/lib/site-url";

/** Dados estruturados (Organization + WebSite + WebPage). */
export function JsonLd() {
  const url = getPublicSiteUrl();
  const institutional =
    "Central Vida Nova oferece apoio inicial, orientação familiar e encaminhamento responsável em contextos com álcool, drogas e crises emocionais, com limites claros em relação a tratamento e avaliação clínica especializada.";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: site.brand.name,
        slogan: site.brand.tagline,
        description: institutional,
        url,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.brand.name,
        publisher: { "@id": `${url}/#organization` },
        inLanguage: "pt-BR",
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url: `${url}/`,
        name: `${site.brand.name} | ${site.brand.tagline}`,
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": `${url}/#organization` },
        inLanguage: "pt-BR",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

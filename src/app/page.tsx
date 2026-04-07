import {
  FAQSection,
  FinalCTASection,
  FooterDisclaimer,
  HeroSection,
  HowItWorksSection,
  PositioningSection,
  SiteHeaderSection,
  TrustBar,
  WarningSignalsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <SiteHeaderSection />
      <main
        id="conteudo-principal"
        className="min-w-0 flex-1 overflow-x-hidden outline-none"
        tabIndex={-1}
      >
        <HeroSection />
        <WarningSignalsSection />
        <TrustBar />
        <HowItWorksSection />
        <PositioningSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <FooterDisclaimer />
    </>
  );
}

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
      {/* overflow-x isolado aqui preserva position:sticky do header (ancestrais com overflow:hidden quebram sticky) */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-clip overscroll-x-none">
        <main
          id="conteudo-principal"
          className="min-w-0 flex-1 outline-none"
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
      </div>
    </>
  );
}

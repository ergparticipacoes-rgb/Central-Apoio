import { InfoCard } from "@/components/ui/info-card";
import { Container } from "@/components/ui/container";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { landingCopy } from "@/constants/copy";

export function FooterDisclaimer() {
  const { legal, brand, footer } = landingCopy;

  return (
    <footer className="border-t border-stone-800/90 bg-stone-950 pb-16 pt-12">
      <Container>
        <div className="mb-8 flex flex-col items-center sm:mb-10">
          <WhatsAppCta
            placement="footer"
            label={footer.cta}
            ariaLabel={footer.ctaAriaLabel}
            className="w-full max-w-md justify-center !min-h-[3.25rem] sm:w-auto"
          />
          <p className="mt-2 text-center text-xs text-stone-500">{footer.ctaMicrocopy}</p>
        </div>
        <div className="mb-10 rounded-3xl border border-stone-800/80 bg-stone-900/30 px-5 py-5 shadow-[0_16px_48px_-28px_rgba(0,0,0,0.65)] sm:px-8 sm:py-7">
          <p className="text-center text-sm font-semibold text-stone-100 sm:text-left">
            {brand.shortName}
          </p>
          <p className="mt-3 text-center text-sm leading-relaxed text-stone-300 sm:text-left">
            {footer.institutional}
          </p>
        </div>
        <InfoCard
          interactive={false}
          className="border-amber-900/25 bg-amber-950/[0.08] px-5 py-6 shadow-[0_12px_40px_-28px_rgba(0,0,0,0.65)] sm:px-8 sm:py-8"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-500/90 sm:text-xs">
            {legal.title}
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-stone-400 sm:text-base">
            {legal.bullets.map((line, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500/70"
                  aria-hidden
                />
                <span className="min-w-0 break-words">{line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-stone-800/80 pt-5 text-xs leading-relaxed text-stone-500 sm:text-sm">
            {legal.footnote}
          </p>
        </InfoCard>
        <p className="mt-10 text-center text-xs text-stone-600">
          © {new Date().getFullYear()} {brand.shortName} — {legal.copyrightSuffix}
        </p>
      </Container>
    </footer>
  );
}
